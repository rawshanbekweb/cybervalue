// Prints a right answer to every task of the JavaScript practical test, as
// the server rebuilds it from the attempt's seed, in the shape a student
// enters it: `tsx tests/e2e/practical-answers.ts <seed>`.
import { buildExam } from "../../src/lib/domain-exam/build";
import { JS_PRACTICAL_EXAM } from "../../src/lib/domain-exam/js-practical-exam";
import { printed, type TaskSpec } from "../../src/lib/domain-exam/tasks";

const exam = buildExam(JS_PRACTICAL_EXAM, Number(process.argv[2]));
process.stdout.write(
  JSON.stringify(
    exam.map((q) => {
      const spec = (q as typeof q & { spec: TaskSpec }).spec;
      switch (spec.kind) {
        case "output":
          return { kind: "output", text: printed(q.code!) };
        case "bug":
          return { kind: "bug", line: spec.line };
        case "fill":
          return { kind: "fill", gaps: spec.blanks };
        case "order":
          return { kind: "order", lines: spec.lines };
        case "code":
          return { kind: "code", text: spec.solution };
      }
    }),
  ),
);
