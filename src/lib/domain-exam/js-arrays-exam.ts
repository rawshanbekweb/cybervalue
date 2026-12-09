// The JavaScript arrays exam: indexes and the methods that change an array,
// searching, slicing and copying, the callback methods (map, filter, reduce,
// sort) and real data (objects, 2D arrays, destructuring, recursion). Every
// question shows code and asks what the console prints; the tests run each
// one for real. The questions carry their answers, so only server code may
// import this file.
import { JS_THROWS } from "./js-exam";
import { q, type Pair, type TopicExam } from "./topic-kit";

const BASICS = 0;
const SEARCH = 1;
const CALLBACKS = 2;
const DATA = 3;

const PRINTS: Pair = ["Konsolda nima chiqadi?", "What does the console print?"];

export const JS_ARRAYS_EXAM: TopicExam = {
  id: "javascript-arrays",
  title: {
    uz: "JavaScript imtihoni: massivlar",
    en: "JavaScript exam: arrays",
  },
  minutes: 50,
  modules: [
    {
      title: { uz: "Massiv asoslari", en: "Array basics" },
      href: "/akademiya/javascript-arrays",
    },
    {
      title: { uz: "Qidirish, kesish va nusxa", en: "Search, slice and copy" },
      href: "/akademiya/javascript-arrays",
    },
    {
      title: {
        uz: "map, filter, reduce va sort",
        en: "map, filter, reduce and sort",
      },
      href: "/akademiya/javascript-arrays",
    },
    {
      title: { uz: "Haqiqiy ma’lumotlar", en: "Real data" },
      href: "/akademiya/javascript-arrays",
    },
  ],
  questions: [
    // --- Basics ----------------------------------------------------------------
    q(
      BASICS,
      PRINTS,
      ["Samarqand", "Toshkent", "Buxoro", "undefined"],
      0,
      [
        "Indeks 0 dan boshlanadi: [1] — ikkinchi element.",
        "Indexes start at 0: [1] is the second item.",
      ],
      'const s = ["Toshkent", "Samarqand", "Buxoro"];\nconsole.log(s[1]);',
    ),
    q(
      BASICS,
      PRINTS,
      ["undefined", "Buxoro", "3", JS_THROWS],
      0,
      [
        "length = 3, lekin oxirgi indeks 2. Yo‘q indeks xato bermaydi — undefined.",
        "length is 3 but the last index is 2. A missing index doesn’t throw — undefined.",
      ],
      'const s = ["Toshkent", "Samarqand", "Buxoro"];\nconsole.log(s[s.length]);',
    ),
    q(
      BASICS,
      PRINTS,
      ["5,4,4,5", "5,4,3,5", JS_THROWS, "4"],
      0,
      [
        "const nomni qulflaydi, massiv ichini emas: elementni almashtirish mumkin.",
        "const locks the name, not the array’s contents: replacing an item is fine.",
      ],
      "const b = [5, 4, 3, 5];\nb[2] = 4;\nconsole.log(String(b));",
    ),
    q(
      BASICS,
      PRINTS,
      [JS_THROWS, "", "0", "undefined"],
      0,
      [
        "const massivga yangi massiv berib bo‘lmaydi — TypeError.",
        "A const array can’t be given a new array — TypeError.",
      ],
      "const b = [1, 2];\nb = [];\nconsole.log(String(b));",
    ),
    q(
      BASICS,
      PRINTS,
      ["1,2", "1,2,3,4", "3,4", "1"],
      0,
      [
        "length ga yozish massivni qisqartiradi: faqat birinchi ikkitasi qoladi.",
        "Writing to length shortens the array: only the first two remain.",
      ],
      "const a = [1, 2, 3, 4];\na.length = 2;\nconsole.log(String(a));",
    ),
    q(
      BASICS,
      PRINTS,
      ["4 3", "3 4", "4 4", "3 3"],
      0,
      [
        "push yangi uzunlikni qaytaradi (3), n + 1 = 4; pop esa olib tashlagan elementini — hozirgina qo‘shilgan 3 ni qaytaradi.",
        "push returns the new length (3), so n + 1 is 4; pop returns the item it removes — the 3 just pushed.",
      ],
      "const a = [1, 2];\nconst n = a.push(3);\nconsole.log(n + 1, a.pop());",
    ),
    q(
      BASICS,
      PRINTS,
      ["Vali Gulnora", "Ali Vali", "Ali Gulnora", "Gulnora Ali"],
      0,
      [
        "shift birinchisini (Ali) olib ketadi, push oxiriga Gulnora ni qo‘shadi.",
        "shift takes the first one (Ali) off, push adds Gulnora at the end.",
      ],
      'const n = ["Ali", "Vali"];\nn.shift();\nn.push("Gulnora");\nconsole.log(n.join(" "));',
    ),
    q(
      BASICS,
      PRINTS,
      ["undefined 0", JS_THROWS, "null 0", "0 0"],
      0,
      [
        "Bo‘sh massivda pop xato bermaydi, undefined qaytaradi.",
        "pop on an empty array doesn’t throw; it returns undefined.",
      ],
      "const a = [];\nconsole.log(a.pop(), a.length);",
    ),
    q(
      BASICS,
      PRINTS,
      ["6", "10", "4", "undefined"],
      0,
      [
        "i < length: 1 + 2 + 3 = 6. Sikl oxirgi elementdan keyin to‘xtaydi.",
        "i < length: 1 + 2 + 3 = 6. The loop stops after the last item.",
      ],
      "const a = [1, 2, 3];\nlet s = 0;\nfor (let i = 0; i < a.length; i++) s += a[i];\nconsole.log(s);",
    ),
    q(
      BASICS,
      PRINTS,
      ["NaN", "6", "10", JS_THROWS],
      0,
      [
        "i <= length — “birga adashish”: oxirgi aylanishda a[3] undefined, 6 + undefined = NaN.",
        "i <= length is off by one: on the last turn a[3] is undefined, and 6 + undefined is NaN.",
      ],
      "const a = [1, 2, 3];\nlet s = 0;\nfor (let i = 0; i <= a.length; i++) s += a[i];\nconsole.log(s);",
    ),
    // --- Search, slice, copy ---------------------------------------------------
    q(
      SEARCH,
      PRINTS,
      ["true -1", "true 3", "false -1", "1 -1"],
      0,
      [
        "includes ha/yo‘q beradi; indexOf topilmasa −1.",
        "includes gives yes/no; indexOf gives −1 when it isn’t found.",
      ],
      'const a = ["x", "y", "z"];\nconsole.log(a.includes("y"), a.indexOf("w"));',
    ),
    q(
      SEARCH,
      PRINTS,
      ["2,3 5", "2,3,4 5", "2,3 3", "1,2,3 5"],
      0,
      [
        "slice(1, 3) — 1 va 2-indekslar; asl massiv o‘zgarmaydi.",
        "slice(1, 3) takes indexes 1 and 2; the original is unchanged.",
      ],
      "const a = [1, 2, 3, 4, 5];\nconsole.log(String(a.slice(1, 3)), a.length);",
    ),
    q(
      SEARCH,
      PRINTS,
      ["1,X,4,5 2,3", "1,X,2,3,4,5 2,3", "1,4,5 X", "1,X,3,4,5 2"],
      0,
      [
        'splice(1, 2, "X") 1-indeksdan 2 tasini o‘chiradi, o‘rniga X qo‘yadi va o‘chirilganlarni qaytaradi.',
        'splice(1, 2, "X") deletes 2 from index 1, puts X there and returns the deleted ones.',
      ],
      'const a = [1, 2, 3, 4, 5];\nconst r = a.splice(1, 2, "X");\nconsole.log(String(a), String(r));',
    ),
    q(
      SEARCH,
      PRINTS,
      ["4", "3", "5", "undefined"],
      0,
      [
        "b = a nusxa emas — o‘sha massivning ikkinchi nomi.",
        "b = a is not a copy — it is the same array under a second name.",
      ],
      "const a = [1, 2, 3];\nconst b = a;\nb.push(9);\nconsole.log(a.length);",
    ),
    q(
      SEARCH,
      PRINTS,
      ["3", "4", "5", "undefined"],
      0,
      [
        "slice() argumentsiz — to‘liq nusxa. b o‘zgarsa a o‘zgarmaydi.",
        "slice() with no arguments is a full copy, so changing b leaves a alone.",
      ],
      "const a = [1, 2, 3];\nconst b = a.slice();\nb.push(9);\nconsole.log(a.length);",
    ),
    q(
      SEARCH,
      PRINTS,
      ["false true", "true true", "true false", "false false"],
      0,
      [
        "=== massivlarni tarkibi bo‘yicha emas, xotiradagi manzili bo‘yicha solishtiradi.",
        "=== compares arrays by where they live in memory, not by what they contain.",
      ],
      "const a = [1, 2];\nconst b = [1, 2];\nconst c = a;\nconsole.log(a === b, a === c);",
    ),
    q(
      SEARCH,
      PRINTS,
      ["c-b-a", "a-b-c", "cba", "a,b,c"],
      0,
      [
        'split("") harflarga ajratadi, reverse aylantiradi, join("-") orasiga chiziqcha qo‘yib yig‘adi.',
        'split("") splits into letters, reverse flips them and join("-") glues them with dashes.',
      ],
      'console.log("abc".split("").reverse().join("-"));',
    ),
    q(
      SEARCH,
      PRINTS,
      ["3", "2", "1", "-1"],
      0,
      [
        "findIndex — shartga mos birinchi elementning indeksi: 12 indeks 3 da.",
        "findIndex is the index of the first item that fits: 12 is at index 3.",
      ],
      "console.log([3, 7, 9, 12, 15].findIndex((x) => x > 10));",
    ),
    q(
      SEARCH,
      PRINTS,
      ["1,2,3,4", "1,2,3,4,1,2", "1,2", "3,4"],
      0,
      [
        "[...a, ...b] — ikkala massivni yoyib, yangi massivga yig‘adi.",
        "[...a, ...b] spreads both arrays into a new one.",
      ],
      "const a = [1, 2];\nconst b = [3, 4];\nconsole.log(String([...a, ...b]));",
    ),
    q(
      SEARCH,
      PRINTS,
      ["7 9", "9 7", "5 9", "7 5"],
      0,
      [
        "at(-1) — oxirgi element (9), at(-3) — oxiridan uchinchisi (7).",
        "at(-1) is the last item (9); at(-3) the third from the end (7).",
      ],
      "const a = [5, 7, 8, 9];\nconsole.log(a.at(-3), a.at(-1));",
    ),
    // --- Callbacks ---------------------------------------------------------------
    q(
      CALLBACKS,
      PRINTS,
      ["2,4,6 1,2,3", "2,4,6 2,4,6", "1,2,3 1,2,3", "6 1,2,3"],
      0,
      [
        "map yangi massiv qaytaradi; asl massiv o‘zgarmaydi.",
        "map returns a new array; the original doesn’t change.",
      ],
      "const a = [1, 2, 3];\nconst d = a.map((x) => x * 2);\nconsole.log(String(d), String(a));",
    ),
    q(
      CALLBACKS,
      PRINTS,
      ["undefined", "2,4,6", "6", "[]"],
      0,
      ["forEach hech narsa qaytarmaydi.", "forEach returns nothing."],
      "const r = [1, 2, 3].forEach((x) => x * 2);\nconsole.log(r);",
    ),
    q(
      CALLBACKS,
      PRINTS,
      [",,", "2,4,6", "undefined", JS_THROWS],
      0,
      [
        "{ } li callback’da return yo‘q — har biri undefined qaytaradi; undefined’lar matnda bo‘sh bo‘ladi.",
        "A callback with braces and no return gives undefined for each; undefined turns into nothing in text.",
      ],
      "const r = [1, 2, 3].map((x) => { x * 2; });\nconsole.log(String(r));",
    ),
    q(
      CALLBACKS,
      PRINTS,
      ["18,21", "12,15,18,21", "true,true", "21"],
      0,
      [
        "filter shart true bo‘lgan elementlarni qoldiradi.",
        "filter keeps the items the condition is true for.",
      ],
      "console.log(String([12, 18, 15, 21].filter((y) => y >= 18)));",
    ),
    q(
      CALLBACKS,
      PRINTS,
      ["20", "10", "4", "1234"],
      0,
      [
        "Boshlang‘ich qiymat 10: 10 + 1 + 2 + 3 + 4 = 20.",
        "The start value is 10: 10 + 1 + 2 + 3 + 4 = 20.",
      ],
      "console.log([1, 2, 3, 4].reduce((acc, x) => acc + x, 10));",
    ),
    q(
      CALLBACKS,
      PRINTS,
      [JS_THROWS, "0", "undefined", "NaN"],
      0,
      [
        "Bo‘sh massiv va boshlang‘ich qiymat yo‘q — TypeError.",
        "An empty array and no start value — TypeError.",
      ],
      "console.log([].reduce((a, b) => a + b));",
    ),
    q(
      CALLBACKS,
      PRINTS,
      ["1,10,100,9", "1,9,10,100", "100,10,9,1", "9,100,10,1"],
      0,
      [
        "Taqqoslagichsiz sort matn sifatida solishtiradi.",
        "Without a comparator sort compares as text.",
      ],
      "console.log(String([10, 9, 1, 100].sort()));",
    ),
    q(
      CALLBACKS,
      PRINTS,
      ["100,10,9,1", "1,9,10,100", "1,10,100,9", "10,9,1,100"],
      0,
      [
        "(a, b) => b - a — kamayish tartibi.",
        "(a, b) => b - a sorts in descending order.",
      ],
      "console.log(String([10, 9, 1, 100].sort((a, b) => b - a)));",
    ),
    q(
      CALLBACKS,
      PRINTS,
      ["1,2,3 1,2,3", "3,1,2 1,2,3", "1,2,3 3,1,2", "3,1,2 3,1,2"],
      0,
      [
        "sort asl massivni o‘zgartiradi va o‘sha massivni qaytaradi: a va s — bitta massiv.",
        "sort changes the original and returns that same array: a and s are one array.",
      ],
      "const a = [3, 1, 2];\nconst s = a.sort();\nconsole.log(String(a), String(s));",
    ),
    q(
      CALLBACKS,
      PRINTS,
      ["60", "20", "6", "123"],
      0,
      [
        "x % 2 === 0 juftlarni qoldiradi: [2, 4]; × 10 → [20, 40]; yig‘indi 60.",
        "Read slowly: x % 2 === 0 keeps [2, 4], × 10 gives [20, 40], and the sum is 60.",
      ],
      "const r = [1, 2, 3, 4]\n  .filter((x) => x % 2 === 0)\n  .map((x) => x * 10)\n  .reduce((s, x) => s + x, 0);\nconsole.log(r);",
    ),
    // --- Real data ---------------------------------------------------------------
    q(
      DATA,
      PRINTS,
      ["Dilnoza", "Aziza", "85", "undefined"],
      0,
      [
        "o[1] — ikkinchi obyekt, .ism — uning ismi.",
        "o[1] is the second object and .ism its name.",
      ],
      'const o = [{ ism: "Aziza", ball: 92 }, { ism: "Dilnoza", ball: 85 }];\nconsole.log(o[1].ism);',
    ),
    q(
      DATA,
      PRINTS,
      ["Aziza,Dilnoza", "Dilnoza,Aziza", "92,85", "Aziza"],
      0,
      [
        "b.ball - a.ball — ball bo‘yicha kamayish; keyin map faqat ismlarni oladi.",
        "b.ball - a.ball sorts by score, highest first; then map keeps only the names.",
      ],
      'const o = [{ ism: "Dilnoza", ball: 85 }, { ism: "Aziza", ball: 92 }];\nconsole.log(String(o.sort((a, b) => b.ball - a.ball).map((x) => x.ism)));',
    ),
    q(
      DATA,
      PRINTS,
      ["5", "4", "3", "6"],
      0,
      [
        "t[1][1] — 2-qator, 2-katak: 4; t[0][0] — 1. 4 + 1 = 5.",
        "t[1][1] is row 2, box 2: 4; t[0][0] is 1. 4 + 1 = 5.",
      ],
      "const t = [[1, 2], [3, 4]];\nconsole.log(t[1][1] + t[0][0]);",
    ),
    q(
      DATA,
      PRINTS,
      ["4", "3", "9", "2"],
      0,
      [
        "Ichma-ich sikl hamma kataklarni aylanadi: 4 ta “X”.",
        "The nested loop visits every box: 4 “X”s.",
      ],
      'const t = [["X", "O"], ["X", "X"], ["", "X"]];\nlet n = 0;\nfor (const row of t) for (const c of row) if (c === "X") n++;\nconsole.log(n);',
    ),
    q(
      DATA,
      PRINTS,
      ["1 3 4,5", "1 2 3,4,5", "1 3 4", "1 2 4,5"],
      0,
      [
        "Bo‘sh vergul 2 ni o‘tkazadi; ...c qolganlarini massivga yig‘adi.",
        "The empty slot skips 2; ...c gathers the rest into an array.",
      ],
      "const [a, , b, ...c] = [1, 2, 3, 4, 5];\nconsole.log(a, b, String(c));",
    ),
    q(
      DATA,
      PRINTS,
      ["2 1", "1 2", "2 2", "1 1"],
      0,
      [
        "[x, y] = [y, x] — destructuring bilan qiymat almashtirish.",
        "[x, y] = [y, x] swaps two values with destructuring.",
      ],
      "let x = 1;\nlet y = 2;\n[x, y] = [y, x];\nconsole.log(x, y);",
    ),
    q(
      DATA,
      PRINTS,
      ["27", "12", "3", "4815"],
      0,
      [
        "Rekursiya: 4 + (8 + (15 + 0)) = 27. Bo‘sh massiv — to‘xtash sharti.",
        "Recursion: 4 + (8 + (15 + 0)) = 27. The empty array is the base case.",
      ],
      "function s(a) {\n  if (a.length === 0) return 0;\n  return a[0] + s(a.slice(1));\n}\nconsole.log(s([4, 8, 15]));",
    ),
    q(
      DATA,
      PRINTS,
      ["3 1", "2 1", "3 2", "1 3"],
      0,
      [
        "reduce obyektga sanaydi: olma 3 marta, nok 1 marta.",
        "reduce counts into an object: olma 3 times, nok once.",
      ],
      'const c = ["olma", "nok", "olma", "olma"].reduce((acc, m) => {\n  acc[m] = (acc[m] || 0) + 1;\n  return acc;\n}, {});\nconsole.log(c.olma, c.nok);',
    ),
    q(
      DATA,
      PRINTS,
      ["true false", "false true", "true true", "false false"],
      0,
      [
        "Array.isArray massivni taniydi; satr massiv emas.",
        "Array.isArray recognises arrays; a string is not one.",
      ],
      'console.log(Array.isArray([1]), Array.isArray("1"));',
    ),
    q(
      DATA,
      PRINTS,
      ["1,2,3,4", "1,2,3,4,5", "1,2", "1"],
      0,
      [
        "flat(2) ikki daraja ichkariga tekislaydi; [3, [4]] ham ochiladi.",
        "flat(2) flattens two levels deep, so [3, [4]] opens up too.",
      ],
      "console.log(String([1, [2, [3, [4]]]].flat(2)));",
    ),
  ],
};
