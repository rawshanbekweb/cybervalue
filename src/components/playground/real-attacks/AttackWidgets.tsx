"use client";

import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Cctv,
  Check,
  Cloud,
  Database,
  Factory,
  Globe,
  KeyRound,
  Laptop,
  Mail,
  Package,
  RotateCcw,
  Scissors,
  Search,
  Server,
  Skull,
  Smartphone,
  Users,
  X,
} from "lucide-react";
import { useT } from "../network-lab/use-t";
import {
  huntSolved,
  shuffledOrder,
  type ChainLink,
  type MapNode,
  type NodeKind,
  type Stage,
  type Text,
} from "@/lib/real-attacks/types";

type Solved = (solved: boolean) => void;

const ICONS: Record<NodeKind, typeof Server> = {
  attacker: Skull,
  server: Server,
  laptop: Laptop,
  camera: Cctv,
  database: Database,
  cloud: Cloud,
  dns: Globe,
  mail: Mail,
  phone: Smartphone,
  build: Package,
  factory: Factory,
  users: Users,
  key: KeyRound,
};

/**
 * A documented attack replayed on a map of the victim's machines: at every
 * step the student picks what the attacker did next, the map turns red as
 * machines fall and the attacker's console fills in. Replaying every step
 * solves the widget.
 */
export function ChainWidget({
  nodes,
  start,
  stages,
  impact,
  onSolved,
}: {
  nodes: MapNode[];
  start: string[];
  stages: Stage[];
  impact: Text;
  onSolved: Solved;
}) {
  const { t, text } = useT();
  const [at, setAt] = useState(0);
  const [wrong, setWrong] = useState<number[]>([]);
  const [right, setRight] = useState<number | null>(null);
  const done = at >= stages.length;
  const passed = stages.slice(0, right === null ? at : at + 1);
  const held = new Set([...start, ...passed.flatMap((s) => s.hit)]);
  const paths = passed.flatMap((s) => (s.path ? [s.path] : []));
  const where = (id: string) => nodes.find((n) => n.id === id)!;
  const stage = stages[at];

  const choose = (i: number) => {
    if (right !== null) return;
    if (stage.moves[i].ok) {
      setRight(i);
      if (at === stages.length - 1) onSolved(true);
    } else if (!wrong.includes(i)) setWrong([...wrong, i]);
  };
  const next = () => {
    setAt(at + 1);
    setRight(null);
    setWrong([]);
  };
  const restart = () => {
    setAt(0);
    setRight(null);
    setWrong([]);
  };

  return (
    <div className="nl-card ra-chain">
      <div
        className="ra-map"
        role="img"
        aria-label={t("Attack map: {held} of {total} machines held", {
          held: nodes.filter((n) => held.has(n.id)).length,
          total: nodes.length,
        })}
      >
        <svg
          className="ra-paths"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {paths.map(([from, to], i) => {
            const a = where(from);
            const b = where(to);
            return (
              <line
                key={`${from}-${to}-${i}`}
                className={
                  i === paths.length - 1 ? "ra-path ra-new" : "ra-path"
                }
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                pathLength={1}
              />
            );
          })}
        </svg>
        {nodes.map((node) => {
          const Icon = ICONS[node.kind];
          const owned = held.has(node.id);
          return (
            <span
              key={node.id}
              className={`ra-node${owned ? " ra-owned" : ""}${node.kind === "attacker" ? " ra-attacker" : ""}`}
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
            >
              <span className="ra-node-icon">
                <Icon size={20} aria-hidden="true" />
              </span>
              <span className="ra-node-label">{text(node.label)}</span>
            </span>
          );
        })}
      </div>

      {!done ? (
        <section className="ra-stage" aria-live="polite">
          <span className="eyebrow">
            {t("Step {n} of {total}", { n: at + 1, total: stages.length })} ·{" "}
            {text(stage.tactic)}
          </span>
          <p className="ra-situation">{text(stage.situation)}</p>
          <p className="ra-ask">{t("What did the attacker do next?")}</p>
          <div className="ra-moves">
            {stage.moves.map((move, i) => (
              <button
                key={i}
                type="button"
                className={`ra-move${wrong.includes(i) ? " ra-wrong" : ""}${right === i ? " ra-right" : ""}`}
                disabled={wrong.includes(i) || (right !== null && right !== i)}
                onClick={() => choose(i)}
              >
                {right === i ? (
                  <Check size={15} aria-hidden="true" />
                ) : wrong.includes(i) ? (
                  <X size={15} aria-hidden="true" />
                ) : null}
                <span>{text(move.text)}</span>
              </button>
            ))}
          </div>
          {wrong.length > 0 && right === null && (
            <p className="nl-fail al-appear">
              {text(stage.moves[wrong[wrong.length - 1]].why)}
            </p>
          )}
          {right !== null && (
            <>
              <p className="nl-pass al-appear">
                {text(stage.moves[right].why)}
              </p>
              {at < stages.length - 1 ? (
                <button type="button" className="nl-primary" onClick={next}>
                  {t("Next step")} <ArrowRight size={15} aria-hidden="true" />
                </button>
              ) : (
                <button type="button" className="nl-primary" onClick={next}>
                  {t("See the outcome")}{" "}
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              )}
            </>
          )}
        </section>
      ) : (
        <section className="ra-impact al-appear" aria-live="polite">
          <span className="eyebrow">{t("WHAT REALLY HAPPENED")}</span>
          <p>{text(impact)}</p>
          <button type="button" className="nl-ghost" onClick={restart}>
            <RotateCcw size={15} aria-hidden="true" /> {t("Replay")}
          </button>
        </section>
      )}

      <div className="ra-console" aria-label={t("Attacker console")}>
        <span className="ra-console-title">{t("Attacker console")}</span>
        {passed.length === 0 && (
          <span className="ra-muted">{t("(empty — nothing done yet)")}</span>
        )}
        {passed.map((s, i) => (
          <code key={i} className="al-appear">
            <span aria-hidden="true">$ </span>
            {s.log}
          </code>
        ))}
      </div>
    </div>
  );
}

/**
 * A real-looking log of the incident: flag exactly the lines that show the
 * attack. Finding all of them, and nothing else, solves the widget.
 */
export function LogHuntWidget({
  source,
  lines,
  bad,
  why,
  onSolved,
}: {
  source: string;
  lines: string[];
  bad: number[];
  why: Text;
  onSolved: Solved;
}) {
  const { t, text } = useT();
  const [flagged, setFlagged] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const solved = huntSolved(flagged, bad);
  const toggle = (i: number) => {
    const next = flagged.includes(i)
      ? flagged.filter((x) => x !== i)
      : [...flagged, i];
    setFlagged(next);
    setChecked(false);
    onSolved(huntSolved(next, bad));
  };
  const found = flagged.filter((i) => bad.includes(i)).length;
  const extra = flagged.length - found;
  return (
    <div className="nl-card ra-hunt">
      <div className="ra-hunt-head">
        <Search size={16} aria-hidden="true" />
        <code>{source}</code>
        <span className="ra-muted">
          {t("Flagged: {n}", { n: flagged.length })}
        </span>
      </div>
      <ol className="ra-log">
        {lines.map((line, i) => {
          const on = flagged.includes(i);
          const mark =
            checked && on ? (bad.includes(i) ? " ra-hit" : " ra-miss") : "";
          return (
            <li key={i}>
              <button
                type="button"
                aria-pressed={on}
                className={`ra-line${on ? " ra-flagged" : ""}${mark}`}
                onClick={() => toggle(i)}
              >
                <span className="ra-ln" aria-hidden="true">
                  {i + 1}
                </span>
                <code>{line}</code>
              </button>
            </li>
          );
        })}
      </ol>
      <div className="nl-task-actions">
        <button
          type="button"
          className="nl-primary"
          onClick={() => setChecked(true)}
        >
          <Search size={15} aria-hidden="true" /> {t("Check my findings")}
        </button>
      </div>
      <div aria-live="polite">
        {checked && solved && (
          <div className="nl-pass al-appear">
            <p>
              {t("All {n} attack lines found, no false alarms.", {
                n: bad.length,
              })}
            </p>
            <p>{text(why)}</p>
          </div>
        )}
        {checked && !solved && (
          <p className="nl-fail al-appear">
            {t(
              "Found {found} of {total} attack lines; {extra} flagged lines are normal activity.",
              { found, total: bad.length, extra },
            )}
          </p>
        )}
      </div>
    </div>
  );
}

/**
 * The real attack's chain, link by link: pick the control that would have
 * cut each link. Cutting every link solves the widget.
 */
export function BreakerWidget({
  links,
  onSolved,
}: {
  links: ChainLink[];
  onSolved: Solved;
}) {
  const { t, text } = useT();
  const [picks, setPicks] = useState<(number | null)[]>(links.map(() => null));
  const choose = (link: number, option: number) => {
    const next = picks.map((p, i) => (i === link ? option : p));
    setPicks(next);
    onSolved(next.every((p, i) => p === links[i].answer));
  };
  const cut = picks.filter((p, i) => p === links[i].answer).length;
  return (
    <div className="nl-card ra-breaker">
      <p className="ra-muted">
        {t("Links cut: {n} of {total}", { n: cut, total: links.length })}
      </p>
      <ol className="ra-links">
        {links.map((link, i) => {
          const pick = picks[i];
          const ok = pick === link.answer;
          return (
            <li key={i} className={`ra-link${ok ? " ra-cut" : ""}`}>
              <fieldset>
                <legend>
                  <span className="ra-link-n">{i + 1}</span>
                  {text(link.step)}
                  {ok && (
                    <span className="ra-cut-mark">
                      <Scissors size={14} aria-hidden="true" /> {t("cut")}
                    </span>
                  )}
                </legend>
                <div className="ra-options">
                  {link.options.map((option, j) => (
                    <label
                      key={j}
                      className={`ra-option${pick === j ? (ok ? " ra-right" : " ra-wrong") : ""}`}
                    >
                      <input
                        type="radio"
                        name={`ra-link-${i}`}
                        checked={pick === j}
                        onChange={() => choose(i, j)}
                      />
                      {text(option)}
                    </label>
                  ))}
                </div>
                {pick !== null && (
                  <p className={`al-appear ${ok ? "nl-pass" : "nl-fail"}`}>
                    {ok
                      ? text(link.why)
                      : t(
                          "This control would not stop this link. Try another.",
                        )}
                  </p>
                )}
              </fieldset>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/**
 * The incident's events, shuffled: put them back in the order they happened.
 * Dates show once the order is right, which solves the widget.
 */
export function TimelineWidget({
  events,
  onSolved,
}: {
  events: { when: Text; what: Text }[];
  onSolved: Solved;
}) {
  const { t, text } = useT();
  const [order, setOrder] = useState(() => shuffledOrder(events.length));
  const [checked, setChecked] = useState(false);
  const solved = order.every((e, i) => e === i);
  const move = (from: number, to: number) => {
    const next = [...order];
    [next[from], next[to]] = [next[to], next[from]];
    setOrder(next);
    setChecked(false);
    onSolved(next.every((e, i) => e === i));
  };
  return (
    <div className="nl-card ra-timeline">
      <ol className="ra-events">
        {order.map((e, at) => {
          const mark = checked ? (e === at ? " ra-hit" : " ra-miss") : "";
          return (
            <li key={e} className={`ra-event${mark}`}>
              <span className="ra-when">
                {solved ? text(events[e].when) : `${at + 1}.`}
              </span>
              <span className="ra-what">{text(events[e].what)}</span>
              <span className="ra-tools">
                <button
                  type="button"
                  aria-label={t("Move up")}
                  disabled={at === 0}
                  onClick={() => move(at, at - 1)}
                >
                  <ArrowUp size={14} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label={t("Move down")}
                  disabled={at === order.length - 1}
                  onClick={() => move(at, at + 1)}
                >
                  <ArrowDown size={14} aria-hidden="true" />
                </button>
              </span>
            </li>
          );
        })}
      </ol>
      <div className="nl-task-actions">
        <button
          type="button"
          className="nl-primary"
          onClick={() => setChecked(true)}
        >
          <Check size={15} aria-hidden="true" /> {t("Check the order")}
        </button>
      </div>
      <div aria-live="polite">
        {checked && solved && (
          <p className="nl-pass al-appear">
            {t("That is how it happened. The dates are now shown.")}
          </p>
        )}
        {checked && !solved && (
          <p className="nl-fail al-appear">
            {t("{n} events are in the right place. Red ones need to move.", {
              n: order.filter((e, i) => e === i).length,
            })}
          </p>
        )}
      </div>
    </div>
  );
}
