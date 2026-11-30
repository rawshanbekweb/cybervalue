import test from "node:test";
import assert from "node:assert/strict";
import { runJs, MAX_STEPS } from "../src/lib/js-basics/interp";
import { LESSONS } from "../src/lib/js-basics/curriculum";

const out = (code: string) => runJs(code).output;

test("the interpreter runs the beginner course's JavaScript", () => {
  assert.deepEqual(out('console.log("Salom", 2 + 3);'), ["Salom 5"]);
  assert.deepEqual(out('console.log("5" + 3, "10" - 4, 17 % 5, 2 ** 3);'), [
    "53 6 2 8",
  ]);
  assert.deepEqual(
    out("const a = [1, 2]; console.log(a, { x: 1 }, typeof null);"),
    ["[1, 2] { x: 1 } object"],
  );
  assert.deepEqual(
    out("let s = 0; for (let i = 1; i <= 4; i++) s += i; console.log(s);"),
    ["10"],
  );
  assert.deepEqual(
    out(
      "let n = 3; while (n > 0) { n--; if (n === 1) break; } console.log(n);",
    ),
    ["1"],
  );
  assert.deepEqual(out("for (const c of 'ab') console.log(c);"), ["a", "b"]);
  assert.deepEqual(
    out("const f = (x = 2) => x * 10; console.log(f(), f(5));"),
    ["20 50"],
  );
  assert.deepEqual(
    out(
      "function mk() { let c = 0; return () => ++c; } const inc = mk(); inc(); console.log(inc());",
    ),
    ["2"],
  );
  assert.deepEqual(
    out(
      "console.log([3, 1, 2].map((n) => n * 2).filter((n) => n > 2).join('-'));",
    ),
    ["6-4"],
  );
  assert.deepEqual(
    out(
      "console.log([1, 2, 3].reduce((a, b) => a + b, 0), 'abc'.toUpperCase());",
    ),
    ["6 ABC"],
  );
  assert.deepEqual(
    out("console.log(hoisted()); function hoisted() { return 'ok'; }"),
    ["ok"],
  );
  assert.deepEqual(
    out("var v; console.log(v); let a = 1; { let a = 2; } console.log(a);"),
    ["undefined", "1"],
  );
});

test("errors read like the browser's and stop the run", () => {
  const cases: [string, string, string][] = [
    ["const x = 1; x = 2;", "TypeError", "Assignment to constant variable."],
    ["console.log(y);", "ReferenceError", "y is not defined"],
    [
      "console.log(z); let z = 1;",
      "ReferenceError",
      "Cannot access 'z' before initialization",
    ],
    ["let q = 1; q();", "TypeError", "q is not a function"],
    [
      "function f() { return f(); } f();",
      "RangeError",
      "Maximum call stack size exceeded",
    ],
    ["console.log(1", "SyntaxError", "Unexpected token"],
  ];
  for (const [code, kind, message] of cases) {
    const r = runJs(code);
    assert.equal(r.error?.kind, kind, code);
    assert.ok(r.error!.message.startsWith(message), r.error!.message);
  }
  const loop = runJs("while (true) {}");
  assert.equal(loop.error?.kind, "StepLimit");
  assert.equal(loop.steps.length, MAX_STEPS);
});

test("code can't reach JavaScript's real globals or prototypes", () => {
  for (const code of [
    "[].constructor.constructor('return 1')()",
    "globalThis.alert(1)",
    "window.location",
    "Math.constructor.constructor('return this')()",
    "'x'.constructor('y')",
    "const o = {}; o.__proto__ = 1;",
    "this.x",
    "eval('1')",
  ]) {
    const r = runJs(code);
    assert.ok(r.error, code);
  }
  // Prototype members simply aren't there.
  assert.deepEqual(out("console.log(({}).constructor, [].constructor);"), [
    "undefined undefined",
  ]);
});

test("each step records the line, the call stack and the console", () => {
  const r = runJs(
    "function sq(n) {\n  return n * n;\n}\nconst a = sq(3);\nconsole.log(a);",
  );
  const call = r.steps.find((s) => s.event === "call")!;
  assert.equal(call.detail, "sq(3)");
  assert.deepEqual(
    call.frames.map((f) => f.name),
    ["Global", "sq"],
  );
  assert.deepEqual(call.frames[1].vars, [
    { name: "n", value: "3", kind: "param" },
  ]);
  const ret = r.steps.find((s) => s.event === "return")!;
  assert.equal(ret.detail, "9");
  assert.equal(ret.frames[1].returning, "9");
  const last = r.steps[r.steps.length - 1];
  assert.deepEqual(last.output, ["9"]);
  assert.deepEqual(last.frames.length, 1);
  assert.ok(last.frames[0].vars.some((v) => v.name === "a" && v.value === "9"));
});

// A solution for every code lesson: the goals are reachable.
const SOLUTIONS: Record<number, string> = {
  1: 'console.log("Salom, dunyo!");\nconsole.log("Mening ismim Ali");\nconsole.log(7 * 6);',
  2: 'const shahar = "Toshkent";\nlet yosh = 14;\nyosh++;\nconsole.log(shahar, yosh);',
  4: "const narx = 12000;\nconst soni = 3;\nconsole.log(`${soni} ta non: ${narx * soni} so‘m`);",
  5: 'const ball = 85;\nif (ball >= 90) {\n  console.log("A");\n} else if (ball >= 80) {\n  console.log("B");\n} else if (ball >= 70) {\n  console.log("C");\n} else {\n  console.log("D");\n}',
  6: 'let jami = 0;\nfor (let i = 1; i <= 5; i++) {\n  console.log(i);\n  jami += i;\n}\nconsole.log("Jami:", jami);',
  7: 'function salomlash() {\n  console.log("Salom!");\n}\nsalomlash();\nsalomlash();\nsalomlash();',
  8: "function yuza(eni, boyi) {\n  return eni * boyi;\n}\nconsole.log(yuza(3, 5));\nconsole.log(yuza(10, 2));",
  9: "let hisob = 0;\nfunction oshir() {\n  let qadam = 1;\n  hisob = hisob + qadam;\n}\noshir();\noshir();\noshir();\nconsole.log(hisob);",
  10: "const ikkiBaravar = (x) => x * 2;\nconsole.log(ikkiBaravar(7));",
  11: "const sonlar = [1, 2, 3, 4, 5, 6];\nconst juftlar = sonlar.filter((n) => n % 2 === 0);\nconst kvadratlar = juftlar.map((n) => n * n);\nconsole.log(kvadratlar);",
  12: "function faktorial(n) {\n  if (n === 1) return 1;\n  return n * faktorial(n - 1);\n}\nconsole.log(faktorial(5));",
};

test("every code lesson can be solved, and its starting code doesn't solve it", () => {
  assert.equal(LESSONS.length, 12);
  for (const lesson of LESSONS) {
    if (lesson.widget.type !== "js") continue;
    const solution = SOLUTIONS[lesson.id];
    assert.ok(solution, `lesson ${lesson.id} has a solution`);
    const solved = runJs(solution);
    for (const goal of lesson.widget.goals)
      assert.ok(goal.check(solved), `lesson ${lesson.id}: ${goal.label.en}`);
    const start = runJs(lesson.widget.start);
    assert.ok(
      !lesson.widget.goals.every((g) => g.check(start)),
      `lesson ${lesson.id} isn't solved from the start`,
    );
  }
});

test("lesson 9 starts with the scope error it teaches", () => {
  const start = runJs(
    LESSONS[8].widget.type === "js" ? LESSONS[8].widget.start : "",
  );
  assert.equal(start.error?.kind, "ReferenceError");
  assert.equal(start.error?.message, "qadam is not defined");
});

const START_SOLUTIONS: Record<number, string> = {
  1: 'console.log("Salom, men Aziza");',
  2: 'console.log(2 + 3);\nconsole.log("2" + "3");\nconsole.log(12 * 3);\nconsole.log(20 / 5);',
  3: 'let ism = "Madina";\nconsole.log("Salom, " + ism);',
  4: "let ochko = 0;\nochko = ochko + 10;\nochko = ochko + 10;\nochko = ochko + 10;\nconsole.log(ochko);",
  6: 'const yosh = 5;\nif (yosh >= 7) {\n  console.log("Maktabga boradi");\n} else {\n  console.log("Bog‘chaga boradi");\n}',
  7: 'for (let i = 1; i <= 5; i++) {\n  console.log("Salom!");\n}',
  8: 'function salom() {\n  console.log("Salom, do‘stim!");\n}\nsalom();\nsalom();\nsalom();',
  9: 'function salom(ism) {\n  console.log("Salom, " + ism + "!");\n}\nsalom("Ali");\nsalom("Madina");\nsalom("Sardor");',
};

test("the beginners' lab: every code lesson works from its start and can be solved", async () => {
  const { LESSONS: START } = await import("../src/lib/js-start/curriculum");
  assert.equal(START.length, 10);
  for (const lesson of START) {
    if (lesson.widget.type !== "js") continue;
    const start = runJs(lesson.widget.start);
    // Gentle: the starting code always runs.
    assert.equal(
      start.error,
      undefined,
      `lesson ${lesson.id} starts without errors`,
    );
    assert.ok(
      !lesson.widget.goals.every((g) => g.check(start)),
      `lesson ${lesson.id} isn't solved from the start`,
    );
    const solved = runJs(START_SOLUTIONS[lesson.id]);
    for (const goal of lesson.widget.goals)
      assert.ok(goal.check(solved), `lesson ${lesson.id}: ${goal.label.en}`);
  }
});
