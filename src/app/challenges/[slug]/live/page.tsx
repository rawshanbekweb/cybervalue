import Link from "next/link";
import { notFound } from "next/navigation";
import { headers } from "next/headers";
import { getDb } from "@/lib/db";
import { getAdminLocale } from "@/lib/i18n/server";
import { inLanguage } from "@/lib/challenges/language";
import { eventBySlug, scoreboard } from "@/lib/challenges/events";
import { phaseOf } from "@/lib/challenges/scoring";
import { getCtfTranslator, isCtfOrganiser } from "@/lib/challenges/view";
import { AutoRefresh } from "@/components/challenges/auto-refresh";
import { LiveTimer } from "@/components/challenges/live-timer";
import { FullscreenButton } from "@/components/challenges/fullscreen-button";
import { SolveToasts } from "@/components/challenges/solve-toasts";
import { BonusBanner } from "@/components/challenges/bonus-banner";
import { categoryColor } from "@/components/challenges/strengths";
import {
  BloodIcon,
  ChartIcon,
  CtfEmblem,
  FlagIcon,
  PeopleIcon,
} from "@/components/challenges/live-icons";

export async function generateMetadata({
  params,
}: PageProps<"/challenges/[slug]/live">) {
  const t = await getCtfTranslator();
  const event = await eventBySlug((await params).slug, await isCtfOrganiser());
  return event ? { title: `${t("Live")} · ${event.title}` } : {};
}

const TOP = 10;
const FEED = 9;
const RECENT_MS = 15 * 60_000;

const clock = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Asia/Tashkent",
});

/**
 * The projector view: a big clock with the time gone by, the top ten with
 * bars against the leader, and the latest solves, refreshing on its own,
 * with first-blood banners. It shows what the public scoreboard shows
 * (frozen standings during a freeze).
 */
export default async function LivePage({
  params,
}: PageProps<"/challenges/[slug]/live">) {
  const { slug } = await params;
  const event = await eventBySlug(slug);
  if (!event) notFound();
  const t = await getCtfTranslator();
  const en = (await getAdminLocale()) === "en";
  const board = await scoreboard(event, false);
  const titles = new Map(
    (
      (await getDb()?.ctfChallenge.findMany({
        where: { eventId: event.id },
        select: {
          id: true,
          title: true,
          titleEn: true,
          category: true,
          secret: true,
        },
      })) ?? []
    ).map(({ titleEn, ...c }) => [
      c.id,
      { ...c, title: inLanguage(en, c.title, titleEn) },
    ]),
  );
  const names = new Map(board.rows.map((r) => [r.entrantId, r.name]));
  const feed = board.timeline.slice(-FEED).reverse();
  const phase = phaseOf(event);
  const solves = board.timeline.length;
  // Secret challenges stay out of the count and keep their titles hidden.
  const listed = [...titles.values()].filter((c) => !c.secret).length;
  const solvedChallenges = new Set(
    board.timeline
      .filter((s) => titles.get(s.challengeId)?.secret === false)
      .map((s) => s.challengeId),
  ).size;
  const recent = board.timeline.filter(
    (s) => board.now.getTime() - s.at.getTime() <= RECENT_MS,
  ).length;
  const top = board.rows.slice(0, TOP);
  // Places gained or lost in the last 15 minutes: rank everyone by their
  // score without those solves and compare.
  const cutoff = board.now.getTime() - RECENT_MS;
  const lately = new Map<string, number>();
  for (const s of board.timeline)
    if (s.at.getTime() > cutoff)
      lately.set(
        s.entrantId,
        (lately.get(s.entrantId) ?? 0) + s.value + s.bonus,
      );
  const before = new Map(
    [...board.rows]
      .map((r) => ({
        id: r.entrantId,
        score: r.score - (lately.get(r.entrantId) ?? 0),
      }))
      .sort((a, b) => b.score - a.score)
      .map((r, i) => [r.id, i + 1]),
  );
  const moved = (row: (typeof board.rows)[number]) =>
    phase === "running" && lately.size > 0
      ? (before.get(row.entrantId) ?? row.rank) - row.rank
      : 0;
  const winner = phase === "ended" ? board.rows.find((r) => r.score > 0) : null;
  const host = (await headers()).get("host") ?? "cybervalue.vercel.app";
  const best = Math.max(1, ...top.map((r) => r.score));
  const stats = [
    { value: board.rows.length, label: t("entrants") },
    { value: solves, label: t("solves") },
    { value: `${solvedChallenges}/${listed}`, label: t("challenges") },
    ...(phase === "running"
      ? [{ value: recent, label: t("in the last 15 minutes") }]
      : []),
  ];

  return (
    <div className={`ctf-live is-${phase}`}>
      {phase === "running" && <AutoRefresh seconds={10} />}
      {phase === "running" && <SolveToasts slug={event.slug} />}
      <header className="ctf-live-head">
        <div className="ctf-live-brand">
          <CtfEmblem size={44} />
          <div>
            <p className="ctf-live-kicker">
              <span className={`ctf-live-onair is-${phase}`}>
                <span className="ctf-live-dot" aria-hidden="true" />
                {phase === "running"
                  ? t("Live")
                  : phase === "upcoming"
                    ? t("Coming up")
                    : t("The competition has ended")}
              </span>
              <span aria-hidden="true">·</span>
              <span>Cybervalue CTF</span>
            </p>
            <h1 className="ctf-live-title">{event.title}</h1>
          </div>
        </div>
        <LiveTimer
          startsAt={event.startsAt.getTime()}
          endsAt={event.endsAt.getTime()}
          freezeAt={event.freezeAt?.getTime() ?? null}
        />
      </header>
      <ul className="ctf-live-stats">
        {stats.map((s) => (
          <li key={s.label}>
            <b>{s.value}</b> {s.label}
          </li>
        ))}
        <li className="ctf-live-join">
          {t("Join")}:{" "}
          <b>
            {host}/challenges/{event.slug}
          </b>
        </li>
      </ul>
      <BonusBanner
        bonuses={board.bonuses.map((b) => ({
          ...b,
          startsAt: b.startsAt.getTime(),
          endsAt: b.endsAt.getTime(),
        }))}
      />
      {winner && (
        <p className="ctf-live-winner">
          <span>{t("Winner")}</span>
          <b>{winner.name}</b>
          <span className="ctf-live-winner-score">
            {t("{points} pts", { points: winner.score })}
          </span>
        </p>
      )}
      {phase === "upcoming" ? (
        <section className="ctf-live-roster" aria-labelledby="live-roster">
          <h2 id="live-roster" className="ctf-live-h2">
            {t("Registered")} · {board.rows.length}
          </h2>
          {board.rows.length === 0 ? (
            <p className="ctf-muted">{t("Nobody is registered yet.")}</p>
          ) : (
            <ul>
              {board.rows.map((r) => (
                <li key={r.entrantId}>
                  {r.name}
                  {r.team && (
                    <span className="ctf-live-team" title={t("team")}>
                      <PeopleIcon size={14} />
                      <span className="ctf-hidden-label">{t("team")}</span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>
      ) : (
        <div className="ctf-live-grid">
          <section aria-labelledby="live-top">
            <h2 id="live-top" className="ctf-live-h2">
              {t("Top {count}", { count: TOP })}
            </h2>
            {board.rows.length === 0 ? (
              <p className="ctf-muted">{t("Nobody is registered yet.")}</p>
            ) : (
              <ol className="ctf-live-top">
                {top.map((row, i) => (
                  <li
                    key={row.entrantId}
                    className={`is-${row.rank}`}
                    style={{ animationDelay: `${i * 50}ms` }}
                  >
                    <span className="ctf-live-rank">{row.rank}</span>
                    <span className="ctf-live-who">
                      <span className="ctf-live-name">
                        {row.name}
                        {moved(row) !== 0 && (
                          <span
                            className={`ctf-live-move ${moved(row) > 0 ? "is-up" : "is-down"}`}
                            title={t("Places in the last 15 minutes")}
                          >
                            {moved(row) > 0 ? "▲" : "▼"}
                            {Math.abs(moved(row))}
                          </span>
                        )}
                        {row.team && (
                          <span className="ctf-live-team" title={t("team")}>
                            <PeopleIcon size={16} />
                            <span className="ctf-hidden-label">
                              {t("team")}
                            </span>
                          </span>
                        )}
                      </span>
                      <span className="ctf-live-meta">
                        <span>
                          <FlagIcon size={13} /> {row.solved}
                        </span>
                        {row.firstBloods > 0 && (
                          <span className="ctf-live-bloods">
                            <BloodIcon size={13} /> {row.firstBloods}
                          </span>
                        )}
                      </span>
                    </span>
                    <b className="ctf-live-score">{row.score}</b>
                    <span
                      className="ctf-live-bar"
                      aria-hidden="true"
                      style={{ width: `${(row.score / best) * 100}%` }}
                    />
                  </li>
                ))}
              </ol>
            )}
            {board.rows.length > TOP && (
              <p className="ctf-live-more">
                {t("+{count} more on the scoreboard", {
                  count: board.rows.length - TOP,
                })}
              </p>
            )}
          </section>
          <section aria-labelledby="live-feed">
            <h2 id="live-feed" className="ctf-live-h2">
              {t("Latest solves")}
            </h2>
            {feed.length === 0 ? (
              <p className="ctf-muted">{t("No solves yet.")}</p>
            ) : (
              <ul className="ctf-live-feed">
                {feed.map((s) => {
                  const c = titles.get(s.challengeId);
                  return (
                    <li
                      key={`${s.entrantId}-${s.challengeId}`}
                      className={s.place === 1 ? "is-blood" : undefined}
                    >
                      <span
                        className="ctf-live-cat"
                        aria-hidden="true"
                        style={{
                          background: c?.secret
                            ? undefined
                            : categoryColor(c?.category ?? ""),
                        }}
                      />
                      <span className="ctf-live-feed-text">
                        <b>{names.get(s.entrantId) ?? "—"}</b>
                        <span>
                          {s.place === 1 && <BloodIcon size={13} />}
                          {c?.secret ? t("Secret flag") : (c?.title ?? "—")}
                        </span>
                      </span>
                      <span className="ctf-live-feed-side">
                        <span className="ctf-live-points">
                          +{s.value + s.bonus}
                        </span>
                        <time dateTime={s.at.toISOString()}>
                          {clock.format(s.at)}
                        </time>
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </div>
      )}
      <p className="ctf-live-foot">
        <FullscreenButton />
        <Link
          href={`/challenges/${event.slug}/scoreboard`}
          className="ctf-button is-ghost"
        >
          <ChartIcon size={16} /> {t("Scoreboard")}
        </Link>
      </p>
    </div>
  );
}
