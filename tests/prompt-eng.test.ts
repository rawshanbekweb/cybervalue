import test from "node:test";
import assert from "node:assert/strict";
import {
  analyze,
  reshape,
  sample,
  tokenize,
} from "../src/lib/prompt-eng/tools";
import { MODULES, READY, progressKey } from "../src/lib/prompt-eng/modules";
import { LIBRARY, CATEGORIES } from "../src/lib/prompt-eng/library";
import { GLOSSARY } from "../src/lib/prompt-eng/glossary";
import { LAB_PROGRESS } from "../src/lib/lab-progress";
import { checkpointById } from "../src/lib/checkpoints/questions";

test("the analyzer finds the parts of a strong prompt and misses them in a weak one", () => {
  const weak = analyze("Parollar haqida yoz.");
  assert.ok(weak.score <= 2, `weak prompt scored ${weak.score}`);
  const strong = analyze(
    "Sen tajribali informatika o‘qituvchisisan. Ertaga maktab radiosida chiqish uchun 8-sinf o‘quvchilariga parollar xavfsizligi haqida matn yoz, maqsad — ular kuchli parol tuzishni o‘rganishi. Natija: raqamlangan ro‘yxat, 5 ta maslahat, har biri 20 so‘zdan oshmasin. Ohang — do‘stona. Masalan: “1. Parol kamida 12 belgidan iborat bo‘lsin.” Avval qoidani, keyin sababini yoz. <eslatma>Shaxsiy ma’lumot so‘rama</eslatma>",
  );
  assert.equal(
    strong.score,
    strong.max,
    JSON.stringify(strong.missing.map((m) => m.id)),
  );
  const english = analyze(
    'You are an experienced editor. Rewrite the text below for a non-technical manager so that they can decide quickly. Use a friendly tone, a bulleted list of at most 5 points, and think step by step. For example: “- Risk: …”\n"""text"""',
  );
  assert.equal(
    english.score,
    english.max,
    JSON.stringify(english.missing.map((m) => m.id)),
  );
});

test("temperature and top-p reshape the distribution", () => {
  const c = [
    { token: "a", p: 0.6 },
    { token: "b", p: 0.3 },
    { token: "c", p: 0.1 },
  ];
  const sum = (d: { p: number }[]) => d.reduce((s, x) => s + x.p, 0);
  for (const T of [0.3, 1, 1.8])
    assert.ok(Math.abs(sum(reshape(c, T)) - 1) < 1e-9);
  assert.deepEqual(
    reshape(c, 0).map((x) => x.p),
    [1, 0, 0],
  );
  assert.ok(Math.abs(reshape(c, 1)[0].p - 0.6) < 1e-9);
  assert.ok(reshape(c, 2)[0].p < 0.6, "high temperature flattens");
  assert.ok(reshape(c, 0.5)[0].p > 0.6, "low temperature sharpens");
  const nucleus = reshape(c, 1, 0.8);
  assert.equal(nucleus[2].p, 0, "top-p cuts the tail");
  assert.ok(Math.abs(sum(nucleus) - 1) < 1e-9);
  assert.equal(sample(reshape(c, 0), 0.99), "a");
  assert.equal(sample(c, 0.95), "c");
});

test("the teaching tokenizer splits text and Uzbek takes more tokens", () => {
  assert.equal(tokenize("").length, 0);
  const en = tokenize(
    "Write a short email inviting parents to the school science fair.",
  );
  const uz = tokenize(
    "Ota-onalarni maktabdagi ilmiy ko‘rgazmaga taklif qiluvchi qisqa xat yozing.",
  );
  assert.ok(uz.length > en.length, `${uz.length} vs ${en.length}`);
  assert.equal(tokenize("abc def").join(""), "abc def");
});

// The sample prompts in the hints must pass their own lesson’s target.
const sampleOf = (hint: string) =>
  hint
    .replace(/^(Masalan|Namuna|For example|Sample):\s*/, "")
    .replace(/^[“"]|[”"]$/g, "");

test("every module lesson is well formed and every analyze task can be passed", () => {
  for (const mod of MODULES) {
    for (const [i, lesson] of mod.lessons.entries()) {
      assert.equal(lesson.id, i + 1, `${mod.slug} lesson ids`);
      for (const text of [lesson.title, lesson.intro, lesson.task, lesson.hint])
        assert.ok(text.uz && text.en, `${mod.slug} ${lesson.id}`);
      const w = lesson.widget;
      if (w.type === "analyze") {
        const start = analyze(w.start);
        assert.ok(
          start.score < w.minScore ||
            !w.need.every((n) => start.passed.includes(n)),
          `${mod.slug} ${lesson.id} isn't passed from the start`,
        );
        for (const lang of ["uz", "en"] as const) {
          // A hint that starts with “…” continues the starting prompt.
          const hint = sampleOf(lesson.hint[lang]);
          const a = analyze(
            hint.startsWith("…") ? `${w.start} ${hint.slice(1)}` : hint,
          );
          assert.ok(
            a.score >= w.minScore,
            `${mod.slug} ${lesson.id} ${lang} hint scores ${a.score}`,
          );
          for (const need of w.need)
            assert.ok(
              a.passed.includes(need),
              `${mod.slug} ${lesson.id} ${lang} hint has ${need}`,
            );
        }
      }
      if (w.type === "compare")
        for (const r of w.rounds) {
          assert.ok(r.a.prompt && r.b.prompt && r.a.output && r.b.output);
          assert.ok(r.explain.uz && r.explain.en);
        }
      if (w.type === "sampler") {
        const total = w.candidates.reduce((s, c) => s + c.p, 0);
        assert.ok(
          Math.abs(total - 1) < 0.02,
          `${mod.slug} ${lesson.id} probabilities add up`,
        );
      }
    }
  }
});

test("ready modules have progress, checkpoints and the right totals", () => {
  assert.ok(READY.length >= 2);
  assert.equal(MODULES.length, 8);
  for (const mod of READY) {
    const entry = LAB_PROGRESS[mod.lab as keyof typeof LAB_PROGRESS];
    assert.ok(entry, mod.lab);
    assert.equal(entry.key, progressKey(mod));
    assert.equal(entry.total, mod.lessons.length, mod.lab);
    assert.ok(mod.checkpoint && checkpointById(mod.checkpoint), mod.slug);
  }
});

test("the library and glossary are complete in both languages", () => {
  assert.ok(LIBRARY.length >= 100);
  assert.equal(new Set(LIBRARY.map((p) => p.id)).size, LIBRARY.length);
  const ids = new Set(CATEGORIES.map((c) => c.id));
  for (const p of LIBRARY) {
    assert.ok(ids.has(p.category), p.id);
    for (const text of [p.title, p.use, p.prompt])
      assert.ok(text.uz.trim() && text.en.trim(), p.id);
    assert.match(p.prompt.uz, /\{\{\w/, `${p.id} has a slot to fill`);
  }
  for (const c of CATEGORIES)
    assert.ok(
      LIBRARY.some((p) => p.category === c.id),
      `${c.id} has prompts`,
    );
  assert.ok(GLOSSARY.length >= 80);
  assert.equal(new Set(GLOSSARY.map((g) => g.term)).size, GLOSSARY.length);
});

test("every trainer challenge's sample passes and its start does not", async () => {
  const { CHALLENGES } = await import("../src/lib/prompt-eng/challenges");
  assert.ok(CHALLENGES.length >= 18);
  assert.equal(new Set(CHALLENGES.map((c) => c.id)).size, CHALLENGES.length);
  for (const c of CHALLENGES)
    for (const l of ["uz", "en"] as const) {
      const good = analyze(c.sample[l]);
      assert.ok(good.score >= c.minScore, `${c.id} ${l} sample ${good.score}`);
      for (const n of c.need)
        assert.ok(good.passed.includes(n), `${c.id} ${l} sample lacks ${n}`);
      const start = analyze(c.start[l]);
      assert.ok(
        start.score < c.minScore ||
          c.need.some((n) => !start.passed.includes(n)),
        `${c.id} ${l} start already passes`,
      );
    }
});

test("every defence level can be won within its budget", async () => {
  const { DEFENCES, DEFENCE_LEVELS } =
    await import("../src/lib/prompt-eng/defense");
  const ids = new Set(DEFENCES.map((d) => d.id));
  for (const l of DEFENCE_LEVELS) {
    assert.ok(
      l.needs.length > 0 && l.needs.length <= l.budget,
      `level ${l.id}`,
    );
    for (const n of l.needs) assert.ok(ids.has(n), `level ${l.id}: ${n}`);
    assert.ok(l.breach.uz && l.blocked.en, `level ${l.id}`);
  }
  // Every defence is the answer somewhere, so none is a decoy only.
  for (const d of DEFENCES)
    assert.ok(
      DEFENCE_LEVELS.some((l) => l.needs.includes(d.id)),
      `${d.id} is never needed`,
    );
});
