"use client";

import { useMemo, useState } from "react";
import { Check, Circle, Dices, RotateCcw } from "lucide-react";
import { useT } from "../network-lab/use-t";
import type { WidgetProps } from "../anim-lab/AnimLab";
import type { PeWidget } from "@/lib/prompt-eng/types";
import {
  analyze,
  CHECKS,
  reshape,
  sample,
  tokenize,
  type Analysis,
} from "@/lib/prompt-eng/tools";

type Of<T extends PeWidget["type"]> = Extract<PeWidget, { type: T }>;

// --- Next-token sampler ------------------------------------------------------------

type Pick = { token: string; temperature: number; topP: number };

export function SamplerWidget({
  widget,
  onSolved,
}: { widget: Of<"sampler"> } & WidgetProps) {
  const { t } = useT();
  const [temperature, setTemperature] = useState(1);
  const [topP, setTopP] = useState(1);
  const [picks, setPicks] = useState<Pick[]>([]);
  const dist = useMemo(
    () => reshape(widget.candidates, temperature, topP),
    [widget.candidates, temperature, topP],
  );
  const last = picks[picks.length - 1];

  const done = (list: Pick[]) =>
    widget.experiments
      ? list.some((p) => p.temperature === 0) &&
        list.some((p) => p.temperature >= 1.5) &&
        list.some((p) => p.topP <= 0.8)
      : list.length >= 5;

  const pickToken = () => {
    const token = sample(dist, Math.random());
    const next = [...picks, { token, temperature, topP }];
    setPicks(next);
    if (done(next)) onSolved(true);
  };

  return (
    <div className="nl-card pe-sampler">
      <p className="pe-context">
        <span>{widget.context}</span>
        <span
          className={`pe-next ${last ? "is-picked" : ""}`}
          key={picks.length}
        >
          {last ? last.token : " …"}
        </span>
      </p>
      <ul className="pe-bars" aria-label={t("Next-token probabilities")}>
        {dist.map((c) => (
          <li
            key={c.token}
            className={`${c.p === 0 ? "is-cut" : ""} ${
              last?.token === c.token ? "is-last" : ""
            }`}
          >
            <span className="pe-bar-token">{c.token.trim()}</span>
            <span className="pe-bar-track">
              <span
                className="pe-bar-fill"
                style={{ width: `${Math.max(c.p * 100, c.p > 0 ? 1 : 0)}%` }}
              />
            </span>
            <span className="pe-bar-p">
              {(c.p * 100).toFixed(c.p < 0.1 ? 1 : 0)}%
            </span>
          </li>
        ))}
      </ul>
      <div className="pe-sliders">
        <label>
          <span>
            {t("Temperature")}: <b>{temperature.toFixed(1)}</b>
          </span>
          <input
            type="range"
            min={0}
            max={2}
            step={0.1}
            value={temperature}
            onChange={(e) => setTemperature(Number(e.target.value))}
          />
        </label>
        <label>
          <span>
            {t("Top-p")}: <b>{topP.toFixed(2)}</b>
          </span>
          <input
            type="range"
            min={0.1}
            max={1}
            step={0.05}
            value={topP}
            onChange={(e) => setTopP(Number(e.target.value))}
          />
        </label>
      </div>
      <div className="pe-row">
        <button type="button" className="nl-primary" onClick={pickToken}>
          <Dices size={15} aria-hidden="true" /> {t("Pick a token")}
        </button>
        <button
          type="button"
          className="pe-ghost"
          onClick={() => setPicks([])}
          disabled={!picks.length}
        >
          <RotateCcw size={14} aria-hidden="true" /> {t("Clear")}
        </button>
      </div>
      {picks.length > 0 && (
        <ol className="pe-picks" aria-label={t("Picked tokens")}>
          {picks.slice(-10).map((p, i) => (
            <li key={picks.length - 10 + i}>
              <b>{p.token.trim()}</b>
              <small>
                T={p.temperature.toFixed(1)} · p={p.topP.toFixed(2)}
              </small>
            </li>
          ))}
        </ol>
      )}
      {widget.experiments && (
        <ul className="bb-goals" aria-label={t("Experiments")}>
          {[
            [
              t("Pick at temperature 0"),
              picks.some((p) => p.temperature === 0),
            ],
            [
              t("Pick at temperature 1.5 or higher"),
              picks.some((p) => p.temperature >= 1.5),
            ],
            [
              t("Pick with top-p at 0.8 or lower"),
              picks.some((p) => p.topP <= 0.8),
            ],
          ].map(([label, met], i) => (
            <li key={i} className={met ? "met" : ""}>
              <span className="bb-goal-mark" aria-hidden="true">
                {met ? <Check size={13} /> : i + 1}
              </span>
              {label as string}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// --- Token viewer --------------------------------------------------------------------

export function TokensWidget({
  widget,
  onSolved,
}: { widget: Of<"tokens"> } & WidgetProps) {
  const { t, text } = useT();
  const [value, setValue] = useState(widget.samples[0]?.text ?? "");
  const [seen, setSeen] = useState<Set<number>>(new Set([0]));
  const tokens = useMemo(() => tokenize(value), [value]);
  const chars = value.length;
  const words = value.trim() ? value.trim().split(/\s+/).length : 0;

  const choose = (i: number) => {
    setValue(widget.samples[i].text);
    const next = new Set(seen).add(i);
    setSeen(next);
    if (next.size >= 2) onSolved(true);
  };

  return (
    <div className="nl-card pe-tokens">
      <div className="pe-row" role="group" aria-label={t("Samples")}>
        {widget.samples.map((s, i) => (
          <button
            key={i}
            type="button"
            className={`pe-chip ${value === s.text ? "is-on" : ""}`}
            onClick={() => choose(i)}
          >
            {text(s.label)}
          </button>
        ))}
      </div>
      <label className="pe-label" htmlFor="pe-token-text">
        {t("Text")}
      </label>
      <textarea
        id="pe-token-text"
        className="pe-textarea"
        rows={3}
        maxLength={1200}
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          if (seen.size >= 1 && e.target.value.length > 3) onSolved(true);
        }}
      />
      <div className="pe-token-view" aria-label={t("Tokens")}>
        {tokens.map((tok, i) => (
          <span key={`${i}-${tok}`} className={`pe-tok pe-tok-${i % 5}`}>
            {tok.replace(/ /g, "·")}
          </span>
        ))}
      </div>
      <dl className="pe-stats">
        <div>
          <dt>{t("Tokens")}</dt>
          <dd>{tokens.length}</dd>
        </div>
        <div>
          <dt>{t("Words")}</dt>
          <dd>{words}</dd>
        </div>
        <div>
          <dt>{t("Characters")}</dt>
          <dd>{chars}</dd>
        </div>
        <div>
          <dt>{t("Characters per token")}</dt>
          <dd>{tokens.length ? (chars / tokens.length).toFixed(1) : "—"}</dd>
        </div>
      </dl>
      <div className="pe-window">
        <span>{t("Share of a 4,000-token context window")}</span>
        <span className="pe-window-track">
          <span
            className="pe-window-fill"
            style={{ width: `${Math.min(100, (tokens.length / 4000) * 100)}%` }}
          />
        </span>
        <small>
          {tokens.length} / 4000 · {((tokens.length / 4000) * 100).toFixed(1)}%
        </small>
      </div>
      <p className="al-muted">
        {t(
          "A teaching approximation: every model’s tokenizer splits text a little differently.",
        )}
      </p>
    </div>
  );
}

// --- Prompt analyzer -------------------------------------------------------------------

export function AnalyzerPanel({
  analysis,
  need = [],
}: {
  analysis: Analysis;
  need?: string[];
}) {
  const { t, text } = useT();
  const pct = analysis.score / analysis.max;
  return (
    <div className="pe-analysis">
      <div
        className="pe-score"
        style={{ "--pct": `${pct * 360}deg` } as React.CSSProperties}
        aria-label={t("Score {score} of {max}", {
          score: analysis.score,
          max: analysis.max,
        })}
      >
        <b>{analysis.score}</b>
        <small>/ {analysis.max}</small>
      </div>
      <ul className="pe-checks">
        {CHECKS.map((c) => {
          const ok = analysis.passed.includes(c.id);
          const required = need.includes(c.id);
          return (
            <li key={c.id} className={ok ? "is-ok" : required ? "is-need" : ""}>
              <span className="pe-check-mark" aria-hidden="true">
                {ok ? <Check size={13} /> : <Circle size={11} />}
              </span>
              <span>
                <b>{text(c.label)}</b>
                {required && !ok && <em> · {t("required")}</em>}
                {!ok && <small>{text(c.tip)}</small>}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function AnalyzeWidget({
  widget,
  onSolved,
}: { widget: Of<"analyze"> } & WidgetProps) {
  const { t } = useT();
  const [prompt, setPrompt] = useState(widget.start);
  const analysis = useMemo(() => analyze(prompt), [prompt]);
  const met =
    analysis.score >= widget.minScore &&
    widget.need.every((id) => analysis.passed.includes(id));
  return (
    <div className="nl-card pe-analyze">
      <label className="pe-label" htmlFor="pe-prompt">
        {t("Your prompt")}
      </label>
      <textarea
        id="pe-prompt"
        className="pe-textarea"
        rows={8}
        maxLength={4000}
        value={prompt}
        onChange={(e) => {
          setPrompt(e.target.value);
          const a = analyze(e.target.value);
          if (
            a.score >= widget.minScore &&
            widget.need.every((id) => a.passed.includes(id))
          )
            onSolved(true);
        }}
      />
      <p className={`pe-target ${met ? "is-met" : ""}`}>
        {met
          ? t("Target reached: {score} points with every required part.", {
              score: analysis.score,
            })
          : t(
              "Target: at least {min} points, with the parts marked required.",
              {
                min: widget.minScore,
              },
            )}{" "}
        <span className="al-muted">
          · {t("{n} words", { n: analysis.words })}
        </span>
      </p>
      <AnalyzerPanel analysis={analysis} need={widget.need} />
    </div>
  );
}

// --- Which prompt is better ------------------------------------------------------------

export function CompareWidget({
  widget,
  onSolved,
}: { widget: Of<"compare"> } & WidgetProps) {
  const { t, text } = useT();
  const [round, setRound] = useState(0);
  const [choice, setChoice] = useState<"a" | "b" | null>(null);
  const [solved, setSolved] = useState<boolean[]>([]);
  const r = widget.rounds[round];
  const right = choice === r.better;

  const choose = (side: "a" | "b") => {
    setChoice(side);
    if (side === r.better) {
      const next = [...solved];
      next[round] = true;
      setSolved(next);
      if (widget.rounds.every((_, i) => next[i])) onSolved(true);
    }
  };

  return (
    <div className="nl-card pe-compare">
      <div className="pe-row pe-compare-head">
        <span className="eyebrow">
          {t("Round {n} of {total}", {
            n: round + 1,
            total: widget.rounds.length,
          })}
        </span>
        <span className="al-muted">
          {solved.filter(Boolean).length}/{widget.rounds.length} ✓
        </span>
      </div>
      <p className="pe-goal">
        <b>{t("Goal:")}</b> {text(r.goal)}
      </p>
      <div className="pe-cards">
        {(["a", "b"] as const).map((side) => (
          <article
            key={side}
            className={`pe-card ${
              choice ? (side === r.better ? "is-better" : "is-worse") : ""
            }`}
          >
            <h4>
              {t("Prompt {x}", { x: side.toUpperCase() })}
              {choice && side === r.better && (
                <span className="pe-badge">{t("better")}</span>
              )}
            </h4>
            <pre className="pe-prompt-text" tabIndex={0}>
              {r[side].prompt}
            </pre>
            {choice ? (
              <div className="pe-output">
                <span className="pe-output-label">{t("Model’s answer")}</span>
                <p>{r[side].output}</p>
              </div>
            ) : (
              <button
                type="button"
                className="nl-primary"
                onClick={() => choose(side)}
              >
                {t("Prompt {x} is better", { x: side.toUpperCase() })}
              </button>
            )}
          </article>
        ))}
      </div>
      {choice && (
        <div
          className={`pe-verdict ${right ? "is-right" : "is-wrong"}`}
          role="status"
        >
          <b>{right ? t("Right!") : t("Not quite.")}</b> {text(r.explain)}
          <div className="pe-row">
            {!right && (
              <button
                type="button"
                className="pe-ghost"
                onClick={() => setChoice(null)}
              >
                <RotateCcw size={14} aria-hidden="true" /> {t("Try again")}
              </button>
            )}
            {right && round < widget.rounds.length - 1 && (
              <button
                type="button"
                className="nl-primary"
                onClick={() => {
                  setRound(round + 1);
                  setChoice(null);
                }}
              >
                {t("Next round")}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// --- An eval: two prompt versions over a test set --------------------------------

export function EvalWidget({
  widget,
  onSolved,
}: { widget: Of<"eval"> } & WidgetProps) {
  const { t, text } = useT();
  const [ran, setRan] = useState(false);
  const [choice, setChoice] = useState<number | null>(null);
  const scores = widget.versions.map(
    (_, v) => widget.cases.filter((c) => c.results[v]).length,
  );
  const right = choice === widget.ship;

  return (
    <div className="nl-card pe-eval">
      <p className="pe-goal">{text(widget.task)}</p>
      <div className="pe-cards">
        {widget.versions.map((v, i) => (
          <article key={v.name} className="pe-card">
            <h4>
              {t("Prompt {x}", { x: v.name })}
              {ran && (
                <span className="pe-badge">
                  {scores[i]}/{widget.cases.length} ·{" "}
                  {Math.round((scores[i] / widget.cases.length) * 100)}%
                </span>
              )}
            </h4>
            <pre className="pe-prompt-text" tabIndex={0}>
              {v.prompt}
            </pre>
          </article>
        ))}
      </div>
      <div className="pe-eval-scroll" tabIndex={0}>
        <table className="pe-eval-table">
          <thead>
            <tr>
              <th scope="col">{t("Test case")}</th>
              <th scope="col">{t("Pass if")}</th>
              {widget.versions.map((v) => (
                <th scope="col" key={v.name}>
                  {v.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {widget.cases.map((c, i) => (
              <tr key={i}>
                <td>
                  {text(c.input)}
                  {ran && c.note && (
                    <small className="pe-eval-note">{text(c.note)}</small>
                  )}
                </td>
                <td>{text(c.criterion)}</td>
                {widget.versions.map((v, vi) => (
                  <td
                    key={v.name}
                    className={
                      ran ? (c.results[vi] ? "is-pass" : "is-fail") : ""
                    }
                  >
                    {ran ? (c.results[vi] ? t("pass") : t("fail")) : "…"}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!ran ? (
        <button
          type="button"
          className="nl-primary"
          onClick={() => setRan(true)}
        >
          {t("Run the eval")}
        </button>
      ) : (
        <div className="pe-row">
          {widget.versions.map((v, i) => (
            <button
              key={v.name}
              type="button"
              className={choice === i ? "nl-primary" : "pe-ghost"}
              onClick={() => {
                setChoice(i);
                if (i === widget.ship) onSolved(true);
              }}
            >
              {t("Ship {x}", { x: v.name })}
            </button>
          ))}
        </div>
      )}
      {choice !== null && (
        <div
          className={`pe-verdict ${right ? "is-right" : "is-wrong"}`}
          role="status"
        >
          <b>{right ? t("Right!") : t("Not quite.")}</b>{" "}
          {right
            ? t(
                "It passes more cases, including the risky ones. Its failure is a known case to fix in the next version — then rerun the whole eval.",
              )
            : t(
                "Compare the totals and look at which cases failed: a version that follows injected orders or invents categories is not safe to ship.",
              )}
        </div>
      )}
    </div>
  );
}
