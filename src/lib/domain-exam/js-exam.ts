// A harder JavaScript exam, up to and including functions: types and
// coercion, conditions and logic, loops, and functions (parameters, return,
// scope, closures, arrow functions, map/filter, recursion). Almost every
// question shows code and asks what the console prints; the tests run each
// one for real. The questions carry their answers, so only server code may
// import this file.
import { q, type Pair, type TopicExam } from "./topic-kit";

const TYPES = 0;
const LOGIC = 1;
const LOOPS = 2;
const FUNCS = 3;

/** What the console shows when the code throws. */
export const JS_THROWS: Pair = [
  "Xato beradi (dastur to‘xtaydi)",
  "It throws an error",
];

export const JS_EXAM: TopicExam = {
  id: "javascript-functions",
  title: {
    uz: "JavaScript imtihoni: o‘zgaruvchilardan funksiyalargacha",
    en: "JavaScript exam: from variables to functions",
  },
  minutes: 50,
  modules: [
    {
      title: { uz: "Turlar va operatorlar", en: "Types and operators" },
      href: "/akademiya/javascript",
    },
    {
      title: { uz: "Shartlar va mantiq", en: "Conditions and logic" },
      href: "/akademiya/javascript",
    },
    {
      title: { uz: "Sikllar", en: "Loops" },
      href: "/akademiya/javascript",
    },
    {
      title: { uz: "Funksiyalar", en: "Functions" },
      href: "/akademiya/javascript",
    },
  ],
  questions: [
    // --- Types and operators -------------------------------------------------
    q(
      TYPES,
      ["Konsolda nima chiqadi?", "What does the console print?"],
      ["53", "8", "35", "NaN"],
      0,
      [
        '`"5" + 3` — satrga son qo‘shilsa, son satrga aylanadi va ular yopishadi: "53".',
        '`"5" + 3` — adding a number to a string turns the number into text and joins them: "53".',
      ],
      'console.log("5" + 3);',
    ),
    q(
      TYPES,
      ["Konsolda nima chiqadi?", "What does the console print?"],
      ["2", "53", "8", "NaN"],
      0,
      [
        '`-` faqat sonlar uchun, shuning uchun "5" songa aylanadi: 5 − 3 = 2. Faqat `+` satrlarni yopishtiradi.',
        '`-` only works on numbers, so "5" becomes a number: 5 − 3 = 2. Only `+` joins strings.',
      ],
      'console.log("5" - 3);',
    ),
    q(
      TYPES,
      ["Konsolda nima chiqadi?", "What does the console print?"],
      ["true false", "true true", "false false", "false true"],
      0,
      [
        '`==` turlarni moslab solishtiradi ("7" → 7), `===` esa turini ham tekshiradi: satr va son har xil.',
        '`==` converts types before comparing ("7" → 7); `===` also checks the type: a string and a number differ.',
      ],
      'console.log(7 == "7", 7 === "7");',
    ),
    q(
      TYPES,
      ["Konsolda nima chiqadi?", "What does the console print?"],
      ["object", "null", "undefined", "number"],
      0,
      [
        '`typeof null` — JavaScript’ning mashhur tarixiy xatosi: "object" qaytaradi.',
        '`typeof null` is a famous historical quirk of JavaScript: it returns "object".',
      ],
      "console.log(typeof null);",
    ),
    q(
      TYPES,
      ["Konsolda nima chiqadi?", "What does the console print?"],
      [JS_THROWS, "15", "10", "undefined"],
      0,
      [
        "`const` bilan e’lon qilingan o‘zgaruvchiga qayta qiymat berib bo‘lmaydi — TypeError.",
        "A `const` variable can’t be reassigned — TypeError.",
      ],
      "const narx = 10;\nnarx = narx + 5;\nconsole.log(narx);",
    ),
    q(
      TYPES,
      ["Konsolda nima chiqadi?", "What does the console print?"],
      ["1", "2", "1.5", "0"],
      0,
      [
        "`%` — bo‘lishdagi qoldiq: 7 = 2 × 3 + 1, qoldiq 1.",
        "`%` is the remainder: 7 = 2 × 3 + 1, so the remainder is 1.",
      ],
      "console.log(7 % 3);",
    ),
    q(
      TYPES,
      ["Konsolda nima chiqadi?", "What does the console print?"],
      ["6 5", "5 5", "6 6", "5 6"],
      0,
      [
        "`a++` avval eski qiymatni (5) qaytaradi, keyin oshiradi. Shuning uchun `b` 5, `a` esa 6.",
        "`a++` returns the old value (5) and then increments. So `b` is 5 and `a` becomes 6.",
      ],
      "let a = 5;\nlet b = a++;\nconsole.log(a, b);",
    ),
    q(
      TYPES,
      ["Konsolda nima chiqadi?", "What does the console print?"],
      [
        "Ali 17 yoshda, 1 yildan keyin 18",
        "Ali 17 yoshda, 1 yildan keyin 171",
        "${ism} ${yosh} yoshda, 1 yildan keyin ${yosh + 1}",
        "Ali 17 yoshda, 1 yildan keyin NaN",
      ],
      0,
      [
        "Shablon satr (backtick) ichidagi `${…}` hisoblanadi: `yosh + 1` son bo‘lgani uchun 18.",
        "`${…}` inside a template string (backticks) is evaluated: `yosh + 1` is a number, so 18.",
      ],
      'const ism = "Ali";\nconst yosh = 17;\nconsole.log(`${ism} ${yosh} yoshda, 1 yildan keyin ${yosh + 1}`);',
    ),
    // --- Conditions and logic ------------------------------------------------
    q(
      LOGIC,
      ["Konsolda nima chiqadi?", "What does the console print?"],
      ["B", "A", "C", "A B"],
      0,
      [
        'Shartlar yuqoridan pastga tekshiriladi: 78 ≥ 90 emas, 78 ≥ 70 — rost, shuning uchun "B" va qolganlari o‘tkazib yuboriladi.',
        'Conditions are checked top to bottom: 78 ≥ 90 is false, 78 ≥ 70 is true, so "B" and the rest is skipped.',
      ],
      'const ball = 78;\nif (ball >= 90) {\n  console.log("A");\n} else if (ball >= 70) {\n  console.log("B");\n} else if (ball >= 50) {\n  console.log("C");\n}',
    ),
    q(
      LOGIC,
      ["Konsolda nima chiqadi?", "What does the console print?"],
      ["Mehmon", "", "undefined", "false"],
      0,
      [
        '`||` birinchi “rost” (truthy) qiymatni qaytaradi. Bo‘sh satr — falsy, shuning uchun "Mehmon".',
        '`||` returns the first truthy value. An empty string is falsy, so "Mehmon".',
      ],
      'const ism = "";\nconsole.log(ism || "Mehmon");',
    ),
    q(
      LOGIC,
      ["Konsolda nima chiqadi?", "What does the console print?"],
      ["0", "false", "Salom", "true"],
      0,
      [
        '`&&` birinchi “yolg‘on” (falsy) qiymatni qaytaradi; 0 falsy, shuning uchun 0 chiqadi va "Salom"gacha yetib bormaydi.',
        '`&&` returns the first falsy value; 0 is falsy, so it prints 0 and never reaches "Salom".',
      ],
      'console.log(0 && "Salom");',
    ),
    q(
      LOGIC,
      [
        "Qaysi qiymat `if` ichida **rost** deb hisoblanadi?",
        "Which value counts as **true** inside an `if`?",
      ],
      ['"0"', "0", '""', "null"],
      0,
      [
        'Bo‘sh bo‘lmagan har qanday satr truthy — hatto "0" ham. 0, "", null, undefined va NaN esa falsy.',
        'Any non-empty string is truthy — even "0". 0, "", null, undefined and NaN are falsy.',
      ],
    ),
    q(
      LOGIC,
      ["Konsolda nima chiqadi?", "What does the console print?"],
      ["juft", "toq", "true", "0"],
      0,
      [
        'Ternary: `shart ? a : b`. 14 % 2 === 0 rost, shuning uchun "juft".',
        'The ternary `condition ? a : b`: 14 % 2 === 0 is true, so "juft".',
      ],
      'const n = 14;\nconsole.log(n % 2 === 0 ? "juft" : "toq");',
    ),
    q(
      LOGIC,
      ["Konsolda nima chiqadi?", "What does the console print?"],
      ["kirish yo‘q", "xush kelibsiz", "true", "xush kelibsiz kirish yo‘q"],
      0,
      [
        "`!` qiymatni teskarisiga aylantiradi: `faol` rost, `!faol` yolg‘on. `yosh >= 18 && false` — yolg‘on, shuning uchun `else`.",
        "`!` flips a value: `faol` is true, so `!faol` is false. `yosh >= 18 && false` is false, so the `else` runs.",
      ],
      'const yosh = 20;\nconst faol = true;\nif (yosh >= 18 && !faol) {\n  console.log("xush kelibsiz");\n} else {\n  console.log("kirish yo‘q");\n}',
    ),
    q(
      LOGIC,
      ["Konsolda nima chiqadi?", "What does the console print?"],
      ["bir", "bir ikki", "ikki", "hech narsa"],
      0,
      [
        "Ikkinchi `if` — alohida shart emas, `else` bilan bog‘langan: birinchi shart rost bo‘lgani uchun `else` qismi umuman tekshirilmaydi.",
        "The second `if` hangs off the `else`: the first condition is true, so the `else` part is never checked.",
      ],
      'const x = 10;\nif (x > 5) {\n  console.log("bir");\n} else if (x > 8) {\n  console.log("ikki");\n}',
    ),
    q(
      LOGIC,
      ["Konsolda nima chiqadi?", "What does the console print?"],
      ["false", "true", "NaN", JS_THROWS],
      0,
      [
        "`NaN` hech narsaga, hatto o‘ziga ham teng emas. Tekshirish uchun `Number.isNaN()` ishlatiladi.",
        "`NaN` equals nothing, not even itself. Use `Number.isNaN()` to test for it.",
      ],
      'const x = Number("abc");\nconsole.log(x === NaN);',
    ),
    // --- Loops ---------------------------------------------------------------
    q(
      LOOPS,
      ["Konsolda nima chiqadi?", "What does the console print?"],
      ["15", "10", "16", "5"],
      0,
      [
        "i = 1 dan 5 gacha (5 ham kiradi, chunki `<=`): 1+2+3+4+5 = 15.",
        "i goes from 1 to 5 (5 included because of `<=`): 1+2+3+4+5 = 15.",
      ],
      "let yig = 0;\nfor (let i = 1; i <= 5; i++) {\n  yig += i;\n}\nconsole.log(yig);",
    ),
    q(
      LOOPS,
      [
        "Konsol nechta qator chiqaradi?",
        "How many lines does the console print?",
      ],
      ["4", "5", "3", "0"],
      0,
      [
        "i = 0, 3, 6, 9 — to‘rtta qiymat; 12 da `i < 12` yolg‘on bo‘ladi.",
        "i = 0, 3, 6, 9 — four values; at 12 the condition `i < 12` fails.",
      ],
      "for (let i = 0; i < 12; i += 3) {\n  console.log(i);\n}",
    ),
    q(
      LOOPS,
      ["Konsolda nima chiqadi?", "What does the console print?"],
      ["1\n2", "1\n2\n3", "1\n2\n4\n5", "3"],
      0,
      [
        "`break` siklni butunlay to‘xtatadi: i = 3 bo‘lganda chiqish, 3 chop etilmaydi.",
        "`break` ends the loop completely: at i = 3 it exits, so 3 is never printed.",
      ],
      "for (let i = 1; i <= 5; i++) {\n  if (i === 3) break;\n  console.log(i);\n}",
    ),
    q(
      LOOPS,
      ["Konsolda nima chiqadi?", "What does the console print?"],
      ["1\n2\n4\n5", "1\n2", "3", "1\n2\n3\n4\n5"],
      0,
      [
        "`continue` faqat joriy qadamni o‘tkazib yuboradi: 3 chop etilmaydi, sikl davom etadi.",
        "`continue` skips only the current step: 3 isn’t printed and the loop carries on.",
      ],
      "for (let i = 1; i <= 5; i++) {\n  if (i === 3) continue;\n  console.log(i);\n}",
    ),
    q(
      LOOPS,
      ["Konsolda nima chiqadi?", "What does the console print?"],
      ["16", "8", "32", "4"],
      0,
      [
        "Har qadamda son ikki baravar: 1 → 2 → 4 → 8 → 16. 16 < 10 yolg‘on, sikl to‘xtaydi.",
        "The number doubles each step: 1 → 2 → 4 → 8 → 16. 16 < 10 is false, so the loop stops.",
      ],
      "let n = 1;\nwhile (n < 10) {\n  n = n * 2;\n}\nconsole.log(n);",
    ),
    q(
      LOOPS,
      ["Konsolda nima chiqadi?", "What does the console print?"],
      ["6", "9", "3", "5"],
      0,
      [
        "Ichki sikl tashqi sikl har qadamida 2 marta ishlaydi: 3 × 2 = 6.",
        "The inner loop runs 2 times for each of the 3 outer steps: 3 × 2 = 6.",
      ],
      "let sana = 0;\nfor (let i = 0; i < 3; i++) {\n  for (let j = 0; j < 2; j++) {\n    sana++;\n  }\n}\nconsole.log(sana);",
    ),
    q(
      LOOPS,
      ["Konsolda nima chiqadi?", "What does the console print?"],
      ["olma 4", "uzum 4", "nok 3", "olma 3"],
      0,
      [
        'Sikl eng uzun so‘zni qidiradi. "uzum" ham 4 harfli, lekin shart `>` (qat’iy katta), teng uzunlik `eng` ni almashtirmaydi — birinchi topilgan "olma" qoladi.',
        'The loop looks for the longest word. "uzum" also has 4 letters, but the test is `>` (strictly greater), so a tie doesn’t replace `eng` — the first one, "olma", stays.',
      ],
      'const sozlar = ["olma", "nok", "uzum"];\nlet eng = "";\nfor (let i = 0; i < sozlar.length; i++) {\n  if (sozlar[i].length > eng.length) eng = sozlar[i];\n}\nconsole.log(eng, eng.length);',
    ),
    q(
      LOOPS,
      ["Konsolda nima chiqadi?", "What does the console print?"],
      ["10", "4", "6", "0"],
      0,
      [
        "Faqat juft sonlar qo‘shiladi: 4 + 6 = 10 (1 va 3 o‘tkazib yuboriladi).",
        "Only even numbers are added: 4 + 6 = 10 (1 and 3 are skipped).",
      ],
      "const sonlar = [1, 4, 3, 6];\nlet j = 0;\nfor (let i = 0; i < sonlar.length; i++) {\n  if (sonlar[i] % 2 === 0) j += sonlar[i];\n}\nconsole.log(j);",
    ),
    // --- Functions -----------------------------------------------------------
    q(
      FUNCS,
      ["Konsolda nima chiqadi?", "What does the console print?"],
      ["undefined", "12", "7", JS_THROWS],
      0,
      [
        "Funksiyada `return` yo‘q — u hisoblaydi, lekin natijani qaytarmaydi. Bunday funksiya `undefined` qaytaradi.",
        "The function has no `return`: it computes but gives nothing back, so it returns `undefined`.",
      ],
      "function yigindi(a, b) {\n  const s = a + b;\n}\nconsole.log(yigindi(5, 7));",
    ),
    q(
      FUNCS,
      ["Konsolda nima chiqadi?", "What does the console print?"],
      ["NaN", "5", "undefined", JS_THROWS],
      0,
      [
        "Ikkinchi argument berilmagan, shuning uchun `b` = undefined. 5 + undefined = NaN.",
        "No second argument is passed, so `b` is undefined. 5 + undefined = NaN.",
      ],
      "function qosh(a, b) {\n  return a + b;\n}\nconsole.log(qosh(5));",
    ),
    q(
      FUNCS,
      ["Konsolda nima chiqadi?", "What does the console print?"],
      [
        "Salom, Mehmon! Salom, Zarina!",
        "Salom, undefined! Salom, Zarina!",
        "Salom, Mehmon! Salom, Mehmon!",
        JS_THROWS,
      ],
      0,
      [
        'Standart parametr (`ism = "Mehmon"`) faqat argument berilmaganda ishlaydi.',
        'A default parameter (`ism = "Mehmon"`) only applies when no argument is passed.',
      ],
      'function salom(ism = "Mehmon") {\n  return `Salom, ${ism}!`;\n}\nconsole.log(salom(), salom("Zarina"));',
    ),
    q(
      FUNCS,
      ["Konsolda nima chiqadi?", "What does the console print?"],
      ["boshlandi", "boshlandi\ntugadi", "tugadi", "undefined"],
      0,
      [
        "`return` funksiyani darhol tugatadi — undan keyingi qatorlar bajarilmaydi.",
        "`return` ends the function at once — the lines after it never run.",
      ],
      'function ish() {\n  console.log("boshlandi");\n  return;\n  console.log("tugadi");\n}\nish();',
    ),
    q(
      FUNCS,
      ["Konsolda nima chiqadi?", "What does the console print?"],
      ["ichki tashqi", "ichki ichki", "tashqi tashqi", "tashqi ichki"],
      0,
      [
        "Funksiya ichidagi `let x` tashqi `x` ni “to‘sib” qo‘yadi (shadowing), lekin uni o‘zgartirmaydi.",
        "The `let x` inside the function shadows the outer `x` without changing it.",
      ],
      'let x = "tashqi";\nfunction f() {\n  let x = "ichki";\n  return x;\n}\nconsole.log(f(), x);',
    ),
    q(
      FUNCS,
      ["Konsolda nima chiqadi?", "What does the console print?"],
      ["3", "1", "0", JS_THROWS],
      0,
      [
        "Funksiya ichida `let` yo‘q, shuning uchun u tashqi `hisob` ni o‘zgartiradi. Uch marta chaqirildi — 3.",
        "There’s no `let` inside, so the function changes the outer `hisob`. Called three times — 3.",
      ],
      "let hisob = 0;\nfunction bos() {\n  hisob = hisob + 1;\n}\nbos();\nbos();\nbos();\nconsole.log(hisob);",
    ),
    q(
      FUNCS,
      ["Konsolda nima chiqadi?", "What does the console print?"],
      [JS_THROWS, "10", "undefined", "0"],
      0,
      [
        "`ichki` funksiya ichida e’lon qilingan — tashqarida u ko‘rinmaydi (ReferenceError).",
        "`ichki` is declared inside the function — it doesn’t exist outside (ReferenceError).",
      ],
      "function f() {\n  const ichki = 10;\n}\nf();\nconsole.log(ichki);",
    ),
    q(
      FUNCS,
      ["Konsolda nima chiqadi?", "What does the console print?"],
      ["9", JS_THROWS, "undefined", "kvadrat"],
      0,
      [
        "`function` bilan e’lon qilingan funksiya “ko‘tariladi” (hoisting): uni e’londan oldin ham chaqirish mumkin.",
        "A function declared with `function` is hoisted: it can be called before its declaration.",
      ],
      "console.log(kvadrat(3));\nfunction kvadrat(n) {\n  return n * n;\n}",
    ),
    q(
      FUNCS,
      ["Konsolda nima chiqadi?", "What does the console print?"],
      [JS_THROWS, "9", "undefined", "NaN"],
      0,
      [
        "`const` ga berilgan funksiya ifodasi ko‘tarilmaydi: e’londan oldin unga murojaat qilish xato (ReferenceError).",
        "A function expression stored in a `const` isn’t hoisted: using it before the line is an error (ReferenceError).",
      ],
      "console.log(kvadrat(3));\nconst kvadrat = (n) => n * n;",
    ),
    q(
      FUNCS,
      ["Konsolda nima chiqadi?", "What does the console print?"],
      ["20 undefined", "20 20", "undefined undefined", "undefined 20"],
      0,
      [
        "Qavssiz arrow funksiya ifodani avtomatik qaytaradi. Jingalak qavs `{}` bo‘lsa, `return` yozish shart — aks holda undefined.",
        "An arrow without braces returns its expression automatically. With braces `{}` you must write `return` — otherwise undefined.",
      ],
      "const a = (n) => n * 2;\nconst b = (n) => {\n  n * 2;\n};\nconsole.log(a(10), b(10));",
    ),
    q(
      FUNCS,
      ["Konsolda nima chiqadi?", "What does the console print?"],
      ["2,4,6", "1,2,3", "2", "true,true,true"],
      0,
      [
        "`map` har elementga funksiyani qo‘llab, yangi massiv qaytaradi: [2, 4, 6]. Massiv satrga aylanganda vergul bilan chiqadi.",
        "`map` applies the function to every element and returns a new array: [2, 4, 6], printed comma-separated.",
      ],
      "const sonlar = [1, 2, 3];\nconst ikki = sonlar.map((n) => n * 2);\nconsole.log(String(ikki));",
    ),
    q(
      FUNCS,
      ["Konsolda nima chiqadi?", "What does the console print?"],
      ["2", "3", "5", "18,20"],
      0,
      [
        "`filter` shartga mos elementlarni qoldiradi: 18 va 20 — ikkita, `.length` = 2.",
        "`filter` keeps the elements that pass: 18 and 20 — two of them, so `.length` is 2.",
      ],
      "const yoshlar = [12, 18, 15, 20, 9];\nconst katta = yoshlar.filter((y) => y >= 18);\nconsole.log(katta.length);",
    ),
    q(
      FUNCS,
      ["Konsolda nima chiqadi?", "What does the console print?"],
      ["12", "7", "10", "NaN"],
      0,
      [
        "`qollash` ikkinchi argument sifatida funksiya oladi va uni chaqiradi: kopaytir(3, 4) = 12. Funksiyani funksiyaga berish — callback.",
        "`qollash` takes a function as its second argument and calls it: kopaytir(3, 4) = 12. Passing a function to a function is a callback.",
      ],
      "function qollash(a, amal, b) {\n  return amal(a, b);\n}\nconst kopaytir = (x, y) => x * y;\nconsole.log(qollash(3, kopaytir, 4));",
    ),
    q(
      FUNCS,
      ["Konsolda nima chiqadi?", "What does the console print?"],
      ["1 2 3", "1 1 1", "3 3 3", "0 1 2"],
      0,
      [
        "Yopilish (closure): ichki funksiya `son` ni “eslab qoladi” va har chaqiruvda uni oshiradi.",
        "A closure: the inner function remembers `son` and increases it on every call.",
      ],
      "function hisoblagich() {\n  let son = 0;\n  return () => {\n    son++;\n    return son;\n  };\n}\nconst h = hisoblagich();\nconsole.log(h(), h(), h());",
    ),
    q(
      FUNCS,
      ["Konsolda nima chiqadi?", "What does the console print?"],
      ["120", "24", "5", "15"],
      0,
      [
        "Rekursiya: 5 × 4 × 3 × 2 × 1 = 120. Asos holat `n <= 1` rekursiyani to‘xtatadi.",
        "Recursion: 5 × 4 × 3 × 2 × 1 = 120. The base case `n <= 1` stops it.",
      ],
      "function faktorial(n) {\n  if (n <= 1) return 1;\n  return n * faktorial(n - 1);\n}\nconsole.log(faktorial(5));",
    ),
    q(
      FUNCS,
      ["Konsolda nima chiqadi?", "What does the console print?"],
      ["3\n2\n1\nstart!", "start!\n1\n2\n3", "1\n2\n3\nstart!", "3\nstart!"],
      0,
      [
        "Har chaqiruv avval sonni chiqaradi, keyin o‘zini n − 1 bilan chaqiradi; 0 da “start!” chiqib, rekursiya to‘xtaydi.",
        "Each call prints its number, then calls itself with n − 1; at 0 it prints “start!” and stops.",
      ],
      'function sanash(n) {\n  if (n === 0) {\n    console.log("start!");\n    return;\n  }\n  console.log(n);\n  sanash(n - 1);\n}\nsanash(3);',
    ),
    q(
      FUNCS,
      ["Konsolda nima chiqadi?", "What does the console print?"],
      ["11", "6", "5", "15"],
      0,
      [
        "Ichkaridan tashqariga: ikki(5) = 10, keyin bir(10) = 11.",
        "Inside out: ikki(5) = 10, then bir(10) = 11.",
      ],
      "const bir = (n) => n + 1;\nconst ikki = (n) => n * 2;\nconsole.log(bir(ikki(5)));",
    ),
    q(
      FUNCS,
      ["Konsolda nima chiqadi?", "What does the console print?"],
      ["4", "6", "16", "2"],
      0,
      [
        "`filter((n) => n % 2 === 0)` juft sonlarni qoldiradi: 2 va 4; `map` ularni kvadratga oshiradi: 4 va 16; `[0]` — birinchi element: 4.",
        "`filter((n) => n % 2 === 0)` keeps the even numbers 2 and 4, `map` squares them to 4 and 16, and `[0]` is the first: 4.",
      ],
      "const natija = [1, 2, 3, 4]\n  .filter((n) => n % 2 === 0)\n  .map((n) => n * n);\nconsole.log(natija[0]);",
    ),
  ],
};
