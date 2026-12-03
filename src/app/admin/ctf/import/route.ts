import { getSession, scopeOf } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { limit } from "@/lib/rate-limit-db";
import { audit } from "@/lib/audit";
import { RESERVED_SLUGS, slugPattern } from "@/lib/challenges/scoring";
import {
  appendSchema,
  base64Size,
  challengesProblem,
  importFlag,
  transferProblem,
  transferSchema,
  type Transfer,
} from "@/lib/challenges/transfer";
import type { Prisma } from "@/generated/prisma/client";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// A file with its challenge files inline; Vercel refuses bodies over 4.5 MB.
const MAX_BYTES = 4 * 1024 * 1024;
// All CTF attachments together may take this much (as on the upload route).
const MAX_CTF_BYTES = 200 * 1024 * 1024;

class StorageFull extends Error {}

/** Creates the file's challenges in a competition, after `position`. */
async function createChallenges(
  tx: Prisma.TransactionClient,
  eventId: string,
  challenges: Transfer["challenges"],
  position = 0,
) {
  const ids = new Map<string, string>();
  for (const c of challenges) {
    const { key, requires: _requires, flags, hints, files, ...fields } = c;
    void _requires;
    const made = await tx.ctfChallenge.create({
      data: {
        ...fields,
        position: fields.position + position,
        eventId,
        flags: { create: flags.map(importFlag) },
        hints: {
          create: hints.map((h, at) => ({ ...h, position: at })),
        },
        files: {
          create: files.map((f) => {
            const data = Buffer.from(f.base64, "base64");
            return {
              name: f.name,
              size: data.length,
              data: new Uint8Array(data),
            };
          }),
        },
      },
      select: { id: true },
    });
    ids.set(key, made.id);
  }
  for (const c of challenges)
    if (c.requires)
      await tx.ctfChallenge.update({
        where: { id: ids.get(c.key)! },
        data: { requiresId: ids.get(c.requires)! },
      });
}

/**
 * Creates an unpublished competition from an exported or hand-written file,
 * or, with ?into=<competition id>, adds the file's challenges to that
 * competition (published or not, even while it runs).
 */
export async function POST(request: Request) {
  const json = (value: unknown, status = 200) =>
    Response.json(value, { status, headers: { "Cache-Control": "no-store" } });
  if (request.headers.get("origin") !== new URL(request.url).origin)
    return json({ error: "Request origin is not allowed." }, 403);
  const session = await getSession();
  if (!session || !scopeOf(session).owner)
    return json({ error: "Only an owner can import competitions." }, 403);
  if (!(await limit(`admin-write:${session.user.id}`, 60, 60_000)))
    return json({ error: "Too many changes. Try again shortly." }, 429);
  const db = getDb();
  if (!db) return json({ error: "Storage is unavailable." }, 503);
  if (Number(request.headers.get("content-length")) > MAX_BYTES)
    return json({ error: "The file is too large (4 MiB at most)." }, 400);
  const text = await request.text();
  if (text.length > MAX_BYTES)
    return json({ error: "The file is too large (4 MiB at most)." }, 400);
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    return json({ error: "This is not a JSON file." }, 400);
  }
  const into = new URL(request.url).searchParams.get("into");
  if (into) {
    const target = await db.ctfEvent.findUnique({
      where: { id: into },
      select: { id: true, slug: true },
    });
    if (!target)
      return json({ error: "That competition does not exist." }, 404);
    const extra = appendSchema.safeParse(raw);
    if (!extra.success) {
      const issue = extra.error.issues[0];
      return json(
        {
          error: `The file does not match the format: ${issue.path.join(".") || "root"} — ${issue.message}`,
        },
        400,
      );
    }
    const extraProblem = challengesProblem(extra.data.challenges);
    if (extraProblem) return json({ error: extraProblem }, 400);
    const bytes = extra.data.challenges.reduce(
      (sum, c) => sum + c.files.reduce((n, f) => n + base64Size(f.base64), 0),
      0,
    );
    const added = await db
      .$transaction(async (tx) => {
        if (bytes > 0) {
          await tx.$executeRaw`SELECT pg_advisory_xact_lock(4280117)`;
          const usage = await tx.ctfFile.aggregate({ _sum: { size: true } });
          if ((usage._sum.size ?? 0) + bytes > MAX_CTF_BYTES)
            throw new StorageFull();
        }
        const last = await tx.ctfChallenge.aggregate({
          where: { eventId: target.id },
          _max: { position: true },
        });
        await createChallenges(
          tx,
          target.id,
          extra.data.challenges,
          last._max.position ?? 0,
        );
        return true;
      })
      .catch((error) => {
        if (error instanceof StorageFull) return false;
        throw error;
      });
    if (!added)
      return json(
        {
          error:
            "CTF file storage is full (200 MiB). Delete unused files first.",
        },
        400,
      );
    await audit("ctf.event_update", session.user.id, target.id);
    return json(
      { id: target.id, slug: target.slug, added: extra.data.challenges.length },
      201,
    );
  }
  const parsed = transferSchema.safeParse(raw);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    return json(
      {
        error: `The file does not match the format: ${issue.path.join(".") || "root"} — ${issue.message}`,
      },
      400,
    );
  }
  const problem = transferProblem(parsed.data);
  if (problem) return json({ error: problem }, 400);
  const { event, challenges } = parsed.data;

  // Keep the file's address when it is valid and free, else a variant.
  const base =
    slugPattern.test(event.slug) && !RESERVED_SLUGS.has(event.slug)
      ? event.slug
      : "imported";
  let slug = base;
  for (let n = 2; await db.ctfEvent.findUnique({ where: { slug } }); n++)
    slug = `${base.slice(0, 50)}-${n}`;

  const fileBytes = challenges.reduce(
    (sum, c) => sum + c.files.reduce((n, f) => n + base64Size(f.base64), 0),
    0,
  );
  const created = await db
    .$transaction(async (tx) => {
      if (fileBytes > 0) {
        // The same lock as the upload route, so the two can't overfill storage.
        await tx.$executeRaw`SELECT pg_advisory_xact_lock(4280117)`;
        const usage = await tx.ctfFile.aggregate({ _sum: { size: true } });
        if ((usage._sum.size ?? 0) + fileBytes > MAX_CTF_BYTES)
          throw new StorageFull();
      }
      const row = await tx.ctfEvent.create({
        data: { ...event, slug, published: false },
      });
      await createChallenges(tx, row.id, challenges);
      return row;
    })
    .catch((error) => {
      if (error instanceof StorageFull) return null;
      throw error;
    });
  if (!created)
    return json(
      {
        error: "CTF file storage is full (200 MiB). Delete unused files first.",
      },
      400,
    );
  await audit("ctf.event_update", session.user.id, created.id);
  return json({ id: created.id, slug }, 201);
}
