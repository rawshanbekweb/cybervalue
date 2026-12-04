"use client";
import { useEffect, useState } from "react";
import { useTranslator } from "@/components/locale-provider";

const pad = (n: number) => String(n).padStart(2, "0");

/** "1:23:45" (or "2 d 03:04:05" for long waits). */
export function formatLeft(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const days = Math.floor(total / 86400);
  const h = Math.floor((total % 86400) / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const clock = `${h}:${pad(m)}:${pad(s)}`;
  return days > 0 ? `${days} d ${pad(h)}:${pad(m)}:${pad(s)}` : clock;
}

/**
 * A live countdown to the start or the end of a competition. It turns red
 * in the last ten minutes and notes the scoreboard freeze. Rendered only in
 * the browser, so prerendered pages never show a stale time.
 */
export function Countdown({
  startsAt,
  endsAt,
  freezeAt = null,
  big = false,
}: {
  startsAt: number;
  endsAt: number;
  freezeAt?: number | null;
  big?: boolean;
}) {
  const t = useTranslator();
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    const first = window.setTimeout(tick, 0);
    const timer = window.setInterval(tick, 1000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(timer);
    };
  }, []);
  if (now === null) return <span className="ctf-countdown is-pending" />;
  let label: string;
  let left = 0;
  let state = "ended";
  if (now < startsAt) {
    label = t("Starts in");
    left = startsAt - now;
    state = "upcoming";
  } else if (now < endsAt) {
    label = t("Ends in");
    left = endsAt - now;
    state = left <= 10 * 60_000 ? "final" : "running";
  } else label = t("The competition has ended");
  const frozen = freezeAt !== null && now >= freezeAt && now < endsAt;
  return (
    <span
      className={`ctf-countdown is-${state}${big ? " is-big" : ""}`}
      role="timer"
      aria-live="off"
    >
      <span className="ctf-countdown-label">{label}</span>
      {state !== "ended" && (
        <b className="ctf-countdown-time">{formatLeft(left)}</b>
      )}
      {frozen && (
        <span className="ctf-countdown-frozen">
          ❄ {t("The scoreboard is frozen")}
        </span>
      )}
    </span>
  );
}
