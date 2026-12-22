// The real-attacks lab's own widgets, next to the shared ones
// (../anim-lab/types): replaying a documented attack on a map, hunting it in
// logs, breaking its chain and putting its events in order.
import type { CommonWidget, Text } from "../anim-lab/types";

export type { Text };

/** What a machine on the attack map is, which picks its icon. */
export type NodeKind =
  | "attacker"
  | "server"
  | "laptop"
  | "camera"
  | "database"
  | "cloud"
  | "dns"
  | "mail"
  | "phone"
  | "build"
  | "factory"
  | "users"
  | "key";

/** A machine on the map, placed in percent of the map's width and height. */
export type MapNode = {
  id: string;
  label: Text;
  kind: NodeKind;
  x: number;
  y: number;
};

/** One thing the attacker could do next: only `ok` ones move the attack on. */
export type Move = { text: Text; ok: boolean; why: Text };

/** One step of the attack: the situation, the choices and what falls. */
export type Stage = {
  /** The MITRE ATT&CK tactic of the step. */
  tactic: Text;
  situation: Text;
  moves: Move[];
  /** Machines the attacker holds after the step. */
  hit: string[];
  /** The hop drawn on the map, from a machine already held. */
  path?: [from: string, to: string];
  /** What the step leaves in the attacker's console (not translated). */
  log: string;
};

/** A link of a real attack's chain and the control that would cut it. */
export type ChainLink = {
  step: Text;
  options: Text[];
  answer: number;
  why: Text;
};

export type Widget =
  | CommonWidget
  | {
      type: "chain";
      nodes: MapNode[];
      /** What the attacker holds before the first step. */
      start: string[];
      stages: Stage[];
      /** What the real attack did in the end, shown once it is replayed. */
      impact: Text;
    }
  | {
      type: "loghunt";
      /** The log's file name or source, as an analyst would see it. */
      source: string;
      lines: string[];
      /** Indexes of the lines that show the attack. */
      bad: number[];
      /** What the attack lines tell, shown once they are all found. */
      why: Text;
    }
  | { type: "breaker"; links: ChainLink[] }
  | {
      type: "timeline";
      /** The events in their real order; the widget shuffles them. */
      events: { when: Text; what: Text }[];
    };

/** Moves events out of their real order, the same way every time. */
export function shuffledOrder(n: number): number[] {
  const order = Array.from({ length: n }, (_, i) => i);
  // A fixed stride walk: every index once, never in the real order.
  const stride = [2, 3, 5, 7].find((s) => n % s !== 0 && s < n) ?? 1;
  const out = order.map((i) => (i * stride + 1) % n);
  return out.every((v, i) => v === i) ? order.reverse() : out;
}

/** True when the flagged lines are exactly the attack lines. */
export function huntSolved(flagged: number[], bad: number[]) {
  return flagged.length === bad.length && bad.every((i) => flagged.includes(i));
}
