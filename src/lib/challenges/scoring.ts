// Competition rules for CTF Challenges that need no database: the phase of a
// competition, flag checking, dynamic challenge values and the standings.
import { createHash, randomBytes, timingSafeEqual } from "node:crypto";

export const CATEGORIES = [
  "Crypto",
  "Web",
  "Forensics",
  "OSINT",
  "Stego",
  "Reverse",
  "Pwn",
  "Misc",
] as const;

export type EventTimes = {
  startsAt: Date;
  endsAt: Date;
  registrationEndsAt: Date | null;
  freezeAt: Date | null;
};

export type Phase = "upcoming" | "running" | "ended";

export function phaseOf(
  event: Pick<EventTimes, "startsAt" | "endsAt">,
  now = new Date(),
): Phase {
  if (now < event.startsAt) return "upcoming";
  if (now < event.endsAt) return "running";
  return "ended";
}

/** Registration stays open until registrationEndsAt, or the end. */
export function registrationOpen(event: EventTimes, now = new Date()) {
  return now < (event.registrationEndsAt ?? event.endsAt) && now < event.endsAt;
}

/** The scoreboard counts solves up to this time for the public (null: all). */
export function scoreboardCutoff(event: EventTimes, now = new Date()) {
  if (!event.freezeAt || now < event.freezeAt || now >= event.endsAt)
    return null;
  return event.freezeAt;
}

// Flags --------------------------------------------------------------------

export const newFlagSalt = () => randomBytes(16).toString("hex");

const normalizeFlag = (flag: string, caseSensitive: boolean) => {
  const trimmed = flag.normalize("NFC").trim();
  return caseSensitive ? trimmed : trimmed.toLowerCase();
};

export function flagDigest(salt: string, flag: string, caseSensitive: boolean) {
  return createHash("sha256")
    .update(`${salt}:${normalizeFlag(flag, caseSensitive)}`)
    .digest("hex");
}

export type StoredFlag = { salt: string; hash: string; caseSensitive: boolean };

/** Whether the attempt matches any accepted flag (each compared in constant time). */
export function flagMatches(flags: StoredFlag[], attempt: string) {
  let found = false;
  for (const flag of flags) {
    const actual = Buffer.from(
      flagDigest(flag.salt, attempt, flag.caseSensitive),
      "hex",
    );
    const expected = Buffer.from(flag.hash, "hex");
    if (actual.length === expected.length && timingSafeEqual(actual, expected))
      found = true;
  }
  return found;
}

/** A new stored flag: a fresh salt and the digest of the flag. */
export function storeFlag(flag: string, caseSensitive: boolean): StoredFlag {
  const salt = newFlagSalt();
  return { salt, hash: flagDigest(salt, flag, caseSensitive), caseSensitive };
}

export type Gate = { releaseAt: Date | null; requiresId: string | null };
export type Access = "hidden" | "locked" | "open";

/**
 * What an entrant may see of a challenge: nothing before its release time;
 * only its title while the challenge it requires is unsolved; else all.
 */
export function challengeAccess(
  gate: Gate,
  solved: ReadonlySet<string>,
  now = new Date(),
): Access {
  if (gate.releaseAt && now < gate.releaseAt) return "hidden";
  if (gate.requiresId && !solved.has(gate.requiresId)) return "locked";
  return "open";
}

/** Wrong answers left (null: unlimited). */
export const attemptsLeft = (maxAttempts: number, wrong: number) =>
  maxAttempts > 0 ? Math.max(0, maxAttempts - wrong) : null;

/** A digest of what was typed, to spot one wrong answer shared by teams. */
export const attemptDigest = (challengeId: string, attempt: string) =>
  createHash("sha256")
    .update(`${challengeId}:${attempt.normalize("NFC").trim()}`)
    .digest("hex");

// Scoring ------------------------------------------------------------------

export type ValueRule = {
  initialPoints: number;
  minimumPoints: number;
  decay: number;
  category?: string;
};

/** A bonus window: solves of `category` (every category when null) earn
 * `percent` more between startsAt and endsAt. */
export type BonusWindow = {
  category: string | null;
  percent: number;
  startsAt: Date;
  endsAt: Date;
};

/** The bonus-hour points a solve at `at` earns on top of `value`. */
export function windowBonus(
  value: number,
  category: string | undefined,
  at: Date,
  windows: BonusWindow[],
) {
  let extra = 0;
  for (const w of windows)
    if (
      at >= w.startsAt &&
      at < w.endsAt &&
      (w.category === null || w.category === category)
    )
      extra += Math.round((value * w.percent) / 100);
  return extra;
}

/** The windows running at `now`. */
export const activeBonuses = (windows: BonusWindow[], now = new Date()) =>
  windows.filter((w) => now >= w.startsAt && now < w.endsAt);

/**
 * Dynamic value (the CTFd curve): the first solver's value falls along a
 * parabola to minimumPoints after `decay` solves and stays there. Every
 * entrant who solved the challenge gets its current value.
 */
export function challengeValue(rule: ValueRule, solves: number) {
  const { initialPoints: initial, minimumPoints: minimum } = rule;
  if (solves <= 1 || rule.decay <= 0 || minimum >= initial) return initial;
  const value =
    ((minimum - initial) / (rule.decay * rule.decay)) * (solves - 1) ** 2 +
    initial;
  return Math.max(minimum, Math.ceil(value));
}

export type Solve = { entrantId: string; challengeId: string; at: Date };
/** A hint opened (a cost) or an organiser's award (kind "award"; a negative
 * cost is a bonus). */
export type Unlock = {
  entrantId: string;
  cost: number;
  at: Date;
  kind?: "hint" | "award";
};
export type Standing = {
  entrantId: string;
  score: number;
  solved: number;
  lastSolveAt: Date | null;
  rank: number;
  /** The parts of the score, for the breakdown. */
  solvePoints: number;
  speedBonus: number;
  bonusHour: number;
  hintCost: number;
  awardPoints: number;
};

/**
 * The speed bonus: the first, second and third entrant to solve a challenge
 * get this share of its current value on top.
 */
export const SPEED_BONUS = [0.1, 0.06, 0.03] as const;

/** Bonus points for the solve at `place` (0-based) of a challenge worth `value`. */
export const speedBonus = (value: number, place: number) =>
  place < SPEED_BONUS.length ? Math.round(value * SPEED_BONUS[place]) : 0;

/**
 * Ranks entrants by score; a tie goes to the one who reached it first (the
 * earlier last solve). The score is the solves' current values, plus the speed
 * bonus for the first three solvers of each challenge, minus hint costs, plus
 * organisers' awards. Only solves, hints and awards up to `cutoff` count.
 */
export function standings(
  entrantIds: string[],
  challenges: Map<string, ValueRule>,
  solves: Solve[],
  unlocks: Unlock[],
  cutoff: Date | null = null,
  windows: BonusWindow[] = [],
): Standing[] {
  const counted = (cutoff ? solves.filter((s) => s.at <= cutoff) : solves)
    .slice()
    .sort((a, b) => a.at.getTime() - b.at.getTime());
  const solveCount = new Map<string, number>();
  for (const s of counted)
    solveCount.set(s.challengeId, (solveCount.get(s.challengeId) ?? 0) + 1);
  const value = new Map(
    [...challenges].map(([id, rule]) => [
      id,
      challengeValue(rule, solveCount.get(id) ?? 0),
    ]),
  );
  const rows = new Map<string, Omit<Standing, "rank">>(
    entrantIds.map((id) => [
      id,
      {
        entrantId: id,
        score: 0,
        solved: 0,
        lastSolveAt: null,
        solvePoints: 0,
        speedBonus: 0,
        bonusHour: 0,
        hintCost: 0,
        awardPoints: 0,
      },
    ]),
  );
  // Places are counted among every solve, so a banned or left entrant's solve
  // still takes its place only if it is in `solves` (callers leave those out).
  const place = new Map<string, number>();
  for (const s of counted) {
    const points = value.get(s.challengeId);
    if (points === undefined) continue;
    const n = place.get(s.challengeId) ?? 0;
    place.set(s.challengeId, n + 1);
    const row = rows.get(s.entrantId);
    if (!row) continue;
    const bonus = speedBonus(points, n);
    const hour = windowBonus(
      points,
      challenges.get(s.challengeId)?.category,
      s.at,
      windows,
    );
    row.solvePoints += points;
    row.speedBonus += bonus;
    row.bonusHour += hour;
    row.score += points + bonus + hour;
    row.solved += 1;
    if (!row.lastSolveAt || s.at > row.lastSolveAt) row.lastSolveAt = s.at;
  }
  for (const u of unlocks) {
    if (cutoff && u.at > cutoff) continue;
    const row = rows.get(u.entrantId);
    if (!row) continue;
    row.score -= u.cost;
    if (u.kind === "award") row.awardPoints -= u.cost;
    else row.hintCost += u.cost;
  }
  const sorted = [...rows.values()].sort(
    (a, b) =>
      b.score - a.score ||
      (a.lastSolveAt?.getTime() ?? Infinity) -
        (b.lastSolveAt?.getTime() ?? Infinity) ||
      a.entrantId.localeCompare(b.entrantId),
  );
  return sorted.map((row, i) => ({ ...row, rank: i + 1 }));
}

export type Difficulty = "easy" | "medium" | "hard" | "expert";

/** A challenge's level from its starting value, for the board's badges. */
export function difficultyOf(initialPoints: number): Difficulty {
  if (initialPoints <= 150) return "easy";
  if (initialPoints <= 250) return "medium";
  if (initialPoints <= 350) return "hard";
  return "expert";
}

/** Slugs that would hide the area's own pages under /challenges/<slug>. */
export const RESERVED_SLUGS = new Set([
  "login",
  "register",
  "verify",
  "forgot",
  "reset",
  "account",
  "rules",
  "team",
  "files",
]);

export const slugPattern = /^[a-z0-9](?:[a-z0-9-]{1,58}[a-z0-9])$/;

// Times are entered and shown in Tashkent time (UTC+5, no daylight saving).
const LOCAL = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/;
export function parseTashkent(value: string) {
  if (!LOCAL.test(value)) return null;
  const date = new Date(`${value}:00+05:00`);
  return Number.isNaN(date.getTime()) ? null : date;
}
export function tashkentInput(date: Date) {
  return new Date(date.getTime() + 5 * 3_600_000).toISOString().slice(0, 16);
}
