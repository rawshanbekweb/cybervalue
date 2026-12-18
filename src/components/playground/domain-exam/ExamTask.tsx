"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp, Play, X } from "lucide-react";
import { useT } from "../network-lab/use-t";
import { runJs } from "@/lib/js-basics/interp";
import {
  MAX_GAP,
  MAX_TASK_CODE,
  type ExamAnswer,
  type ExamQuestion,
  type ExamResultItem,
  type PublicTask,
} from "@/lib/domain-exam/content";
import "./exam-task.css";

/** Lines of console output a trial run shows at most. */
const SHOWN_LINES = 40;

/** Runs code in the lab's interpreter: the output, or the error. */
function trial(code: string) {
  const run = runJs(code, { quiet: true });
  return {
    lines: run.output.slice(0, SHOWN_LINES),
    error: run.error ? `${run.error.kind}: ${run.error.message}` : "",
  };
}

const strings = (a: ExamAnswer | undefined, n: number) =>
  Array.from({ length: n }, (_, i) =>
    Array.isArray(a) && typeof a[i] === "string" ? (a[i] as string) : "",
  );
const numbers = (a: ExamAnswer | undefined) =>
  Array.isArray(a) ? a.filter((x): x is number => typeof x === "number") : [];

/** The program a fill-in makes with the given gap values. */
const filled = (parts: string[], values: string[]) =>
  parts.map((p, i) => (i === 0 ? p : `${values[i - 1] ?? ""}${p}`)).join("");

/** A hands-on exam task: the input it needs, saved as `onChange` reports. */
export function TaskInput({
  q,
  task,
  value,
  onChange,
}: {
  q: ExamQuestion;
  task: PublicTask;
  value: ExamAnswer | undefined;
  onChange: (value: ExamAnswer) => void;
}) {
  switch (task.kind) {
    case "output":
      return <OutputTask q={q} value={value} onChange={onChange} />;
    case "bug":
      return <BugTask q={q} value={value} onChange={onChange} />;
    case "fill":
      return <FillTask task={task} value={value} onChange={onChange} />;
    case "order":
      return <OrderTask task={task} value={value} onChange={onChange} />;
    case "code":
      return <CodeTask task={task} value={value} onChange={onChange} />;
  }
}

type Props = {
  value: ExamAnswer | undefined;
  onChange: (value: ExamAnswer) => void;
};

function OutputTask({ q, value, onChange }: Props & { q: ExamQuestion }) {
  const { t } = useT();
  const text = typeof value === "string" ? value : "";
  return (
    <>
      <pre className="rx-scene">{q.code}</pre>
      <label className="dx-field">
        <span>{t("Console output")}</span>
        <textarea
          className="dx-console"
          rows={Math.max(2, (q.code ?? "").split("console.log").length - 1)}
          spellCheck={false}
          autoComplete="off"
          maxLength={500}
          placeholder={t("One printed line per line")}
          value={text}
          onChange={(e) => onChange(e.target.value)}
        />
      </label>
    </>
  );
}

function BugTask({ q, value, onChange }: Props & { q: ExamQuestion }) {
  const { t } = useT();
  const lines = (q.code ?? "").split("\n");
  return (
    <div
      className="dx-lines"
      role="radiogroup"
      aria-label={t("Lines of the program")}
    >
      {lines.map((line, i) => (
        <button
          key={i}
          type="button"
          role="radio"
          aria-checked={value === i + 1}
          className="dx-line"
          onClick={() => onChange(i + 1)}
        >
          <span className="dx-ln" aria-hidden="true">
            {i + 1}
          </span>
          <code>{line || " "}</code>
        </button>
      ))}
    </div>
  );
}

function Want({ text }: { text: string }) {
  const { t } = useT();
  return (
    <div className="dx-want">
      <span>{t("It should print:")}</span>
      <pre>{text}</pre>
    </div>
  );
}

function Trial({ code, label }: { code: () => string; label?: string }) {
  const { t } = useT();
  const [result, setResult] = useState<ReturnType<typeof trial> | null>(null);
  return (
    <div className="dx-trial">
      <button
        type="button"
        className="button button-secondary dx-run"
        onClick={() => setResult(trial(code()))}
      >
        <Play size={14} aria-hidden="true" /> {label ?? t("Run and check")}
      </button>
      {result && (
        <pre className="dx-out" aria-live="polite">
          {result.lines.join("\n")}
          {result.error && (
            <span className="dx-err">
              {result.lines.length ? "\n" : ""}
              {result.error}
            </span>
          )}
          {!result.lines.length && !result.error && t("(nothing printed)")}
        </pre>
      )}
    </div>
  );
}

function FillTask({
  task,
  value,
  onChange,
}: Props & { task: Extract<PublicTask, { kind: "fill" }> }) {
  const { t } = useT();
  const gaps = task.parts.length - 1;
  const values = strings(value, gaps);
  return (
    <>
      <pre className="rx-scene dx-fill">
        {task.parts.map((part, i) => (
          <span key={i}>
            {part}
            {i < gaps && (
              <input
                className="dx-gap"
                aria-label={t("Gap {n}", { n: i + 1 })}
                spellCheck={false}
                autoComplete="off"
                autoCapitalize="off"
                maxLength={MAX_GAP}
                size={Math.max(6, values[i].length + 1)}
                value={values[i]}
                onChange={(e) => {
                  const next = [...values];
                  next[i] = e.target.value;
                  onChange(next);
                }}
              />
            )}
          </span>
        ))}
      </pre>
      <Want text={task.want} />
      <Trial code={() => filled(task.parts, values)} />
    </>
  );
}

function OrderTask({
  task,
  value,
  onChange,
}: Props & { task: Extract<PublicTask, { kind: "order" }> }) {
  const { t } = useT();
  const placed = numbers(value).filter((i) => i < task.lines.length);
  const pool = task.lines.map((_, i) => i).filter((i) => !placed.includes(i));
  const move = (from: number, to: number) => {
    const next = [...placed];
    [next[from], next[to]] = [next[to], next[from]];
    onChange(next);
  };
  return (
    <>
      <Want text={task.want} />
      <div className="dx-order">
        <div>
          <h5>{t("Lines")}</h5>
          {pool.length === 0 && (
            <p className="dx-muted">{t("Every line is in the program.")}</p>
          )}
          {pool.map((i) => (
            <button
              key={i}
              type="button"
              className="dx-piece"
              aria-label={t("Add line: {line}", { line: task.lines[i] })}
              onClick={() => onChange([...placed, i])}
            >
              <code>{task.lines[i]}</code>
            </button>
          ))}
        </div>
        <div>
          <h5>{t("Your program")}</h5>
          {placed.length === 0 && (
            <p className="dx-muted">
              {t("Click the lines in the order they should run.")}
            </p>
          )}
          <ol className="dx-program">
            {placed.map((i, at) => (
              <li key={i}>
                <code>{task.lines[i]}</code>
                <span className="dx-tools">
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
                    disabled={at === placed.length - 1}
                    onClick={() => move(at, at + 1)}
                  >
                    <ArrowDown size={14} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label={t("Take the line out")}
                    onClick={() => onChange(placed.filter((_, n) => n !== at))}
                  >
                    <X size={14} aria-hidden="true" />
                  </button>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <Trial code={() => placed.map((i) => task.lines[i]).join("\n")} />
    </>
  );
}

function CodeTask({
  task,
  value,
  onChange,
}: Props & { task: Extract<PublicTask, { kind: "code" }> }) {
  const { t } = useT();
  const code = typeof value === "string" ? value : task.starter;
  const [checks, setChecks] = useState<
    { call: string; want: string; got: string; ok: boolean }[] | null
  >(null);
  const check = () =>
    setChecks(
      task.examples.map(([call, want]) => {
        const run = runJs(`${code}\n;console.log(${call});`, { quiet: true });
        const got = run.error
          ? `${run.error.kind}: ${run.error.message}`
          : (run.output.at(-1) ?? "");
        return { call, want, got, ok: !run.error && got === want };
      }),
    );
  return (
    <>
      <div className="dx-examples">
        <span>{t("Examples (more tests are hidden):")}</span>
        <ul>
          {task.examples.map(([call, want]) => (
            <li key={call}>
              <code>{call}</code> → <code>{want}</code>
            </li>
          ))}
        </ul>
      </div>
      <label className="dx-field">
        <span>{t("Your code")}</span>
        <textarea
          className="dx-editor"
          rows={Math.max(7, code.split("\n").length + 1)}
          spellCheck={false}
          autoComplete="off"
          autoCapitalize="off"
          maxLength={MAX_TASK_CODE}
          value={code}
          onChange={(e) => {
            onChange(e.target.value);
            setChecks(null);
          }}
          onKeyDown={(e) => {
            // Tab indents instead of leaving the editor.
            if (e.key !== "Tab" || e.shiftKey) return;
            e.preventDefault();
            const el = e.currentTarget;
            const { selectionStart: s, selectionEnd: end } = el;
            const next = `${code.slice(0, s)}  ${code.slice(end)}`;
            onChange(next);
            requestAnimationFrame(() => {
              el.selectionStart = el.selectionEnd = s + 2;
            });
          }}
        />
      </label>
      <div className="dx-trial">
        <button
          type="button"
          className="button button-secondary dx-run"
          onClick={check}
        >
          <Play size={14} aria-hidden="true" /> {t("Run the examples")}
        </button>
        {checks && (
          <ul className="dx-checks" aria-live="polite">
            {checks.map((c) => (
              <li key={c.call} className={c.ok ? "dx-ok" : "dx-bad"}>
                <span aria-hidden="true">{c.ok ? "✓" : "✗"}</span>{" "}
                <code>{c.call}</code> → <code>{c.got || "—"}</code>
                {!c.ok && (
                  <>
                    {" "}
                    ({t("expected")} <code>{c.want}</code>)
                  </>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}

/** A graded task in the result: what the student gave and a right answer. */
export function TaskReview({ item }: { item: ExamResultItem }) {
  const { t } = useT();
  const task = item.task!;
  const none = <i>{t("No answer")}</i>;
  const block = (text: string | undefined) =>
    text ? <pre className="rx-scene">{text}</pre> : none;
  const points =
    item.points > 1 ? (
      <p>
        {t("Points: {earned} of {points}", {
          earned: item.earned,
          points: item.points,
        })}
      </p>
    ) : null;
  if (task.kind === "bug")
    return (
      <>
        {item.code && <pre className="rx-scene">{item.code}</pre>}
        <p>
          <b>{t("Your answer:")}</b>{" "}
          {item.given ? t("line {n}", { n: item.given }) : none}
        </p>
        {!item.correct && (
          <p>
            <b>{t("Right answer:")}</b> {t("line {n}", { n: item.expected! })}
          </p>
        )}
      </>
    );
  if (task.kind === "fill")
    return (
      <>
        <pre className="rx-scene">{task.parts.join("___")}</pre>
        <p>
          <b>{t("Your answer:")}</b>{" "}
          {item.given ? <code>{item.given}</code> : none}
        </p>
        {!item.correct && (
          <p>
            <b>{t("Right answer:")}</b> <code>{item.expected}</code>
          </p>
        )}
      </>
    );
  return (
    <>
      {task.kind === "output" && item.code && (
        <pre className="rx-scene">{item.code}</pre>
      )}
      {task.kind === "order" && <Want text={task.want} />}
      <p>
        <b>{t("Your answer:")}</b>
      </p>
      {block(item.given)}
      {points}
      {!item.correct && (
        <>
          <p>
            <b>
              {task.kind === "code"
                ? t("Tests passed and a sample solution:")
                : t("Right answer:")}
            </b>
          </p>
          {block(item.expected)}
        </>
      )}
    </>
  );
}
