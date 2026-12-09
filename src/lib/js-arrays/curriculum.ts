// Academy · JavaScript arrays: a whole lab on one data structure. Every code
// lesson runs in the JavaScript lab's interpreter with array tracking on, so
// the arrays are drawn as rows of numbered boxes and every read, write, push,
// pop, splice, sort and callback visit is animated. Three games of the lab's
// own (index hunt, sort lab, a map/filter/reduce conveyor) sit between the
// code lessons, and the lab ends with a practical exam whose goals run hidden
// tests against the student's functions. The examples lean on what came
// before: loops, conditions, strings, functions, callbacks and recursion.
import type { Node } from "acorn";
import { restoreLessons, type Lesson, type Text } from "../anim-lab/types";
import { nodes, runJs, type RunResult } from "../js-basics/interp";
import type { Goal, Widget } from "./types";

export type { Widget };

export const PROGRESS_KEY = "cybervalue:javascript-arrays:progress:v1";

const t = (uz: string, en: string): Text => ({ uz, en });

const BASICS = t("Massiv asoslari", "Array basics");
const SEARCH = t("Qidirish, kesish va nusxa", "Search, slice and copy");
const CALLBACKS = t(
  "Callback metodlar: map, filter, reduce",
  "Callback methods: map, filter, reduce",
);
const DATA = t("Haqiqiy ma’lumotlar bilan", "Working with real data");
const EXAM = t("Amaliy imtihon", "Practical exam");

// --- Goal helpers ---------------------------------------------------------------

type Any = Node & Record<string, unknown>;
const all = (r: RunResult) => nodes(r.ast) as Any[];
const has = (
  r: RunResult,
  type: string,
  test: (n: Any) => boolean = () => true,
) => all(r).some((n) => n.type === type && test(n));
const count = (
  r: RunResult,
  type: string,
  test: (n: Any) => boolean = () => true,
) => all(r).filter((n) => n.type === type && test(n)).length;
/** Calls of a method by name: `x.push(…)`, `list.map(…)`. */
const method = (r: RunResult, name: string, minArgs = 0) =>
  count(r, "CallExpression", (n) => {
    const callee = n.callee as Any;
    return (
      callee?.type === "MemberExpression" &&
      (callee.property as Any)?.name === name &&
      (n.arguments as unknown[]).length >= minArgs
    );
  });
const printed = (r: RunResult, line: string) => r.output.includes(line);
const printedSome = (r: RunResult, test: (line: string) => boolean) =>
  r.output.some(test);
const calls = (r: RunResult, name: string) =>
  r.steps.filter((s) => s.event === "call" && s.detail?.startsWith(`${name}(`))
    .length;
const loops = (r: RunResult) =>
  count(r, "ForStatement") +
  count(r, "ForOfStatement") +
  count(r, "WhileStatement");

const NO_ERROR: Goal = {
  label: t("Kod xatosiz ishlaydi", "The code runs without errors"),
  check: (r) => !r.error && !!r.ast,
};

/** What the student's code prints for one extra call, run on its own. */
function hidden(r: RunResult, call: string): string | undefined {
  if (!r.code || r.error) return undefined;
  const run = runJs(`${r.code}\n;console.log(${call});`);
  return run.error ? undefined : run.output.at(-1);
}

/** A goal that passes when every hidden test call prints what it should. */
const tests = (name: string, cases: [call: string, want: string][]): Goal => ({
  label: t(
    `${name}() — ${cases.length} ta yashirin testdan o‘tadi`,
    `${name}() passes ${cases.length} hidden tests`,
  ),
  check: (r) => cases.every(([call, want]) => hidden(r, call) === want),
});

// --- Lessons ----------------------------------------------------------------------

export const LESSONS: Lesson<Widget>[] = [
  {
    id: 1,
    group: BASICS,
    title: t(
      "Massiv nima? Indeks 0 dan boshlanadi",
      "What is an array? Indexes start at 0",
    ),
    minutes: 8,
    intro: t(
      "Shu paytgacha har bir qiymat uchun alohida o‘zgaruvchi ochdik: shahar1, shahar2, shahar3… 100 ta shahar bo‘lsa-chi? Massiv — bitta nom ostida tartiblangan qiymatlar ro‘yxati. Telefoningizdagi kontaktlar, playlist, o‘yindagi rekordlar jadvali — hammasi massiv.",
      "So far each value got its own variable: city1, city2, city3… What about 100 cities? An array is an ordered list of values under one name. Your phone’s contacts, a playlist, a game’s high-score table — all arrays.",
    ),
    analogy: t(
      "Massiv — poyezd. Har bir vagonning raqami bor, lekin raqamlash 0 dan boshlanadi: lokomotivdan keyingi birinchi vagon — 0-vagon. Vagonlar soni — length.",
      "An array is a train. Every carriage has a number, but numbering starts at 0: the first carriage after the engine is carriage 0. The number of carriages is its length.",
    ),
    theory: [
      t(
        'Massiv kvadrat qavs bilan yoziladi, elementlar vergul bilan ajratiladi: const ranglar = ["qizil", "yashil", "ko‘k"]. Ichida istalgan tur bo‘lishi mumkin: son, satr, boolean, hatto boshqa massiv.',
        'An array is written in square brackets with commas between items: const colours = ["red", "green", "blue"]. It can hold any type: numbers, strings, booleans, even other arrays.',
      ),
      t(
        "Elementga indeks bilan murojaat qilinadi: ranglar[0] — birinchisi, ranglar[1] — ikkinchisi. Indeks har doim 0 dan boshlanadi, shuning uchun oxirgi element indeksi = length − 1.",
        "You reach an item by its index: colours[0] is the first, colours[1] the second. Indexes always start at 0, so the last item’s index is length − 1.",
      ),
      t(
        "ranglar.length — elementlar soni. Mavjud bo‘lmagan indeks xato bermaydi, undefined qaytaradi: ranglar[10] → undefined. Bu xatolarni sezdirmay yashiradi — ehtiyot bo‘ling.",
        "colours.length is the number of items. An index that doesn’t exist gives no error, just undefined: colours[10] → undefined. That hides mistakes quietly, so be careful.",
      ),
      t(
        "Pastdagi “Xotiradagi massivlar” panelida massiv katakchalar qatori bo‘lib chiziladi. Kod massivdan nimanidir o‘qisa — o‘sha katak ko‘k rangda yonadi.",
        "In the “Arrays in memory” panel below, an array is drawn as a row of boxes. When the code reads from it, that box lights up blue.",
      ),
    ],
    task: t(
      "Massivga yana 2 ta shahar qo‘shing (jami kamida 5 ta), so‘ng oxirgi shaharni shaharlar[shaharlar.length - 1] bilan chiqaring. Nega aynan − 1 ekanini katakchalarda kuzating.",
      "Add 2 more cities (at least 5 in all), then print the last one with shaharlar[shaharlar.length - 1]. Watch the boxes to see why it is − 1.",
    ),
    hint: t(
      'const shaharlar = ["Toshkent", "Samarqand", "Buxoro", "Xiva", "Nukus"]; console.log(shaharlar[shaharlar.length - 1]); — Nukus chiqadi.',
      'const shaharlar = ["Toshkent", "Samarqand", "Buxoro", "Xiva", "Nukus"]; console.log(shaharlar[shaharlar.length - 1]); — prints Nukus.',
    ),
    widget: {
      type: "js",
      stage: true,
      start:
        '// Massiv — bitta nom ostida tartiblangan qiymatlar ro‘yxati\nconst shaharlar = ["Toshkent", "Samarqand", "Buxoro"];\n\nconsole.log(shaharlar[0]);      // birinchisi — indeks 0\nconsole.log(shaharlar.length);  // nechta element bor\n',
      goals: [
        {
          label: t(
            "Massivda kamida 5 ta element",
            "The array has at least 5 items",
          ),
          check: (r) =>
            has(
              r,
              "ArrayExpression",
              (n) => (n.elements as unknown[]).length >= 5,
            ),
        },
        {
          label: t(
            "Oxirgi element length − 1 bilan olinadi va chiqadi",
            "The last item is read with length − 1 and printed",
          ),
          check: (r) => {
            const arr = all(r).find(
              (n) =>
                n.type === "ArrayExpression" &&
                (n.elements as unknown[]).length >= 5,
            );
            const items = (arr?.elements ?? []) as Any[];
            const last = items[items.length - 1] as Any | undefined;
            return (
              !!last &&
              has(
                r,
                "BinaryExpression",
                (n) =>
                  n.operator === "-" &&
                  ((n.left as Any)?.property as Any)?.name === "length",
              ) &&
              printed(r, String(last.value))
            );
          },
        },
        NO_ERROR,
      ],
    },
  },
  {
    id: 2,
    group: BASICS,
    title: t("O‘yin: indeks ovi", "Game: index hunt"),
    minutes: 5,
    intro: t(
      "Dasturchilarning eng ko‘p uchraydigan xatosi — “birga adashish” (off-by-one): 1 dan sanab, 0 ni unutish. Keling, buni qo‘l bilan mashq qilamiz.",
      "The most common programmer bug is “off by one”: counting from 1 and forgetting 0. Let’s train it by hand.",
    ),
    analogy: t(
      "Liftdagi qavatlar: ba’zi mamlakatlarda yer qavati — 0-qavat, undan keyingisi — 1-qavat. Massiv ham shunday “yevropacha” lift.",
      "Floors in a lift: in many countries the ground floor is floor 0 and the next one is floor 1. Arrays are that kind of lift.",
    ),
    theory: [
      t(
        "meva[0] — birinchi element. meva[meva.length - 1] — oxirgisi. meva.at(-1) ham oxirgisini beradi: at() manfiy sonni oxiridan sanaydi.",
        "meva[0] is the first item. meva[meva.length - 1] is the last. meva.at(-1) gives the last too: at() counts negative numbers from the end.",
      ),
      t(
        'Qavs ichida istalgan ifoda bo‘lishi mumkin: meva[1 + 2] — bu meva[3]. meva[meva.indexOf("nok")] — avval “nok” qayerdaligini topadi, keyin o‘sha katakni o‘qiydi.',
        'Any expression can go inside the brackets: meva[1 + 2] is meva[3]. meva[meva.indexOf("nok")] first finds where “nok” is, then reads that box.',
      ),
      t(
        "Massivda yo‘q indeks undefined beradi. Bunday holat uchun “undefined” tugmasini bosing.",
        "An index that isn’t in the array gives undefined. Press the “undefined” button for that case.",
      ),
    ],
    task: t(
      "Har bir ifoda qaysi katakni o‘qishini toping va o‘sha katakni bosing. 6 raundning hammasidan o‘ting.",
      "For each expression, find the box it reads and click it. Get through all 6 rounds.",
    ),
    hint: t(
      "Indeksni barmoq bilan 0 dan sanang. length = 5, demak oxirgi indeks 4; 5-indeks yo‘q.",
      "Count indexes on your fingers from 0. length = 5, so the last index is 4; index 5 doesn’t exist.",
    ),
    widget: {
      type: "indexhunt",
      name: "meva",
      items: ["olma", "nok", "uzum", "anor", "shaftoli"],
      rounds: [
        {
          expr: "meva[0]",
          answer: 0,
          why: t(
            "Indeks 0 — eng birinchi element.",
            "Index 0 is the first item.",
          ),
        },
        {
          expr: "meva[2]",
          answer: 2,
          why: t("0, 1, 2 — uchinchi katak.", "0, 1, 2 — the third box."),
        },
        {
          expr: "meva[meva.length - 1]",
          answer: 4,
          why: t(
            "length = 5, 5 − 1 = 4: oxirgi element.",
            "length = 5, 5 − 1 = 4: the last item.",
          ),
        },
        {
          expr: "meva[5]",
          answer: -1,
          why: t(
            "Indekslar 0…4. 5-indeks yo‘q — undefined.",
            "Indexes run 0…4. There is no index 5 — undefined.",
          ),
        },
        {
          expr: "meva.at(-2)",
          answer: 3,
          why: t(
            "at(-1) — oxirgisi, at(-2) — oxiridan ikkinchisi: anor.",
            "at(-1) is the last, at(-2) the one before it: anor.",
          ),
        },
        {
          expr: 'meva[meva.indexOf("nok") + 2]',
          answer: 3,
          why: t(
            "“nok” indeksi 1, 1 + 2 = 3.",
            "“nok” is at index 1, and 1 + 2 = 3.",
          ),
        },
      ],
    },
  },
  {
    id: 3,
    group: BASICS,
    title: t(
      "Qiymatni o‘zgartirish, length va const",
      "Changing items, length and const",
    ),
    minutes: 7,
    intro: t(
      "Massiv tirik ro‘yxat: elementni almashtirish, yangisini qo‘shish, uzunligini o‘zgartirish mumkin. Lekin const bilan e’lon qilingan massiv-chi? “O‘zgaruvchilar” darsidagi const bu yerda kutilmagan xulq ko‘rsatadi.",
      "An array is a living list: you can replace an item, add a new one, change its length. But what about an array declared with const? The const from the “Variables” lesson behaves unexpectedly here.",
    ),
    analogy: t(
      "const — uyning manzili. Manzilni o‘zgartirib bo‘lmaydi, lekin uy ichidagi mebellarni bemalol almashtirish mumkin.",
      "const is a house’s address. You can’t change the address, but you can rearrange the furniture inside.",
    ),
    theory: [
      t(
        "baholar[2] = 4 — 2-indeksdagi qiymatni almashtiradi (katakcha sariq chaqnaydi). baholar[baholar.length] = 5 — oxiriga yangi element qo‘shadi.",
        "baholar[2] = 4 replaces the value at index 2 (the box flashes yellow). baholar[baholar.length] = 5 adds a new item at the end.",
      ),
      t(
        "const massivga yangi massiv berib bo‘lmaydi: baholar = [] → TypeError. Ammo ichidagi elementlarni o‘zgartirish mumkin: const nomni “qulflaydi”, massivning o‘zini emas.",
        "You can’t give a const array a new array: baholar = [] → TypeError. But you can change the items inside: const locks the name, not the array itself.",
      ),
      t(
        "length ga yozish massivni qisqartiradi: baholar.length = 2 — faqat birinchi ikkitasi qoladi. Bu massivni tozalashning tezkor usuli ham: arr.length = 0.",
        "Writing to length shortens the array: baholar.length = 2 keeps only the first two. It is also a quick way to empty an array: arr.length = 0.",
      ),
    ],
    task: t(
      "Oxiriga yangi baho qo‘shing — baholar[baholar.length] = 5 usulida, keyin baholar.length ni chiqaring (5 bo‘lishi kerak). Xohlasangiz, baholar = [] deb yozib, const xatosini ham ko‘ring — keyin o‘chirib qo‘ying.",
      "Add a new grade at the end the baholar[baholar.length] = 5 way, then print baholar.length (it should be 5). If you like, write baholar = [] to see the const error too — then remove it.",
    ),
    hint: t(
      "baholar[baholar.length] = 5; console.log(baholar.length); — 5 chiqadi.",
      "baholar[baholar.length] = 5; console.log(baholar.length); — prints 5.",
    ),
    widget: {
      type: "js",
      stage: true,
      start:
        "const baholar = [5, 4, 3, 5];\n\nbaholar[2] = 4;        // 3 ni 4 ga almashtiramiz\nconsole.log(baholar);\n\n// const bo‘lsa ham, ichini o‘zgartirish mumkin!\n",
      goals: [
        {
          label: t(
            "Yangi element baholar[baholar.length] orqali qo‘shiladi",
            "A new item is added through baholar[baholar.length]",
          ),
          check: (r) =>
            has(r, "AssignmentExpression", (n) => {
              const left = n.left as Any;
              return (
                left?.type === "MemberExpression" &&
                !!left.computed &&
                ((left.property as Any)?.property as Any)?.name === "length"
              );
            }),
        },
        {
          label: t("Uzunlik 5 chiqadi", "The length 5 is printed"),
          check: (r) => printed(r, "5"),
        },
        NO_ERROR,
      ],
    },
  },
  {
    id: 4,
    group: BASICS,
    title: t(
      "push, pop, shift, unshift: stek va navbat",
      "push, pop, shift, unshift: stacks and queues",
    ),
    minutes: 10,
    intro: t(
      "Brauzerdagi “Orqaga” tugmasi qanday ishlaydi? Bankdagi elektron navbat-chi? Ikkalasi ham massiv — faqat elementlar turli tomondan qo‘shiladi va olinadi. “Rekursiya va call stack” darsidagi stek esdami? Bu o‘sha g‘oya.",
      "How does the browser’s Back button work? A bank’s ticket queue? Both are arrays — items just come in and go out at different ends. Remember the stack from “Recursion and the call stack”? Same idea.",
    ),
    analogy: t(
      "Stek — tarelkalar ustuni: oxirgi qo‘yilgani birinchi olinadi (push / pop). Navbat — kassadagi odamlar: birinchi kelgan birinchi ketadi (push / shift).",
      "A stack is a pile of plates: the last one put down is the first taken (push / pop). A queue is people at a till: first come, first served (push / shift).",
    ),
    theory: [
      t(
        "push(x) — oxiriga qo‘shadi (yangi katak o‘ngdan sirg‘alib kiradi), pop() — oxirgisini olib tashlaydi va qaytaradi (katak pastga tushib ketadi).",
        "push(x) adds at the end (a new box slides in from the right); pop() removes the last item and returns it (the box drops out).",
      ),
      t(
        "unshift(x) — boshiga qo‘shadi, shift() — birinchisini olib tashlaydi. Bunda qolgan barcha elementlarning indeksi siljiydi — katta massivda bu sekinroq.",
        "unshift(x) adds at the front, shift() removes the first item. Every other item’s index shifts — slower on a big array.",
      ),
      t(
        "pop() va shift() olib tashlangan elementni qaytaradi: const oxirgi = arr.pop(). Bo‘sh massivda ular undefined qaytaradi, xato bermaydi.",
        "pop() and shift() return the item they remove: const oxirgi = arr.pop(). On an empty array they return undefined, no error.",
      ),
    ],
    task: t(
      '“Orqaga” tugmasini yasang: const tarix = [] massiviga push bilan 3 ta sahifa qo‘shing — "bosh", "kurslar", "javascript". Keyin pop() bilan bitta orqaga qayting va joriy sahifani — tarix[tarix.length - 1] ni chiqaring. "kurslar" chiqishi kerak.',
      'Build a Back button: push 3 pages into const tarix = [] — "bosh", "kurslar", "javascript". Then go back one with pop() and print the current page, tarix[tarix.length - 1]. It should print "kurslar".',
    ),
    hint: t(
      'const tarix = []; tarix.push("bosh"); tarix.push("kurslar"); tarix.push("javascript"); tarix.pop(); console.log(tarix[tarix.length - 1]);',
      'const tarix = []; tarix.push("bosh"); tarix.push("kurslar"); tarix.push("javascript"); tarix.pop(); console.log(tarix[tarix.length - 1]);',
    ),
    widget: {
      type: "js",
      stage: true,
      start:
        '// Navbat: birinchi kelgan — birinchi ketadi\nconst navbat = ["Ali", "Vali"];\nnavbat.push("Gulnora");            // oxiriga qo‘shildi\nconsole.log(navbat);\n\nconst birinchi = navbat.shift();   // boshidan chiqdi\nconsole.log(birinchi, "xizmat qilindi");\n\n// Endi stek: “Orqaga” tugmasi\n',
      goals: [
        {
          label: t("push kamida 3 marta", "push at least 3 times"),
          check: (r) => method(r, "push") >= 3,
        },
        {
          label: t("pop bilan orqaga qaytiladi", "pop goes back one page"),
          check: (r) => method(r, "pop") >= 1,
        },
        {
          label: t("“kurslar” chiqadi", "“kurslar” is printed"),
          check: (r) => printed(r, "kurslar"),
        },
        NO_ERROR,
      ],
    },
  },
  {
    id: 5,
    group: BASICS,
    title: t(
      "Sikl bilan aylanib chiqish: for va for...of",
      "Walking an array: for and for...of",
    ),
    minutes: 10,
    intro: t(
      "“Sikllar” darsida sikl takrorlashni o‘rgatgan edi. Massiv bilan u super-kuchga ega bo‘ladi: 5 ta yoki 5000 ta element — kod bir xil.",
      "In “Loops” a loop meant repetition. With an array it becomes a superpower: 5 items or 5000 — the same code.",
    ),
    analogy: t(
      "O‘qituvchi jurnal bo‘yicha yo‘qlama qiladi: birinchi o‘quvchidan oxirgisigacha, bittadan. for — “nechanchi o‘quvchi” ni sanaydi, for...of — to‘g‘ridan-to‘g‘ri o‘quvchining o‘zini beradi.",
      "A teacher takes the register: from the first pupil to the last, one at a time. for counts “which pupil”; for...of hands you the pupil directly.",
    ),
    theory: [
      t(
        "Klassik for: for (let i = 0; i < arr.length; i++) { arr[i] }. i < arr.length — chunki oxirgi indeks length − 1. <= yozish — mashhur “birga adashish” xatosi.",
        "Classic for: for (let i = 0; i < arr.length; i++) { arr[i] }. i < arr.length, because the last index is length − 1. Writing <= is the famous off-by-one bug.",
      ),
      t(
        "for (const x of arr) — har bir elementni navbat bilan x ga beradi. Indeks kerak bo‘lmasa, shu qulayroq va xatosizroq.",
        "for (const x of arr) gives you each item in turn as x. When you don’t need the index, it is simpler and safer.",
      ),
      t(
        "Massiv + sikl + if = algoritm: yig‘indi, o‘rtacha, eng kattasi, sanash. Masalan eng kattasini topish: avval max = arr[0], keyin har bir x uchun if (x > max) max = x.",
        "Array + loop + if = an algorithm: sum, average, maximum, counting. For the maximum: start with max = arr[0], then for each x, if (x > max) max = x.",
      ),
    ],
    task: t(
      "for...of va if yordamida ballar yig‘indisini va eng yuqorisini toping. Aynan shunday chiqaring: Jami: 315 va Eng yuqori: 95.",
      "With for...of and if, find the sum of the scores and the highest one. Print exactly: Jami: 315 and Eng yuqori: 95.",
    ),
    hint: t(
      'let jami = 0; let max = ballar[0]; for (const b of ballar) { jami += b; if (b > max) max = b; } console.log("Jami: " + jami); console.log("Eng yuqori: " + max);',
      'let jami = 0; let max = ballar[0]; for (const b of ballar) { jami += b; if (b > max) max = b; } console.log("Jami: " + jami); console.log("Eng yuqori: " + max);',
    ),
    widget: {
      type: "js",
      stage: true,
      start:
        "const ballar = [72, 95, 60, 88];\n\nfor (let i = 0; i < ballar.length; i++) {\n  console.log(i, ballar[i]);   // indeks va qiymat\n}\n",
      goals: [
        {
          label: t("for...of sikli bor", "There is a for...of loop"),
          check: (r) => has(r, "ForOfStatement"),
        },
        {
          label: t("if bilan solishtiriladi", "if compares the scores"),
          check: (r) => has(r, "IfStatement"),
        },
        {
          label: t("“Jami: 315” chiqadi", "“Jami: 315” is printed"),
          check: (r) => printed(r, "Jami: 315"),
        },
        {
          label: t("“Eng yuqori: 95” chiqadi", "“Eng yuqori: 95” is printed"),
          check: (r) => printed(r, "Eng yuqori: 95"),
        },
        NO_ERROR,
      ],
    },
  },
  {
    id: 6,
    group: SEARCH,
    title: t(
      "Qidirish: includes, indexOf, find",
      "Searching: includes, indexOf, find",
    ),
    minutes: 9,
    intro: t(
      "Tadbirga kirishda qo‘riqchi ro‘yxatdan ismingizni qidiradi. Dasturda bu bir qator kod — lekin to‘g‘ri metodni tanlash kerak.",
      "At an event the guard looks your name up on the list. In code that is one line — if you pick the right method.",
    ),
    analogy: t(
      "includes — “ro‘yxatda bormi?” (ha/yo‘q). indexOf — “nechanchi qatorda?”. find — “shartga mos birinchi odamni olib kel”.",
      "includes: “is it on the list?” (yes/no). indexOf: “which line?”. find: “bring me the first one who fits”.",
    ),
    theory: [
      t(
        'mehmonlar.includes("Jasur") → true yoki false. mehmonlar.indexOf("Lola") → indeks yoki topilmasa −1.',
        'mehmonlar.includes("Jasur") → true or false. mehmonlar.indexOf("Lola") → the index, or −1 when it isn’t there.',
      ),
      t(
        "find(callback) — callback true qaytargan birinchi elementni beradi, findIndex — uning indeksini. “Callback’lar” darsidagi strelkali funksiya shu yerda ishlaydi: mehmonlar.find((m) => m.length > 4).",
        "find(callback) returns the first item the callback says true for; findIndex returns its index. The arrow functions from the “Callbacks” lesson work here: mehmonlar.find((m) => m.length > 4).",
      ),
      t(
        "Animatsiyada binafsha ko‘rsatkich callback qaysi elementni tekshirayotganini ko‘rsatadi. find topishi bilan to‘xtaydi — qolganlarini tekshirmaydi.",
        "In the animation a purple pointer shows which item the callback is checking. find stops as soon as it finds one and checks no more.",
      ),
    ],
    task: t(
      'tekshir(ism) funksiyasini yozing: ism ro‘yxatda bo‘lsa "Madina: topildi", bo‘lmasa "Bobur: topilmadi" ko‘rinishida qaytarsin (ism + ": topildi"). Uni "Madina" va "Bobur" bilan chaqirib chiqaring. Oxirida find bilan 4 harfdan uzun birinchi ismni chiqaring.',
      'Write tekshir(ism): when the name is on the list return "Madina: topildi", otherwise "Bobur: topilmadi" (ism + ": topildi"). Call it with "Madina" and "Bobur" and print the results. Finally print the first name longer than 4 letters, using find.',
    ),
    hint: t(
      'function tekshir(ism) { if (mehmonlar.includes(ism)) return ism + ": topildi"; return ism + ": topilmadi"; } console.log(tekshir("Madina")); console.log(tekshir("Bobur")); console.log(mehmonlar.find((m) => m.length > 4));',
      'function tekshir(ism) { if (mehmonlar.includes(ism)) return ism + ": topildi"; return ism + ": topilmadi"; } console.log(tekshir("Madina")); console.log(tekshir("Bobur")); console.log(mehmonlar.find((m) => m.length > 4));',
    ),
    widget: {
      type: "js",
      stage: true,
      start:
        'const mehmonlar = ["Aziz", "Madina", "Jasur", "Lola"];\n\nconsole.log(mehmonlar.includes("Jasur"));  // true\nconsole.log(mehmonlar.indexOf("Lola"));    // 3\nconsole.log(mehmonlar.indexOf("Bobur"));   // -1\n',
      goals: [
        {
          label: t(
            "tekshir funksiyasi includes ishlatadi",
            "tekshir uses includes",
          ),
          check: (r) => calls(r, "tekshir") >= 2 && method(r, "includes") >= 1,
        },
        {
          label: t(
            "“Madina: topildi” va “Bobur: topilmadi”",
            "“Madina: topildi” and “Bobur: topilmadi”",
          ),
          check: (r) =>
            printed(r, "Madina: topildi") && printed(r, "Bobur: topilmadi"),
        },
        {
          label: t("find bilan “Madina” topiladi", "find picks out “Madina”"),
          check: (r) => method(r, "find") >= 1 && printed(r, "Madina"),
        },
        NO_ERROR,
      ],
    },
  },
  {
    id: 7,
    group: SEARCH,
    title: t(
      "slice va splice: nusxa kesish va jarrohlik",
      "slice and splice: cutting a copy and surgery",
    ),
    minutes: 10,
    intro: t(
      "Ikki metod nomi deyarli bir xil, ishi esa butunlay boshqa. Biri massivga tegmaydi, ikkinchisi uni “operatsiya” qiladi. Bu farq intervyularda ham tez-tez so‘raladi.",
      "Two methods with nearly the same name and completely different jobs. One leaves the array alone, the other operates on it. Interviewers love asking about this.",
    ),
    analogy: t(
      "slice — kitobdan sahifalarni ksero qilish: kitob butun qoladi. splice — kitobdan sahifani yirtib olib, o‘rniga yangisini yopishtirish.",
      "slice is photocopying pages of a book: the book stays whole. splice is tearing a page out and gluing a new one in its place.",
    ),
    theory: [
      t(
        "slice(boshi, oxiri) — yangi massiv qaytaradi, oxiri kirmaydi: hafta.slice(0, 5) → 0…4. Asl massiv o‘zgarmaydi. slice() argumentsiz — to‘liq nusxa.",
        "slice(start, end) returns a new array, without the end index: hafta.slice(0, 5) → 0…4. The original doesn’t change. slice() with no arguments is a full copy.",
      ),
      t(
        "splice(boshi, nechta, ...yangilar) — asl massivni o‘zgartiradi: nechta elementni o‘chiradi va o‘rniga yangilarini qo‘yadi. Qaytgani — o‘chirilganlar massivi.",
        "splice(start, howMany, ...newItems) changes the original: it deletes howMany items and puts the new ones in their place. It returns the deleted items as an array.",
      ),
      t(
        "Animatsiyada splice olib tashlaganlar ✂ belgisi bilan tushib ketadi, qo‘shilganlari yuqoridan tushadi.",
        "In the animation the items splice removes fall away with a ✂, and the new ones drop in from above.",
      ),
    ],
    task: t(
      'qoshiqlar = ["A", "B", "C", "D", "E"] playlistida splice bilan 1-indeksdan boshlab 2 ta qo‘shiqni o‘chiring va o‘rniga "X" ni qo‘ying. qoshiqlar ni chiqaring: ["A", "X", "D", "E"].',
      'In the playlist qoshiqlar = ["A", "B", "C", "D", "E"], use splice to delete 2 songs from index 1 and put "X" in their place. Print qoshiqlar: ["A", "X", "D", "E"].',
    ),
    hint: t(
      'const qoshiqlar = ["A", "B", "C", "D", "E"]; const ochirilgan = qoshiqlar.splice(1, 2, "X"); console.log(qoshiqlar, ochirilgan);',
      'const qoshiqlar = ["A", "B", "C", "D", "E"]; const ochirilgan = qoshiqlar.splice(1, 2, "X"); console.log(qoshiqlar, ochirilgan);',
    ),
    widget: {
      type: "js",
      stage: true,
      start:
        'const hafta = ["Du", "Se", "Ch", "Pa", "Ju", "Sh", "Ya"];\nconst ishKunlari = hafta.slice(0, 5);   // asl massiv o‘zgarmaydi\nconsole.log(ishKunlari, hafta.length);\n',
      goals: [
        {
          label: t(
            "splice o‘chiradi va qo‘shadi (3 ta argument)",
            "splice deletes and inserts (3 arguments)",
          ),
          check: (r) => method(r, "splice", 3) >= 1,
        },
        {
          label: t(
            '["A", "X", "D", "E"] chiqadi',
            '["A", "X", "D", "E"] is printed',
          ),
          check: (r) =>
            printedSome(r, (l) => l.startsWith('["A", "X", "D", "E"]')),
        },
        NO_ERROR,
      ],
    },
  },
  {
    id: 8,
    group: SEARCH,
    title: t(
      "Satr ↔ massiv: split, reverse, join",
      "String ↔ array: split, reverse, join",
    ),
    minutes: 9,
    intro: t(
      "Satrlar va massivlar qadrdon do‘stlar. Satrni bo‘laklarga ajratib massivga aylantirsangiz, massivning barcha kuchi satrga ham ishlaydi — keyin yana satrga yig‘asiz.",
      "Strings and arrays are close friends. Split a string into an array and every array power works on text — then join it back.",
    ),
    analogy: t(
      "Gapni so‘zlarga qirqib, kartochkalarga yozish (split), kartochkalarni teskari tizish (reverse) va yana bitta qatorga yopishtirish (join).",
      "Cutting a sentence into words on cards (split), laying the cards out backwards (reverse) and gluing them back into one line (join).",
    ),
    theory: [
      t(
        'gap.split(" ") — bo‘sh joy bo‘yicha so‘zlarga ajratadi. soz.split("") — harflarga. Natija — oddiy massiv.',
        'gap.split(" ") splits at spaces into words. soz.split("") splits into letters. The result is an ordinary array.',
      ),
      t(
        'reverse() — massivni joyida teskari aylantiradi (asl massiv o‘zgaradi!). join("-") — elementlarni orasiga “-” qo‘yib, bitta satrga yig‘adi.',
        'reverse() flips the array in place (the original changes!). join("-") glues the items into one string with “-” between them.',
      ),
      t(
        'Zanjir: soz.split("").reverse().join("") — satrni teskari o‘qiydi. Har bir metod natijasi keyingisiga uzatiladi.',
        'A chain: soz.split("").reverse().join("") reads a string backwards. Each method’s result is passed on to the next.',
      ),
    ],
    task: t(
      'palindrommi(soz) funksiyasini yozing: so‘z teskarisiga teng bo‘lsa true qaytarsin. palindrommi("kiyik") → true, palindrommi("olma") → false ni chiqaring.',
      'Write palindrommi(soz): return true when the word equals its reverse. Print palindrommi("kiyik") → true and palindrommi("olma") → false.',
    ),
    hint: t(
      'function palindrommi(soz) { return soz.split("").reverse().join("") === soz; } console.log(palindrommi("kiyik")); console.log(palindrommi("olma"));',
      'function palindrommi(soz) { return soz.split("").reverse().join("") === soz; } console.log(palindrommi("kiyik")); console.log(palindrommi("olma"));',
    ),
    widget: {
      type: "js",
      stage: true,
      start:
        'const gap = "men javascript organyapman";\nconst sozlar = gap.split(" ");\nconsole.log(sozlar);\nconsole.log(sozlar.join("-"));\n',
      goals: [
        {
          label: t(
            "split, reverse va join ishlatiladi",
            "split, reverse and join are used",
          ),
          check: (r) =>
            method(r, "split") >= 1 &&
            method(r, "reverse") >= 1 &&
            method(r, "join") >= 1,
        },
        {
          label: t(
            "palindrommi ikki marta chaqiriladi",
            "palindrommi is called twice",
          ),
          check: (r) => calls(r, "palindrommi") >= 2,
        },
        {
          label: t("true va false chiqadi", "true and false are printed"),
          check: (r) => printed(r, "true") && printed(r, "false"),
        },
        NO_ERROR,
      ],
    },
  },
  {
    id: 9,
    group: SEARCH,
    title: t(
      "Nusxa yoki havola? Spread va destructuring",
      "Copy or reference? Spread and destructuring",
    ),
    minutes: 11,
    intro: t(
      "Eng ko‘p uchraydigan sirli xato: “Men b ni o‘zgartirdim, nega a ham o‘zgardi?!” Javob — xotirada. Massiv o‘zgaruvchining ichida emas, xotirada yashaydi; o‘zgaruvchi esa unga ishora qiladi.",
      "The most common mystery bug: “I changed b — why did a change too?!” The answer is in memory. An array doesn’t live inside the variable; it lives in memory and the variable points at it.",
    ),
    analogy: t(
      "const b = a — bu kalitning nusxasi, uyning emas. Ikki kalit bitta eshikni ochadi: kim kirib mebelni surmasin, ikkalangiz ham o‘zgarishni ko‘rasiz.",
      "const b = a copies the key, not the house. Two keys open the same door: whoever moves the furniture, you both see it.",
    ),
    theory: [
      t(
        "const havola = asl — yangi massiv yaratmaydi. Xotira panelida bitta qator, ikki nom: “bitta massiv, 2 ta nom”. havola.push(4) — asl ham o‘zgaradi.",
        "const havola = asl creates no new array. The memory panel shows one row with two names: “one array, 2 names”. havola.push(4) changes asl too.",
      ),
      t(
        "Haqiqiy nusxa: const nusxa = [...asl] (spread — “yoyib chiqarish”) yoki asl.slice(). Endi panelda ikki alohida qator paydo bo‘ladi.",
        "A real copy: const nusxa = [...asl] (spread) or asl.slice(). Now the panel shows two separate rows.",
      ),
      t(
        "Destructuring — massivdan qiymatlarni “yechib olish”: const [birinchi, ikkinchi, ...qolgani] = arr. Qiymat almashtirish ham bir qatorda: [a, b] = [b, a].",
        "Destructuring unpacks values from an array: const [first, second, ...rest] = arr. Swapping takes one line too: [a, b] = [b, a].",
      ),
    ],
    task: t(
      "[...asl] bilan haqiqiy nusxa oling, nusxaga 99 ni push qiling. asl ni (o‘zgarmagan: [1, 2, 3, 4]) va nusxa ni ([1, 2, 3, 4, 99]) chiqaring. Keyin const [birinchi, ...qolgani] = nusxa bilan birinchi ni chiqaring.",
      "Make a real copy with [...asl] and push 99 onto the copy. Print asl (unchanged: [1, 2, 3, 4]) and nusxa ([1, 2, 3, 4, 99]). Then print birinchi from const [birinchi, ...qolgani] = nusxa.",
    ),
    hint: t(
      "const nusxa = [...asl]; nusxa.push(99); console.log(asl); console.log(nusxa); const [birinchi, ...qolgani] = nusxa; console.log(birinchi);",
      "const nusxa = [...asl]; nusxa.push(99); console.log(asl); console.log(nusxa); const [birinchi, ...qolgani] = nusxa; console.log(birinchi);",
    ),
    widget: {
      type: "js",
      stage: true,
      start:
        "const asl = [1, 2, 3];\nconst havola = asl;   // nusxa EMAS — o‘sha massivga ikkinchi nom\nhavola.push(4);\nconsole.log(asl);     // [1, 2, 3, 4] — asl ham o‘zgardi!\n",
      goals: [
        {
          label: t(
            "[...asl] bilan nusxa olinadi",
            "A copy is made with [...asl]",
          ),
          check: (r) =>
            has(r, "ArrayExpression", (n) =>
              (n.elements as Any[]).some((e) => e?.type === "SpreadElement"),
            ),
        },
        {
          label: t(
            "Nusxa [1, 2, 3, 4, 99], asl esa o‘zgarmagan",
            "The copy is [1, 2, 3, 4, 99] and the original unchanged",
          ),
          check: (r) => {
            const i = r.output.indexOf("[1, 2, 3, 4, 99]");
            return i > 0 && r.output.lastIndexOf("[1, 2, 3, 4]") > 0;
          },
        },
        {
          label: t(
            "Destructuring bilan birinchi = 1",
            "Destructuring gives birinchi = 1",
          ),
          check: (r) => has(r, "ArrayPattern") && printed(r, "1"),
        },
        NO_ERROR,
      ],
    },
  },
  {
    id: 10,
    group: CALLBACKS,
    title: t(
      "forEach va map: har biriga bir xil ish",
      "forEach and map: the same job for each item",
    ),
    minutes: 10,
    intro: t(
      "“Callback’lar” darsida funksiyani boshqa funksiyaga berishni o‘rgangan edik. Massiv metodlari aynan shunday ishlaydi: siz “har bir element bilan nima qilish kerak”ni aytasiz, sikl esa massivning o‘zida.",
      "In “Callbacks” we passed a function to another function. Array methods work exactly that way: you say what to do with each item, and the loop lives inside the array.",
    ),
    analogy: t(
      "map — non zavodi konveyeri: har bir xamir bo‘lagi pechdan o‘tib, nonga aylanadi. Kirgan 10 ta bo‘lsa, chiqqan ham 10 ta.",
      "map is a bakery conveyor: every lump of dough goes through the oven and comes out as bread. Ten in, ten out.",
    ),
    theory: [
      t(
        "forEach(callback) — har bir element uchun callback’ni chaqiradi, hech narsa qaytarmaydi. Chiqarish, hisoblash uchun.",
        "forEach(callback) calls the callback for every item and returns nothing. For printing, counting and the like.",
      ),
      t(
        "map(callback) — callback qaytargan qiymatlardan YANGI massiv yasaydi. Uzunlik doim bir xil, asl massiv o‘zgarmaydi.",
        "map(callback) builds a NEW array from what the callback returns. Same length every time; the original doesn’t change.",
      ),
      t(
        "Callback ikki narsa oladi: element va uning indeksi — (narx, i) => …. Animatsiyada binafsha ko‘rsatkich elementma-element yuradi, chap tomonda callback frame’i stack’ga tushadi va chiqadi.",
        "The callback gets the item and its index — (narx, i) => …. In the animation a purple pointer walks item by item while the callback’s frame goes on and off the stack.",
      ),
    ],
    task: t(
      "map bilan 10% chegirmali narxlar massivini yasang: narx * 0.9. chegirmali ni chiqaring — [10800, 7200, 22500].",
      "Use map to make the prices with a 10% discount: narx * 0.9. Print chegirmali — [10800, 7200, 22500].",
    ),
    hint: t(
      "const chegirmali = narxlar.map((narx) => narx * 0.9); console.log(chegirmali);",
      "const chegirmali = narxlar.map((narx) => narx * 0.9); console.log(chegirmali);",
    ),
    widget: {
      type: "js",
      stage: true,
      start:
        "const narxlar = [12000, 8000, 25000];\n\nnarxlar.forEach((narx, i) => {\n  console.log(`${i + 1}-mahsulot: ${narx} so‘m`);\n});\n",
      goals: [
        {
          label: t("map ishlatiladi", "map is used"),
          check: (r) => method(r, "map") >= 1,
        },
        {
          label: t(
            "[10800, 7200, 22500] chiqadi",
            "[10800, 7200, 22500] is printed",
          ),
          check: (r) => printed(r, "[10800, 7200, 22500]"),
        },
        NO_ERROR,
      ],
    },
  },
  {
    id: 11,
    group: CALLBACKS,
    title: t("filter: elakdan o‘tkazish", "filter: through the sieve"),
    minutes: 10,
    intro: t(
      "Kiberxavfsizlik misoli: foydalanuvchilar parollari ro‘yxatidan kuchsizlarini topish kerak. filter shart bo‘yicha saralaydi — xuddi elak kabi.",
      "A security example: find the weak passwords in a list. filter sorts by a condition — like a sieve.",
    ),
    analogy: t(
      "filter — aeroportdagi nazorat: har bir yo‘lovchi ramkadan o‘tadi (callback). true — o‘tadi, false — qoladi.",
      "filter is airport security: every passenger goes through the gate (the callback). true — through; false — stays behind.",
    ),
    theory: [
      t(
        "filter(callback) — callback true qaytargan elementlardan yangi massiv yasaydi. Natija qisqaroq bo‘lishi mumkin, hatto bo‘sh ham.",
        "filter(callback) builds a new array of the items the callback says true for. The result can be shorter, even empty.",
      ),
      t(
        "Shart murakkab bo‘lsa, alohida funksiyaga chiqaring: function kuchli(p) { … } va keyin parollar.filter(kuchli). Funksiya nomini qavssiz beramiz — chaqirmaymiz, uzatamiz!",
        "When the condition is complex, move it into its own function — function kuchli(p) { … } — then parollar.filter(kuchli). Pass the name without brackets: hand it over, don’t call it!",
      ),
      t(
        "“Shartlar” darsidagi && va || shu yerda kerak bo‘ladi: p.length >= 8 && p !== p.toLowerCase() — kamida 8 belgi VA katta harf bor.",
        "The && and || from “Conditions” come in here: p.length >= 8 && p !== p.toLowerCase() — at least 8 characters AND a capital letter.",
      ),
    ],
    task: t(
      'kuchli(p) funksiyasini yozing: parol kamida 8 belgi va unda katta harf bo‘lsa true. parollar.filter(kuchli) natijasini chiqaring — ["Qalqon#2026", "S0lidPass!"] — va kuchsizlar sonini (3).',
      'Write kuchli(p): true when the password has at least 8 characters and a capital letter. Print parollar.filter(kuchli) — ["Qalqon#2026", "S0lidPass!"] — and the number of weak ones (3).',
    ),
    hint: t(
      "function kuchli(p) { return p.length >= 8 && p !== p.toLowerCase(); } const yaxshi = parollar.filter(kuchli); console.log(yaxshi); console.log(parollar.length - yaxshi.length);",
      "function kuchli(p) { return p.length >= 8 && p !== p.toLowerCase(); } const yaxshi = parollar.filter(kuchli); console.log(yaxshi); console.log(parollar.length - yaxshi.length);",
    ),
    widget: {
      type: "js",
      stage: true,
      start:
        'const yoshlar = [12, 17, 21, 15, 34, 18];\nconst kattalar = yoshlar.filter((y) => y >= 18);\nconsole.log(kattalar);\n\nconst parollar = ["123456", "Qalqon#2026", "qwerty", "S0lidPass!", "parol"];\n',
      goals: [
        {
          label: t(
            "kuchli funksiyasi filter ichida",
            "kuchli runs inside filter",
          ),
          check: (r) => calls(r, "kuchli") >= 5 && method(r, "filter") >= 1,
        },
        {
          label: t(
            'Kuchlilar: ["Qalqon#2026", "S0lidPass!"]',
            'Strong ones: ["Qalqon#2026", "S0lidPass!"]',
          ),
          check: (r) => printed(r, '["Qalqon#2026", "S0lidPass!"]'),
        },
        {
          label: t("Kuchsizlar soni 3 chiqadi", "The weak count 3 is printed"),
          check: (r) => printed(r, "3"),
        },
        NO_ERROR,
      ],
    },
  },
  {
    id: 12,
    group: CALLBACKS,
    title: t(
      "reduce: hammasini bitta qiymatga",
      "reduce: everything into one value",
    ),
    minutes: 12,
    intro: t(
      "Savatdagi umumiy narx, eng issiq kun, har bir mevadan nechta — bularning hammasi “ko‘p qiymatdan bitta natija”. Bu reduce’ning ishi, massiv metodlarining eng kuchlisi.",
      "The basket’s total, the hottest day, how many of each fruit — all “many values into one result”. That is reduce, the most powerful array method.",
    ),
    analogy: t(
      "reduce — qor bo‘ronidagi qor to‘pi: har bir aylanishda (element) to‘p (acc) kattalashib boradi. Boshlang‘ich to‘p — ikkinchi argument.",
      "reduce is a snowball rolling downhill: every turn (item) the ball (acc) grows. The starting ball is the second argument.",
    ),
    theory: [
      t(
        "arr.reduce((acc, x) => yangiAcc, boshlangich). acc — “jamg‘arma”: callback har safar yangi acc qaytaradi, oxirgisi — natija.",
        "arr.reduce((acc, x) => newAcc, start). acc is the accumulator: the callback returns a new acc each time, and the last one is the result.",
      ),
      t(
        "Yig‘indi: (acc, x) => acc + x, 0 dan. Eng kattasi: (acc, x) => Math.max(acc, x). Boshlang‘ich qiymatni doim bering — bo‘sh massivda reduce aks holda xato beradi.",
        "Sum: (acc, x) => acc + x, from 0. Maximum: (acc, x) => Math.max(acc, x). Always give a start value — otherwise reduce throws on an empty array.",
      ),
      t(
        "acc obyekt ham bo‘lishi mumkin — sanash uchun: (acc, m) => { acc[m] = (acc[m] || 0) + 1; return acc; }, {}. return ni unutmang!",
        "acc can be an object too — for counting: (acc, m) => { acc[m] = (acc[m] || 0) + 1; return acc; }, {}. Don’t forget the return!",
      ),
    ],
    task: t(
      "Ikki vazifa: (1) harorat massivining eng kattasini reduce bilan toping va chiqaring (12). (2) mevalar massivida har bir meva nechta ekanini reduce bilan obyektga yig‘ing va chiqaring: { olma: 3, nok: 1, uzum: 1 }.",
      "Two jobs: (1) find the largest temperature with reduce and print it (12). (2) count each fruit in mevalar into an object with reduce and print it: { olma: 3, nok: 1, uzum: 1 }.",
    ),
    hint: t(
      "const eng = harorat.reduce((acc, x) => Math.max(acc, x), harorat[0]); console.log(eng); const soni = mevalar.reduce((acc, m) => { acc[m] = (acc[m] || 0) + 1; return acc; }, {}); console.log(soni);",
      "const eng = harorat.reduce((acc, x) => Math.max(acc, x), harorat[0]); console.log(eng); const soni = mevalar.reduce((acc, m) => { acc[m] = (acc[m] || 0) + 1; return acc; }, {}); console.log(soni);",
    ),
    widget: {
      type: "js",
      stage: true,
      start:
        'const savat = [15000, 32000, 8000];\nconst jami = savat.reduce((acc, narx) => acc + narx, 0);\nconsole.log(jami);\n\nconst harorat = [3, -2, 7, 12, 5];\nconst mevalar = ["olma", "nok", "olma", "uzum", "olma"];\n',
      goals: [
        {
          label: t("reduce kamida 3 marta", "reduce at least 3 times"),
          check: (r) => method(r, "reduce") >= 3,
        },
        {
          label: t("Eng yuqori harorat 12", "The highest temperature 12"),
          check: (r) => printed(r, "12"),
        },
        {
          label: t(
            "{ olma: 3, nok: 1, uzum: 1 } chiqadi",
            "{ olma: 3, nok: 1, uzum: 1 } is printed",
          ),
          check: (r) => printed(r, "{ olma: 3, nok: 1, uzum: 1 }"),
        },
        NO_ERROR,
      ],
    },
  },
  {
    id: 13,
    group: CALLBACKS,
    title: t(
      "Konveyer: filter → map → reduce zanjiri",
      "The conveyor: a filter → map → reduce chain",
    ),
    minutes: 8,
    intro: t(
      "Haqiqiy dasturlarda metodlar zanjir bo‘lib ishlaydi: avval keraklilarini tanlaymiz, keyin o‘zgartiramiz, oxirida bitta javobga yig‘amiz. Konveyerni o‘zingiz yig‘ing.",
      "In real programs the methods work as a chain: first pick the ones you need, then transform them, then fold them into one answer. Build the conveyor yourself.",
    ),
    analogy: t(
      "Zavod liniyasi: saralash mashinasi (filter) → bo‘yash sexi (map) → qadoqlash (reduce). Har bir sex oldingisining natijasini oladi.",
      "A factory line: the sorting machine (filter) → the paint shop (map) → packing (reduce). Each station takes the previous one’s output.",
    ),
    theory: [
      t(
        "mahsulotlar.filter(…).map(…).reduce(…) — har bir nuqta oldingi metod qaytargan massivda ishlaydi. Tartib muhim: avval filter qilish arzonroq — map kamroq elementda ishlaydi.",
        "mahsulotlar.filter(…).map(…).reduce(…) — each dot works on the array the previous method returned. Order matters: filtering first is cheaper, so map runs on fewer items.",
      ),
      t(
        "({ ...p, narx: p.narx * 0.9 }) — obyektning nusxasini narxi o‘zgargan holda yasaydi. Asl obyektni o‘zgartirmaslik — yaxshi odat.",
        "({ ...p, narx: p.narx * 0.9 }) makes a copy of the object with a new price. Not changing the original is a good habit.",
      ),
    ],
    task: t(
      "Do‘konda 10 000 so‘mdan qimmat mahsulotlarga 10% chegirma bor. Ular uchun jami necha pul to‘lanadi? Har bir bosqich uchun to‘g‘ri funksiyani tanlang va konveyerni ishga tushiring: javob 87 300 bo‘lishi kerak.",
      "The shop gives 10% off everything over 10 000 so‘m. What is the total for those items? Pick the right function for each stage and run the conveyor: the answer should be 87 300.",
    ),
    hint: t(
      "filter: p.narx > 10000; map: narx * 0.9; reduce: acc + p.narx, 0 dan.",
      "filter: p.narx > 10000; map: narx * 0.9; reduce: acc + p.narx, from 0.",
    ),
    widget: {
      type: "belt",
      name: "mahsulotlar",
      items: [
        { label: "Non", value: 4000 },
        { label: "Sut", value: 12000 },
        { label: "Pishloq", value: 45000 },
        { label: "Choy", value: 18000 },
        { label: "Shokolad", value: 22000 },
        { label: "Olma", value: 9000 },
      ],
      slots: [
        {
          kind: "filter",
          options: [
            { code: "(p) => p.narx < 10000", run: (x) => x.value < 10000 },
            { code: "(p) => p.narx > 10000", run: (x) => x.value > 10000 },
            { code: "(p) => p.narx >= 20000", run: (x) => x.value >= 20000 },
          ],
        },
        {
          kind: "map",
          options: [
            {
              code: "(p) => ({ ...p, narx: p.narx * 1.12 })",
              run: (x) => Math.round(x.value * 1.12),
            },
            {
              code: "(p) => ({ ...p, narx: p.narx - 1000 })",
              run: (x) => x.value - 1000,
            },
            {
              code: "(p) => ({ ...p, narx: p.narx * 0.9 })",
              run: (x) => Math.round(x.value * 0.9),
            },
          ],
        },
        {
          kind: "reduce",
          init: 0,
          options: [
            {
              code: "(acc, p) => Math.max(acc, p.narx), 0",
              run: (acc, x) => Math.max(acc, x.value),
            },
            {
              code: "(acc, p) => acc + p.narx, 0",
              run: (acc, x) => acc + x.value,
            },
            { code: "(acc) => acc + 1, 0", run: (acc) => acc + 1 },
          ],
        },
      ],
      target: 87300,
      unit: "so‘m",
    },
  },
  {
    id: 14,
    group: CALLBACKS,
    title: t("sort: tartiblashning siri", "sort: the secret of ordering"),
    minutes: 9,
    intro: t(
      "[10, 9, 1, 100].sort() nima beradi? Ko‘pchilik [1, 9, 10, 100] deydi. JavaScript esa [1, 10, 100, 9] beradi! Nega — saralash laboratoriyasida har bir taqqoslashni ko‘rib chiqing.",
      "What does [10, 9, 1, 100].sort() give? Most people say [1, 9, 10, 100]. JavaScript gives [1, 10, 100, 9]! See why in the sort lab, comparison by comparison.",
    ),
    analogy: t(
      "Taqqoslagich (comparator) — hakam: ikki elementga qarab “kim oldinda?” deb hukm chiqaradi. Manfiy — a oldinda, musbat — b oldinda, 0 — teng.",
      "The comparator is a referee: it looks at two items and rules who goes first. Negative — a first, positive — b first, 0 — a tie.",
    ),
    theory: [
      t(
        "Taqqoslagichsiz sort() elementlarni MATN sifatida solishtiradi, xuddi lug‘atdagi so‘zlar kabi: “100” “9” dan oldin, chunki “1” < “9”.",
        "Without a comparator sort() compares items as TEXT, like words in a dictionary: “100” comes before “9” because “1” < “9”.",
      ),
      t(
        "Sonlar uchun: sort((a, b) => a - b) — o‘sish, sort((a, b) => b - a) — kamayish. a − b manfiy bo‘lsa, a oldinda qoladi.",
        "For numbers: sort((a, b) => a - b) ascending, sort((a, b) => b - a) descending. When a − b is negative, a stays first.",
      ),
      t(
        "sort() asl massivni o‘zgartiradi (reverse kabi). Aslini saqlash kerak bo‘lsa: [...arr].sort(…).",
        "sort() changes the original (like reverse). To keep the original: [...arr].sort(…).",
      ),
    ],
    task: t(
      "Reyting jadvali kerak: ballar kattadan kichikka. Uch usulni ham sinab ko‘ring va kamayish tartibini beradiganini toping.",
      "You need a leaderboard: scores from highest to lowest. Try all three and find the one that sorts in descending order.",
    ),
    hint: t(
      "(a, b) => b - a: b katta bo‘lsa natija musbat — b oldinga o‘tadi.",
      "(a, b) => b - a: when b is bigger the result is positive, so b moves to the front.",
    ),
    widget: {
      type: "sortlab",
      name: "ballar",
      values: [10, 9, 1, 100, 25, 3],
      choices: [
        { code: ".sort()", cmp: null },
        { code: ".sort((a, b) => a - b)", cmp: (a, b) => a - b },
        { code: ".sort((a, b) => b - a)", cmp: (a, b) => b - a },
      ],
      want: "desc",
    },
  },
  {
    id: 15,
    group: DATA,
    title: t(
      "Obyektlar massivi: sinf jurnali",
      "An array of objects: the class register",
    ),
    minutes: 12,
    intro: t(
      "Haqiqiy ma’lumot deyarli doim “obyektlar massivi”: foydalanuvchilar, buyurtmalar, postlar. Serverdan keladigan JSON ham ko‘pincha aynan shunday ko‘rinadi.",
      "Real data is nearly always an array of objects: users, orders, posts. JSON from a server usually looks exactly like that.",
    ),
    analogy: t(
      "Massiv — jadval qatorlari, obyekt — bitta qator, kalitlar — ustun nomlari. oquvchilar[1].ball — “2-qator, ball ustuni”.",
      "The array is a table’s rows, an object is one row, the keys are the column names. oquvchilar[1].ball is “row 2, the ball column”.",
    ),
    theory: [
      t(
        "oquvchilar[0].ism — birinchi o‘quvchining ismi. for...of bilan: for (const o of oquvchilar) console.log(o.ism).",
        "oquvchilar[0].ism is the first pupil’s name. With for...of: for (const o of oquvchilar) console.log(o.ism).",
      ),
      t(
        "Callback’da destructuring qulay: oquvchilar.map(({ ism }) => ism) — har bir obyektdan faqat ismni oladi.",
        "Destructuring in a callback is handy: oquvchilar.map(({ ism }) => ism) takes only the name from each object.",
      ),
      t(
        "Obyektlarni tartiblash — maydon bo‘yicha: sort((a, b) => b.ball - a.ball). Butun zanjir: filter → sort → map → join.",
        "Sorting objects means sorting by a field: sort((a, b) => b.ball - a.ball). The whole chain: filter → sort → map → join.",
      ),
    ],
    task: t(
      'O‘tganlar (ball >= 60) ismlarini balli kattadan kichikka tartiblab, ", " bilan bitta qatorga yig‘ing: Aziza, Dilnoza, Bekzod. Keyin hamma o‘quvchilarning o‘rtacha balini chiqaring (73).',
      'Join the names of those who passed (ball >= 60), highest score first, into one line with ", ": Aziza, Dilnoza, Bekzod. Then print the average score of all pupils (73).',
    ),
    hint: t(
      'const otganlar = oquvchilar.filter((o) => o.ball >= 60).sort((a, b) => b.ball - a.ball).map((o) => o.ism).join(", "); console.log(otganlar); const ortacha = oquvchilar.reduce((s, o) => s + o.ball, 0) / oquvchilar.length; console.log("O‘rtacha:", ortacha);',
      'const otganlar = oquvchilar.filter((o) => o.ball >= 60).sort((a, b) => b.ball - a.ball).map((o) => o.ism).join(", "); console.log(otganlar); const ortacha = oquvchilar.reduce((s, o) => s + o.ball, 0) / oquvchilar.length; console.log("O‘rtacha:", ortacha);',
    ),
    widget: {
      type: "js",
      stage: true,
      start:
        'const oquvchilar = [\n  { ism: "Aziza", ball: 92 },\n  { ism: "Bekzod", ball: 67 },\n  { ism: "Dilnoza", ball: 85 },\n  { ism: "Eldor", ball: 48 },\n];\n\nconsole.log(oquvchilar[0].ism, oquvchilar[0].ball);\n',
      goals: [
        {
          label: t(
            "filter, sort va map birga ishlatiladi",
            "filter, sort and map work together",
          ),
          check: (r) =>
            method(r, "filter") >= 1 &&
            method(r, "sort") >= 1 &&
            method(r, "map") >= 1,
        },
        {
          label: t(
            "“Aziza, Dilnoza, Bekzod” chiqadi",
            "“Aziza, Dilnoza, Bekzod” is printed",
          ),
          check: (r) => printed(r, "Aziza, Dilnoza, Bekzod"),
        },
        {
          label: t("O‘rtacha 73 chiqadi", "The average 73 is printed"),
          check: (r) => printedSome(r, (l) => /(^|\D)73(\D|$)/.test(l)),
        },
        NO_ERROR,
      ],
    },
  },
  {
    id: 16,
    group: DATA,
    title: t(
      "Ikki o‘lchamli massiv: o‘yin taxtasi",
      "Two-dimensional arrays: a game board",
    ),
    minutes: 11,
    intro: t(
      "Shaxmat taxtasi, kinoteatrdagi o‘rindiqlar, Excel jadvali, rasm piksellari — hammasi “massivlar massivi”. Krestiki-nolikni o‘zimiz tekshiramiz.",
      "A chessboard, cinema seats, a spreadsheet, an image’s pixels — all “arrays of arrays”. Let’s check a game of noughts and crosses ourselves.",
    ),
    analogy: t(
      "Kinoteatr: taxta[qator][o‘rin]. Avval qatorni topasiz, keyin o‘sha qatordagi o‘rinni.",
      "A cinema: taxta[row][seat]. First find the row, then the seat in that row.",
    ),
    theory: [
      t(
        "taxta[1] — butun ikkinchi qator (o‘zi massiv). taxta[1][2] — ikkinchi qatorning uchinchi katagi. Xotira panelida har bir qator katak ichidagi kichik qator bo‘lib chiziladi.",
        "taxta[1] is the whole second row (itself an array). taxta[1][2] is the third box of the second row. The memory panel draws each row as a little row inside a box.",
      ),
      t(
        "Hammasini aylanish — ichma-ich sikl: tashqi sikl qatorlar bo‘yicha, ichkisi har bir qator ichidagi kataklar bo‘yicha. “Sikllar” darsidagi ichma-ich for shu yerda kerak.",
        "To visit everything you nest loops: the outer one over rows, the inner one over the boxes of each row — the nested for from “Loops”.",
      ),
      t(
        "Diagonal — qator va ustun indeksi teng kataklar: [0][0], [1][1], [2][2].",
        "The diagonal is the boxes whose row and column index are equal: [0][0], [1][1], [2][2].",
      ),
    ],
    task: t(
      'diagonal(t) funksiyasini yozing: t[0][0], t[1][1], t[2][2] teng va bo‘sh bo‘lmasa true qaytarsin; diagonal(taxta) ni chiqaring (true). Keyin ichma-ich sikl bilan "X" lar sonini sanab, "X soni: 4" ni chiqaring.',
      'Write diagonal(t): return true when t[0][0], t[1][1], t[2][2] are equal and not empty; print diagonal(taxta) (true). Then count the "X"s with nested loops and print "X soni: 4".',
    ),
    hint: t(
      'function diagonal(t) { return t[0][0] !== "" && t[0][0] === t[1][1] && t[1][1] === t[2][2]; } console.log(diagonal(taxta)); let x = 0; for (const qator of taxta) { for (const k of qator) { if (k === "X") x++; } } console.log("X soni: " + x);',
      'function diagonal(t) { return t[0][0] !== "" && t[0][0] === t[1][1] && t[1][1] === t[2][2]; } console.log(diagonal(taxta)); let x = 0; for (const qator of taxta) { for (const k of qator) { if (k === "X") x++; } } console.log("X soni: " + x);',
    ),
    widget: {
      type: "js",
      stage: true,
      start:
        'const taxta = [\n  ["X", "O", "X"],\n  ["O", "X", "O"],\n  ["", "", "X"],\n];\n\nconsole.log(taxta[1][2]);   // 2-qator, 3-katak\n',
      goals: [
        {
          label: t(
            "diagonal funksiyasi true qaytaradi",
            "diagonal returns true",
          ),
          check: (r) => calls(r, "diagonal") >= 1 && printed(r, "true"),
        },
        {
          label: t("Ichma-ich sikl bor", "There are nested loops"),
          check: (r) => loops(r) >= 2,
        },
        {
          label: t("“X soni: 4” chiqadi", "“X soni: 4” is printed"),
          check: (r) => printed(r, "X soni: 4"),
        },
        NO_ERROR,
      ],
    },
  },
  {
    id: 17,
    group: DATA,
    title: t(
      "Rekursiya va massivlar: ichma-ich qutilar",
      "Recursion and arrays: boxes inside boxes",
    ),
    minutes: 12,
    intro: t(
      "Kompyuterdagi papkalar: papka ichida fayllar va yana papkalar, ular ichida yana… Qancha chuqurligini oldindan bilmaymiz — sikl bu yerda ojiz, rekursiya esa aynan shu uchun.",
      "Folders on a computer: files and more folders inside, and more inside those… We don’t know how deep it goes — loops struggle here, and recursion is made for it.",
    ),
    analogy: t(
      "Matryoshka: qo‘g‘irchoqni ochasiz — ichida yana qo‘g‘irchoq. Eng kichigi (to‘xtash sharti) ochilmaydi.",
      "A Russian doll: open it and there is another inside. The smallest one (the base case) doesn’t open.",
    ),
    theory: [
      t(
        "Massiv rekursiyasining andozasi: bo‘sh massiv — to‘xtash sharti; aks holda birinchi element + qolganiga rekursiya (arr.slice(1)).",
        "The pattern for arrays: an empty array is the base case; otherwise the first item + recursion on the rest (arr.slice(1)).",
      ),
      t(
        "Array.isArray(x) — x massivmi? Ichma-ich massivda element o‘zi massiv bo‘lsa — unga ham o‘sha funksiyani qo‘llaymiz.",
        "Array.isArray(x) tells you whether x is an array. When an item of a nested array is itself an array, apply the same function to it.",
      ),
      t(
        "Chap paneldagi call stack’ni kuzating: har bir chuqurroq massiv uchun yangi frame qo‘shiladi va natija bilan qaytadi.",
        "Watch the call stack on the left: each deeper array adds a frame, which comes back with its result.",
      ),
    ],
    task: t(
      "flat() ishlatmasdan tekisla(arr) rekursiv funksiyasini yozing: [1, [2, [3, [4]]], 5] → [1, 2, 3, 4, 5]. Har bir element uchun: massiv bo‘lsa — tekisla(x) natijasini qo‘shing (...), aks holda o‘zini push qiling.",
      "Without flat(), write a recursive tekisla(arr): [1, [2, [3, [4]]], 5] → [1, 2, 3, 4, 5]. For each item: if it is an array, add tekisla(x)’s result (...); otherwise push the item.",
    ),
    hint: t(
      "function tekisla(arr) { const natija = []; for (const x of arr) { if (Array.isArray(x)) natija.push(...tekisla(x)); else natija.push(x); } return natija; } console.log(tekisla([1, [2, [3, [4]]], 5]));",
      "function tekisla(arr) { const natija = []; for (const x of arr) { if (Array.isArray(x)) natija.push(...tekisla(x)); else natija.push(x); } return natija; } console.log(tekisla([1, [2, [3, [4]]], 5]));",
    ),
    widget: {
      type: "js",
      stage: true,
      start:
        "function yigindi(arr) {\n  if (arr.length === 0) return 0;          // to‘xtash sharti\n  return arr[0] + yigindi(arr.slice(1));  // qolgani — kichikroq masala\n}\nconsole.log(yigindi([4, 8, 15]));\n",
      goals: [
        {
          label: t(
            "tekisla o‘zini kamida 3 marta chaqiradi",
            "tekisla calls itself at least 3 times",
          ),
          check: (r) => calls(r, "tekisla") >= 4,
        },
        {
          label: t("[1, 2, 3, 4, 5] chiqadi", "[1, 2, 3, 4, 5] is printed"),
          check: (r) => printed(r, "[1, 2, 3, 4, 5]"),
        },
        {
          label: t("flat() ishlatilmaydi", "flat() is not used"),
          check: (r) => method(r, "flat") === 0,
        },
        NO_ERROR,
      ],
    },
  },
  {
    id: 18,
    group: EXAM,
    title: t(
      "Amaliy imtihon 1: uchta funksiya",
      "Practical exam 1: three functions",
    ),
    minutes: 20,
    intro: t(
      "Endi imtihon. Uchta funksiya yozasiz, ularni men ko‘rmaydigan yashirin testlar bilan tekshiraman — xuddi haqiqiy dasturlash intervyusidagidek. Bo‘sh massiv kabi chekka holatlarni unutmang!",
      "Exam time. You write three functions and I check them with hidden tests you can’t see — just like a real coding interview. Don’t forget edge cases like an empty array!",
    ),
    analogy: t(
      "Yashirin testlar — avtomobilni texnik ko‘rikdan o‘tkazish: siz faqat “tayyor” deysiz, inspektor esa har xil yo‘lda sinaydi.",
      "Hidden tests are a car inspection: you only say “ready”, and the inspector tries it on all kinds of roads.",
    ),
    theory: [
      t(
        "juftlar(arr) — faqat juft sonlar massivini qaytaradi: juftlar([1, 2, 3, 4]) → [2, 4]. Juft son: x % 2 === 0.",
        "juftlar(arr) returns only the even numbers: juftlar([1, 2, 3, 4]) → [2, 4]. Even: x % 2 === 0.",
      ),
      t(
        "ortacha(arr) — o‘rta arifmetik: ortacha([2, 4, 6]) → 4. Bo‘sh massiv uchun 0 qaytarsin (0 ga bo‘lmang!).",
        "ortacha(arr) is the average: ortacha([2, 4, 6]) → 4. For an empty array return 0 (don’t divide by 0!).",
      ),
      t(
        'engUzun(sozlar) — eng uzun so‘z: engUzun(["olma", "shaftoli", "nok"]) → "shaftoli". Uzunligi teng bo‘lsa — birinchisi.',
        'engUzun(sozlar) is the longest word: engUzun(["olma", "shaftoli", "nok"]) → "shaftoli". On a tie — the first one.',
      ),
    ],
    task: t(
      "Uchala funksiyani yozing. Har biri uchun yashirin testlar alohida tekshiriladi — maqsadlar ro‘yxatida qaysi funksiya o‘tganini ko‘rasiz. Istalgan usul mumkin: sikl ham, filter/reduce ham.",
      "Write all three functions. The hidden tests check each one separately — the goal list shows which function passed. Any approach is fine: loops or filter/reduce.",
    ),
    hint: t(
      "juftlar: arr.filter((x) => x % 2 === 0). ortacha: arr.length === 0 ? 0 : arr.reduce((s, x) => s + x, 0) / arr.length. engUzun: reduce bilan — (eng, s) => s.length > eng.length ? s : eng.",
      "juftlar: arr.filter((x) => x % 2 === 0). ortacha: arr.length === 0 ? 0 : arr.reduce((s, x) => s + x, 0) / arr.length. engUzun: with reduce — (eng, s) => s.length > eng.length ? s : eng.",
    ),
    widget: {
      type: "js",
      stage: true,
      start:
        "function juftlar(arr) {\n  // faqat juft sonlarni qaytaring\n}\n\nfunction ortacha(arr) {\n  // o‘rta arifmetik; bo‘sh massiv uchun 0\n}\n\nfunction engUzun(sozlar) {\n  // eng uzun so‘z; teng bo‘lsa — birinchisi\n}\n\nconsole.log(juftlar([1, 2, 3, 4]));\n",
      goals: [
        tests("juftlar", [
          ["juftlar([1, 2, 3, 4, 6])", "[2, 4, 6]"],
          ["juftlar([])", "[]"],
          ["juftlar([7, 9, 11])", "[]"],
          ["juftlar([-2, 0, 5])", "[-2, 0]"],
        ]),
        tests("ortacha", [
          ["ortacha([2, 4, 6])", "4"],
          ["ortacha([5])", "5"],
          ["ortacha([])", "0"],
          ["ortacha([1, 2])", "1.5"],
        ]),
        tests("engUzun", [
          ['engUzun(["olma", "shaftoli", "nok"])', "shaftoli"],
          ['engUzun(["ab", "cd"])', "ab"],
          ['engUzun(["x"])', "x"],
        ]),
        NO_ERROR,
      ],
    },
  },
  {
    id: 19,
    group: EXAM,
    title: t(
      "Amaliy imtihon 2: murakkab vazifalar",
      "Practical exam 2: harder tasks",
    ),
    minutes: 30,
    intro: t(
      "Ikkinchi bosqich — intervyularda haqiqatan beriladigan masalalar. Ularni yechish uchun kursdagi hamma narsa kerak bo‘ladi: sikllar, shartlar, obyektlar, includes, slice, push va qoldiqli bo‘lish.",
      "Round two — problems interviewers really ask. You’ll need everything from the course: loops, conditions, objects, includes, slice, push and the remainder operator.",
    ),
    analogy: t(
      "Oshpazlik imtihoni: endi alohida masalliqlar emas, butun taom tayyorlaysiz.",
      "A cookery exam: not single ingredients any more — a whole dish.",
    ),
    theory: [
      t(
        "takrorsiz(arr) — takrorlarni olib tashlaydi, tartib saqlanadi: [3, 1, 3, 2, 1] → [3, 1, 2].",
        "takrorsiz(arr) removes repeats and keeps the order: [3, 1, 3, 2, 1] → [3, 1, 2].",
      ),
      t(
        "bolaklar(arr, n) — massivni n tadan bo‘laklarga ajratadi: bolaklar([1, 2, 3, 4, 5], 2) → [[1, 2], [3, 4], [5]]. slice yordam beradi.",
        "bolaklar(arr, n) cuts the array into pieces of n: bolaklar([1, 2, 3, 4, 5], 2) → [[1, 2], [3, 4], [5]]. slice helps.",
      ),
      t(
        'guruhla(sozlar) — so‘zlarni birinchi harfi bo‘yicha obyektga guruhlaydi: ["olma", "nok", "olcha"] → { o: ["olma", "olcha"], n: ["nok"] }.',
        'guruhla(sozlar) groups words by first letter into an object: ["olma", "nok", "olcha"] → { o: ["olma", "olcha"], n: ["nok"] }.',
      ),
      t(
        "aylantir(arr, k) — massivni o‘ngga k qadam aylantiradi: aylantir([1, 2, 3, 4], 1) → [4, 1, 2, 3]. k uzunlikdan katta bo‘lishi mumkin — % yordam beradi.",
        "aylantir(arr, k) rotates the array k steps to the right: aylantir([1, 2, 3, 4], 1) → [4, 1, 2, 3]. k may be bigger than the length — % helps.",
      ),
    ],
    task: t(
      "To‘rtala funksiyani yozing va yashirin testlardan o‘tkazing. Asl massivni o‘zgartirmang — yangisini qaytaring.",
      "Write all four functions and pass the hidden tests. Don’t change the original array — return a new one.",
    ),
    hint: t(
      "takrorsiz: natija.includes(x) bo‘lmasa push. bolaklar: for (let i = 0; i < arr.length; i += n) natija.push(arr.slice(i, i + n)). guruhla: reduce bilan obyekt, acc[h] = acc[h] || []. aylantir: k = k % arr.length; arr.slice(-k) va arr.slice(0, -k) ni birlashtiring (k === 0 holatini alohida tekshiring).",
      "takrorsiz: push when natija.includes(x) is false. bolaklar: for (let i = 0; i < arr.length; i += n) natija.push(arr.slice(i, i + n)). guruhla: an object via reduce, acc[h] = acc[h] || []. aylantir: k = k % arr.length; join arr.slice(-k) and arr.slice(0, -k) (handle k === 0 separately).",
    ),
    widget: {
      type: "js",
      stage: true,
      start:
        "function takrorsiz(arr) {\n  // takrorlarsiz yangi massiv\n}\n\nfunction bolaklar(arr, n) {\n  // n tadan bo‘laklar\n}\n\nfunction guruhla(sozlar) {\n  // birinchi harf bo‘yicha obyekt\n}\n\nfunction aylantir(arr, k) {\n  // o‘ngga k qadam\n}\n\nconsole.log(takrorsiz([3, 1, 3, 2, 1]));\n",
      goals: [
        tests("takrorsiz", [
          ["takrorsiz([3, 1, 3, 2, 1])", "[3, 1, 2]"],
          ['takrorsiz(["a", "a", "b"])', '["a", "b"]'],
          ["takrorsiz([])", "[]"],
        ]),
        tests("bolaklar", [
          ["bolaklar([1, 2, 3, 4, 5], 2)", "[[1, 2], [3, 4], [5]]"],
          ["bolaklar([1, 2, 3], 3)", "[[1, 2, 3]]"],
          ["bolaklar([], 4)", "[]"],
        ]),
        tests("guruhla", [
          [
            'guruhla(["olma", "nok", "anor", "olcha"])',
            '{ o: ["olma", "olcha"], n: ["nok"], a: ["anor"] }',
          ],
          ["guruhla([])", "{}"],
        ]),
        tests("aylantir", [
          ["aylantir([1, 2, 3, 4], 1)", "[4, 1, 2, 3]"],
          ["aylantir([1, 2, 3, 4], 6)", "[3, 4, 1, 2]"],
          ["aylantir([1, 2, 3], 0)", "[1, 2, 3]"],
          ["aylantir([], 3)", "[]"],
          [
            "(() => { const a = [1, 2]; aylantir(a, 1); return a; })()",
            "[1, 2]",
          ],
        ]),
        NO_ERROR,
      ],
    },
  },
  {
    id: 20,
    group: EXAM,
    title: t("Yakuniy test: massivlar", "Final quiz: arrays"),
    minutes: 8,
    intro: t(
      "So‘nggi qadam — nazariya bo‘yicha qisqa test. Har bir savolda kodni xayolan “ishga tushiring”: xotira panelida ko‘rganlaringizni eslang.",
      "The last step — a short theory quiz. Run each piece of code in your head: remember what the memory panel showed you.",
    ),
    analogy: t(
      "Haydovchilik imtihonining nazariy qismi: amaliyotni bilasiz, endi qoidalarni ham tushuntirib bering.",
      "The theory part of a driving test: you can drive — now explain the rules.",
    ),
    theory: [
      t(
        "Esda tuting: o‘zgartiradiganlar — push, pop, shift, unshift, splice, sort, reverse, fill. Yangi massiv qaytaradiganlar — slice, map, filter, concat, flat.",
        "Remember: the ones that change the array are push, pop, shift, unshift, splice, sort, reverse, fill. The ones that return a new array are slice, map, filter, concat, flat.",
      ),
    ],
    task: t(
      "Barcha savollarga to‘g‘ri javob bering.",
      "Answer every question correctly.",
    ),
    hint: t(
      "Shubha bo‘lsa, kodni oldingi darslardagi muharrirga yozib, ishga tushirib ko‘ring.",
      "When in doubt, type the code into an earlier lesson’s editor and run it.",
    ),
    widget: {
      type: "quiz",
      questions: [
        {
          ask: t(
            "const a = [1, 2, 3]; const b = a; b.push(4); — a.length nechaga teng?",
            "const a = [1, 2, 3]; const b = a; b.push(4); — what is a.length?",
          ),
          options: [t("4", "4"), t("3", "3"), t("Xato beradi", "It throws")],
          answer: 0,
          explain: t(
            "b — o‘sha massivga ikkinchi nom (havola). push ikkala nom uchun ham ko‘rinadi.",
            "b is a second name for the same array (a reference). The push shows through both names.",
          ),
        },
        {
          ask: t(
            "[10, 9, 1, 100].sort() natijasi?",
            "What does [10, 9, 1, 100].sort() give?",
          ),
          options: [
            t("[1, 10, 100, 9]", "[1, 10, 100, 9]"),
            t("[1, 9, 10, 100]", "[1, 9, 10, 100]"),
            t("[100, 10, 9, 1]", "[100, 10, 9, 1]"),
          ],
          answer: 0,
          explain: t(
            "Taqqoslagichsiz sort matn sifatida solishtiradi: “100” “9” dan oldin keladi.",
            "Without a comparator sort compares text: “100” comes before “9”.",
          ),
        },
        {
          ask: t(
            "Qaysi metod asl massivni O‘ZGARTIRMAYDI?",
            "Which method does NOT change the original array?",
          ),
          options: [
            t("slice", "slice"),
            t("splice", "splice"),
            t("reverse", "reverse"),
          ],
          answer: 0,
          explain: t(
            "slice nusxa qaytaradi; splice va reverse asl massivni o‘zgartiradi.",
            "slice returns a copy; splice and reverse change the original.",
          ),
        },
        {
          ask: t(
            "[1, 2, 3, 4].filter((x) => x > 2).map((x) => x * 10) natijasi?",
            "What does [1, 2, 3, 4].filter((x) => x > 2).map((x) => x * 10) give?",
          ),
          options: [
            t("[30, 40]", "[30, 40]"),
            t("[10, 20, 30, 40]", "[10, 20, 30, 40]"),
            t("[false, false, true, true]", "[false, false, true, true]"),
          ],
          answer: 0,
          explain: t(
            "filter [3, 4] ni qoldiradi, map ularni 10 ga ko‘paytiradi.",
            "filter keeps [3, 4] and map multiplies them by 10.",
          ),
        },
        {
          ask: t(
            "const arr = [5, 6, 7]; arr[arr.length] nima beradi?",
            "const arr = [5, 6, 7]; what is arr[arr.length]?",
          ),
          options: [
            t("undefined", "undefined"),
            t("7", "7"),
            t("Xato beradi", "It throws"),
          ],
          answer: 0,
          explain: t(
            "length = 3, oxirgi indeks esa 2. 3-indeks yo‘q — undefined.",
            "length is 3 but the last index is 2. There is no index 3 — undefined.",
          ),
        },
        {
          ask: t(
            "[].reduce((a, b) => a + b) nima qiladi?",
            "What does [].reduce((a, b) => a + b) do?",
          ),
          options: [
            t("TypeError beradi", "It throws a TypeError"),
            t("0 qaytaradi", "It returns 0"),
            t("undefined qaytaradi", "It returns undefined"),
          ],
          answer: 0,
          explain: t(
            "Bo‘sh massiv va boshlang‘ich qiymat yo‘q — reduce nimadan boshlashni bilmaydi. Shuning uchun doim ikkinchi argument bering.",
            "An empty array and no start value — reduce has nothing to start from. That’s why you always pass the second argument.",
          ),
        },
        {
          ask: t(
            "const [a, , b] = [1, 2, 3]; — b nimaga teng?",
            "const [a, , b] = [1, 2, 3]; — what is b?",
          ),
          options: [t("3", "3"), t("2", "2"), t("undefined", "undefined")],
          answer: 0,
          explain: t(
            "Bo‘sh vergul 2-elementni o‘tkazib yuboradi: a = 1, b = 3.",
            "The empty slot skips the second item: a = 1, b = 3.",
          ),
        },
        {
          ask: t(
            "Massivdagi har bir elementdan yangi qiymat yasab, xuddi shu uzunlikdagi yangi massiv olish uchun qaysi metod?",
            "Which method makes a new array of the same length from a new value for every item?",
          ),
          options: [
            t("map", "map"),
            t("forEach", "forEach"),
            t("find", "find"),
          ],
          answer: 0,
          explain: t(
            "map — callback natijalaridan yangi massiv. forEach hech narsa qaytarmaydi, find bitta element beradi.",
            "map builds a new array from the callback’s results. forEach returns nothing; find returns one item.",
          ),
        },
      ],
    },
  },
];

export const restoreProgress = (raw: unknown) => restoreLessons(raw, LESSONS);
