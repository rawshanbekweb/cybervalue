import { getPlayerSession } from "@/lib/challenges/session";
import { entrantFor, eventBySlug, setFocus } from "@/lib/challenges/events";
import { phaseOf } from "@/lib/challenges/scoring";
import { limit } from "@/lib/rate-limit-db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const json = (value: unknown, status = 200) =>
  Response.json(value, { status, headers: { "Cache-Control": "no-store" } });

/**
 * Marks the challenge a team member just opened on the board (or clears the
 * mark with {challengeId: null}), so teammates can see who works on what.
 */
export async function POST(
  request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  if (request.headers.get("origin") !== new URL(request.url).origin)
    return json({ ok: false }, 403);
  const player = (await getPlayerSession())?.player;
  if (!player) return json({ ok: false }, 401);
  const event = await eventBySlug((await params).slug);
  if (!event || phaseOf(event) !== "running") return json({ ok: false }, 404);
  const entrant = await entrantFor(event.id, player.id);
  if (!entrant || entrant.banned || !entrant.teamId)
    return json({ ok: false }, 404);
  if (!(await limit(`ctf-focus:${player.id}`, 120, 10 * 60_000)))
    return json({ ok: false }, 429);
  const body = (await request.json().catch(() => null)) as {
    challengeId?: unknown;
  } | null;
  const challengeId =
    typeof body?.challengeId === "string" &&
    /^[a-z0-9]{10,40}$/.test(body.challengeId)
      ? body.challengeId
      : null;
  await setFocus(event, entrant.id, player.id, challengeId);
  return json({ ok: true });
}
