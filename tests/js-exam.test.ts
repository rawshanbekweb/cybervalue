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
import { JS_EXAM, JS_THROWS } from "../src/lib/domain-exam/js-exam";

test("the JavaScript exam is well formed and every module is covered", () => {
  const exam = examSubject("javascript-functions");
  assert.ok(exam && isTopicExam(exam));
  assert.ok(JS_EXAM.questions.length >= 40);
  const perTopic = JS_EXAM.modules.map(
    (_, t) => JS_EXAM.questions.filter((q) => q.topic === t).length,
  );
  for (const n of perTopic) assert.ok(n >= 8, String(perTopic));
  for (const q of JS_EXAM.questions) {
    assert.ok(q.answer >= 0 && q.answer < q.options.length, q.ask.en);
    assert.ok(q.ask.uz && q.explain.uz && q.explain.en, q.ask.en);
    assert.equal(new Set(q.options.map((o) => o.en)).size, q.options.length);
  }
  const built = buildExam(exam, 5);
  const right = Object.fromEntries(built.map((q) => [q.id, q.answer]));
  assert.equal(gradeExam(exam, 5, right).percent, 100);
  assert.ok(!("answer" in publicQuestions(built)[0]));
});

// Every question with code is run for real: the right option must be exactly
// what the console prints (or the "throws" option when it throws), and no
// wrong option may also be what it prints. "How many lines" questions count
// the printed lines.
test("every answer is what the code really prints", () => {
  const coded = JS_EXAM.questions.filter((q) => q.code);
  assert.ok(coded.length >= 38);
  for (const q of coded) {
    const lines: string[] = [];
    const console = {
      log: (...args: unknown[]) => lines.push(args.map(String).join(" ")),
    };
    let printed: string;
    try {
      vm.runInNewContext(q.code!, { console, String });
      printed = q.ask.en.startsWith("How many lines")
        ? String(lines.length)
        : lines.join("\n");
    } catch {
      printed = JS_THROWS[1];
    }
    assert.equal(q.options[q.answer].en, printed, q.code);
    for (const [i, o] of q.options.entries())
      if (i !== q.answer) assert.notEqual(o.en, printed, q.code);
  }
});
