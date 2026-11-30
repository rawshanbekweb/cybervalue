import test from "node:test";
import assert from "node:assert/strict";
import {
  buildExam,
  examSubject,
  gradeExam,
  isTopicExam,
  publicQuestions,
} from "../src/lib/domain-exam/build";
import { PE_EXAM } from "../src/lib/domain-exam/pe-exam";
import { MODULES } from "../src/lib/prompt-eng/modules";

test("the prompt engineering exam covers every module with five questions", () => {
  const exam = examSubject("prompt-engineering");
  assert.ok(exam && isTopicExam(exam));
  assert.equal(PE_EXAM.questions.length, 40);
  assert.deepEqual(
    PE_EXAM.modules.map(
      (_, t) => PE_EXAM.questions.filter((q) => q.topic === t).length,
    ),
    MODULES.map(() => 5),
  );
  assert.deepEqual(
    PE_EXAM.modules.map((m) => m.href),
    MODULES.map((m) => `/prompt-engineering/${m.slug}`),
  );
  for (const q of PE_EXAM.questions) {
    assert.ok(q.answer >= 0 && q.answer < q.options.length, q.ask.en);
    assert.ok(q.ask.uz && q.explain.uz && q.explain.en, q.ask.en);
    assert.equal(new Set(q.options.map((o) => o.en)).size, q.options.length);
    assert.equal(new Set(q.options.map((o) => o.uz)).size, q.options.length);
  }
  const built = buildExam(exam, 11);
  const right = Object.fromEntries(built.map((q) => [q.id, q.answer]));
  assert.equal(gradeExam(exam, 11, right).percent, 100);
  // Shuffled options: the right answer isn't always first for the student.
  assert.ok(built.some((q) => q.answer !== 0));
  assert.ok(!("answer" in publicQuestions(built)[0]));
});
