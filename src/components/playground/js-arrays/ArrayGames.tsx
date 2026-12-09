"use client";

import { useEffect, useEffectEvent, useMemo, useState } from "react";
import { Play, RotateCcw, SkipForward } from "lucide-react";
import { useT } from "../network-lab/use-t";
import type { WidgetProps } from "../anim-lab/AnimLab";
import type { BeltItem, Widget } from "@/lib/js-arrays/types";

type Of<K extends Widget["type"]> = Extract<Widget, { type: K }>;

const quote = (s: string) => (/^-?\d+(\.\d+)?$/.test(s) ? s : `"${s}"`);

// --- Index hunt -------------------------------------------------------------

/** Click the box the expression reads; a wrong click explains itself. */
export function IndexHunt({
  widget,
  onSolved,
}: { widget: Of<"indexhunt"> } & WidgetProps) {
  const { t, text } = useT();
  const [round, setRound] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [misses, setMisses] = useState(0);
  const total = widget.rounds.length;
  const done = round >= total;
  const r = widget.rounds[Math.min(round, total - 1)];
  const right = picked !== null && picked === r.answer;

  const pick = (i: number) => {
    if (done || right) return;
    setPicked(i);
    if (i === r.answer) {
      if (round === total - 1) onSolved(true);
      window.setTimeout(() => {
        setRound((n) => n + 1);
        setPicked(null);
      }, 1100);
    } else setMisses((m) => m + 1);
  };

  return (
    <div className="ja-game nl-card">
      <div className="ja-game-top">
        <ol className="ja-score" aria-label={t("Rounds")}>
          {widget.rounds.map((_, i) => (
            <li
              key={i}
              className={i < round ? "is-done" : i === round ? "is-now" : ""}
            />
          ))}
        </ol>
        <span className="bb-dim">{t("Mistakes: {n}", { n: misses })}</span>
      </div>
      <pre className="ja-code-line" tabIndex={0}>
        const {widget.name} = [{widget.items.map(quote).join(", ")}];
      </pre>
      {done ? (
        <p className="ja-feedback is-ok" role="status">
          {t("All {n} rounds done. Indexes start at 0 — now you know why.", {
            n: total,
          })}
        </p>
      ) : (
        <>
          <p className="ja-ask">
            {t("Which box does this read?")} <code>{r.expr}</code>
          </p>
          <ul className="ja-pick">
            {widget.items.map((item, i) => (
              <li key={i}>
                <button
                  type="button"
                  className={
                    picked === i ? (right ? "is-right" : "is-wrong") : ""
                  }
                  onClick={() => pick(i)}
                >
                  {quote(item)}
                  <small>[{i}]</small>
                </button>
              </li>
            ))}
            <li>
              <button
                type="button"
                className={`ja-none ${
                  picked === -1 ? (right ? "is-right" : "is-wrong") : ""
                }`}
                onClick={() => pick(-1)}
              >
                undefined
                <small>{t("no such box")}</small>
              </button>
            </li>
          </ul>
          <p
            className={`ja-feedback ${
              picked === null ? "" : right ? "is-ok" : "is-bad"
            }`}
            aria-live="polite"
          >
            {picked === null
              ? " "
              : right
                ? `✓ ${text(r.why)}`
                : t("Not this one — count from 0 and try again.")}
          </p>
        </>
      )}
    </div>
  );
}

// --- Sort lab ---------------------------------------------------------------

type Frame = {
  order: number[];
  compare: [number, number] | null;
  note: string;
};

/** Insertion sort, recording every comparison and swap for the animation. */
export function sortTrace(
  values: number[],
  cmp: ((a: number, b: number) => number) | null,
): Frame[] {
  const order = values.map((_, i) => i);
  const compare = (a: number, b: number) =>
    cmp
      ? cmp(a, b)
      : String(a) < String(b)
        ? -1
        : String(a) > String(b)
          ? 1
          : 0;
  const frames: Frame[] = [{ order: [...order], compare: null, note: "" }];
  for (let i = 1; i < order.length; i++)
    for (let j = i; j > 0; j--) {
      const a = values[order[j - 1]];
      const b = values[order[j]];
      const res = compare(a, b);
      const shown = cmp ? `(${a}, ${b}) → ${res}` : `"${a}" vs "${b}" → ${res}`;
      frames.push({
        order: [...order],
        compare: [order[j - 1], order[j]],
        note: `${shown}${res > 0 ? "  ⇄" : ""}`,
      });
      if (res > 0) {
        [order[j - 1], order[j]] = [order[j], order[j - 1]];
        frames.push({ order: [...order], compare: null, note: shown + "  ⇄" });
      } else break;
    }
  frames.push({ order: [...order], compare: null, note: "" });
  return frames;
}

export function SortLab({
  widget,
  onSolved,
}: { widget: Of<"sortlab"> } & WidgetProps) {
  const { t } = useT();
  const [choice, setChoice] = useState<number | null>(null);
  const [at, setAt] = useState(0);
  const frames = useMemo(
    () =>
      choice === null
        ? [{ order: widget.values.map((_, i) => i), compare: null, note: "" }]
        : sortTrace(widget.values, widget.choices[choice].cmp),
    [choice, widget],
  );
  const frame = frames[Math.min(at, frames.length - 1)];
  const finished = choice !== null && at >= frames.length - 1;
  const result = frame.order.map((i) => widget.values[i]);
  const wanted = [...widget.values].sort((a, b) =>
    widget.want === "asc" ? a - b : b - a,
  );
  const good = finished && result.every((v, i) => v === wanted[i]);

  useEffect(() => {
    if (choice === null || finished) return;
    const reduce = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const timer = window.setTimeout(
      () => setAt((n) => (reduce ? frames.length - 1 : n + 1)),
      reduce ? 0 : 520,
    );
    return () => window.clearTimeout(timer);
  }, [choice, at, finished, frames.length]);

  // Reported once when solved: onSolved is a new function every render.
  const solve = useEffectEvent(() => onSolved(true));
  useEffect(() => {
    if (good) solve();
  }, [good]);

  const max = Math.max(...widget.values.map(Math.abs), 1);
  const width = 100 / widget.values.length;
  return (
    <div className="ja-game nl-card">
      <pre className="ja-code-line" tabIndex={0}>
        const {widget.name} = [{widget.values.join(", ")}];{"\n"}
        {widget.name}
        {choice === null ? ".sort(…)" : widget.choices[choice].code};
      </pre>
      <div className="ja-choices" role="group" aria-label={t("Sort with")}>
        {widget.choices.map((c, i) => (
          <button
            key={c.code}
            type="button"
            aria-pressed={choice === i}
            disabled={choice !== null && !finished}
            onClick={() => {
              setChoice(i);
              setAt(0);
            }}
          >
            {widget.name}
            {c.code}
          </button>
        ))}
      </div>
      <ol className="ja-bars" aria-label={t("The array as bars")}>
        {widget.values.map((v, id) => {
          const pos = frame.order.indexOf(id);
          const comparing = frame.compare?.includes(id);
          return (
            <li
              key={id}
              className={`ja-bar ${comparing ? "is-compare" : ""} ${
                finished ? "is-done" : ""
              }`}
              style={{
                left: `calc(${pos * width}% + 4px)`,
                width: `calc(${width}% - 8px)`,
              }}
            >
              <b>{v}</b>
              <i style={{ height: `${12 + (Math.abs(v) / max) * 130}px` }} />
              <small>[{pos}]</small>
            </li>
          );
        })}
      </ol>
      <p className="ja-compare" aria-live="off">
        {choice === null
          ? t("Pick a way to sort and watch every comparison.")
          : frame.note ||
            (finished ? `[${result.join(", ")}]` : t("Comparing…"))}
      </p>
      <div className="ja-game-top">
        <p
          className={`ja-feedback ${
            finished ? (good ? "is-ok" : "is-bad") : ""
          }`}
          aria-live="polite"
        >
          {!finished
            ? " "
            : good
              ? t("✓ Exactly the order the task asked for.")
              : choice !== null && widget.choices[choice].cmp === null
                ? t(
                    'Without a comparator sort compares text: "100" comes before "9", like words in a dictionary.',
                  )
                : t("Sorted — but not in the order the task asks for.")}
        </p>
        {choice !== null && !finished && (
          <button
            type="button"
            className="js-ghost"
            onClick={() => setAt(frames.length - 1)}
          >
            <SkipForward size={13} aria-hidden="true" /> {t("Skip to the end")}
          </button>
        )}
      </div>
    </div>
  );
}

// --- Conveyor: filter → map → reduce ----------------------------------------

const fmt = (n: number) =>
  Number.isInteger(n)
    ? n.toLocaleString("en-US").replace(/,/g, " ")
    : n.toFixed(2);

type Stage = {
  kind: "filter" | "map" | "reduce";
  code: string;
  items: BeltItem[];
  kept?: { x: BeltItem; keep: boolean }[];
  steps?: number[];
};

/** Every stage's output, worked out up front; the animation reveals them. */
function beltStages(widget: Of<"belt">, picks: number[]): Stage[] {
  const out: Stage[] = [];
  let items: BeltItem[] = widget.items;
  widget.slots.forEach((slot, s) => {
    const option = slot.options[picks[s]];
    if (slot.kind === "filter") {
      const run = option.run as (x: BeltItem) => boolean;
      const kept = items.map((x) => ({ x, keep: run(x) }));
      items = kept.filter((k) => k.keep).map((k) => k.x);
      out.push({ kind: slot.kind, code: option.code, kept, items });
    } else if (slot.kind === "map") {
      const run = option.run as (x: BeltItem) => number;
      items = items.map((x) => ({ label: x.label, value: run(x) }));
      out.push({ kind: slot.kind, code: option.code, items });
    } else {
      const run = option.run as (acc: number, x: BeltItem) => number;
      const steps: number[] = [slot.init];
      for (const x of items) steps.push(run(steps[steps.length - 1], x));
      out.push({ kind: slot.kind, code: option.code, items, steps });
    }
  });
  return out;
}

export function Belt({
  widget,
  onSolved,
}: { widget: Of<"belt"> } & WidgetProps) {
  const { t } = useT();
  const [picks, setPicks] = useState<number[]>(widget.slots.map(() => 0));
  const [phase, setPhase] = useState(-1);

  const stages = useMemo(() => beltStages(widget, picks), [picks, widget]);

  const last = stages[stages.length - 1];
  const answer = last?.steps ? last.steps[last.steps.length - 1] : null;
  const finished = phase >= stages.length;
  const good =
    finished && answer !== null && Math.abs(answer - widget.target) < 0.005;

  useEffect(() => {
    if (phase < 0 || finished) return;
    const reduce = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const timer = window.setTimeout(
      () => setPhase((p) => (reduce ? stages.length : p + 1)),
      reduce ? 0 : 1100,
    );
    return () => window.clearTimeout(timer);
  }, [phase, finished, stages.length]);

  // Reported once when solved: onSolved is a new function every render.
  const solve = useEffectEvent(() => onSolved(true));
  useEffect(() => {
    if (good) solve();
  }, [good]);

  const code = `const natija = ${widget.name}\n${stages
    .map((s) => `  .${s.kind}(${s.code})`)
    .join("\n")};`;

  return (
    <div className="ja-game nl-card">
      <p className="ja-target">
        {t("Goal")}:{" "}
        <b>
          {fmt(widget.target)}
          {widget.unit ? ` ${widget.unit}` : ""}
        </b>
      </p>
      <div className="ja-slots">
        {widget.slots.map((slot, s) => (
          <div key={s} className="ja-slot">
            <label htmlFor={`belt-${s}`}>
              {s + 1}. .{slot.kind}(…)
            </label>
            <select
              id={`belt-${s}`}
              value={picks[s]}
              onChange={(e) => {
                const next = [...picks];
                next[s] = Number(e.target.value);
                setPicks(next);
                setPhase(-1);
              }}
            >
              {slot.options.map((o, i) => (
                <option key={o.code} value={i}>
                  {o.code}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>
      <pre className="ja-code-line" tabIndex={0}>
        {code}
      </pre>
      <div className="ja-game-top">
        <button
          type="button"
          className="nl-primary"
          onClick={() => setPhase(0)}
          disabled={phase >= 0 && !finished}
        >
          {finished ? (
            <RotateCcw size={14} aria-hidden="true" />
          ) : (
            <Play size={14} aria-hidden="true" />
          )}{" "}
          {finished ? t("Run again") : t("Start the conveyor")}
        </button>
      </div>
      <div
        className="ja-belt"
        aria-live="off"
        role="group"
        aria-label={t("The conveyor")}
        tabIndex={0}
      >
        <section className="ja-lane" aria-label={widget.name}>
          <p className="ja-lane-head">
            <b>{widget.name}</b> · {widget.items.length}
          </p>
          {widget.items.map((x, i) => (
            <div
              key={i}
              className="ja-item"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <span>{x.label}</span>
              <b>{fmt(x.value)}</b>
            </div>
          ))}
        </section>
        {stages.map((st, s) => (
          <section key={s} className="ja-lane" aria-label={`.${st.kind}`}>
            <p className="ja-lane-head">
              <b>.{st.kind}</b>
              {phase >= s && st.kind !== "reduce"
                ? ` · ${st.items.length}`
                : ""}
            </p>
            {phase >= s &&
              st.kind === "filter" &&
              st.kept &&
              st.kept!.map(({ x, keep }, i) => (
                <div
                  key={i}
                  className={`ja-item ${keep ? "" : "is-out"}`}
                  style={{ animationDelay: `${i * 110}ms` }}
                >
                  <span>{x.label}</span>
                  <b>{keep ? fmt(x.value) : "✕"}</b>
                </div>
              ))}
            {phase >= s &&
              st.kind === "map" &&
              st.items.map((x, i) => (
                <div
                  key={i}
                  className="ja-item"
                  style={{ animationDelay: `${i * 110}ms` }}
                >
                  <span>{x.label}</span>
                  <b>{fmt(x.value)}</b>
                </div>
              ))}
            {phase >= s && st.steps && (
              <div className="ja-acc">
                {st.steps.slice(1).map((v, i) => (
                  <span key={i} style={{ animationDelay: `${i * 140}ms` }}>
                    <small>+ {st.items[i].label}</small>
                    acc = {fmt(v)}
                  </span>
                ))}
                <span
                  className="ja-total"
                  style={{ animationDelay: `${st.steps.length * 140}ms` }}
                >
                  = {fmt(st.steps[st.steps.length - 1])}
                </span>
              </div>
            )}
          </section>
        ))}
      </div>
      <p
        className={`ja-feedback ${finished ? (good ? "is-ok" : "is-bad") : ""}`}
        aria-live="polite"
      >
        {!finished
          ? " "
          : good
            ? t("✓ The conveyor gives exactly the goal.")
            : t(
                "The result is {got}, not the goal. Change a stage and run again.",
                {
                  got: answer === null ? "—" : fmt(answer),
                },
              )}
      </p>
    </div>
  );
}
