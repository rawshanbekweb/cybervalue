type T = (key: string, values?: Record<string, string | number>) => string;

export type ScoreParts = {
  score: number;
  solvePoints: number;
  speedBonus: number;
  bonusHour?: number;
  hintCost: number;
  awardPoints: number;
};

/**
 * How a score is made: the solved challenges' values, the speed bonus for
 * being among the first three solvers, hints opened and organisers' awards.
 */
export function ScoreBreakdown({
  row,
  t,
  compact = false,
}: {
  row: ScoreParts;
  t: T;
  compact?: boolean;
}) {
  const parts = [
    { label: t("challenges"), value: row.solvePoints, sign: "" },
    row.speedBonus > 0 && {
      label: t("speed bonus"),
      value: row.speedBonus,
      sign: "+",
    },
    (row.bonusHour ?? 0) > 0 && {
      label: t("bonus hour"),
      value: row.bonusHour ?? 0,
      sign: "+",
    },
    row.hintCost > 0 && { label: t("hints"), value: row.hintCost, sign: "−" },
    row.awardPoints !== 0 && {
      label: t("organisers"),
      value: Math.abs(row.awardPoints),
      sign: row.awardPoints > 0 ? "+" : "−",
    },
  ].filter(Boolean) as { label: string; value: number; sign: string }[];
  if (compact)
    return (
      <span className="ctf-breakdown is-compact">
        {parts.length > 1 &&
          parts.map((p, i) => `${i ? ` ${p.sign} ` : ""}${p.value}`).join("")}
      </span>
    );
  return (
    <dl className="ctf-breakdown">
      {parts.map((p) => (
        <div key={p.label}>
          <dt>{p.label}</dt>
          <dd>
            {p.sign}
            {p.value}
          </dd>
        </div>
      ))}
      <div className="is-total">
        <dt>{t("total")}</dt>
        <dd>{row.score}</dd>
      </div>
    </dl>
  );
}
