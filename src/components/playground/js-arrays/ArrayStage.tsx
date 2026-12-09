"use client";
import "./js-arrays.css";

import { useT } from "../network-lab/use-t";
import type { ArrOp, ArrView, Cell, Step } from "@/lib/js-basics/interp";

// The arrays lab's stage: every array in memory drawn as a row of numbered
// boxes. What the step did is animated on the row — a box read lights up,
// a written one flashes, push slides a box in from the right, pop drops the
// last one out, a callback's pointer walks along the items, sort shuffles.

const VERB: Partial<Record<ArrOp["kind"], string>> = {
  push: "push",
  pop: "pop",
  shift: "shift",
  unshift: "unshift",
  splice: "splice",
  sort: "sort",
  reverse: "reverse",
  fill: "fill",
  length: "length =",
};

function CellBox({ cell, inner }: { cell: Cell; inner?: Map<number, string> }) {
  if (typeof cell === "string")
    return <span className="ja-val">{cell === "undefined" ? "·" : cell}</span>;
  return (
    <span className="ja-inner" aria-label={`[${cell.join(", ")}]`}>
      {cell.length === 0 ? (
        <span className="ja-inner-empty">[ ]</span>
      ) : (
        cell.map((v, i) => (
          <span key={i} className={`ja-inner-cell ${inner?.get(i) ?? ""}`}>
            {v}
            <small>{i}</small>
          </span>
        ))
      )}
    </span>
  );
}

function Row({
  view,
  ops,
  stamp,
}: {
  view: ArrView;
  ops: ArrOp[];
  stamp: number;
}) {
  const { t } = useT();
  const cls = new Map<number, string[]>();
  const add = (i: number, c: string) => cls.set(i, [...(cls.get(i) ?? []), c]);
  // Boxes inside a row of a 2D array: outer index → inner index → class.
  const inner = new Map<number, Map<number, string>>();
  let pointer: { index: number; method: string } | null = null;
  const leaving: { side: "start" | "end" | "mid"; value: string }[] = [];
  let shuffle = false;
  for (const op of ops) {
    const i = op.index ?? 0;
    if (op.inner !== undefined) {
      const row = inner.get(i) ?? new Map<number, string>();
      row.set(op.inner, `is-${op.kind}`);
      inner.set(i, row);
      add(i, "is-row");
      continue;
    }
    switch (op.kind) {
      case "read":
        add(i, "is-read");
        break;
      case "write":
        add(i, "is-write");
        break;
      case "push":
        for (let k = 0; k < (op.count ?? 1); k++) add(i + k, "is-enter-end");
        break;
      case "unshift":
        for (let k = 0; k < (op.count ?? 1); k++) add(k, "is-enter-start");
        break;
      case "pop":
        leaving.push({ side: "end", value: op.value ?? "" });
        break;
      case "shift":
        leaving.push({ side: "start", value: op.value ?? "" });
        break;
      case "splice":
        for (let k = 0; k < (op.added ?? 0); k++) add(i + k, "is-enter-mid");
        if (op.count) leaving.push({ side: "mid", value: op.value ?? "" });
        break;
      case "fill":
        for (let k = 0; k < (op.count ?? 0); k++) add(i + k, "is-write");
        break;
      case "sort":
      case "reverse":
        shuffle = true;
        break;
      case "visit":
        pointer = { index: i, method: op.method ?? "" };
        add(i, "is-visit");
        break;
    }
  }
  const verbs = [
    ...new Set(ops.flatMap((op) => (VERB[op.kind] ? [VERB[op.kind]!] : []))),
  ];
  const names = view.names.length ? view.names : ["…"];
  return (
    <div className={`ja-row ${shuffle ? "is-shuffle" : ""}`}>
      <div className="ja-row-head">
        <span className="ja-names">
          {names.map((n, i) => (
            <code key={n}>
              {i > 0 && <span className="ja-eq"> = </span>}
              {n}
            </code>
          ))}
        </span>
        {names.length > 1 && (
          <span
            className="ja-ref"
            title={t("Several names point at the same array in memory.")}
          >
            {t("one array, {n} names", { n: names.length })}
          </span>
        )}
        <span className="ja-len">length: {view.items.length}</span>
        {verbs.map((v) => (
          <span key={`${v}-${stamp}`} className="ja-verb">
            .{v}()
          </span>
        ))}
      </div>
      <div
        className="ja-track"
        role="group"
        aria-label={names.join(" = ")}
        tabIndex={0}
      >
        {leaving
          .filter((l) => l.side === "start")
          .map((l, k) => (
            <span key={`ls${stamp}-${k}`} className="ja-leave ja-leave-start">
              {l.value}
            </span>
          ))}
        {view.items.length === 0 && leaving.length === 0 && (
          <span className="ja-empty">[ ] {t("empty")}</span>
        )}
        <ol className="ja-cells">
          {view.items.map((cell, i) => {
            const c = cls.get(i) ?? [];
            const animated = c.length > 0 || shuffle;
            return (
              <li
                // A new key replays the animation on the step that caused it.
                key={animated ? `${stamp}-${i}` : `s-${i}`}
                className={`ja-cell ${c.join(" ")} ${
                  Array.isArray(cell) ? "is-nested" : ""
                }`}
                style={shuffle ? { animationDelay: `${i * 40}ms` } : undefined}
              >
                {pointer?.index === i && (
                  <span className="ja-pointer" aria-hidden="true">
                    {pointer.method}
                  </span>
                )}
                <CellBox cell={cell} inner={inner.get(i)} />
                <span className="ja-idx">{i}</span>
              </li>
            );
          })}
        </ol>
        {leaving
          .filter((l) => l.side !== "start")
          .map((l, k) => (
            <span
              key={`le${stamp}-${k}`}
              className={`ja-leave ${l.side === "mid" ? "ja-leave-mid" : ""}`}
            >
              {l.side === "mid" ? `✂ ${l.value}` : l.value}
            </span>
          ))}
      </div>
    </div>
  );
}

/** Every array of the current step, with its animation. */
export function ArrayStage({ step, stamp }: { step?: Step; stamp: number }) {
  const { t } = useT();
  const arrays = step?.arrays ?? [];
  const ops = step?.ops ?? [];
  return (
    <section className="ja-stage" aria-label={t("Arrays in memory")}>
      <div className="js-pane-head">
        <span>{t("Arrays in memory")}</span>
        <span className="ja-legend" aria-hidden="true">
          <i className="is-read" /> {t("read")}
          <i className="is-write" /> {t("written")}
          <i className="is-enter-end" /> {t("added")}
          <i className="is-visit" /> {t("callback")}
        </span>
      </div>
      <div className="ja-rows">
        {arrays.length === 0 ? (
          <p className="bb-dim">
            {t("Arrays appear here as rows of numbered boxes.")}
          </p>
        ) : (
          arrays.map((view) => (
            <Row
              key={view.id}
              view={view}
              ops={ops.filter((op) => op.id === view.id)}
              stamp={stamp}
            />
          ))
        )}
      </div>
    </section>
  );
}
