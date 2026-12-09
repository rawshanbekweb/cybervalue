"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  Pause,
  Pencil,
  Play,
  RotateCcw,
  SkipBack,
} from "lucide-react";
import { useT } from "../network-lab/use-t";
import {
  AnimLab,
  CommonWidgetView,
  type WidgetProps,
} from "../anim-lab/AnimLab";
import {
  LESSONS,
  PROGRESS_KEY,
  type Goal,
  type Widget,
} from "@/lib/js-basics/curriculum";
import { runJs, type RunResult, type Step } from "@/lib/js-basics/interp";
import { ArrayStage } from "../js-arrays/ArrayStage";
import "../bash-basics/bash-basics.css";
import "./js-basics.css";

// Academy · JavaScript basics and functions: code that runs in a small
// interpreter and plays back step by step — memory, call stack, console.
export function JsBasics() {
  const { t } = useT();
  return (
    <AnimLab
      lessons={LESSONS}
      progressKey={PROGRESS_KEY}
      checkpoints={["js-1"]}
      eyebrow={t("PROGRAMMING · ANIMATED")}
      title={t("JavaScript basics and functions.")}
      subtitle={t("Watch your code run, one step at a time.")}
      description={t(
        "Variables, types, operators, conditions and loops, then functions: parameters, return, scope, arrow functions, callbacks and recursion. Every run plays back slowly, so you see values land in memory and frames pile up on the call stack.",
      )}
      badge={t("JAVASCRIPT / FUNCTIONS")}
      icon={<Code2 size={22} />}
      renderWidget={(widget: Widget, props) =>
        widget.type === "js" ? (
          <JsWidget key={widget.start} widget={widget} {...props} />
        ) : (
          <CommonWidgetView widget={widget} {...props} />
        )
      }
    />
  );
}

const KEYWORDS =
  /^(const|let|var|function|return|if|else|for|while|do|break|continue|true|false|null|undefined|typeof|of|in|new)$/;

/** A tiny highlighter for the read-only code view. */
function highlight(line: string) {
  const out: { text: string; cls: string }[] = [];
  const re =
    /(\/\/.*$)|("(?:[^"\\]|\\.)*"?|'(?:[^'\\]|\\.)*'?|`(?:[^`\\]|\\.)*`?)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_$][\w$]*)|(\s+)|([^\sA-Za-z_$\d"'`/]+|\/)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(line))) {
    const [text, comment, str, number, word] = m;
    out.push({
      text,
      cls: comment
        ? "js-c"
        : str
          ? "js-s"
          : number
            ? "js-n"
            : word && KEYWORDS.test(word)
              ? "js-k"
              : word && line[re.lastIndex] === "("
                ? "js-f"
                : "",
    });
  }
  return out;
}

function Goals({ goals, run }: { goals: Goal[]; run: RunResult | null }) {
  const { t, text } = useT();
  // Some goals run hidden tests against the code: check once per run.
  const metAll = useMemo(
    () => goals.map((goal) => !!run && goal.check(run)),
    [goals, run],
  );
  return (
    <ul className="bb-goals" aria-label={t("Goals")}>
      {goals.map((goal, i) => {
        const met = metAll[i];
        return (
          <li key={i} className={met ? "met" : ""}>
            <span className="bb-goal-mark" aria-hidden="true">
              {met ? <Check size={13} /> : i + 1}
            </span>
            {text(goal.label)}
            <span className="visually-hidden">
              {met ? t("done") : t("not yet")}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

/** What the current step did, in words. */
function StepNote({ step }: { step: Step | undefined }) {
  const { t } = useT();
  if (!step) return <p className="js-note">{t("Press Run to start.")}</p>;
  const line = { line: step.line };
  switch (step.event) {
    case "call":
      return (
        <p className="js-note js-note-call">
          {t("Call: {call} — a new frame goes on the stack.", {
            call: step.detail ?? "",
          })}
        </p>
      );
    case "return":
      return (
        <p className="js-note js-note-return">
          {t("Return: {value} — the frame comes off the stack.", {
            value: step.detail ?? "",
          })}
        </p>
      );
    case "test":
      return (
        <p className="js-note">
          {t("Line {line}: the condition is {value}.", {
            ...line,
            value: step.detail ?? "",
          })}
        </p>
      );
    case "error":
      return <p className="js-note js-note-error">{step.detail}</p>;
    default:
      return (
        <p className="js-note">
          {step.detail === "end"
            ? t("The program has finished.")
            : t("Line {line} ran.", line)}
        </p>
      );
  }
}

export function JsWidget({
  widget,
  onSolved,
}: {
  widget: Extract<Widget, { type: "js" }> & { stage?: boolean };
} & WidgetProps) {
  const { t } = useT();
  const [code, setCode] = useState(widget.start);
  const [run, setRun] = useState<RunResult | null>(null);
  const [at, setAt] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [editing, setEditing] = useState(true);
  const consoleRef = useRef<HTMLDivElement>(null);

  const steps = run?.steps ?? [];
  const step: Step | undefined = steps[at];
  const prev: Step | undefined = steps[at - 1];

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      if (at >= steps.length - 1) setPlaying(false);
      else setAt(at + 1);
    }, 650);
    return () => window.clearTimeout(timer);
  }, [playing, at, steps.length]);

  useEffect(() => {
    consoleRef.current?.scrollTo({ top: consoleRef.current.scrollHeight });
  }, [at, run]);

  const start = () => {
    const result = runJs(code, { arrays: !!widget.stage });
    setRun(result);
    setEditing(false);
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !result.steps.length) {
      setAt(Math.max(0, result.steps.length - 1));
      setPlaying(false);
    } else {
      setAt(0);
      setPlaying(true);
    }
    if (widget.goals.every((g) => g.check(result))) onSolved(true);
  };

  // Values that changed on this step flash in the memory panel.
  const changed = useMemo(() => {
    const before = new Map<string, string>();
    for (const f of prev?.frames ?? [])
      for (const v of f.vars) before.set(`${f.id}:${v.name}`, v.value);
    return (frameId: number, name: string, value: string) =>
      before.get(`${frameId}:${name}`) !== value;
  }, [prev]);

  const lines = code.replace(/\n$/, "").split("\n");
  const done = !!run && at === steps.length - 1;
  const output = step?.output ?? [];
  const frames = [...(step?.frames ?? [])].reverse();

  return (
    <div className="nl-card js-lab">
      <div className="js-grid">
        <section className="js-code-pane" aria-label={t("Code")}>
          <div className="js-pane-head">
            <span>main.js</span>
            {editing ? (
              <button
                type="button"
                className="js-ghost"
                onClick={() => {
                  setCode(widget.start);
                  setRun(null);
                }}
              >
                <RotateCcw size={13} aria-hidden="true" /> {t("Starting code")}
              </button>
            ) : (
              <button
                type="button"
                className="js-ghost"
                onClick={() => {
                  setEditing(true);
                  setPlaying(false);
                }}
              >
                <Pencil size={13} aria-hidden="true" /> {t("Edit")}
              </button>
            )}
          </div>
          {editing ? (
            <div className="js-editor">
              <div className="js-gutter" aria-hidden="true">
                {lines.map((_, i) => (
                  <span key={i}>{i + 1}</span>
                ))}
              </div>
              <textarea
                id="js-code"
                aria-label={t("JavaScript code")}
                value={code}
                spellCheck={false}
                autoCapitalize="off"
                autoCorrect="off"
                autoComplete="off"
                maxLength={4000}
                rows={Math.max(8, lines.length + 1)}
                onChange={(e) => setCode(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Tab") {
                    e.preventDefault();
                    const el = e.currentTarget;
                    const s = el.selectionStart;
                    const next = `${code.slice(0, s)}  ${code.slice(el.selectionEnd)}`;
                    setCode(next);
                    requestAnimationFrame(() =>
                      el.setSelectionRange(s + 2, s + 2),
                    );
                  }
                  if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
                    e.preventDefault();
                    start();
                  }
                }}
              />
            </div>
          ) : (
            <ol
              className="js-view"
              aria-label={t("Code being run")}
              tabIndex={0}
            >
              {lines.map((text, i) => {
                const current = step?.line === i + 1;
                return (
                  <li
                    key={i}
                    className={`${current ? "is-current" : ""} ${
                      current && step?.event === "error" ? "is-error" : ""
                    }`}
                    aria-current={current ? "step" : undefined}
                  >
                    <span className="js-ln">{i + 1}</span>
                    <code>
                      {highlight(text).map((tok, j) => (
                        <span key={j} className={tok.cls}>
                          {tok.text}
                        </span>
                      ))}
                      {text === "" ? " " : null}
                    </code>
                  </li>
                );
              })}
            </ol>
          )}
          <div className="js-controls">
            <button type="button" className="nl-primary" onClick={start}>
              <Play size={14} aria-hidden="true" /> {t("Run")}
            </button>
            <button
              type="button"
              className="js-icon"
              aria-label={t("First step")}
              disabled={!run || at === 0}
              onClick={() => {
                setPlaying(false);
                setAt(0);
              }}
            >
              <SkipBack size={15} />
            </button>
            <button
              type="button"
              className="js-icon"
              aria-label={t("Previous step")}
              disabled={!run || at === 0}
              onClick={() => {
                setPlaying(false);
                setAt((i) => Math.max(0, i - 1));
              }}
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              className="js-icon"
              aria-label={playing ? t("Pause") : t("Play")}
              disabled={!run || !steps.length}
              onClick={() => {
                if (done) setAt(0);
                setPlaying((p) => !p);
              }}
            >
              {playing ? <Pause size={15} /> : <Play size={15} />}
            </button>
            <button
              type="button"
              className="js-icon"
              aria-label={t("Next step")}
              disabled={!run || done}
              onClick={() => {
                setPlaying(false);
                setAt((i) => Math.min(steps.length - 1, i + 1));
              }}
            >
              <ChevronRight size={16} />
            </button>
            {run && steps.length > 0 && (
              <span className="js-count" aria-live="off">
                {t("Step {n} / {total}", { n: at + 1, total: steps.length })}
              </span>
            )}
          </div>
          {run && steps.length > 1 && (
            <div className="js-scrub-wrap">
              <input
                type="range"
                className="js-scrub"
                min={0}
                max={steps.length - 1}
                value={at}
                aria-label={t("Step")}
                onChange={(e) => {
                  setPlaying(false);
                  setAt(Number(e.target.value));
                }}
              />
            </div>
          )}
          <div aria-live="polite">
            {run && !steps.length && run.error ? (
              <p className="js-note js-note-error">
                {run.error.kind}: {run.error.message} ({t("line")}{" "}
                {run.error.line})
              </p>
            ) : (
              <StepNote step={step} />
            )}
          </div>
        </section>

        <section className="js-side">
          <div className="js-stack" aria-label={t("Call stack and memory")}>
            <div className="js-pane-head">
              <span>{t("Call stack · memory")}</span>
            </div>
            {frames.length === 0 && (
              <p className="bb-dim">{t("Frames and variables appear here.")}</p>
            )}
            {frames.map((frame, i) => (
              <div
                key={frame.id}
                className={`js-frame ${i === 0 ? "is-top" : ""} ${
                  frame.returning !== undefined ? "is-returning" : ""
                } ${frame.name === "Global" ? "is-global" : ""}`}
              >
                <div className="js-frame-head">
                  <b>
                    {frame.name === "Global" ? t("Global") : `${frame.name}()`}
                  </b>
                  {frame.returning !== undefined && (
                    <span className="js-return">↩ {frame.returning}</span>
                  )}
                </div>
                {frame.vars.length === 0 ? (
                  <p className="js-empty">{t("no variables yet")}</p>
                ) : (
                  <ul>
                    {frame.vars.map((v) => (
                      <li
                        key={v.name}
                        className={
                          changed(frame.id, v.name, v.value) ? "is-changed" : ""
                        }
                      >
                        <span className={`js-kind js-kind-${v.kind}`}>
                          {v.kind === "param"
                            ? t("param")
                            : v.kind === "function"
                              ? "ƒ"
                              : v.kind}
                        </span>
                        <span className="js-name">{v.name}</span>
                        <span className="js-value">{v.value}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
          <div className="js-console" aria-label={t("Console")}>
            <div className="js-pane-head">
              <span>{t("Console")}</span>
            </div>
            <div className="js-console-body" ref={consoleRef} tabIndex={0}>
              {output.length === 0 && !(done && run?.error) && (
                <p className="bb-dim">
                  {t("console.log output appears here.")}
                </p>
              )}
              {output.map((line, i) => (
                <div
                  key={i}
                  className={
                    i === output.length - 1 &&
                    output.length !== (prev?.output.length ?? 0)
                      ? "js-out is-new"
                      : "js-out"
                  }
                >
                  {line}
                </div>
              ))}
              {(done || step?.event === "error") && run?.error && (
                <div className="js-out js-err">
                  {run.error.kind === "StepLimit"
                    ? t(
                        "Stopped after {n} steps — is there a loop that never ends?",
                        {
                          n: steps.length,
                        },
                      )
                    : `Uncaught ${run.error.kind}: ${run.error.message}`}
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
      {widget.stage && <ArrayStage step={step} stamp={at} />}
      <Goals goals={widget.goals} run={run} />
    </div>
  );
}
