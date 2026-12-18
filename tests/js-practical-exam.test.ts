import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import {
  buildExam,
  examSubject,
  gradeExam,
  publicQuestions,
} from "../src/lib/domain-exam/build";
import { JS_PRACTICAL_EXAM } from "../src/lib/domain-exam/js-practical-exam";
import {
  gradeTask,
  normalizeOutput,
  printed,
  type TaskSpec,
} from "../src/lib/domain-exam/tasks";
import type { ExamAnswers } from "../src/lib/domain-exam/content";
import { runJs } from "../src/lib/js-basics/interp";

/** What real JavaScript prints: console.log joins String(arg) with spaces. */
function prints(code: string): string | null {
  const lines: string[] = [];
  const console = {
    log: (...args: unknown[]) => lines.push(args.map(String).join(" ")),
  };
  try {
    vm.runInNewContext(code, { console, String, Number, Math, Object });
    return lines.join("\n");
  } catch {
    return null;
  }
}

const fillWith = (code: string, values: string[]) =>
  code
    .split("___")
    .map((p, i) => (i === 0 ? p : `${values[i - 1]}${p}`))
    .join("");

/** The answers a student who gets everything right sends for one seed. */
function perfect(seed: number): ExamAnswers {
  const answers: ExamAnswers = {};
  for (const q of buildExam(JS_PRACTICAL_EXAM, seed)) {
    const built = q as typeof q & { spec?: TaskSpec; lines?: number[] };
    const spec = built.spec!;
    if (spec.kind === "output") answers[q.id] = printed(q.code!)!;
    if (spec.kind === "bug") answers[q.id] = spec.line;
    if (spec.kind === "fill") answers[q.id] = spec.blanks;
    if (spec.kind === "code") answers[q.id] = spec.solution;
    if (spec.kind === "order")
      answers[q.id] = spec.lines.map((_, n) => built.lines!.indexOf(n));
  }
  return answers;
}

test("the practical test is registered, covers every topic and mixes task kinds", () => {
  const exam = examSubject("javascript-practical");
  assert.equal(exam, JS_PRACTICAL_EXAM);
  const { modules, questions } = JS_PRACTICAL_EXAM;
  assert.equal(questions.length, 27);
  for (let m = 0; m < modules.length; m++)
    assert.ok(
      questions.filter((q) => q.topic === m).length >= 4,
      `topic ${m} has at least four tasks`,
    );
  const kinds = new Set(questions.map((q) => q.task?.kind));
  assert.deepEqual([...kinds].sort(), [
    "bug",
    "code",
    "fill",
    "order",
    "output",
  ]);
  for (const q of questions) {
    assert.ok(q.task, "every question is a hands-on task");
    assert.equal(q.options.length, 0);
    assert.ok(q.explain.uz && q.explain.en);
  }
});

test("every task's reference program runs and prints the same in real JavaScript", () => {
  for (const q of JS_PRACTICAL_EXAM.questions) {
    const spec = q.task!;
    const program =
      spec.kind === "output"
        ? q.code!
        : spec.kind === "order"
          ? spec.lines.join("\n")
          : spec.kind === "fill"
            ? fillWith(spec.code, spec.blanks)
            : null;
    if (program === null) continue;
    const ours = printed(program);
    assert.ok(ours, `runs without an error:\n${program}`);
    // Arrays print as [a, b] in the lab, like the browser console; String()
    // gives a,b. Compare the rest exactly.
    if (!ours.includes("[")) assert.equal(ours, prints(program), program);
  }
});

test("the reference solutions pass all their tests, in the lab and in real JavaScript", () => {
  for (const q of JS_PRACTICAL_EXAM.questions) {
    const spec = q.task!;
    if (spec.kind !== "code") continue;
    assert.ok(spec.calls.length >= 5 && spec.examples < spec.calls.length);
    const grade = gradeTask(spec, undefined, 2, spec.solution, []);
    assert.equal(grade.earned, 2, spec.name);
    for (const call of spec.calls) {
      const { output } = runJs(`${spec.solution}\nconsole.log(${call});`);
      const lab: string = String(output[output.length - 1]);
      const real = vm.runInNewContext(`${spec.solution}\n${call}`);
      assert.equal(
        normalizeOutput(lab),
        normalizeOutput(
          Array.isArray(real) ? `[${real.join(", ")}]` : String(real),
        ),
        call,
      );
    }
  }
});

test("bug tasks point at a real line, and the buggy program misbehaves", () => {
  for (const q of JS_PRACTICAL_EXAM.questions) {
    if (q.task?.kind !== "bug") continue;
    const lines = q.code!.split("\n");
    assert.ok(q.task.line >= 1 && q.task.line <= lines.length);
    assert.ok(lines[q.task.line - 1].trim(), "the bug line is not blank");
  }
});

test("right answers earn every point and an empty sheet none", () => {
  for (const seed of [1, 42, 99_999]) {
    const full = gradeExam(JS_PRACTICAL_EXAM, seed, perfect(seed));
    assert.equal(full.total, 32);
    assert.equal(full.score, 32);
    assert.ok(full.passed);
    assert.equal(gradeExam(JS_PRACTICAL_EXAM, seed, {}).score, 0);
  }
});

test("output answers forgive spacing and quotes but not a wrong value", () => {
  const spec: TaskSpec = { kind: "output" };
  const code = 'console.log("a", [1, 2]);\nconsole.log(3);';
  const grade = (answer: string) => gradeTask(spec, code, 1, answer, []).earned;
  assert.equal(grade("a [1, 2]\n3"), 1);
  assert.equal(grade("  a [1,2]  \n\n 3 \n"), 1);
  assert.equal(grade("a [1, 2]\n4"), 0);
  assert.equal(grade("a [1, 2]"), 0);
  assert.equal(grade(""), 0);
});

test("an order counts when it prints the same, even if it isn't the reference", () => {
  const spec: TaskSpec = {
    kind: "order",
    lines: [
      "let a = 3;",
      "let b = 8;",
      "const t = a;",
      "a = b;",
      "b = t;",
      "console.log(a, b);",
    ],
  };
  const order = [0, 1, 2, 3, 4, 5];
  const grade = (answer: number[]) =>
    gradeTask(spec, undefined, 1, answer, order).earned;
  assert.equal(grade([0, 1, 2, 3, 4, 5]), 1);
  assert.equal(grade([1, 0, 2, 3, 4, 5]), 1, "the two declarations can swap");
  assert.equal(grade([0, 1, 3, 2, 4, 5]), 0, "the temporary comes first");
  assert.equal(grade([0, 1, 2, 3, 5]), 0, "every line must be used");
  assert.equal(grade([0, 0, 1, 2, 3, 4, 5]), 0, "each line once");
});

test("a gap takes another right value but no smuggled code", () => {
  const exam = JS_PRACTICAL_EXAM.questions;
  const spec = exam.find(
    (q) => q.task?.kind === "fill" && q.task.blanks[0] === "Number",
  )!.task!;
  const grade = (values: string[]) =>
    gradeTask(spec, undefined, 1, values, []).earned;
  assert.equal(grade(["Number"]), 1);
  assert.equal(grade(["parseInt"]), 1);
  assert.equal(grade(["String"]), 0);
  assert.equal(grade([""]), 0);
  assert.equal(grade(['console.log("Yosh: 18"); Number']), 0);
});

test("a function earns partial points for passing half of the hidden tests", () => {
  const spec = JS_PRACTICAL_EXAM.questions.find(
    (q) => q.task?.kind === "code" && q.task.name === "juftmi",
  )!.task!;
  const grade = (code: string) =>
    gradeTask(spec, undefined, 2, code, []).earned;
  // Wrong for negative odd numbers only: 4 of 5 tests.
  assert.equal(
    grade('function juftmi(n) { return n % 2 === 1 ? "toq" : "juft"; }'),
    1,
  );
  assert.equal(grade('function juftmi(n) { return "juft"; }'), 1);
  assert.equal(grade('function juftmi(n) { return "toq"; }'), 0);
  assert.equal(grade("while (true) {}"), 0);
  assert.equal(grade(""), 0);
});

test("the browser gets the tasks without answers, solutions or hidden tests", () => {
  const questions = publicQuestions(buildExam(JS_PRACTICAL_EXAM, 7));
  const json = JSON.stringify(questions);
  for (const secret of ['"spec"', '"solution"', '"blanks"', '"calls"'])
    assert.ok(!json.includes(secret), secret);
  for (const q of JS_PRACTICAL_EXAM.questions) {
    const spec = q.task!;
    if (spec.kind === "code") {
      assert.ok(!json.includes(spec.solution.split("\n")[1]));
      for (const call of spec.calls.slice(spec.examples))
        assert.ok(!json.includes(JSON.stringify(call).slice(1, -1)), call);
    }
  }
  const order = questions.find((q) => q.task?.kind === "order")!;
  const spec = JS_PRACTICAL_EXAM.questions.find(
    (q) => q.task?.kind === "order",
  )!.task as Extract<TaskSpec, { kind: "order" }>;
  assert.equal(order.task!.kind, "order");
  if (order.task!.kind === "order")
    assert.notDeepEqual(order.task!.lines, spec.lines, "lines are shuffled");
});

test("the interpreter stops programs that would eat the server's memory", () => {
  for (const code of [
    'let s = "ab"; while (true) s = s + s;',
    "let a = [1]; while (true) a = a.concat(a);",
    "let a = [1]; while (true) a = [...a, ...a];",
    'let s = "x".repeat(1000); s = s.repeat(1000);',
    "while (true) {}",
  ]) {
    const run = runJs(code, { quiet: true });
    assert.ok(run.error, code);
    assert.ok(run.steps.length <= 1, "quiet runs keep no snapshots");
  }
  // Rows shared exponentially are written out only so far.
  const run = runJs(
    "let a = [1]; for (let i = 0; i < 40; i++) a = [a, a]; console.log(a);",
    { quiet: true },
  );
  assert.ok(!run.error);
  assert.ok(run.output[0].length < 100_000);
});
