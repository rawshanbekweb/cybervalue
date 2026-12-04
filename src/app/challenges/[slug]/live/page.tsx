import Link from "next/link";
import { notFound } from "next/navigation";
import { getDb } from "@/lib/db";
import { eventBySlug, scoreboard } from "@/lib/challenges/events";
import { phaseOf } from "@/lib/challenges/scoring";
import { masteredCategories } from "@/lib/challenges/strengths";
import { getCtfTranslator, isCtfOrganiser } from "@/lib/challenges/view";
import { AutoRefresh } from "@/components/challenges/auto-refresh";
import { Countdown } from "@/components/challenges/countdown";
import { FullscreenButton } from "@/components/challenges/fullscreen-button";
import { SolveToasts } from "@/components/challenges/solve-toasts";
import { BonusBanner } from "@/components/challenges/bonus-banner";

export async function generateMetadata({
  params,
}: PageProps<"/challenges/[slug]/live">) {
  const t = await getCtfTranslator();
  const event = await eventBySlug((await params).slug, await isCtfOrganiser());
  return event ? { title: `${t("Live")} · ${event.title}` } : {};
}

const TOP = 10;
const FEED = 12;

/**
 * The projector view: a big countdown, the top ten and the latest solves,
 * refreshing on its own, with first-blood banners. It shows what the public
 * scoreboard shows (frozen standings during a freeze).
 */
export default async function LivePage({
  params,
}: PageProps<"/challenges/[slug]/live">) {
  const { slug } = await params;
  const event = await eventBySlug(slug);
  if (!event) notFound();
  const t = await getCtfTranslator();
  const board = await scoreboard(event, false);
  const titles = new Map(
    (
      (await getDb()?.ctfChallenge.findMany({
        where: { eventId: event.id },
        select: { id: true, title: true, category: true },
      })) ?? []
    ).map((c) => [c.id, c]),
  );
  const names = new Map(board.rows.map((r) => [r.entrantId, r.name]));
  const feed = board.timeline.slice(-FEED).reverse();
  const phase = phaseOf(event);
  const solves = board.timeline.length;
  return (
    <div className="ctf-live">
      {phase === "running" && <AutoRefresh seconds={10} />}
      {phase === "running" && <SolveToasts slug={event.slug} />}
      <header className="ctf-live-head">
        <div>
          <p className="ctf-eyebrow">{t("Live")}</p>
          <h1 className="ctf-live-title">{event.title}</h1>
        </div>
        <Countdown
          startsAt={event.startsAt.getTime()}
          endsAt={event.endsAt.getTime()}
          freezeAt={event.freezeAt?.getTime() ?? null}
          big
        />
        <div className="ctf-live-stats">
          <span>
            <b>{board.rows.length}</b> {t("entrants")}
          </span>
          <span>
            <b>{solves}</b> {t("solves")}
          </span>
          <span>
            <b>{titles.size}</b> {t("challenges")}
          </span>
        </div>
      </header>
      <BonusBanner
        bonuses={board.bonuses.map((b) => ({
          ...b,
          startsAt: b.startsAt.getTime(),
          endsAt: b.endsAt.getTime(),
        }))}
      />
      <div className="ctf-live-grid">
        <section aria-labelledby="live-top">
          <h2 id="live-top" className="ctf-h2">
            {t("Top {count}", { count: TOP })}
          </h2>
          {board.rows.length === 0 ? (
            <p className="ctf-muted">{t("Nobody is registered yet.")}</p>
          ) : (
            <ol className="ctf-live-top">
              {board.rows.slice(0, TOP).map((row) => (
                <li key={row.entrantId} className={`is-${row.rank}`}>
                  <span className="ctf-live-rank">
                    {row.rank <= 3
                      ? ["🥇", "🥈", "🥉"][row.rank - 1]
                      : row.rank}
                  </span>
                  <span className="ctf-live-name">
                    {row.name}
                    {masteredCategories(row.byCategory).map((c) => (
                      <span key={c} className="ctf-master">
                        🏅 {c}
                      </span>
                    ))}
                  </span>
                  <span className="ctf-live-solved">
                    {row.solved} ✓
                    {row.firstBloods > 0 && ` · ${row.firstBloods} 🩸`}
                  </span>
                  <b className="ctf-live-score">{row.score}</b>
                </li>
              ))}
            </ol>
          )}
        </section>
        <section aria-labelledby="live-feed">
          <h2 id="live-feed" className="ctf-h2">
            {t("Latest solves")}
          </h2>
          {feed.length === 0 ? (
            <p className="ctf-muted">{t("No solves yet.")}</p>
          ) : (
            <ul className="ctf-live-feed">
              {feed.map((s) => {
                const c = titles.get(s.challengeId);
                return (
                  <li key={`${s.entrantId}-${s.challengeId}`}>
                    <span aria-hidden="true">
                      {s.place === 1 ? "🩸" : "🚩"}
                    </span>
                    <span>
                      <b>{names.get(s.entrantId) ?? "—"}</b> · {c?.title}
                      <span className="ctf-muted ctf-small">
                        {" "}
                        {c?.category}
                      </span>
                    </span>
                    <span className="ctf-live-points">
                      +{s.value + s.bonus}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
      <p className="ctf-live-foot">
        <FullscreenButton />{" "}
        <Link
          href={`/challenges/${event.slug}/scoreboard`}
          className="ctf-button is-ghost"
        >
          {t("Scoreboard")}
        </Link>
      </p>
    </div>
  );
}
