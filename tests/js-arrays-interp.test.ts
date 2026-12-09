import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import { runJs } from "../src/lib/js-basics/interp";

const out = (code: string) => runJs(code).output;

/** What real JavaScript prints, with arrays shown the lab's way. */
function real(code: string): string[] {
  const lines: string[] = [];
  const fmt = (v: unknown, nested = false): string => {
    if (typeof v === "string") return nested ? JSON.stringify(v) : v;
    if (Array.isArray(v)) return `[${v.map((x) => fmt(x, true)).join(", ")}]`;
    if (v && typeof v === "object") {
      const keys = Object.keys(v);
      return keys.length
        ? `{ ${keys.map((k) => `${k}: ${fmt((v as Record<string, unknown>)[k], true)}`).join(", ")} }`
        : "{}";
    }
    return String(v);
  };
  vm.runInNewContext(code, {
    console: {
      log: (...a: unknown[]) => lines.push(a.map((x) => fmt(x)).join(" ")),
    },
  });
  return lines;
}

const SAME = [
  "const [a, b = 5, ...rest] = [1, undefined, 3, 4]; console.log(a, b, rest);",
  "const { ism, yosh: y = 18 } = { ism: 'Ali' }; console.log(ism, y);",
  "let x = 1, y = 2; [x, y] = [y, x]; console.log(x, y);",
  "for (const [i, v] of [[0, 'a'], [1, 'b']]) console.log(i, v);",
  "const f = ({ n, k = 2 }) => n * k; console.log(f({ n: 4 }));",
  "console.log([10, 9, 1, 100].sort(), [10, 9, 1, 100].sort((a, b) => a - b));",
  "const a = [1, 2, 3, 4, 5]; const r = a.splice(1, 2, 'x'); console.log(a, r);",
  "const a = [1, 2, 3]; console.log(a.splice(-1), a);",
  "console.log([1, [2, [3, [4]]]].flat(), [1, [2, [3]]].flat(2));",
  "console.log([1, 2].concat([3], 4, [[5]]));",
  "console.log([5, 6, 7].at(-1), [5, 6, 7].findIndex((x) => x > 5), [1, 2, 1].lastIndexOf(1));",
  "console.log(new Array(3).fill(0).length, [1, 2, 3, 4].fill(9, 1, 3));".replace(
    "new Array(3)",
    "Array.from({ length: 3 })",
  ),
  "console.log(Array.isArray([]), Array.isArray('x'), Array.from('abc'), Array.from({ length: 3 }, (_, i) => i * i));",
  "console.log(Object.keys({ a: 1, b: 2 }), Object.values({ a: 1, b: 2 }), Object.entries({ a: 1 }));",
  "console.log([1, 2, 3].flatMap((x) => [x, x * 10]), [3, 8, 2].findLast((x) => x > 1));",
  "const a = [1, 2, 3]; a.length = 1; console.log(a, String(a), a.toString());",
  "console.log([3, 1, 2].reduce((s, x) => s + x, 0), [[1, 2], [3]].map(([a, b = 0]) => a + b));",
  "const m = [[1, 2], [3, 4]]; let s = 0; for (const row of m) for (const v of row) s += v; console.log(s, m[1][0]);",
  "const people = [{ n: 'B', a: 30 }, { n: 'A', a: 20 }]; people.sort((p, q) => p.a - q.a); console.log(people.map(({ n }) => n).join());",
];

test("the arrays lab's JavaScript matches real JavaScript", () => {
  for (const code of SAME) assert.deepEqual(out(code), real(code), code);
});

test("errors in destructuring are the real ones", () => {
  assert.equal(runJs("const { a } = null;").error?.kind, "TypeError");
  assert.equal(runJs("const [a] = 5;").error?.kind, "TypeError");
  assert.equal(runJs("[].reduce((a, b) => a + b);").error?.kind, "TypeError");
});

test("array tracking records arrays and what happened to them", () => {
  const r = runJs(
    "const a = [1, 2];\nconst b = a;\na.push(3);\nconst x = a.pop();\nconst d = a.map((n) => n * 2);\na[0] = 9;",
    { arrays: true },
  );
  assert.ok(!r.error);
  const last = r.steps.at(-1)!;
  const shared = last.arrays!.find((v) => v.names.includes("a"))!;
  assert.deepEqual(shared.names, ["a", "b"]);
  assert.deepEqual(shared.items, ["9", "2"]);
  const kinds = r.steps.flatMap((s) => s.ops ?? []).map((o) => o.kind);
  for (const k of ["push", "pop", "visit", "write"])
    assert.ok(kinds.includes(k as never), k);
  const pop = r.steps.flatMap((s) => s.ops ?? []).find((o) => o.kind === "pop");
  assert.equal(pop?.value, "3");
  // Without tracking nothing extra is recorded.
  assert.equal(runJs("const a = [1];").steps[0].arrays, undefined);
  // Nested arrays come as rows.
  const m = runJs("const m = [[1, 2], [3]];", { arrays: true }).steps.at(-1)!;
  assert.deepEqual(m.arrays![0].items, [["1", "2"], ["3"]]);
});

test("runaway arrays are stopped", () => {
  assert.equal(
    runJs("const a = []; a[10000000] = 1;").error?.kind,
    "RangeError",
  );
  assert.equal(runJs("const a = []; a.length = -1;").error?.kind, "RangeError");
});

test("a 2D row lights up inside its parent, and map's result is shown as it is built", () => {
  const r = runJs("const t = [[1, 2], [3, 4]];\nconst x = t[1][0];", {
    arrays: true,
  });
  const last = r.steps.at(-1)!;
  assert.equal(last.arrays!.length, 1);
  assert.ok(
    r.steps
      .flatMap((s) => s.ops ?? [])
      .some((o) => o.kind === "read" && o.index === 1 && o.inner === 0),
  );
  const m = runJs("const a = [1, 2, 3];\nconst d = a.map((x) => x * 2);", {
    arrays: true,
  });
  const building = m.steps.find((s) =>
    s.arrays?.some((v) => v.names[0] === "map(…) →" && v.items.length === 2),
  );
  assert.ok(building, "the half-built result is drawn");
  assert.deepEqual(
    runJs("console.log([1, , 3].map((x) => x * 2).length);").output,
    ["3"],
  );
});
