// Shared shape and helpers of the topic exam banks.
import type { Text } from "../anim-lab/types";
import type { TaskSpec } from "./tasks";

export type Pair = [uz: string, en: string];

export type TopicQuestion = {
  topic: number;
  ask: Text;
  code?: string;
  /** Trusted HTML from the bank, shown rendered in a mock browser window. */
  preview?: string;
  options: Text[];
  answer: number;
  explain: Text;
  /** A hands-on task in place of the options (which are then empty). */
  task?: TaskSpec;
  /** What the question is worth; 1 unless it says otherwise. */
  points?: number;
};

export type TopicExam = {
  id: string;
  title: Text;
  minutes: number;
  /** The topics, shown as "modules" with a lesson to revisit. */
  modules: { title: Text; href: string }[];
  questions: TopicQuestion[];
};

const tx = ([uz, en]: Pair): Text => ({ uz, en });
const opt = (o: string | Pair): Text =>
  typeof o === "string" ? { uz: o, en: o } : tx(o);

export const q = (
  topic: number,
  ask: Pair,
  options: (string | Pair)[],
  answer: number,
  explain: Pair,
  code?: string,
): TopicQuestion => ({
  topic,
  ask: tx(ask),
  ...(code ? { code } : {}),
  options: options.map(opt),
  answer,
  explain: tx(explain),
});

/** The same question with a rendered page shown above its options. */
export const see = (question: TopicQuestion, html: string): TopicQuestion => ({
  ...question,
  preview: html,
});

/** A task question: no options, graded by running code (see ./tasks.ts). */
const task = (
  topic: number,
  ask: Pair,
  spec: TaskSpec,
  explain: Pair,
  code?: string,
  points = 1,
): TopicQuestion => ({
  topic,
  ask: tx(ask),
  ...(code ? { code } : {}),
  options: [],
  answer: -1,
  explain: tx(explain),
  task: spec,
  ...(points !== 1 ? { points } : {}),
});

/** Type exactly what `code` prints. */
export const out = (topic: number, ask: Pair, code: string, explain: Pair) =>
  task(topic, ask, { kind: "output" }, explain, code);

/** Arrange `lines` (given here in a right order) into a working program. */
export const order = (
  topic: number,
  ask: Pair,
  lines: string[],
  explain: Pair,
) => task(topic, ask, { kind: "order", lines }, explain);

/** Fill each `___` in `code`; `blanks` are values that work. */
export const fill = (
  topic: number,
  ask: Pair,
  code: string,
  blanks: string[],
  explain: Pair,
) => task(topic, ask, { kind: "fill", code, blanks }, explain);

/** Click the line (1-based) of `code` that holds the bug. */
export const bug = (
  topic: number,
  ask: Pair,
  code: string,
  line: number,
  explain: Pair,
) => task(topic, ask, { kind: "bug", line }, explain, code);

/** Write a function that passes hidden tests; worth 2 points. */
export const write = (
  topic: number,
  ask: Pair,
  spec: {
    name: string;
    starter: string;
    solution: string;
    calls: string[];
    examples?: number;
  },
  explain: Pair,
) =>
  task(
    topic,
    ask,
    { kind: "code", examples: 2, ...spec },
    explain,
    undefined,
    2,
  );
