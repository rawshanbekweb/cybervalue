// The arrays lab's own widgets, next to the shared ones and the code runner.
import type { CommonWidget, Text } from "../anim-lab/types";
import type { Goal } from "../js-basics/curriculum";

export type { Goal };

/** Index hunt: click the box an expression reads (-1: none, undefined). */
export type HuntRound = { expr: string; answer: number; why: Text };

/** A sort order to try in the sort lab: a comparator, or text order. */
export type SortChoice = {
  code: string;
  /** null sorts as JavaScript does without a comparator: as text. */
  cmp: ((a: number, b: number) => number) | null;
};

export type BeltItem = { label: string; value: number };
export type BeltOption<F> = { code: string; run: F };
export type BeltSlot =
  | { kind: "filter"; options: BeltOption<(x: BeltItem) => boolean>[] }
  | { kind: "map"; options: BeltOption<(x: BeltItem) => number>[] }
  | {
      kind: "reduce";
      options: BeltOption<(acc: number, x: BeltItem) => number>[];
      init: number;
    };

export type Widget =
  | CommonWidget
  | {
      type: "js";
      start: string;
      goals: Goal[];
      /** Draw arrays as animated boxes (on in every arrays lesson). */
      stage?: boolean;
    }
  | {
      type: "indexhunt";
      /** The array's name and items, as code would show them. */
      name: string;
      items: string[];
      rounds: HuntRound[];
    }
  | {
      type: "sortlab";
      name: string;
      values: number[];
      choices: SortChoice[];
      /** The order the task asks for. */
      want: "asc" | "desc";
    }
  | {
      type: "belt";
      /** The array's name in the code shown. */
      name: string;
      items: BeltItem[];
      slots: BeltSlot[];
      /** The answer the task asks for. */
      target: number;
      unit?: string;
    };
