// Builds and grades the Intermediate domain exams. Never import this module
// from client components: the questions it builds carry their answers.
import { checkpointById, questionsFor } from "../checkpoints/questions";
import { DOMAINS, type Domain } from "../intermediate/roadmap";
import { random, shuffle } from "../network/practice";
import { TOPIC_EXAMS, topicExam, type TopicExam } from "./topic-exams";
import { gradeTask, publicTask, type TaskSpec } from "./tasks";
import {
  DOMAIN_EXAM_MINUTES,
  DOMAIN_EXAM_PASS,
  PER_MODULE,
  type ExamAnswers,
  type ExamQuestion,
  type ExamResult,
  type ExamResultItem,
} from "./content";

/** A domain that has an exam: every module has a lab with a checkpoint. */
export function examDomain(id: string): Domain | null {
  const domain = DOMAINS.find((d) => d.id === id);
  if (!domain || domain.modules.length === 0) return null;
  const ready = domain.modules.every(
    (m) => m.lab && m.href && checkpointById(`${m.lab}-1`),
  );
  return ready ? domain : null;
}

export const EXAM_DOMAINS = DOMAINS.filter((d) => examDomain(d.id));

/** A roadmap domain's final exam, or a topic exam with its own questions. */
export type ExamSubject = Domain | TopicExam;

export const isTopicExam = (s: ExamSubject): s is TopicExam => "questions" in s;

export const examSubject = (id: string): ExamSubject | null =>
  topicExam(id) ?? examDomain(id);

/** Every exam the teacher page lists: domain exams, then topic exams. */
export const EXAM_SUBJECTS: ExamSubject[] = [...EXAM_DOMAINS, ...TOPIC_EXAMS];

export const examMinutes = (s: ExamSubject) =>
  isTopicExam(s) ? s.minutes : DOMAIN_EXAM_MINUTES;

/** A shuffle of `items` that differs from their order when it can. */
function scrambled(r: () => number, items: number[]) {
  const out = shuffle(r, items);
  return out.length > 1 && out.every((v, i) => v === items[i])
    ? [...out.slice(1), out[0]]
    : out;
}

/**
 * A topic exam for one seed: every question, in a shuffled order with
 * shuffled options. Ids stay those of the bank so answers survive.
 */
function buildTopicExam(exam: TopicExam, seed: number) {
  const r = random(seed);
  return shuffle(
    r,
    exam.questions.map((q, i) => ({ q, i })),
  ).map(({ q, i }) => {
    const order = shuffle(
      r,
      q.options.map((_, n) => n),
    );
    const topic = exam.modules[q.topic];
    // An ordering task's lines, shuffled so the start is never the answer.
    const lines =
      q.task?.kind === "order"
        ? scrambled(
            r,
            q.task.lines.map((_, n) => n),
          )
        : [];
    return {
      ask: q.ask,
      ...(q.code ? { code: q.code } : {}),
      ...(q.preview ? { preview: q.preview } : {}),
      options: order.map((n) => q.options[n]),
      answer: q.task ? -1 : order.indexOf(q.answer),
      explain: q.explain,
      id: `${exam.id}.${i}`,
      module: topic.title,
      href: topic.href,
      points: q.points ?? 1,
      ...(q.task ? { spec: q.task, lines } : {}),
    };
  });
}

/**
 * The exam for one seed: PER_MODULE questions from each module, in module
 * order. The same seed always gives the same questions and option order.
 */
export function buildExam(domain: ExamSubject, seed: number) {
  if (isTopicExam(domain)) return buildTopicExam(domain, seed);
  return domain.modules.flatMap((m, index) => {
    const checkpoint = checkpointById(`${m.lab}-1`)!;
    return questionsFor(checkpoint, seed + index * 7919)
      .slice(0, PER_MODULE)
      .map((q, i) => ({
        ...q,
        id: `${m.lab}.${i}`,
        module: m.title,
        href: m.href!,
        points: 1,
      }));
  });
}

/** A topic question's rendered page, when it has one. */
const previewOf = (q: object): { preview?: string } =>
  "preview" in q && typeof q.preview === "string" ? { preview: q.preview } : {};

/** A built question's task, when it is one. */
const taskOf = (q: object): { spec: TaskSpec; lines: number[] } | null =>
  "spec" in q && q.spec && "lines" in q
    ? (q as { spec: TaskSpec; lines: number[] })
    : null;

/** What the browser gets while the exam runs: no answers, no explanations. */
export const publicQuestions = (
  questions: ReturnType<typeof buildExam>,
): ExamQuestion[] =>
  questions.map((q) => {
    const task = taskOf(q);
    return {
      id: q.id,
      module: q.module,
      ask: q.ask,
      ...(q.code ? { code: q.code } : {}),
      ...previewOf(q),
      options: q.options,
      ...(task ? { task: publicTask(task.spec, task.lines) } : {}),
      ...(q.points !== 1 ? { points: q.points } : {}),
    };
  });

export function gradeExam(
  domain: ExamSubject,
  seed: number,
  answers: ExamAnswers,
): ExamResult {
  const items = buildExam(domain, seed).map((q): ExamResultItem => {
    const raw = answers[q.id];
    const base = {
      id: q.id,
      module: q.module,
      ask: q.ask,
      ...(q.code ? { code: q.code } : {}),
      ...previewOf(q),
      options: q.options,
      explain: q.explain,
      href: q.href,
      points: q.points,
    };
    const task = taskOf(q);
    if (task) {
      const grade = gradeTask(task.spec, q.code, q.points, raw, task.lines);
      return {
        ...base,
        task: publicTask(task.spec, task.lines),
        picked: null,
        answer: -1,
        correct: grade.earned === q.points,
        earned: grade.earned,
        given: grade.given,
        expected: grade.expected,
      };
    }
    const picked =
      typeof raw === "number" &&
      Number.isInteger(raw) &&
      raw >= 0 &&
      raw < q.options.length
        ? raw
        : null;
    const correct = picked === q.answer;
    return {
      ...base,
      picked,
      answer: q.answer,
      correct,
      earned: correct ? q.points : 0,
    };
  });
  const score = items.reduce((sum, i) => sum + i.earned, 0);
  const total = items.reduce((sum, i) => sum + i.points, 0);
  const percent = Math.round((score / total) * 100);
  return {
    items,
    score,
    total,
    percent,
    passed: percent >= DOMAIN_EXAM_PASS,
  };
}
