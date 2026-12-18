// Hands-on exam tasks: type the output, order the lines, fill the gaps, find
// the bug, write a function. Each is graded by running code in the lab's own
// interpreter, which reaches no browser or server API and stops after a
// fixed number of steps. The specs hold the answers (the right order, the
// gap values, a reference solution), so only server code may import this.
import { runJs } from "../js-basics/interp";
import {
  MAX_GAP,
  MAX_TASK_CODE,
  type ExamAnswer,
  type PublicTask,
} from "./content";

export type TaskSpec =
  /** The question's `code` is the program; its output is the answer. */
  | { kind: "output" }
  /** The program's lines in a right order. Any order that prints the same counts. */
  | { kind: "order"; lines: string[] }
  /** `code` with a `___` for every gap, and values that make it work. */
  | { kind: "fill"; code: string; blanks: string[] }
  /** The 1-based line of the question's `code` that holds the bug. */
  | { kind: "bug"; line: number }
  /**
   * Write `name`: hidden tests are `calls`, each expected to print what
   * `solution` prints; the first `examples` are shown to the student.
   */
  | {
      kind: "code";
      name: string;
      starter: string;
      solution: string;
      calls: string[];
      examples: number;
    };

export const GAP = "___";

/** What a program prints, or null when it throws or never finishes. */
export function printed(code: string): string | null {
  const run = runJs(code, { quiet: true });
  return run.error ? null : run.output.join("\n");
}

/**
 * Output compared as a person would read it: blank lines, spaces at the
 * ends and around brackets and commas don't matter, nor do quote styles.
 */
export const normalizeOutput = (text: string) =>
  text
    .replace(/\r/g, "")
    .split("\n")
    .map((line) =>
      line
        .trim()
        .replace(/[‘’`']/g, '"')
        .replace(/\s+/g, " ")
        .replace(/\s*([,[\]{}():])\s*/g, "$1"),
    )
    .filter(Boolean)
    .join("\n");

const sameOutput = (a: string | null, b: string | null) =>
  a !== null && b !== null && normalizeOutput(a) === normalizeOutput(b);

/** What a call prints after the student's code: the last line of output. */
function callResult(code: string, call: string): string | undefined {
  const run = runJs(`${code}\n;console.log(${call});`, { quiet: true });
  return run.error ? undefined : run.output.at(-1);
}

/** The program a right fill prints. */
const fillProgram = (code: string, values: string[]) =>
  code
    .split(GAP)
    .map((part, i) => (i === 0 ? part : `${values[i - 1] ?? ""}${part}`))
    .join("");

/** A gap holds an expression or a name, not more code. */
const fairGap = (value: string) =>
  value.length <= MAX_GAP &&
  !/[;\n{}]|\/\/|\/\*|console|=>|function/.test(value);

/**
 * The student's view of a task. `order` is the shuffled order of the lines,
 * which the answer's indexes refer to.
 */
export function publicTask(spec: TaskSpec, order: number[]): PublicTask {
  switch (spec.kind) {
    case "output":
    case "bug":
      return { kind: spec.kind };
    case "order":
      return {
        kind: "order",
        lines: order.map((i) => spec.lines[i]),
        want: printed(spec.lines.join("\n")) ?? "",
      };
    case "fill":
      return {
        kind: "fill",
        parts: spec.code.split(GAP),
        want: printed(fillProgram(spec.code, spec.blanks)) ?? "",
      };
    case "code":
      return {
        kind: "code",
        name: spec.name,
        starter: spec.starter,
        examples: spec.calls
          .slice(0, spec.examples)
          .map((call) => [call, callResult(spec.solution, call) ?? ""]),
      };
  }
}

export type TaskGrade = { earned: number; given: string; expected: string };

/** Grades one task answer. `order` is the shuffled order the student saw. */
export function gradeTask(
  spec: TaskSpec,
  code: string | undefined,
  points: number,
  answer: ExamAnswer | undefined,
  order: number[],
): TaskGrade {
  switch (spec.kind) {
    case "output": {
      const want = printed(code ?? "") ?? "";
      const given = typeof answer === "string" ? answer : "";
      return {
        earned: given.trim() && sameOutput(given, want) ? points : 0,
        given,
        expected: want,
      };
    }
    case "bug": {
      const given = typeof answer === "number" ? answer : 0;
      return {
        earned: given === spec.line ? points : 0,
        given: given ? `${given}` : "",
        expected: `${spec.line}`,
      };
    }
    case "order": {
      const right = spec.lines.join("\n");
      const picked =
        Array.isArray(answer) && answer.every((i) => typeof i === "number")
          ? (answer as number[])
          : [];
      // Every line, each once.
      const complete =
        picked.length === order.length &&
        new Set(picked).size === picked.length &&
        picked.every((i) => Number.isInteger(i) && i >= 0 && i < order.length);
      const program = picked
        .filter((i) => i >= 0 && i < order.length)
        .map((i) => spec.lines[order[i]])
        .join("\n");
      return {
        earned:
          complete && sameOutput(printed(program), printed(right)) ? points : 0,
        given: program,
        expected: right,
      };
    }
    case "fill": {
      const values =
        Array.isArray(answer) && answer.every((v) => typeof v === "string")
          ? (answer as string[]).map((v) => v.trim())
          : [];
      const gaps = spec.blanks.length;
      const fair =
        values.length === gaps && values.every((v) => v && fairGap(v));
      return {
        earned:
          fair &&
          sameOutput(
            printed(fillProgram(spec.code, values)),
            printed(fillProgram(spec.code, spec.blanks)),
          )
            ? points
            : 0,
        given: values.join("  |  "),
        expected: spec.blanks.join("  |  "),
      };
    }
    case "code": {
      const given =
        typeof answer === "string" ? answer.slice(0, MAX_TASK_CODE) : "";
      const passed = given.trim()
        ? spec.calls.filter((call) => {
            const got = callResult(given, call);
            const want = callResult(spec.solution, call);
            return got !== undefined && got === want;
          }).length
        : 0;
      const total = spec.calls.length;
      // All tests: full points; at least half: all but one point.
      const earned =
        passed === total
          ? points
          : passed * 2 >= total
            ? Math.max(0, points - 1)
            : 0;
      return {
        earned,
        given,
        expected: `${passed}/${total} ✓\n\n${spec.solution}`,
      };
    }
  }
}
