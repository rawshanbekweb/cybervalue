"use client";
import { useEffect, useState } from "react";
import { useTranslator } from "@/components/locale-provider";
import { formatLeft } from "./countdown";

export type BannerBonus = {
  id: string;
  category: string | null;
  percent: number;
  startsAt: number;
  endsAt: number;
};

/**
 * "⚡ Bonus hour: Stego +50% · 23:10 left" while a bonus window runs. It
 * hides itself when the window ends, without a reload.
 */
export function BonusBanner({ bonuses }: { bonuses: BannerBonus[] }) {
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
  if (now === null) return null;
  const active = bonuses.filter((b) => now >= b.startsAt && now < b.endsAt);
  if (!active.length) return null;
  return (
    <div className="ctf-bonus-banner" role="status">
      {active.map((b) => (
        <p key={b.id}>
          <span aria-hidden="true">⚡</span> <b>{t("Bonus hour")}:</b>{" "}
          {b.category
            ? t("{category} challenges earn +{percent}%", {
                category: b.category,
                percent: b.percent,
              })
            : t("every challenge earns +{percent}%", {
                percent: b.percent,
              })}{" "}
          <span className="ctf-bonus-left">
            · {t("{time} left", { time: formatLeft(b.endsAt - now) })}
          </span>
        </p>
      ))}
    </div>
  );
}
