// A hands-on JavaScript test up to the DOM: no options to guess from. The
// student types what code prints, puts shuffled lines in order, fills gaps,
// clicks the line with the bug and writes small functions that run against
// hidden tests. Everything is graded by running code (see ./tasks.ts). The
// tasks carry their answers, so only server code may import this file.
import { bug, fill, order, out, write, type TopicExam } from "./topic-kit";

const TYPES = 0;
const LOGIC = 1;
const LOOPS = 2;
const FUNCS = 3;
const ARRAYS = 4;
const OBJECTS = 5;

const PRINTS: [string, string] = [
  "Konsolda nima chiqadi? Har bir qatorni alohida yozing.",
  "What does the console print? Write each line on its own line.",
];

export const JS_PRACTICAL_EXAM: TopicExam = {
  id: "javascript-practical",
  title: {
    uz: "JavaScript amaliy sinovi: DOM’gacha",
    en: "JavaScript practical test: up to the DOM",
  },
  minutes: 60,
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
      title: { uz: "Funksiyalar va callback", en: "Functions and callbacks" },
      href: "/akademiya/javascript",
    },
    {
      title: { uz: "Massivlar", en: "Arrays" },
      href: "/akademiya/javascript-arrays",
    },
    {
      title: { uz: "Obyektlar va satrlar", en: "Objects and strings" },
      href: "/akademiya/javascript-arrays",
    },
  ],
  questions: [
    // --- Types and operators -------------------------------------------------
    out(
      TYPES,
      PRINTS,
      `let a = "5";
let b = 2;
console.log(a + b);
console.log(a * b);
console.log(typeof (a - b));`,
      [
        '`+` satr bilan uchrashsa, yopishtiradi: "5" + 2 → "52". `*` va `-` esa faqat sonlar bilan ishlaydi, shuning uchun "5" songa aylanadi: 10 va 3 (number).',
        '`+` joins when one side is a string: "5" + 2 → "52". `*` and `-` only work on numbers, so "5" becomes 5: 10, and 3 is a number.',
      ],
    ),
    fill(
      TYPES,
      [
        "Kiritilgan yosh satr ko‘rinishida keldi. Bo‘sh joyni to‘ldiring: dastur “Yosh: 18” chiqarsin.",
        "The age arrived as a string. Fill the gap so the program prints “Yosh: 18”.",
      ],
      `const kiritildi = "17";
const yosh = ___(kiritildi) + 1;
console.log("Yosh: " + yosh);`,
      ["Number"],
      [
        '`Number("17")` satrni songa aylantiradi, keyin + 1 → 18. `parseInt` ham to‘g‘ri. Aylantirmasangiz, "17" + 1 → "171" bo‘ladi.',
        '`Number("17")` turns the string into a number, then + 1 → 18. `parseInt` works too. Without it, "17" + 1 → "171".',
      ],
    ),
    bug(
      TYPES,
      [
        "Bu dastur xato beradi va to‘xtaydi. Xato qaysi qatorda? Qatorni bosing.",
        "This program throws and stops. Which line holds the bug? Click it.",
      ],
      `const ball = 70;
const bonus = 15;
ball = ball + bonus;
console.log(ball);`,
      3,
      [
        "`const` bilan e’lon qilingan o‘zgaruvchiga qayta qiymat berib bo‘lmaydi: 3-qator TypeError beradi. Qiymati o‘zgaradigan o‘zgaruvchi uchun `let` ishlating.",
        "A `const` can't be assigned again: line 3 throws a TypeError. Use `let` for a variable whose value changes.",
      ],
    ),
    order(
      TYPES,
      [
        "Qatorlarni to‘g‘ri tartibga keltiring: dastur a va b qiymatlarini almashtirib, “8 3” chiqarsin.",
        "Put the lines in order: the program swaps a and b and prints “8 3”.",
      ],
      [
        "let a = 3;",
        "let b = 8;",
        "const t = a;",
        "a = b;",
        "b = t;",
        "console.log(a, b);",
      ],
      [
        "Avval a ning qiymati vaqtinchalik t ga saqlanadi, so‘ng a ga b yoziladi, oxirida b ga saqlangan eski a beriladi. t bo‘lmasa, 3 yo‘qolib ketadi.",
        "First keep a in a temporary t, then copy b into a, and finally give b the saved old a. Without t the 3 would be lost.",
      ],
    ),

    // --- Conditions and logic ------------------------------------------------
    out(
      LOGIC,
      PRINTS,
      `const ball = 74;
if (ball >= 86) {
  console.log("A");
} else if (ball >= 71) {
  console.log("B");
} else {
  console.log("C");
}
console.log(ball > 70 && ball < 80);`,
      [
        "74 ≥ 86 emas, lekin 74 ≥ 71 — ikkinchi tarmoq ishlaydi: B. Keyin 74 > 70 va 74 < 80 ikkalasi rost: true.",
        "74 is not ≥ 86 but it is ≥ 71, so the second branch runs: B. Then 74 > 70 and 74 < 80 are both true: true.",
      ],
    ),
    fill(
      LOGIC,
      [
        "Operatorni yozing: 18 va undan kattalarga “ha” qaytsin. Natija: “yo‘q ha ha”.",
        "Write the operator: 18 and older get “ha”. Expected: “yo‘q ha ha”.",
      ],
      `function tekshir(yosh) {
  return yosh ___ 18 ? "ha" : "yo‘q";
}
console.log(tekshir(16), tekshir(18), tekshir(30));`,
      [">="],
      [
        "`>=` — “katta yoki teng”. `>` bo‘lsa, 18 yoshli “yo‘q” olardi. Ternar operator: shart ? rost bo‘lsa : yolg‘on bo‘lsa.",
        "`>=` means “greater than or equal”. With `>`, an 18-year-old would get “yo‘q”. The ternary is condition ? if true : if false.",
      ],
    ),
    bug(
      LOGIC,
      [
        "bahola(150) “Noto‘g‘ri ball” qaytarishi kerak edi, lekin “To‘g‘ri ball” qaytaradi. Xato qaysi qatorda?",
        "bahola(150) should return “Noto‘g‘ri ball” but returns “To‘g‘ri ball”. Which line holds the bug?",
      ],
      `function bahola(ball) {
  if (ball >= 0 || ball <= 100) {
    return "To‘g‘ri ball";
  }
  return "Noto‘g‘ri ball";
}
console.log(bahola(150));`,
      2,
      [
        "`||` — “yoki”: 150 ≥ 0 rost bo‘lgani uchun butun shart rost. Ikkala shart ham bajarilishi kerak, demak `&&` bo‘lishi kerak.",
        "`||` means “or”: 150 ≥ 0 is true, so the whole condition is true. Both must hold, so it should be `&&`.",
      ],
    ),
    write(
      LOGIC,
      [
        'juftmi(n) funksiyasini yozing: juft son uchun "juft", toq son uchun "toq" qaytarsin. Manfiy sonlar ham bor.',
        'Write juftmi(n): return "juft" for an even number and "toq" for an odd one. Negative numbers too.',
      ],
      {
        name: "juftmi",
        starter: "function juftmi(n) {\n  \n}\n",
        solution: `function juftmi(n) {
  return n % 2 === 0 ? "juft" : "toq";
}`,
        calls: [
          "juftmi(4)",
          "juftmi(7)",
          "juftmi(0)",
          "juftmi(-3)",
          "juftmi(100)",
        ],
      },
      [
        "n % 2 — 2 ga bo‘lgandagi qoldiq. Juft sonda u 0. Diqqat: -3 % 2 = -1, shuning uchun `=== 1` bilan tekshirish manfiy toq sonlarda xato beradi; `=== 0` ni tekshirish ishonchli.",
        "n % 2 is the remainder after dividing by 2; it is 0 for even numbers. Careful: -3 % 2 is -1, so testing `=== 1` fails on negative odd numbers; testing `=== 0` is safe.",
      ],
    ),

    // --- Loops -----------------------------------------------------------------
    out(
      LOOPS,
      PRINTS,
      `let s = 0;
for (let i = 1; i <= 4; i++) {
  s += i;
}
console.log(s);
let k = 10;
while (k > 1) {
  k = Math.floor(k / 2);
}
console.log(k);`,
      [
        "1 + 2 + 3 + 4 = 10. while: 10 → 5 → 2 → 1, endi 1 > 1 yolg‘on — sikl to‘xtaydi: 1.",
        "1 + 2 + 3 + 4 = 10. The while loop: 10 → 5 → 2 → 1, and 1 > 1 is false, so it stops at 1.",
      ],
    ),
    order(
      LOOPS,
      [
        "Qatorlarni tartiblang: dastur 1 dan 10 gacha juft sonlar yig‘indisini chiqarsin.",
        "Put the lines in order: the program prints the sum of the even numbers from 1 to 10.",
      ],
      [
        "let jami = 0;",
        "for (let i = 1; i <= 10; i++) {",
        "  if (i % 2 === 0) {",
        "    jami += i;",
        "  }",
        "}",
        'console.log("Juftlar yig‘indisi: " + jami);',
      ],
      [
        "Yig‘indi sikldan oldin 0 dan boshlanadi, sikl ichida faqat juftlar qo‘shiladi (2+4+6+8+10 = 30), natija sikl tugagach bir marta chiqariladi.",
        "The sum starts at 0 before the loop, only even numbers are added inside it (2+4+6+8+10 = 30), and the result is printed once after the loop.",
      ],
    ),
    fill(
      LOOPS,
      [
        "Ikki bo‘sh joyni to‘ldiring: dastur 1, 2, 4, 5, 7 ni chiqarsin (3 ga bo‘linadiganlar tashlab ketiladi, 7 dan keyin sikl to‘xtaydi).",
        "Fill both gaps so the program prints 1, 2, 4, 5, 7 (multiples of 3 are skipped and the loop stops after 7).",
      ],
      `for (let i = 1; i <= 10; i++) {
  if (i % 3 === 0) ___;
  if (i > 7) ___;
  console.log(i);
}`,
      ["continue", "break"],
      [
        "`continue` — shu aylanishning qolganini tashlab, keyingisiga o‘tadi (3 va 6). `break` — siklni butunlay to‘xtatadi (8 da).",
        "`continue` skips the rest of this round and moves to the next (3 and 6). `break` stops the loop entirely (at 8).",
      ],
    ),
    bug(
      LOOPS,
      [
        "Dastur 43 chiqarishi kerak edi, lekin NaN chiqaradi. Xato qaysi qatorda?",
        "The program should print 43 but prints NaN. Which line holds the bug?",
      ],
      `const sonlar = [4, 8, 15, 16];
let yigindi = 0;
for (let i = 0; i <= sonlar.length; i++) {
  yigindi += sonlar[i];
}
console.log(yigindi);`,
      3,
      [
        "Indekslar 0 dan length − 1 gacha. `<=` tufayli i = 4 ham ishlaydi, sonlar[4] — undefined, va 43 + undefined = NaN. To‘g‘risi: `i < sonlar.length`.",
        "Indexes run from 0 to length − 1. With `<=` the loop also runs for i = 4; sonlar[4] is undefined and 43 + undefined is NaN. It should be `i < sonlar.length`.",
      ],
    ),
    write(
      LOOPS,
      [
        "faktorial(n) funksiyasini sikl bilan yozing: 1 · 2 · … · n ni qaytarsin, faktorial(0) esa 1.",
        "Write faktorial(n) with a loop: return 1 · 2 · … · n, and faktorial(0) is 1.",
      ],
      {
        name: "faktorial",
        starter: "function faktorial(n) {\n  \n}\n",
        solution: `function faktorial(n) {
  let p = 1;
  for (let i = 2; i <= n; i++) p *= i;
  return p;
}`,
        calls: [
          "faktorial(5)",
          "faktorial(0)",
          "faktorial(1)",
          "faktorial(6)",
          "faktorial(10)",
        ],
      },
      [
        "Ko‘paytma 1 dan boshlanadi (0 dan boshlasa, hammasi 0 bo‘ladi) va har aylanishda i ga ko‘paytiriladi. n = 0 da sikl umuman ishlamaydi va 1 qaytadi.",
        "The product starts at 1 (starting at 0 would make everything 0) and is multiplied by i on every round. For n = 0 the loop never runs and 1 is returned.",
      ],
    ),

    // --- Functions and callbacks ----------------------------------------------
    out(
      FUNCS,
      PRINTS,
      `let x = 1;
function f() {
  let x = 2;
  x = x + 1;
  return x;
}
console.log(f());
console.log(x);`,
      [
        "Funksiya ichidagi `let x` — alohida, mahalliy o‘zgaruvchi: u 3 bo‘ladi va qaytariladi. Tashqi x ga tegilmaydi, u 1 ligicha qoladi.",
        "The `let x` inside the function is a separate, local variable: it becomes 3 and is returned. The outer x is untouched and stays 1.",
      ],
    ),
    out(
      FUNCS,
      PRINTS,
      `function hisoblagich() {
  let n = 0;
  return () => {
    n++;
    return n;
  };
}
const a = hisoblagich();
const b = hisoblagich();
a();
a();
console.log(a(), b());`,
      [
        "Har bir hisoblagich() chaqiruvi o‘zining n iga ega yangi funksiya qaytaradi (closure). a uch marta chaqirildi — 3; b birinchi marta — 1.",
        "Each call of hisoblagich() returns a new function with its own n (a closure). a was called three times, so 3; b once, so 1.",
      ],
    ),
    fill(
      FUNCS,
      [
        "Bo‘sh joyga funksiyani bering: dastur 16 chiqarsin.",
        "Pass the function in the gap so the program prints 16.",
      ],
      `function ikkiMarta(fn, x) {
  return fn(fn(x));
}
const qosh3 = (n) => n + 3;
console.log(ikkiMarta(___, 10));`,
      ["qosh3"],
      [
        "Funksiyani qavssiz, nomi bilan beramiz — bu callback. ikkiMarta uni ikki marta chaqiradi: 10 → 13 → 16. `qosh3()` deb yozilsa, funksiya emas, uning natijasi berilib qolardi.",
        "Pass the function by name, without parentheses: that's a callback. ikkiMarta calls it twice: 10 → 13 → 16. Writing `qosh3()` would pass its result, not the function.",
      ],
    ),
    order(
      FUNCS,
      [
        "Qatorlarni tartiblang: dastur “Salom, Dilnoza!” chiqarsin.",
        "Put the lines in order: the program prints “Salom, Dilnoza!”.",
      ],
      [
        "function salom(ism) {",
        '  return "Salom, " + ism + "!";',
        "}",
        'const xabar = salom("Dilnoza");',
        "console.log(xabar);",
      ],
      [
        "Funksiya tanasi { } ichida, return esa natijani qaytaradi. xabar e’lon qilinib bo‘lgach chiqariladi — aks holda u hali mavjud bo‘lmaydi.",
        "The body goes inside { } and return hands back the result. xabar is printed only after it is declared; before that it doesn't exist yet.",
      ],
    ),
    write(
      FUNCS,
      [
        'teskari(s) funksiyasini yozing: satrni teskari tartibda qaytarsin ("salom" → "molas").',
        'Write teskari(s): return the string reversed ("salom" → "molas").',
      ],
      {
        name: "teskari",
        starter: "function teskari(s) {\n  \n}\n",
        solution: `function teskari(s) {
  let r = "";
  for (let i = s.length - 1; i >= 0; i--) r += s[i];
  return r;
}`,
        calls: [
          'teskari("salom")',
          'teskari("a")',
          'teskari("JavaScript")',
          'teskari("12321")',
          'teskari("ab cd")',
        ],
      },
      [
        'Oxirgi indeks s.length − 1. Sikl orqaga yuradi va har bir belgini yangi satrga qo‘shadi. Boshqa yo‘l: s.split("").reverse().join("").',
        'The last index is s.length − 1. The loop walks backwards, adding each character to a new string. Another way: s.split("").reverse().join("").',
      ],
    ),

    // --- Arrays ----------------------------------------------------------------
    out(
      ARRAYS,
      PRINTS,
      `const a = [3, 1, 4, 1, 5];
a.push(9);
console.log(a.length);
console.log(a.indexOf(1), a.includes(7));
const b = a;
b[0] = 100;
console.log(a[0]);`,
      [
        "push oxiriga qo‘shadi — 6 ta element. indexOf birinchi topilgan joyni beradi — 1; 7 yo‘q — false. `b = a` nusxa emas, bitta massivga ikkinchi nom: b orqali o‘zgarish a da ham ko‘rinadi — 100.",
        "push adds to the end: 6 items. indexOf gives the first match, 1; there is no 7, so false. `b = a` is not a copy but a second name for the same array, so the change shows through a: 100.",
      ],
    ),
    fill(
      ARRAYS,
      [
        "Ikki metod nomini yozing: 60 va undan yuqori ballar tanlansin va har biriga 5 qo‘shilsin.",
        "Write the two method names: keep the marks of 60 and above, then add 5 to each.",
      ],
      `const ballar = [45, 90, 72, 30, 88];
const otganlar = ballar.___((b) => b >= 60);
console.log(otganlar.___((b) => b + 5));`,
      ["filter", "map"],
      [
        "filter — shartdan o‘tganlarni yangi massivga yig‘adi: [90, 72, 88]. map — har birini o‘zgartirib, shuncha elementli yangi massiv qaytaradi: [95, 77, 93].",
        "filter keeps the items that pass the test in a new array: [90, 72, 88]. map changes each one and returns a new array of the same length: [95, 77, 93].",
      ],
    ),
    order(
      ARRAYS,
      [
        "Qatorlarni tartiblang: dastur jami va o‘rtacha narxni chiqarsin.",
        "Put the lines in order: the program prints the total and the average price.",
      ],
      [
        "const narxlar = [12000, 8000, 25000];",
        "const jami = narxlar.reduce((s, n) => s + n, 0);",
        "const ortacha = jami / narxlar.length;",
        'console.log("Jami: " + jami);',
        'console.log("O‘rtacha: " + ortacha);',
      ],
      [
        "Har bir qiymat ishlatilishidan oldin e’lon qilinishi kerak: massiv → jami (reduce 0 dan boshlab qo‘shadi) → o‘rtacha = jami / soni → chiqarish.",
        "Each value must exist before it is used: the array → the total (reduce adds from 0) → the average = total / count → printing.",
      ],
    ),
    bug(
      ARRAYS,
      [
        'Dastur ["ALI", "VALI", "GANI"] chiqarishi kerak edi, lekin uchta undefined chiqaradi. Xato qaysi qatorda?',
        'The program should print ["ALI", "VALI", "GANI"] but prints three undefined. Which line holds the bug?',
      ],
      `const ismlar = ["Ali", "Vali", "Gani"];
const katta = ismlar.map((ism) => {
  ism.toUpperCase();
});
console.log(katta);`,
      3,
      [
        "Jingalak qavsli arrow funksiya o‘zi hech narsa qaytarmaydi: 3-qatorda `return ism.toUpperCase();` bo‘lishi kerak (yoki qavssiz: ism => ism.toUpperCase()).",
        "An arrow function with braces returns nothing by itself: line 3 needs `return ism.toUpperCase();` (or drop the braces: ism => ism.toUpperCase()).",
      ],
    ),
    write(
      ARRAYS,
      [
        "juftlar(arr) funksiyasini yozing: massivdagi juft sonlarni yangi massivda, tartibini saqlab qaytarsin.",
        "Write juftlar(arr): return the even numbers of the array in a new array, in their order.",
      ],
      {
        name: "juftlar",
        starter: "function juftlar(arr) {\n  \n}\n",
        solution: `function juftlar(arr) {
  return arr.filter((n) => n % 2 === 0);
}`,
        calls: [
          "juftlar([1, 2, 3, 4])",
          "juftlar([7, 9])",
          "juftlar([])",
          "juftlar([10, -2, 5, 0])",
          "juftlar([2, 2, 3])",
        ],
      },
      [
        "filter har bir elementni sinaydi va true qaytganlarini yangi massivga yig‘adi. Bo‘sh massivdan bo‘sh massiv qaytadi; asl massiv o‘zgarmaydi.",
        "filter tests every item and collects those that return true into a new array. An empty array gives an empty array, and the original is left unchanged.",
      ],
    ),

    // --- Objects and strings --------------------------------------------------
    out(
      OBJECTS,
      PRINTS,
      `const talaba = { ism: "Aziz", ball: 80 };
talaba.ball += 5;
talaba.guruh = "309";
console.log(talaba.ism + " " + talaba.ball);
console.log(Object.keys(talaba).length);
console.log(talaba["guruh"]);`,
      [
        "`const` obyektni almashtirishga yo‘l qo‘ymaydi, lekin ichini o‘zgartirsa bo‘ladi: ball 85, yangi guruh xossasi qo‘shildi — 3 ta kalit. Kvadrat qavs bilan ham xossani o‘qish mumkin: 309.",
        "`const` stops you replacing the object, not changing what's inside: ball is 85 and a new guruh property makes 3 keys. Square brackets read a property too: 309.",
      ],
    ),
    fill(
      OBJECTS,
      [
        "Xossa nomlarini yozing: har bir kitob “nomi — yil” ko‘rinishida chiqsin.",
        "Write the property names so each book prints as “name — year”.",
      ],
      `const kitoblar = [
  { nomi: "O‘tkan kunlar", yil: 1926 },
  { nomi: "Sarob", yil: 1937 },
];
for (const k of kitoblar) {
  console.log(k.___ + " — " + k.___);
}`,
      ["nomi", "yil"],
      [
        "for…of har aylanishda massivdagi navbatdagi obyektni k ga beradi; uning xossalari nuqta orqali o‘qiladi: k.nomi, k.yil.",
        "for…of hands the next object of the array to k on every round; its properties are read with a dot: k.nomi, k.yil.",
      ],
    ),
    bug(
      OBJECTS,
      [
        "Asl mahsulot narxi 4000 bo‘lib qolishi kerak edi, lekin dastur 5000 chiqaradi. Xato qaysi qatorda?",
        "The original product should keep its price of 4000, but the program prints 5000. Which line holds the bug?",
      ],
      `const mahsulot = { nomi: "Non", narx: 4000 };
const nusxa = mahsulot;
nusxa.narx = 5000;
console.log(mahsulot.narx);`,
      2,
      [
        "Obyekt `=` bilan nusxalanmaydi: nusxa va mahsulot bitta obyektni ko‘rsatadi. 2-qatorda haqiqiy nusxa olish kerak: `{ ...mahsulot }` yoki `Object.assign({}, mahsulot)`.",
        "`=` doesn't copy an object: nusxa and mahsulot point at the same one. Line 2 should make a real copy: `{ ...mahsulot }` or `Object.assign({}, mahsulot)`.",
      ],
    ),
    write(
      OBJECTS,
      [
        "sozlarSoni(matn) funksiyasini yozing: matndagi so‘zlar sonini qaytarsin. So‘zlar orasida bir nechta bo‘shliq bo‘lishi mumkin, bo‘sh matnda 0.",
        "Write sozlarSoni(matn): return how many words the text has. Words may be separated by several spaces; an empty text has 0.",
      ],
      {
        name: "sozlarSoni",
        starter: "function sozlarSoni(matn) {\n  \n}\n",
        solution: `function sozlarSoni(matn) {
  return matn.split(" ").filter((s) => s !== "").length;
}`,
        calls: [
          'sozlarSoni("salom dunyo")',
          'sozlarSoni("JavaScript")',
          'sozlarSoni("  bir  ikki uch ")',
          'sozlarSoni("")',
          'sozlarSoni("a b c d e")',
        ],
      },
      [
        'split(" ") bo‘shliqlar bo‘yicha bo‘ladi, lekin ketma-ket bo‘shliqlar bo‘sh satrlar beradi; filter ularni olib tashlaydi. Bo‘sh matn [""] beradi — filtrdan keyin 0.',
        'split(" ") cuts at spaces, but several spaces in a row leave empty strings; filter removes them. An empty text gives [""], which is 0 after filtering.',
      ],
    ),
  ],
};
