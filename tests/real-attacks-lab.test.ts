import test from "node:test";
import assert from "node:assert/strict";
import { CHECKPOINT, LESSONS } from "../src/lib/real-attacks/curriculum";
import { huntSolved, shuffledOrder } from "../src/lib/real-attacks/types";
import { LAB_PROGRESS } from "../src/lib/lab-progress";
import { REAL_ATTACKS_POOL } from "../src/lib/checkpoints/real-attacks-pool";
import { checkpointMeta } from "../src/lib/checkpoints/meta";

test("lessons are numbered in order and match the saved progress total", () => {
  assert.deepEqual(
    LESSONS.map((l) => l.id),
    LESSONS.map((_, i) => i + 1),
  );
  assert.equal(LAB_PROGRESS["real-attacks"].total, LESSONS.length);
  assert.ok(checkpointMeta(CHECKPOINT));
  for (const lesson of LESSONS)
    for (const text of [lesson.title, lesson.intro, lesson.task, lesson.hint])
      assert.ok(text.uz.trim() && text.en.trim(), `lesson ${lesson.id}`);
});

test("every attack replay can be won and only touches machines on its map", () => {
  const chains = LESSONS.flatMap((l) =>
    l.widget.type === "chain" ? [{ id: l.id, w: l.widget }] : [],
  );
  assert.equal(chains.length, 7);
  for (const { id, w } of chains) {
    const ids = new Set(w.nodes.map((n) => n.id));
    assert.equal(ids.size, w.nodes.length, `lesson ${id}: unique machines`);
    const held = new Set(w.start);
    for (const s of w.start) assert.ok(ids.has(s));
    for (const node of w.nodes) {
      assert.ok(node.x >= 5 && node.x <= 95, `lesson ${id}: ${node.id} x`);
      assert.ok(node.y >= 5 && node.y <= 95, `lesson ${id}: ${node.id} y`);
    }
    w.stages.forEach((stage, i) => {
      const right = stage.moves.filter((m) => m.ok);
      assert.equal(
        right.length,
        1,
        `lesson ${id} step ${i + 1}: one right move`,
      );
      assert.ok(stage.moves.length >= 3, `lesson ${id} step ${i + 1}`);
      for (const move of stage.moves)
        assert.ok(move.why.uz && move.why.en, `lesson ${id} step ${i + 1}`);
      if (stage.path) {
        const [from, to] = stage.path;
        assert.ok(held.has(from), `lesson ${id} step ${i + 1}: ${from} held`);
        assert.ok(ids.has(to), `lesson ${id} step ${i + 1}: ${to}`);
      }
      for (const hit of stage.hit) {
        assert.ok(ids.has(hit), `lesson ${id} step ${i + 1}: ${hit}`);
        held.add(hit);
      }
    });
    // The right move is not always the first: no pattern to click through.
    const firsts = w.stages.map((s) => s.moves.findIndex((m) => m.ok));
    assert.ok(new Set(firsts).size > 1, `lesson ${id}: right moves vary`);
  }
});

test("log hunts flag real lines and use documentation or private addresses", () => {
  const hunts = LESSONS.flatMap((l) =>
    l.widget.type === "loghunt" ? [l.widget] : [],
  );
  assert.equal(hunts.length, 4);
  for (const hunt of hunts) {
    assert.ok(hunt.bad.length > 0 && hunt.bad.length < hunt.lines.length);
    for (const i of hunt.bad) assert.ok(i >= 0 && i < hunt.lines.length);
    assert.equal(new Set(hunt.bad).size, hunt.bad.length);
    for (const line of hunt.lines)
      for (const ip of line.match(/\b\d{1,3}(?:\.\d{1,3}){3}\b/g) ?? [])
        assert.match(
          ip,
          /^(10\.|192\.0\.2\.|198\.51\.100\.|203\.0\.113\.|169\.254\.169\.254$)/,
          `${ip} is a documentation or private address`,
        );
  }
});

test("breakers, timelines, sorts and the final quiz are solvable", () => {
  for (const lesson of LESSONS) {
    const w = lesson.widget;
    if (w.type === "breaker") {
      for (const link of w.links)
        assert.ok(link.answer >= 0 && link.answer < link.options.length);
      assert.ok(
        new Set(w.links.map((l) => l.answer)).size > 1,
        `lesson ${lesson.id}: answers vary`,
      );
    }
    if (w.type === "timeline") assert.ok(w.events.length >= 5);
    if (w.type === "sort") {
      const buckets = new Set(w.buckets.map((b) => b.id));
      for (const item of w.items) assert.ok(buckets.has(item.bucket));
      for (const b of buckets)
        assert.ok(
          w.items.some((i) => i.bucket === b),
          `bucket ${b} used`,
        );
    }
    if (w.type === "quiz")
      for (const q of w.questions)
        assert.ok(q.answer >= 0 && q.answer < q.options.length);
  }
});

test("timelines start shuffled and every event can be put back", () => {
  for (let n = 1; n <= 12; n++) {
    const order = shuffledOrder(n);
    assert.deepEqual(
      [...order].sort((a, b) => a - b),
      Array.from({ length: n }, (_, i) => i),
      `n=${n}: a permutation`,
    );
    if (n > 1)
      assert.ok(
        order.some((e, i) => e !== i),
        `n=${n}: not already in order`,
      );
  }
});

test("a log hunt is solved by exactly the attack lines", () => {
  assert.ok(huntSolved([3, 1], [1, 3]));
  assert.ok(!huntSolved([1], [1, 3]));
  assert.ok(!huntSolved([1, 3, 4], [1, 3]));
  assert.ok(!huntSolved([1, 4], [1, 3]));
});

test("the checkpoint pool has ten-plus well-formed questions", () => {
  assert.ok(REAL_ATTACKS_POOL.length >= 10);
  for (const item of REAL_ATTACKS_POOL) {
    assert.equal(item.wrong.length, 3);
    const options = [item.right, ...item.wrong].map((o) => o.en);
    assert.equal(new Set(options).size, 4, item.ask.en);
  }
});
