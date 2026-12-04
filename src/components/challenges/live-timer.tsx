"use client";
import { useEffect, useState } from "react";
import { useTranslator } from "@/components/locale-provider";
import { SnowIcon } from "./live-icons";

const pad = (n: number) => String(n).padStart(2, "0");

/** Hours, minutes and seconds left, as separate digit groups. */
function parts(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  return [
    Math.floor(total / 3600),
    Math.floor((total % 3600) / 60),
    total % 60,
  ];
}

/**
 * The projector's clock: big digit groups and a bar of the time gone by,
 * with the scoreboard freeze marked on it. Rendered only in the browser.
 */
export function LiveTimer({
  startsAt,
  endsAt,
  freezeAt = null,
}: {
  startsAt: number;
  endsAt: number;
  freezeAt?: number | null;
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
  if (now === null) return <div className="ctf-live-timer is-pending" />;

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
  const span = Math.max(1, endsAt - startsAt);
  const gone = Math.min(1, Math.max(0, (now - startsAt) / span));
  const freezeAt01 =
    freezeAt !== null
      ? Math.min(1, Math.max(0, (freezeAt - startsAt) / span))
      : null;
  const frozen = freezeAt !== null && now >= freezeAt && now < endsAt;
  const [h, m, s] = parts(left);

  return (
    <div className={`ctf-live-timer is-${state}`} role="timer" aria-live="off">
      <span className="ctf-live-timer-label">{label}</span>
      {state !== "ended" && (
        <b className="ctf-live-clock">
          {h > 0 && `${pad(h)}:`}
          {pad(m)}:{pad(s)}
        </b>
      )}
      <span className="ctf-live-progress" aria-hidden="true">
        <span
          className="ctf-live-progress-fill"
          style={{ width: `${(gone * 100).toFixed(2)}%` }}
        />
        {freezeAt01 !== null && (
          <span
            className="ctf-live-progress-freeze"
            style={{ left: `${(freezeAt01 * 100).toFixed(2)}%` }}
          />
        )}
      </span>
      {frozen && (
        <span className="ctf-live-frozen">
          <SnowIcon size={16} /> {t("The scoreboard is frozen")}
        </span>
      )}
    </div>
  );
}
