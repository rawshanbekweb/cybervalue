import { test } from "node:test";
import assert from "node:assert/strict";
import {
  attemptsLeft,
  challengeAccess,
  challengeValue,
  flagDigest,
  flagMatches,
  newFlagSalt,
  phaseOf,
  registrationOpen,
  scoreboardCutoff,
  slugPattern,
  speedBonus,
  standings,
  storeFlag,
} from "../src/lib/challenges/scoring";

const at = (minute: number) => new Date(Date.UTC(2026, 10, 1, 10, minute));
const event = {
  startsAt: at(0),
  endsAt: at(120),
  registrationEndsAt: null,
  freezeAt: at(100),
};

test("a competition is upcoming, running, then ended", () => {
  assert.equal(phaseOf(event, at(-1)), "upcoming");
  assert.equal(phaseOf(event, at(0)), "running");
  assert.equal(phaseOf(event, at(119)), "running");
  assert.equal(phaseOf(event, at(120)), "ended");
  assert.equal(registrationOpen(event, at(60)), true);
  assert.equal(registrationOpen(event, at(120)), false);
  assert.equal(
    registrationOpen({ ...event, registrationEndsAt: at(30) }, at(31)),
    false,
  );
});

test("the scoreboard freezes from freezeAt until the end", () => {
  assert.equal(scoreboardCutoff(event, at(99)), null);
  assert.deepEqual(scoreboardCutoff(event, at(100)), at(100));
  assert.equal(scoreboardCutoff(event, at(120)), null);
  assert.equal(scoreboardCutoff({ ...event, freezeAt: null }, at(110)), null);
});

test("flags are checked by digest, trimmed, and optionally case-insensitive", () => {
  const strict = [storeFlag("CV{Bayroq_7}", true)];
  assert.equal(flagMatches(strict, "CV{Bayroq_7}"), true);
  assert.equal(flagMatches(strict, "  CV{Bayroq_7}\n"), true);
  assert.equal(flagMatches(strict, "cv{bayroq_7}"), false);
  assert.equal(flagMatches(strict, "CV{Bayroq_8}"), false);
  assert.equal(
    flagMatches([storeFlag("CV{Bayroq_7}", false)], "cv{BAYROQ_7}"),
    true,
  );
  // Any of several accepted flags is enough; none of them is stored as text.
  const several = [storeFlag("CV{one}", true), storeFlag("CV{two}", false)];
  assert.equal(flagMatches(several, "CV{one}"), true);
  assert.equal(flagMatches(several, "cv{TWO}"), true);
  assert.equal(flagMatches(several, "CV{three}"), false);
  assert.equal(flagMatches([], "CV{one}"), false);
  assert.ok(several.every((f) => !JSON.stringify(f).includes("one")));
  // The same flag under another salt gives another digest.
  assert.notEqual(
    flagDigest(newFlagSalt(), "CV{x}", true),
    flagDigest(newFlagSalt(), "CV{x}", true),
  );
});

test("a challenge opens at its release time and after its prerequisite", () => {
  const solved = new Set(["intro"]);
  const now = at(30);
  assert.equal(
    challengeAccess({ releaseAt: null, requiresId: null }, solved, now),
    "open",
  );
  assert.equal(
    challengeAccess({ releaseAt: at(60), requiresId: null }, solved, now),
    "hidden",
  );
  assert.equal(
    challengeAccess({ releaseAt: at(10), requiresId: null }, solved, now),
    "open",
  );
  assert.equal(
    challengeAccess({ releaseAt: null, requiresId: "intro" }, solved, now),
    "open",
  );
  assert.equal(
    challengeAccess({ releaseAt: null, requiresId: "boss" }, solved, now),
    "locked",
  );
  // Not yet released wins over locked.
  assert.equal(
    challengeAccess({ releaseAt: at(60), requiresId: "boss" }, solved, now),
    "hidden",
  );
  assert.equal(attemptsLeft(0, 50), null);
  assert.equal(attemptsLeft(3, 1), 2);
  assert.equal(attemptsLeft(3, 5), 0);
});

test("a challenge's value falls with solves to its minimum", () => {
  const rule = { initialPoints: 500, minimumPoints: 100, decay: 20 };
  assert.equal(challengeValue(rule, 0), 500);
  assert.equal(challengeValue(rule, 1), 500);
  assert.equal(challengeValue(rule, 11), 400);
  assert.equal(challengeValue(rule, 21), 100);
  assert.equal(challengeValue(rule, 500), 100);
  const values = [1, 2, 5, 10, 15, 20].map((n) => challengeValue(rule, n));
  assert.deepEqual(
    [...values].sort((a, b) => b - a),
    values,
  );
  // A static challenge: minimum equal to initial.
  assert.equal(
    challengeValue({ initialPoints: 300, minimumPoints: 300, decay: 10 }, 9),
    300,
  );
});

test("standings rank by score, then by who got there first; hints cost points", () => {
  // A worth-0 speed bonus keeps the arithmetic of this test plain.
  const rule = { initialPoints: 4, minimumPoints: 4, decay: 1 };
  const challenges = new Map([
    ["a", rule],
    ["b", rule],
  ]);
  const rows = standings(
    ["red", "blue", "green", "idle"],
    challenges,
    [
      { entrantId: "red", challengeId: "a", at: at(10) },
      { entrantId: "blue", challengeId: "a", at: at(5) },
      { entrantId: "red", challengeId: "b", at: at(50) },
      { entrantId: "blue", challengeId: "b", at: at(40) },
      { entrantId: "green", challengeId: "a", at: at(20) },
    ],
    [{ entrantId: "green", cost: 3, at: at(15) }],
  );
  assert.deepEqual(
    rows.map((r) => [r.entrantId, r.score, r.rank]),
    [
      ["blue", 8, 1],
      ["red", 8, 2],
      ["green", 1, 3],
      ["idle", 0, 4],
    ],
  );
  // Frozen at minute 45: red's last solve does not count yet.
  const frozen = standings(
    ["red", "blue"],
    challenges,
    [
      { entrantId: "red", challengeId: "a", at: at(10) },
      { entrantId: "red", challengeId: "b", at: at(50) },
      { entrantId: "blue", challengeId: "a", at: at(5) },
    ],
    [],
    at(45),
  );
  assert.deepEqual(
    frozen.map((r) => [r.entrantId, r.score]),
    [
      ["blue", 4],
      ["red", 4],
    ],
  );
});

test("competition slugs are short, lower-case and URL-safe", () => {
  for (const good of ["ctf-2026", "kuz-musobaqasi", "ab1"])
    assert.equal(slugPattern.test(good), true, good);
  for (const bad of ["A", "a1", "-x", "x-", "a b", "a_b", "a".repeat(61)])
    assert.equal(slugPattern.test(bad), false, bad);
});

test("the first three solvers of a challenge get a speed bonus", () => {
  assert.equal(speedBonus(500, 0), 50);
  assert.equal(speedBonus(500, 1), 30);
  assert.equal(speedBonus(500, 2), 15);
  assert.equal(speedBonus(500, 3), 0);
  const rule = { initialPoints: 200, minimumPoints: 200, decay: 1 };
  const rows = standings(
    ["a", "b", "c", "d"],
    new Map([["x", rule]]),
    // Out of order on purpose: places follow the solve times.
    [
      { entrantId: "d", challengeId: "x", at: at(40) },
      { entrantId: "b", challengeId: "x", at: at(20) },
      { entrantId: "a", challengeId: "x", at: at(10) },
      { entrantId: "c", challengeId: "x", at: at(30) },
    ],
    [
      { entrantId: "a", cost: 15, at: at(5), kind: "hint" },
      { entrantId: "d", cost: -25, at: at(50), kind: "award" },
    ],
  );
  const by = Object.fromEntries(rows.map((r) => [r.entrantId, r]));
  assert.deepEqual(
    [by.a, by.b, by.c, by.d].map((r) => [
      r.solvePoints,
      r.speedBonus,
      r.hintCost,
      r.awardPoints,
      r.score,
    ]),
    [
      [200, 20, 15, 0, 205],
      [200, 12, 0, 0, 212],
      [200, 6, 0, 0, 206],
      [200, 0, 0, 25, 225],
    ],
  );
  assert.deepEqual(
    rows.map((r) => r.entrantId),
    ["d", "b", "c", "a"],
  );
});

test("difficulty badges follow the starting value", async () => {
  const { difficultyOf } = await import("../src/lib/challenges/scoring");
  assert.deepEqual([50, 150, 200, 250, 300, 350, 400, 500].map(difficultyOf), [
    "easy",
    "easy",
    "medium",
    "medium",
    "hard",
    "hard",
    "expert",
    "expert",
  ]);
});

test("a category is mastered when every one of its challenges is solved", async () => {
  const { categoryStats, masteredCategories } =
    await import("../src/lib/challenges/strengths");
  const challenges = [
    { id: "c1", category: "Crypto" },
    { id: "c2", category: "Crypto" },
    { id: "w1", category: "Web" },
    { id: "w2", category: "Web" },
    { id: "o1", category: "OSINT" },
  ];
  const values = new Map(challenges.map((c) => [c.id, 100]));
  const stats = categoryStats(challenges, values, ["c1", "c2", "w1", "o1"]);
  // OSINT has a single challenge: too small to count as mastery.
  assert.deepEqual(masteredCategories(stats), ["Crypto"]);
});

test("the countdown reads hours, minutes and seconds", async () => {
  const { formatLeft } = await import("../src/components/challenges/countdown");
  assert.equal(formatLeft(0), "0:00:00");
  assert.equal(formatLeft(-5000), "0:00:00");
  assert.equal(formatLeft((3 * 3600 + 4 * 60 + 5) * 1000 + 999), "3:04:05");
  assert.equal(formatLeft((2 * 86400 + 3600) * 1000), "2 d 01:00:00");
});

test("a bonus hour adds its share to solves of its category inside the window", async () => {
  const {
    standings: rank,
    windowBonus,
    activeBonuses,
  } = await import("../src/lib/challenges/scoring");
  const window = {
    category: "Stego",
    percent: 50,
    startsAt: at(20),
    endsAt: at(50),
  };
  assert.equal(windowBonus(200, "Stego", at(30), [window]), 100);
  assert.equal(windowBonus(200, "Web", at(30), [window]), 0);
  assert.equal(windowBonus(200, "Stego", at(50), [window]), 0);
  assert.equal(
    windowBonus(200, "Web", at(30), [{ ...window, category: null }]),
    100,
  );
  assert.deepEqual(activeBonuses([window], at(25)), [window]);
  assert.deepEqual(activeBonuses([window], at(60)), []);
  const rule = (category: string) => ({
    initialPoints: 200,
    minimumPoints: 200,
    decay: 1,
    category,
  });
  const rows = rank(
    ["early", "inside"],
    new Map([
      ["s1", rule("Stego")],
      ["s2", rule("Stego")],
    ]),
    [
      { entrantId: "early", challengeId: "s1", at: at(10) },
      { entrantId: "inside", challengeId: "s2", at: at(30) },
    ],
    [],
    null,
    [window],
  );
  const by = Object.fromEntries(rows.map((r) => [r.entrantId, r]));
  // Both first solvers (+20 speed); only the solve inside the window gets +100.
  assert.equal(by.early.score, 220);
  assert.equal(by.inside.bonusHour, 100);
  assert.equal(by.inside.score, 320);
});
