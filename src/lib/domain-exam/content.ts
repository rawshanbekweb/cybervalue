// Academy Intermediate final exams: one per roadmap domain, built from the
// checkpoint pools of the domain's modules. Safe for the browser: nothing
// here holds an answer key (see ./build.ts).
import type { Text } from "../anim-lab/types";

export const DOMAIN_EXAM_MINUTES = 30;
/** Answers that arrive this long after the deadline still count. */
export const DOMAIN_EXAM_GRACE_MS = 60_000;
/** Questions taken from each module's checkpoint pool. */
export const PER_MODULE = 4;
/** Percent needed to pass. */
export const DOMAIN_EXAM_PASS = 70;

export const domainExamPath = (domain: string) =>
  `/intermediate/exam/${domain}`;

/** The longest code a student may send for one task. */
export const MAX_TASK_CODE = 3000;
/** The longest value one gap of a fill-in may hold. */
export const MAX_GAP = 40;

/**
 * A hands-on task instead of options. What the student gets: never the
 * answer, the expected output of a hidden test or the right line order.
 */
export type PublicTask =
  /** Type what the code in `code` prints. */
  | { kind: "output" }
  /** Put the shuffled lines in an order that prints `want`. */
  | { kind: "order"; lines: string[]; want: string }
  /** Fill every gap between `parts` so the program prints `want`. */
  | { kind: "fill"; parts: string[]; want: string }
  /** Pick the line of `code` that holds the bug. */
  | { kind: "bug" }
  /** Write a function; `examples` are the visible tests. */
  | {
      kind: "code";
      name: string;
      starter: string;
      examples: [string, string][];
    };

/** A question as the student sees it during the exam. */
export type ExamQuestion = {
  id: string;
  module: Text;
  ask: Text;
  code?: string;
  preview?: string;
  options: Text[];
  task?: PublicTask;
  /** What the question is worth; 1 unless it says otherwise. */
  points?: number;
};

/**
 * By question id: the picked option or line (a number), the typed output or
 * code (a string), the filled gaps (strings) or the order of the lines
 * (indexes into the shuffled lines).
 */
export type ExamAnswer = number | string | string[] | number[];
export type ExamAnswers = Record<string, ExamAnswer>;

/** Whether an answer holds anything worth sending. */
export const isAnswered = (a: ExamAnswer | undefined) =>
  a !== undefined &&
  (typeof a === "number" ||
    (typeof a === "string"
      ? a.trim() !== ""
      : a.some((x) => (typeof x === "string" ? x.trim() !== "" : true))));

export type ExamResultItem = ExamQuestion & {
  picked: number | null;
  answer: number;
  correct: boolean;
  explain: Text;
  href: string;
  points: number;
  /** Points earned: partial for a function that passes some tests. */
  earned: number;
  /** For a task: the student's answer and a right one, as text. */
  given?: string;
  expected?: string;
};

export type ExamResult = {
  items: ExamResultItem[];
  score: number;
  total: number;
  percent: number;
  passed: boolean;
};

export type ExamState =
  | { kind: "staff" }
  | { kind: "new"; count: number }
  | {
      kind: "running";
      remaining: number;
      answers: ExamAnswers;
      leaves: number;
      questions: ExamQuestion[];
    }
  | { kind: "pending" }
  | { kind: "approved"; result: ExamResult; leaves: number; note: string };
