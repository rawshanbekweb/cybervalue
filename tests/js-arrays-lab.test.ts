import test from "node:test";
import assert from "node:assert/strict";
import { runJs } from "../src/lib/js-basics/interp";
import { LESSONS } from "../src/lib/js-arrays/curriculum";
import { sortTrace } from "../src/components/playground/js-arrays/ArrayGames";
import type { BeltItem } from "../src/lib/js-arrays/types";

// A solution for every code lesson: the start code plus what the task asks.
const SOLUTIONS: Record<number, string> = {
  1: 'const shaharlar = ["Toshkent", "Samarqand", "Buxoro", "Xiva", "Nukus"];\nconsole.log(shaharlar[shaharlar.length - 1]);',
  3: "const baholar = [5, 4, 3, 5];\nbaholar[2] = 4;\nbaholar[baholar.length] = 5;\nconsole.log(baholar.length);",
  4: 'const tarix = [];\ntarix.push("bosh");\ntarix.push("kurslar");\ntarix.push("javascript");\ntarix.pop();\nconsole.log(tarix[tarix.length - 1]);',
  5: 'const ballar = [72, 95, 60, 88];\nlet jami = 0;\nlet max = ballar[0];\nfor (const b of ballar) {\n  jami += b;\n  if (b > max) max = b;\n}\nconsole.log("Jami: " + jami);\nconsole.log("Eng yuqori: " + max);',
  6: 'const mehmonlar = ["Aziz", "Madina", "Jasur", "Lola"];\nfunction tekshir(ism) {\n  if (mehmonlar.includes(ism)) return ism + ": topildi";\n  return ism + ": topilmadi";\n}\nconsole.log(tekshir("Madina"));\nconsole.log(tekshir("Bobur"));\nconsole.log(mehmonlar.find((m) => m.length > 4));',
  7: 'const qoshiqlar = ["A", "B", "C", "D", "E"];\nconst ochirilgan = qoshiqlar.splice(1, 2, "X");\nconsole.log(qoshiqlar, ochirilgan);',
  8: 'function palindrommi(soz) {\n  return soz.split("").reverse().join("") === soz;\n}\nconsole.log(palindrommi("kiyik"));\nconsole.log(palindrommi("olma"));',
  9: "const asl = [1, 2, 3];\nconst havola = asl;\nhavola.push(4);\nconsole.log(asl);\nconst nusxa = [...asl];\nnusxa.push(99);\nconsole.log(asl);\nconsole.log(nusxa);\nconst [birinchi, ...qolgani] = nusxa;\nconsole.log(birinchi);",
  10: "const narxlar = [12000, 8000, 25000];\nconst chegirmali = narxlar.map((narx) => narx * 0.9);\nconsole.log(chegirmali);",
  11: 'const parollar = ["123456", "Qalqon#2026", "qwerty", "S0lidPass!", "parol"];\nfunction kuchli(p) {\n  return p.length >= 8 && p !== p.toLowerCase();\n}\nconst yaxshi = parollar.filter(kuchli);\nconsole.log(yaxshi);\nconsole.log(parollar.length - yaxshi.length);',
  12: 'const savat = [15000, 32000, 8000];\nconsole.log(savat.reduce((acc, narx) => acc + narx, 0));\nconst harorat = [3, -2, 7, 12, 5];\nconst mevalar = ["olma", "nok", "olma", "uzum", "olma"];\nconsole.log(harorat.reduce((acc, x) => Math.max(acc, x), harorat[0]));\nconst soni = mevalar.reduce((acc, m) => {\n  acc[m] = (acc[m] || 0) + 1;\n  return acc;\n}, {});\nconsole.log(soni);',
  15: 'const oquvchilar = [\n  { ism: "Aziza", ball: 92 },\n  { ism: "Bekzod", ball: 67 },\n  { ism: "Dilnoza", ball: 85 },\n  { ism: "Eldor", ball: 48 },\n];\nconst otganlar = oquvchilar\n  .filter((o) => o.ball >= 60)\n  .sort((a, b) => b.ball - a.ball)\n  .map(({ ism }) => ism)\n  .join(", ");\nconsole.log(otganlar);\nconsole.log("O‘rtacha:", oquvchilar.reduce((s, o) => s + o.ball, 0) / oquvchilar.length);',
  16: 'const taxta = [\n  ["X", "O", "X"],\n  ["O", "X", "O"],\n  ["", "", "X"],\n];\nfunction diagonal(t) {\n  return t[0][0] !== "" && t[0][0] === t[1][1] && t[1][1] === t[2][2];\n}\nconsole.log(diagonal(taxta));\nlet x = 0;\nfor (const qator of taxta) {\n  for (const k of qator) {\n    if (k === "X") x++;\n  }\n}\nconsole.log("X soni: " + x);',
  17: "function tekisla(arr) {\n  const natija = [];\n  for (const x of arr) {\n    if (Array.isArray(x)) natija.push(...tekisla(x));\n    else natija.push(x);\n  }\n  return natija;\n}\nconsole.log(tekisla([1, [2, [3, [4]]], 5]));",
  18: "function juftlar(arr) {\n  return arr.filter((x) => x % 2 === 0);\n}\nfunction ortacha(arr) {\n  if (arr.length === 0) return 0;\n  return arr.reduce((s, x) => s + x, 0) / arr.length;\n}\nfunction engUzun(sozlar) {\n  return sozlar.reduce((eng, s) => (s.length > eng.length ? s : eng));\n}\nconsole.log(juftlar([1, 2, 3, 4]));",
  19: "function takrorsiz(arr) {\n  const natija = [];\n  for (const x of arr) if (!natija.includes(x)) natija.push(x);\n  return natija;\n}\nfunction bolaklar(arr, n) {\n  const natija = [];\n  for (let i = 0; i < arr.length; i += n) natija.push(arr.slice(i, i + n));\n  return natija;\n}\nfunction guruhla(sozlar) {\n  return sozlar.reduce((acc, s) => {\n    const h = s[0];\n    acc[h] = acc[h] || [];\n    acc[h].push(s);\n    return acc;\n  }, {});\n}\nfunction aylantir(arr, k) {\n  if (arr.length === 0) return [];\n  k = k % arr.length;\n  if (k === 0) return [...arr];\n  return [...arr.slice(-k), ...arr.slice(0, -k)];\n}\nconsole.log(takrorsiz([3, 1, 3, 2, 1]));",
};

test("the arrays lab: every code lesson can be solved, and its start doesn't solve it", () => {
  assert.equal(LESSONS.length, 20);
  assert.deepEqual(
    LESSONS.map((l) => l.id),
    LESSONS.map((_, i) => i + 1),
  );
  for (const lesson of LESSONS) {
    const w = lesson.widget;
    if (w.type !== "js") continue;
    assert.ok(w.stage, `lesson ${lesson.id} draws its arrays`);
    const solution = SOLUTIONS[lesson.id];
    assert.ok(solution, `lesson ${lesson.id} has a solution`);
    const solved = runJs(solution, { arrays: true });
    assert.ok(!solved.error, `lesson ${lesson.id}: ${solved.error?.message}`);
    for (const goal of w.goals)
      assert.ok(goal.check(solved), `lesson ${lesson.id}: ${goal.label.en}`);
    const start = runJs(w.start, { arrays: true });
    assert.ok(!start.error, `lesson ${lesson.id} starts without an error`);
    assert.ok(
      !w.goals.every((g) => g.check(start)),
      `lesson ${lesson.id} isn't solved from the start`,
    );
  }
});

test("the exam's hidden tests catch wrong answers", () => {
  const exam = LESSONS.find((l) => l.id === 18)!.widget;
  assert.equal(exam.type, "js");
  if (exam.type !== "js") return;
  // Forgetting the empty array, or the tie, fails its test.
  const sloppy = runJs(
    "function juftlar(arr) { return arr.filter((x) => x % 2 === 0); }\nfunction ortacha(arr) { return arr.reduce((s, x) => s + x, 0) / arr.length; }\nfunction engUzun(s) { return s.reduce((e, x) => (x.length >= e.length ? x : e)); }",
  );
  const met = exam.goals.map((g) => g.check(sloppy));
  assert.deepEqual(met.slice(0, 3), [true, false, false]);
  // Rotating the array in place fails the "don't change the original" test.
  const hard = LESSONS.find((l) => l.id === 19)!.widget;
  if (hard.type !== "js") return;
  const inPlace = runJs(
    SOLUTIONS[19].replace(
      "return [...arr.slice(-k), ...arr.slice(0, -k)];",
      "for (let i = 0; i < k; i++) arr.unshift(arr.pop()); return arr;",
    ),
  );
  assert.equal(hard.goals[3].check(inPlace), false);
});

test("the games have one right answer each", () => {
  for (const lesson of LESSONS) {
    const w = lesson.widget;
    if (w.type === "indexhunt") {
      // Every round's answer is what JavaScript really reads.
      for (const r of w.rounds) {
        const code: string = `const ${w.name} = ${JSON.stringify(w.items)};\nconsole.log(${r.expr} === undefined ? -1 : ${w.name}.indexOf(${r.expr}));`;
        assert.deepEqual(runJs(code).output, [String(r.answer)], r.expr);
      }
    }
    if (w.type === "sortlab") {
      const want = [...w.values].sort((a, b) =>
        w.want === "asc" ? a - b : b - a,
      );
      const good = w.choices.filter((c) => {
        const last = sortTrace(w.values, c.cmp).at(-1)!;
        return last.order.map((i) => w.values[i]).join() === want.join();
      });
      assert.equal(good.length, 1);
      // The text sort really is what JavaScript does.
      const text = w.choices.find((c) => c.cmp === null)!;
      const last = sortTrace(w.values, text.cmp).at(-1)!;
      assert.deepEqual(
        last.order.map((i) => w.values[i]),
        [...w.values].sort(),
      );
    }
    if (w.type === "belt") {
      // Exactly one combination of the options reaches the target.
      let hits = 0;
      const walk = (s: number, items: BeltItem[], acc: number | null) => {
        if (s === w.slots.length) {
          if (acc === w.target) hits++;
          return;
        }
        const slot = w.slots[s];
        for (const o of slot.options) {
          if (slot.kind === "filter")
            walk(s + 1, items.filter(o.run as (x: BeltItem) => boolean), acc);
          else if (slot.kind === "map")
            walk(
              s + 1,
              items.map((x) => ({
                ...x,
                value: (o.run as (x: BeltItem) => number)(x),
              })),
              acc,
            );
          else
            walk(
              s + 1,
              items,
              items.reduce(
                o.run as (a: number, x: BeltItem) => number,
                slot.init,
              ),
            );
        }
      };
      walk(0, w.items, null);
      assert.equal(hits, 1);
    }
  }
});
