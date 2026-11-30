// Shapes shared by the prompt engineering course: its own widgets on top of
// the animated labs' common ones, and the module list the hub shows.
import type { CommonWidget, Lesson, Text } from "../anim-lab/types";
import type { Candidate, CheckId } from "./tools";

export type { Text };

/** One side of a comparison: a prompt and what a model answered to it. */
export type Variant = { prompt: string; output: string };

export type CompareRound = {
  /** What the person wanted from the model. */
  goal: Text;
  a: Variant;
  b: Variant;
  better: "a" | "b";
  explain: Text;
};

export type PeWidget =
  | CommonWidget
  | {
      type: "sampler";
      /** The text so far; the model picks the next token. */
      context: string;
      candidates: Candidate[];
      /** Ask for the three experiments (T = 0, T ≥ 1.5, top-p ≤ 0.8)
       * instead of five picks. */
      experiments?: boolean;
    }
  | { type: "tokens"; samples: { label: Text; text: string }[] }
  | {
      type: "analyze";
      /** The prompt the editor starts with. */
      start: string;
      /** Parts the improved prompt must have. */
      need: CheckId[];
      /** The lowest analyzer score that passes. */
      minScore: number;
    }
  | { type: "compare"; rounds: CompareRound[] }
  | {
      type: "eval";
      /** What the prompt has to do. */
      task: Text;
      versions: { name: string; prompt: string }[];
      /** Each case's pass/fail per version, in `versions` order. */
      cases: EvalCase[];
      /** The index of the version that should ship. */
      ship: number;
    };

export type EvalCase = {
  input: Text;
  /** What a passing answer looks like. */
  criterion: Text;
  results: boolean[];
  /** What went wrong, shown after the run. */
  note?: Text;
};

export type PeLesson = Lesson<PeWidget>;

export type PeModule = {
  /** The URL segment: /prompt-engineering/<slug>. */
  slug: string;
  /** Progress id in LAB_PROGRESS. */
  lab: string;
  number: number;
  title: Text;
  summary: Text;
  /** What a learner can do after the module. */
  outcomes: Text[];
  lessons: PeLesson[];
  checkpoint?: string;
};
