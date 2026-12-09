import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import {
  buildExam,
  examSubject,
  gradeExam,
  isTopicExam,
  publicQuestions,
} from "../src/lib/domain-exam/build";
import { JS_ARRAYS_EXAM } from "../src/lib/domain-exam/js-arrays-exam";
import { JS_THROWS } from "../src/lib/domain-exam/js-exam";
import { JS_ARRAYS_POOL } from "../src/lib/checkpoints/js-arrays-pool";
import { runJs } from "../src/lib/js-basics/interp";

/** What real JavaScript prints: console.log joins String(arg) with spaces. */
function prints(code: string): string {
  const lines: string[] = [];
  const console = {
    log: (...args: unknown[]) => lines.push(args.map(String).join(" ")),
  };
  try {
    vm.runInNewContext(code, { console, String });
    return lines.join("\n");
  } catch {
    return JS_THROWS[1];
  }
}

test("the arrays exam is well formed and every module is covered", () => {
  const exam = examSubject("javascript-arrays");
  assert.ok(exam && isTopicExam(exam));
  assert.equal(JS_ARRAYS_EXAM.questions.length, 40);
  const perTopic = JS_ARRAYS_EXAM.modules.map(
    (_, t) => JS_ARRAYS_EXAM.questions.filter((q) => q.topic === t).length,
  );
  for (const n of perTopic) assert.ok(n >= 8, String(perTopic));
  for (const q of JS_ARRAYS_EXAM.questions) {
    assert.ok(q.answer >= 0 && q.answer < q.options.length, q.ask.en);
    assert.ok(q.ask.uz && q.explain.uz && q.explain.en, q.ask.en);
    assert.equal(new Set(q.options.map((o) => o.en)).size, q.options.length);
  }
  const built = buildExam(exam, 7);
  const right = Object.fromEntries(built.map((q) => [q.id, q.answer]));
  assert.equal(gradeExam(exam, 7, right).percent, 100);
  assert.ok(!("answer" in publicQuestions(built)[0]));
});

test("every exam answer is what the code really prints", () => {
  for (const q of JS_ARRAYS_EXAM.questions) {
    assert.ok(q.code, q.ask.en);
    const printed = prints(q.code!);
    assert.equal(q.options[q.answer].en, printed, q.code);
    for (const [i, o] of q.options.entries())
      if (i !== q.answer) assert.notEqual(o.en, printed, q.code);
  }
});

test("every checkpoint question with code prints its right answer", () => {
  assert.ok(JS_ARRAYS_POOL.length >= 15);
  for (const item of JS_ARRAYS_POOL) {
    assert.equal(item.wrong.length, 3, item.ask.en);
    if (!item.code) continue;
    // The lab's own interpreter and real JavaScript agree.
    const lab = runJs(item.code).output.join("\n");
    assert.equal(lab, item.right.en, item.code);
    for (const w of item.wrong) assert.notEqual(w.en, lab, item.code);
  }
});
