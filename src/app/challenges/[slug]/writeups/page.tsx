import Link from "next/link";
import { notFound } from "next/navigation";
import { getAdminLocale } from "@/lib/i18n/server";
import { eventBySlug, publishedWriteups } from "@/lib/challenges/events";
import { phaseOf } from "@/lib/challenges/scoring";
import {
  formatWhen,
  getCtfTranslator,
  isCtfOrganiser,
} from "@/lib/challenges/view";
import { Markdown } from "@/components/markdown";
import { EventHeader } from "@/components/challenges/event-header";

export async function generateMetadata({
  params,
}: PageProps<"/challenges/[slug]/writeups">) {
  const t = await getCtfTranslator();
  const event = await eventBySlug((await params).slug, await isCtfOrganiser());
  return event ? { title: `${t("Write-ups")} · ${event.title}` } : {};
}

/** Players' solutions, published by the organisers after the competition. */
export default async function WriteupsPage({
  params,
}: PageProps<"/challenges/[slug]/writeups">) {
  const { slug } = await params;
  const event = await eventBySlug(slug, await isCtfOrganiser());
  if (!event) notFound();
  const t = await getCtfTranslator();
  const locale = await getAdminLocale();
  const ended = phaseOf(event) === "ended";
  const writeups = ended ? await publishedWriteups(event.id) : [];
  const groups = new Map<string, typeof writeups>();
  for (const w of writeups)
    groups.set(w.challenge.id, [...(groups.get(w.challenge.id) ?? []), w]);
  return (
    <>
      <EventHeader event={event} current="writeups" />
      {!ended ? (
        <p className="ctf-muted">
          {t("Write-ups open when the competition ends.")}
        </p>
      ) : writeups.length === 0 ? (
        <div className="ctf-panel ctf-section">
          <p className="ctf-muted">{t("No write-ups published yet.")}</p>
          <p className="ctf-muted ctf-small">
            {t(
              "Solved something? Open the challenge on the board and write how you did it.",
            )}
          </p>
          <Link
            href={`/challenges/${event.slug}/board`}
            className="ctf-button is-ghost"
          >
            {t("Challenges")}
          </Link>
        </div>
      ) : (
        [...groups.values()].map((list) => (
          <section
            key={list[0].challenge.id}
            className="ctf-section"
            aria-labelledby={`w-${list[0].challenge.id}`}
          >
            <h2 id={`w-${list[0].challenge.id}`} className="ctf-h2">
              {list[0].challenge.title}{" "}
              <span className="ctf-muted ctf-small">
                {list[0].challenge.category}
              </span>
            </h2>
            {list.map((w) => (
              <article key={w.id} className="ctf-panel ctf-writeup">
                <p className="ctf-muted ctf-small">
                  {w.entrant.name}
                  {w.player && w.player.username !== w.entrant.name
                    ? ` · ${w.player.username}`
                    : ""}{" "}
                  · {formatWhen(w.createdAt, locale)}
                </p>
                <Markdown>{w.body}</Markdown>
              </article>
            ))}
          </section>
        ))
      )}
    </>
  );
}
