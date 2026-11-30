// Academy · JavaScript basics and functions: from console.log to recursion.
// The lab's own widget is a code editor whose code runs in the small
// interpreter in ./interp and is played back step by step: memory, the call
// stack and the console. Lesson goals check the run and the code's shape.
import type { Node } from "acorn";
import {
  restoreLessons,
  type CommonWidget,
  type Lesson,
  type Text,
} from "../anim-lab/types";
import { nodes, type RunResult } from "./interp";

export type Goal = { label: Text; check: (run: RunResult) => boolean };

export type Widget =
  | CommonWidget
  | {
      type: "js";
      /** The code the editor starts with. */
      start: string;
      goals: Goal[];
    };

export const PROGRESS_KEY = "cybervalue:javascript:progress:v1";

const t = (uz: string, en: string): Text => ({ uz, en });

const BASICS = t("JavaScript asoslari", "JavaScript basics");
const FUNCTIONS = t("Funksiyalar", "Functions");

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
const isLog = (n: Any) => {
  const callee = n.callee as Any;
  return (
    callee?.type === "MemberExpression" &&
    (callee.object as Any)?.name === "console" &&
    (callee.property as Any)?.name === "log"
  );
};
const printed = (r: RunResult, line: string) => r.output.includes(line);
const printedSome = (r: RunResult, test: (line: string) => boolean) =>
  r.output.some(test);
const calls = (r: RunResult, name: string) =>
  r.steps.filter((s) => s.event === "call" && s.detail?.startsWith(`${name}(`))
    .length;
const deepest = (r: RunResult) =>
  Math.max(0, ...r.steps.map((s) => s.frames.length));

const NO_ERROR: Goal = {
  label: t("Kod xatosiz ishlaydi", "The code runs without errors"),
  check: (r) => !r.error && !!r.ast,
};

// --- Lessons ----------------------------------------------------------------------

export const LESSONS: Lesson<Widget>[] = [
  {
    id: 1,
    group: BASICS,
    title: t("Birinchi dastur: console.log", "Your first program: console.log"),
    minutes: 5,
    intro: t(
      "JavaScript — veb-sahifalarni “jonlantiradigan” til: tugma bosilganda nima bo‘lishi, o‘yin, chat, xarita — hammasi JavaScript. Bugun u bilan birinchi marta gaplashamiz.",
      "JavaScript is the language that brings web pages to life: what happens when you click a button, games, chats, maps — all JavaScript. Today we talk to it for the first time.",
    ),
    analogy: t(
      "console.log — dasturning “ovozi”. Dastur ichida nima bo‘layotganini ko‘rish uchun undan “ovoz chiqarib aytib ber” deb so‘raymiz.",
      "console.log is the program’s voice. To see what goes on inside, we ask it to say things out loud.",
    ),
    theory: [
      t(
        "JavaScript kodi yuqoridan pastga, qatorma-qator bajariladi. Har bir buyruq odatda nuqtali vergul (;) bilan tugaydi.",
        "JavaScript code runs from top to bottom, line by line. Each instruction usually ends with a semicolon (;).",
      ),
      t(
        'console.log(...) qavs ichidagi qiymatni konsolga chiqaradi. Matn qo‘shtirnoq ichida yoziladi: "Salom". Son esa qo‘shtirnoqsiz: 42. Vergul bilan bir nechta qiymat berish mumkin.',
        'console.log(...) prints the value in the brackets to the console. Text goes in quotes: "Hello". Numbers go without quotes: 42. Commas let you pass several values.',
      ),
      t(
        "// bilan boshlangan qator — izoh. Kompyuter uni o‘qimaydi; izoh odamlar uchun.",
        "A line starting with // is a comment. The computer ignores it; comments are for people.",
      ),
      t(
        "Brauzerda F12 tugmasini bosib “Console” bo‘limini ochsangiz, xuddi shu yerda JavaScript yozish mumkin. Bu laboratoriyada esa har bir qadamni sekinlashtirib ko‘rasiz.",
        "Press F12 in a browser and open “Console”: you can write JavaScript right there. In this lab you see every step slowed down.",
      ),
    ],
    task: t(
      "Ismingizni chiqaradigan yana bitta console.log yozing va 7 * 6 natijasini ham chiqaring. “Ishga tushirish” tugmasini bosing.",
      "Add another console.log that prints your name, and print the result of 7 * 6 too. Press “Run”.",
    ),
    hint: t(
      'console.log("Mening ismim Ali"); va console.log(7 * 6); — ikkinchisi 42 chiqaradi.',
      'console.log("My name is Ali"); and console.log(7 * 6); — the second prints 42.',
    ),
    widget: {
      type: "js",
      start:
        '// Bu izoh — kompyuter uni o‘qimaydi\nconsole.log("Salom, dunyo!");\n',
      goals: [
        {
          label: t(
            "Kamida uchta console.log",
            "At least three console.log calls",
          ),
          check: (r) => count(r, "CallExpression", isLog) >= 3,
        },
        {
          label: t(
            "7 * 6 hisoblanib, 42 chiqadi",
            "7 * 6 is computed and 42 is printed",
          ),
          check: (r) =>
            printed(r, "42") &&
            has(r, "BinaryExpression", (n) => n.operator === "*"),
        },
        NO_ERROR,
      ],
    },
  },
  {
    id: 2,
    group: BASICS,
    title: t("O‘zgaruvchilar: let va const", "Variables: let and const"),
    minutes: 7,
    intro: t(
      "Dastur ma’lumotni eslab qolishi kerak: o‘yinchining ismi, ochkosi, savatdagi narsalar. Buning uchun o‘zgaruvchilar bor.",
      "A program has to remember things: a player’s name, the score, what is in the basket. That is what variables are for.",
    ),
    analogy: t(
      "O‘zgaruvchi — ustiga nom yozilgan quti. let — ichini almashtirsa bo‘ladigan quti, const — bir marta yopilib, muhrlangan quti.",
      "A variable is a box with a name on it. let is a box whose contents you can swap; const is a box sealed once and for all.",
    ),
    theory: [
      t(
        "let ball = 10; — “ball” nomli quti yaratib, ichiga 10 ni soladi. Keyin ball = 15; deb yangi qiymat berish mumkin.",
        "let score = 10; creates a box named “score” and puts 10 inside. Later score = 15; gives it a new value.",
      ),
      t(
        'const ism = "Ali"; — o‘zgarmas. Unga qayta qiymat bersangiz, TypeError: Assignment to constant variable xatosi chiqadi. Qoida: avval const yozing, o‘zgarishi kerak bo‘lsa let.',
        'const name = "Ali"; never changes. Assign to it again and you get TypeError: Assignment to constant variable. Rule of thumb: write const first, and let only if it must change.',
      ),
      t(
        "Nom qoidalari: harf, _ yoki $ bilan boshlanadi, raqam bilan emas; probel bo‘lmaydi. Ko‘p so‘zli nomlar camelCase bilan yoziladi: umumiyBall.",
        "Naming rules: start with a letter, _ or $, never a digit; no spaces. Multi-word names use camelCase: totalScore.",
      ),
      t(
        "var — eski usul. U hali uchraydi, lekin yangi kodda let va const ishlatiladi.",
        "var is the old way. You will still see it, but new code uses let and const.",
      ),
    ],
    task: t(
      "const bilan shahar nomini, let bilan yoshingizni saqlang. Yoshni 1 ga oshiring (yosh = yosh + 1 yoki yosh++) va ikkalasini chiqaring. Xotira panelida qiymat o‘zgarishini kuzating. Keyin const ga yangi qiymat berib ko‘ring — nima bo‘ladi?",
      "Store a city with const and your age with let. Add 1 to the age (age = age + 1 or age++) and print both. Watch the value change in the memory panel. Then try giving the const a new value — what happens?",
    ),
    hint: t(
      'const shahar = "Toshkent"; let yosh = 14; yosh++; console.log(shahar, yosh);',
      'const city = "Tashkent"; let age = 14; age++; console.log(city, age);',
    ),
    widget: {
      type: "js",
      start:
        'const ism = "Ali";\nlet ball = 10;\nball = ball + 5;\nconsole.log(ism, ball);\n',
      goals: [
        {
          label: t("Yangi const o‘zgaruvchi", "A new const variable"),
          check: (r) =>
            has(
              r,
              "VariableDeclaration",
              (n) =>
                n.kind === "const" &&
                ((n.declarations as Any[])[0]?.id as Any)?.name !== "ism",
            ),
        },
        {
          label: t(
            "let o‘zgaruvchining qiymati o‘zgartiriladi",
            "A let variable gets a new value",
          ),
          check: (r) => {
            const lets = new Set(
              all(r)
                .filter(
                  (n) => n.type === "VariableDeclaration" && n.kind === "let",
                )
                .flatMap((n) =>
                  (n.declarations as Any[]).map((d) => (d.id as Any).name),
                ),
            );
            lets.delete("ball");
            return all(r).some(
              (n) =>
                (n.type === "AssignmentExpression" &&
                  lets.has((n.left as Any).name as string)) ||
                (n.type === "UpdateExpression" &&
                  lets.has((n.argument as Any).name as string)),
            );
          },
        },
        NO_ERROR,
      ],
    },
  },
  {
    id: 3,
    group: BASICS,
    title: t("Ma’lumot turlari va typeof", "Data types and typeof"),
    minutes: 6,
    intro: t(
      "“42” va 42 bir xil ko‘rinadi, lekin JavaScript uchun ular butunlay boshqa narsa. Turlarni bilmasangiz, “5” + 3 = “53” kabi kutilmagan natijalar chiqadi.",
      "“42” and 42 look alike, but to JavaScript they are different things. Without knowing types you get surprises like “5” + 3 = “53”.",
    ),
    analogy: t(
      "Turlar — idishlar: suv stakanda, non savatda. Qaysi idishligini typeof aytib beradi.",
      "Types are containers: water in a glass, bread in a basket. typeof tells you which container it is.",
    ),
    theory: [
      t(
        'Asosiy turlar: string (matn, "salom"), number (son, 42 yoki 3.14), boolean (true / false), undefined (qiymat berilmagan), null (ataylab “bo‘sh”).',
        'The basic types: string (text, "hello"), number (42 or 3.14), boolean (true / false), undefined (no value given), null (deliberately “empty”).',
      ),
      t(
        'Massiv [1, 2, 3] va obyekt { ism: "Ali" } ham qiymat, typeof ular uchun "object" deydi. Funksiya uchun esa "function".',
        'Arrays [1, 2, 3] and objects { name: "Ali" } are values too; typeof says "object" for them, and "function" for functions.',
      ),
      t(
        'Tarixiy xato: typeof null ham "object" qaytaradi. Buni yodda tuting — bu JavaScriptning mashhur g‘alati joyi.',
        'A historical bug: typeof null also returns "object". Remember it — it is one of JavaScript’s famous quirks.',
      ),
    ],
    task: t(
      "Har bir qiymatni typeof qaytaradigan turga joylang.",
      "Put each value under the type typeof returns for it.",
    ),
    hint: t(
      'Qo‘shtirnoq ichidagi hamma narsa — string, hatto "42" ham. null, massiv va obyekt — object.',
      'Anything in quotes is a string, even "42". null, arrays and objects are object.',
    ),
    widget: {
      type: "sort",
      buckets: [
        { id: "string", label: t("string", "string") },
        { id: "number", label: t("number", "number") },
        { id: "boolean", label: t("boolean", "boolean") },
        { id: "undefined", label: t("undefined", "undefined") },
        { id: "object", label: t("object", "object") },
      ],
      items: [
        { label: t('"Salom"', '"Hello"'), code: true, bucket: "string" },
        { label: t('"42"', '"42"'), code: true, bucket: "string" },
        { label: t("42", "42"), code: true, bucket: "number" },
        { label: t("3.14", "3.14"), code: true, bucket: "number" },
        { label: t("true", "true"), code: true, bucket: "boolean" },
        { label: t("5 > 3", "5 > 3"), code: true, bucket: "boolean" },
        { label: t("undefined", "undefined"), code: true, bucket: "undefined" },
        { label: t("null", "null"), code: true, bucket: "object" },
        { label: t("[1, 2, 3]", "[1, 2, 3]"), code: true, bucket: "object" },
        {
          label: t('{ ism: "Ali" }', '{ name: "Ali" }'),
          code: true,
          bucket: "object",
        },
      ],
    },
  },
  {
    id: 4,
    group: BASICS,
    title: t(
      "Operatorlar va shablon satrlar",
      "Operators and template strings",
    ),
    minutes: 7,
    intro: t(
      "Do‘konda savatdagi narsalar narxini hisoblash, o‘yinda ochko qo‘shish — hammasi operatorlar bilan bajariladi.",
      "Adding up a basket at the shop, adding points in a game — it all takes operators.",
    ),
    analogy: t(
      "Shablon satr — bo‘sh joyli tabriknoma: “Hurmatli ___, siz ___ yutdingiz!”. ${} bo‘sh joyga qiymat qo‘yadi.",
      "A template string is a greeting card with blanks: “Dear ___, you won ___!”. ${} fills the blanks.",
    ),
    theory: [
      t(
        "Arifmetika: + - * / va % (bo‘lishdagi qoldiq), ** (daraja). 17 % 5 = 2, 2 ** 3 = 8. Ko‘paytirish qo‘shishdan oldin bajariladi; tartibni qavs bilan o‘zgartiring.",
        "Arithmetic: + - * / plus % (remainder) and ** (power). 17 % 5 = 2, 2 ** 3 = 8. Multiplication comes before addition; use brackets to change the order.",
      ),
      t(
        '+ matnlarni ham yopishtiradi: "Salom, " + "Ali". Bir tomoni matn bo‘lsa, son ham matnga aylanadi: "5" + 3 → "53". Ammo "10" - 4 → 6, chunki - faqat sonlar uchun.',
        '+ also joins text: "Hello, " + "Ali". If one side is text, the number becomes text too: "5" + 3 → "53". But "10" - 4 → 6, because - only works on numbers.',
      ),
      t(
        "Shablon satr teskari qo‘shtirnoq (`) bilan yoziladi va ichiga ${...} orqali istalgan ifoda qo‘yiladi: `Jami: ${narx * soni} so‘m`.",
        "A template string uses backticks (`) and takes any expression through ${...}: `Total: ${price * count} so‘m`.",
      ),
      t(
        "Qisqa yozuvlar: x += 5 (x = x + 5), x++ (x ni 1 ga oshirish), x-- (1 ga kamaytirish).",
        "Shortcuts: x += 5 (x = x + 5), x++ (add 1 to x), x-- (subtract 1).",
      ),
    ],
    task: t(
      "Shablon satr (`...${...}...`) yordamida “3 ta non: 36000 so‘m” kabi gapni chiqaring. Jami narx kodda hisoblansin.",
      "Use a template string (`...${...}...`) to print a sentence like “3 loaves: 36000 so‘m”. The total must be computed in the code.",
    ),
    hint: t(
      "console.log(`${soni} ta non: ${narx * soni} so‘m`);",
      "console.log(`${count} loaves: ${price * count} so‘m`);",
    ),
    widget: {
      type: "js",
      start:
        'const narx = 12000;\nconst soni = 3;\nconst jami = narx * soni;\nconsole.log("Jami: " + jami);\n',
      goals: [
        {
          label: t(
            "Shablon satr ichida ${...}",
            "A template string with ${...}",
          ),
          check: (r) =>
            has(
              r,
              "TemplateLiteral",
              (n) => (n.expressions as unknown[]).length > 0,
            ),
        },
        {
          label: t("Natijada 36000 bor", "The output contains 36000"),
          check: (r) =>
            printedSome(r, (l) => l.includes("36000")) &&
            has(r, "BinaryExpression", (n) => n.operator === "*"),
        },
        NO_ERROR,
      ],
    },
  },
  {
    id: 5,
    group: BASICS,
    title: t(
      "Shartlar: if / else if / else",
      "Conditions: if / else if / else",
    ),
    minutes: 7,
    intro: t(
      "Dastur qaror qabul qiladi: parol to‘g‘rimi? Yosh 18 dan kattami? Ochko rekordmi? Bunga shartlar kerak.",
      "Programs make decisions: is the password right? Is the age over 18? Is the score a record? That takes conditions.",
    ),
    analogy: t(
      "if — yo‘l ayrilishidagi belgi: “Agar yomg‘ir yog‘sa — soyabon ol, aks holda — ko‘zoynak”.",
      "if is a sign at a fork in the road: “If it rains — take an umbrella, otherwise — sunglasses”.",
    ),
    theory: [
      t(
        "if (shart) { ... } — shart true bo‘lsa, qavs ichidagi kod bajariladi. else { ... } — aks holda.",
        "if (condition) { ... } runs the code in the braces when the condition is true. else { ... } runs otherwise.",
      ),
      t(
        'Taqqoslash: === (teng), !== (teng emas), > < >= <=. === turni ham tekshiradi: 5 === "5" → false. == esa turni o‘zgartirib solishtiradi — undan qoching.',
        'Comparisons: === (equal), !== (not equal), > < >= <=. === checks the type too: 5 === "5" → false. == converts types first — avoid it.',
      ),
      t(
        "Ko‘p holat uchun else if zanjiri: shartlar yuqoridan tekshiriladi va birinchi true bo‘lgani bajariladi. Shuning uchun kattaroq chegarani birinchi yozing.",
        "For many cases chain else if: conditions are checked from the top and the first true one runs. So put the bigger limit first.",
      ),
      t(
        "Mantiqiy operatorlar: && (va), || (yoki), ! (emas). if (yosh >= 7 && yosh <= 17) — maktab yoshi.",
        "Logical operators: && (and), || (or), ! (not). if (age >= 7 && age <= 17) — school age.",
      ),
    ],
    task: t(
      "else if qo‘shib, 90 va undan yuqori — “A”, 80 dan — “B”, 70 dan — “C” chiqaradigan qiling. ball = 85 bo‘lganda “B” chiqsin. Bosqichlarda qaysi shart true bo‘lganini kuzating.",
      "Add else if so that 90 and up prints “A”, 80 up “B”, 70 up “C”. With ball = 85 it should print “B”. Watch which condition turns true in the steps.",
    ),
    hint: t(
      '} else if (ball >= 80) { console.log("B"); } else if (ball >= 70) { console.log("C"); } else { ... }',
      '} else if (ball >= 80) { console.log("B"); } else if (ball >= 70) { console.log("C"); } else { ... }',
    ),
    widget: {
      type: "js",
      start:
        'const ball = 85;\n\nif (ball >= 90) {\n  console.log("A");\n} else {\n  console.log("Qayta urinib ko‘ring");\n}\n',
      goals: [
        {
          label: t("Kamida ikkita else if", "At least two else if branches"),
          check: (r) =>
            count(
              r,
              "IfStatement",
              (n) => (n.alternate as Any)?.type === "IfStatement",
            ) >= 2,
        },
        {
          label: t(
            "ball = 85 uchun “B” chiqadi",
            "“B” is printed for ball = 85",
          ),
          check: (r) =>
            printed(r, "B") &&
            has(
              r,
              "VariableDeclarator",
              (d) =>
                (d.id as Any).name === "ball" && (d.init as Any)?.value === 85,
            ),
        },
        NO_ERROR,
      ],
    },
  },
  {
    id: 6,
    group: BASICS,
    title: t("Sikllar: for va while", "Loops: for and while"),
    minutes: 8,
    intro: t(
      "1 dan 100 gacha sonlarni chiqarish uchun 100 ta console.log yozmaymiz. Takrorlanadigan ishni sikl bajaradi.",
      "We don’t write 100 console.log lines to print 1 to 100. A loop does repeated work.",
    ),
    analogy: t(
      "Sikl — stadiondagi aylanalar: “10 aylana yugur”. Har aylanadan keyin hisob bittaga oshadi, 10 ga yetganda to‘xtaysiz.",
      "A loop is laps on a track: “run 10 laps”. After each lap the count goes up by one; at 10 you stop.",
    ),
    theory: [
      t(
        "for (let i = 1; i <= 5; i++) { ... } uch qismdan iborat: boshlanish (let i = 1), davom etish sharti (i <= 5), har aylanadan keyingi qadam (i++).",
        "for (let i = 1; i <= 5; i++) { ... } has three parts: the start (let i = 1), the condition to keep going (i <= 5) and the step after each lap (i++).",
      ),
      t(
        "while (shart) { ... } — shart true ekan, takrorlanadi. Ichida shartni o‘zgartirishni unutsangiz, sikl cheksiz bo‘ladi va dastur qotadi. Bu laboratoriya 3000 qadamdan keyin to‘xtatadi.",
        "while (condition) { ... } repeats while the condition is true. Forget to change the condition inside and the loop never ends and the program hangs. This lab stops it after 3000 steps.",
      ),
      t(
        "Yig‘indi uchun “akkumulyator” usuli: siklgacha let jami = 0; ichida jami += i;.",
        "The accumulator pattern for a sum: before the loop let total = 0; inside total += i;.",
      ),
      t(
        "break siklni darhol tugatadi, continue esa joriy aylanani o‘tkazib, keyingisiga o‘tadi.",
        "break ends the loop at once; continue skips the rest of this lap and goes to the next.",
      ),
    ],
    task: t(
      "1 dan 5 gacha sonlarni chiqaring va oxirida ularning yig‘indisini “Jami: 15” ko‘rinishida chiqaring. Xotirada i va jami qanday o‘zgarishini kuzating.",
      "Print the numbers 1 to 5, then their sum as “Jami: 15”. Watch i and the total change in memory.",
    ),
    hint: t(
      'let jami = 0; for (let i = 1; i <= 5; i++) { console.log(i); jami += i; } console.log("Jami:", jami);',
      'let jami = 0; for (let i = 1; i <= 5; i++) { console.log(i); jami += i; } console.log("Jami:", jami);',
    ),
    widget: {
      type: "js",
      start: "for (let i = 1; i <= 3; i++) {\n  console.log(i);\n}\n",
      goals: [
        {
          label: t("Sikl 1 dan 5 gacha chiqaradi", "A loop prints 1 to 5"),
          check: (r) =>
            (has(r, "ForStatement") || has(r, "WhileStatement")) &&
            ["1", "2", "3", "4", "5"].every((n) => printed(r, n)),
        },
        {
          label: t("Yig‘indi 15 chiqadi", "The sum 15 is printed"),
          check: (r) => printedSome(r, (l) => /\b15\b/.test(l)),
        },
        NO_ERROR,
      ],
    },
  },
  {
    id: 7,
    group: FUNCTIONS,
    title: t(
      "Funksiya: e’lon qilish va chaqirish",
      "Functions: declaring and calling",
    ),
    minutes: 7,
    intro: t(
      "Bir xil kodni ko‘p joyda yozish o‘rniga unga nom beramiz va kerak bo‘lganda chaqiramiz. Bu — funksiya.",
      "Instead of writing the same code in many places, we give it a name and call it when needed. That is a function.",
    ),
    analogy: t(
      "Funksiya — oshpazning retsepti. Retseptni bir marta yozasiz (e’lon qilish), keyin xohlagancha pishirasiz (chaqirish).",
      "A function is a recipe. You write it down once (declare) and cook it as often as you like (call).",
    ),
    theory: [
      t(
        "function salomlash() { ... } — e’lon qilish: hali hech narsa bajarilmaydi, faqat retsept yoziladi. salomlash(); — chaqirish: ichidagi kod endi ishlaydi.",
        "function greet() { ... } declares it: nothing runs yet, the recipe is just written down. greet(); calls it: now the code inside runs.",
      ),
      t(
        "Funksiya chaqirilganda JavaScript “call stack”ga yangi qavat (frame) qo‘shadi. Funksiya tugagach, qavat olib tashlanadi va dastur chaqirilgan joydan davom etadi. O‘ngdagi “Call stack” panelida buni jonli ko‘rasiz.",
        "When a function is called, JavaScript puts a new frame on the call stack. When it finishes, the frame is removed and the program carries on where the call was. Watch it live in the “Call stack” panel.",
      ),
      t(
        "function bilan e’lon qilingan funksiyani e’londan oldin ham chaqirsa bo‘ladi (hoisting): JavaScript ularni avvaldan bilib oladi.",
        "A function declared with function can be called even before its declaration (hoisting): JavaScript learns about them in advance.",
      ),
      t(
        "Nom fe’l bo‘lsin: hisobla, chiqar, tekshir. Yaxshi nom kodni izohsiz tushunarli qiladi.",
        "Name it with a verb: calculate, print, check. A good name makes code clear without comments.",
      ),
    ],
    task: t(
      "salomlash() funksiyasini 3 marta chaqiring. “Qadam” tugmasi bilan yurib, call stack har chaqiruvda qanday o‘sib, qisqarishini kuzating.",
      "Call salomlash() three times. Step through and watch the call stack grow and shrink with each call.",
    ),
    hint: t(
      "salomlash(); qatorini uch marta yozing.",
      "Write the salomlash(); line three times.",
    ),
    widget: {
      type: "js",
      start:
        'function salomlash() {\n  console.log("Salom!");\n}\n\nsalomlash();\n',
      goals: [
        {
          label: t(
            "function bilan e’lon qilingan funksiya",
            "A function declared with function",
          ),
          check: (r) => has(r, "FunctionDeclaration"),
        },
        {
          label: t(
            "Funksiya 3 marta chaqiriladi",
            "The function is called 3 times",
          ),
          check: (r) => r.steps.filter((s) => s.event === "call").length >= 3,
        },
        NO_ERROR,
      ],
    },
  },
  {
    id: 8,
    group: FUNCTIONS,
    title: t("Parametrlar va return", "Parameters and return"),
    minutes: 8,
    intro: t(
      "Retseptga ingredient beriladi va undan tayyor taom olinadi. Funksiyaga ham qiymat beramiz (parametr) va undan natija olamiz (return).",
      "A recipe takes ingredients and gives back a dish. A function takes values too (parameters) and gives back a result (return).",
    ),
    analogy: t(
      "Funksiya — sharbat mashinasi: olma solasiz (argument), stakan sharbat chiqadi (return qiymati).",
      "A function is a juicer: you put in apples (arguments) and a glass of juice comes out (the return value).",
    ),
    theory: [
      t(
        "function yuza(eni, boyi) { ... } — eni va boyi — parametrlar, funksiya ichidagi o‘zgaruvchilar. yuza(3, 5) chaqirilganda eni = 3, boyi = 5 bo‘ladi (argumentlar).",
        "function area(width, height) { ... } — width and height are parameters, variables inside the function. Calling area(3, 5) sets width = 3 and height = 5 (the arguments).",
      ),
      t(
        "return natijani chaqirgan joyga qaytaradi va funksiyani shu zahoti tugatadi. return’dan keyingi qatorlar bajarilmaydi.",
        "return hands the result back to where the call was and ends the function at once. Lines after return don’t run.",
      ),
      t(
        "console.log faqat ko‘rsatadi, return esa qiymat beradi: const s = kvadrat(4); — s ichida 16 bo‘ladi. return bo‘lmasa, funksiya undefined qaytaradi.",
        "console.log only shows; return gives a value: const s = square(4); — s holds 16. Without return a function returns undefined.",
      ),
      t(
        'Standart qiymat: function salom(ism = "mehmon") — argument berilmasa, “mehmon” ishlatiladi.',
        'Default values: function hello(name = "guest") — without an argument “guest” is used.',
      ),
    ],
    task: t(
      "Ikki parametrli yuza(eni, boyi) funksiyasini yozing: u to‘rtburchak yuzasini return qilsin. yuza(3, 5) va yuza(10, 2) natijalarini chiqaring (15 va 20). Call stack’da “↩” bilan qaytgan qiymatni kuzating.",
      "Write a two-parameter function yuza(width, height) that returns a rectangle’s area. Print yuza(3, 5) and yuza(10, 2) (15 and 20). Watch the value returned in the call stack.",
    ),
    hint: t(
      "function yuza(eni, boyi) { return eni * boyi; } console.log(yuza(3, 5)); console.log(yuza(10, 2));",
      "function yuza(w, h) { return w * h; } console.log(yuza(3, 5)); console.log(yuza(10, 2));",
    ),
    widget: {
      type: "js",
      start:
        "function kvadrat(n) {\n  return n * n;\n}\n\nconsole.log(kvadrat(4));\n",
      goals: [
        {
          label: t(
            "yuza funksiyasi: 2 parametr va return",
            "A yuza function with 2 parameters and return",
          ),
          check: (r) =>
            has(
              r,
              "FunctionDeclaration",
              (n) =>
                (n.id as Any)?.name === "yuza" &&
                (n.params as unknown[]).length === 2 &&
                nodes(n as never).some((x) => x.type === "ReturnStatement"),
            ),
        },
        {
          label: t("15 va 20 chiqadi", "15 and 20 are printed"),
          check: (r) =>
            calls(r, "yuza") >= 2 &&
            printedSome(r, (l) => /\b15\b/.test(l)) &&
            printedSome(r, (l) => /\b20\b/.test(l)),
        },
        NO_ERROR,
      ],
    },
  },
  {
    id: 9,
    group: FUNCTIONS,
    title: t(
      "Scope: global va lokal o‘zgaruvchilar",
      "Scope: global and local variables",
    ),
    minutes: 8,
    intro: t(
      "Funksiya ichida yaratilgan o‘zgaruvchi tashqarida ko‘rinmaydi. Bu xato emas — bu himoya: har funksiya o‘z “xonasida” ishlaydi.",
      "A variable made inside a function can’t be seen outside. That isn’t a bug — it’s protection: every function works in its own room.",
    ),
    analogy: t(
      "Scope — uy va xonalar. Mehmonxonadagi (global) televizorni hamma ko‘radi; yotoqxonadagi (lokal) kundalikni esa faqat xona egasi.",
      "Scope is a house and its rooms. Everyone sees the TV in the living room (global); only the owner sees the diary in the bedroom (local).",
    ),
    theory: [
      t(
        "Global o‘zgaruvchi — hech qanday funksiya yoki blokdan tashqarida e’lon qilingan; uni hamma joyda o‘qish mumkin.",
        "A global variable is declared outside any function or block; it can be read everywhere.",
      ),
      t(
        "Lokal o‘zgaruvchi — funksiya ichida e’lon qilingan; u faqat shu funksiya ishlayotganda bor. Funksiya tugashi bilan uning frame’i va o‘zgaruvchilari yo‘qoladi.",
        "A local variable is declared inside a function; it exists only while that function runs. When the function ends, its frame and variables are gone.",
      ),
      t(
        "let va const blok ({ }) bo‘yicha ishlaydi: if yoki for ichida e’lon qilingan let tashqarida ko‘rinmaydi.",
        "let and const are block scoped ({ }): a let declared inside an if or for isn’t visible outside.",
      ),
      t(
        "Topilmagan nom — ReferenceError: x is not defined. Xato xabarini o‘qing: u qaysi nom va qaysi qatorni aytadi.",
        "An unknown name gives ReferenceError: x is not defined. Read the message: it tells you the name and the line.",
      ),
    ],
    task: t(
      "Kodni ishga tushiring: oxirgi qatorda ReferenceError chiqadi, chunki qadam — lokal. Xatoni tuzating va oshir() ni jami 3 marta chaqiring, shunda hisob 3 ga teng bo‘lib chiqsin.",
      "Run the code: the last line throws a ReferenceError because qadam is local. Fix it and call oshir() 3 times in all so that hisob prints 3.",
    ),
    hint: t(
      "console.log(qadam); qatorini o‘chiring yoki uni funksiya ichiga ko‘chiring. Keyin oshir(); ni yana ikki marta yozing.",
      "Delete the console.log(qadam); line or move it into the function. Then write oshir(); twice more.",
    ),
    widget: {
      type: "js",
      start:
        "let hisob = 0;\n\nfunction oshir() {\n  let qadam = 1;\n  hisob = hisob + qadam;\n}\n\noshir();\nconsole.log(hisob);\nconsole.log(qadam);\n",
      goals: [
        {
          label: t("oshir() 3 marta chaqiriladi", "oshir() is called 3 times"),
          check: (r) => calls(r, "oshir") >= 3,
        },
        {
          label: t("hisob 3 ga teng chiqadi", "hisob is printed as 3"),
          check: (r) => printed(r, "3"),
        },
        NO_ERROR,
      ],
    },
  },
  {
    id: 10,
    group: FUNCTIONS,
    title: t(
      "Funksiya ifodasi va arrow funksiyalar",
      "Function expressions and arrow functions",
    ),
    minutes: 7,
    intro: t(
      "Zamonaviy JavaScriptda funksiyalar ko‘pincha qisqa “arrow” (o‘q) ko‘rinishida yoziladi: (x) => x * 2. Uni o‘qishni va yozishni o‘rganamiz.",
      "Modern JavaScript often writes functions in the short arrow form: (x) => x * 2. Let’s learn to read and write it.",
    ),
    analogy: t(
      "Arrow funksiya — qisqa SMS: “Ertaga 9:00, maktab oldida” — to‘liq xatdagi gapni ikki so‘zda aytadi.",
      "An arrow function is a short text message: “Tomorrow 9:00, at school” — a whole letter in a few words.",
    ),
    theory: [
      t(
        "Funksiya — ham qiymat: uni o‘zgaruvchiga solish mumkin. const ikki = function (x) { return x * 2; }; — funksiya ifodasi.",
        "A function is a value too: it can go in a variable. const double = function (x) { return x * 2; }; is a function expression.",
      ),
      t(
        "Arrow ko‘rinishi: const ikki = (x) => { return x * 2; }; Agar tanada bitta ifoda bo‘lsa, qavs va return tushib qoladi: const ikki = (x) => x * 2;",
        "Arrow form: const double = (x) => { return x * 2; }; If the body is one expression, drop the braces and return: const double = (x) => x * 2;",
      ),
      t(
        'Bitta parametrda qavsni ham tashlash mumkin: x => x * 2. Parametrsiz: () => console.log("Salom").',
        'With one parameter the brackets can go too: x => x * 2. With none: () => console.log("Hi").',
      ),
      t(
        "Farq: function bilan e’lon qilingan funksiya hoisting qilinadi, const bilan yozilgan arrow esa faqat e’londan keyin ishlatiladi.",
        "The difference: a function declaration is hoisted; an arrow stored in a const can only be used after its line.",
      ),
    ],
    task: t(
      "ikkiBaravar funksiyasini arrow ko‘rinishida qayta yozing: const ikkiBaravar = (x) => x * 2; Natija 14 bo‘lib qolsin.",
      "Rewrite ikkiBaravar as an arrow function: const ikkiBaravar = (x) => x * 2; The result must still be 14.",
    ),
    hint: t(
      "Uchta qatorni bitta qator bilan almashtiring: const ikkiBaravar = (x) => x * 2;",
      "Replace the three lines with one: const ikkiBaravar = (x) => x * 2;",
    ),
    widget: {
      type: "js",
      start:
        "function ikkiBaravar(x) {\n  return x * 2;\n}\n\nconsole.log(ikkiBaravar(7));\n",
      goals: [
        {
          label: t(
            "ikkiBaravar — const ichidagi arrow funksiya",
            "ikkiBaravar is an arrow function in a const",
          ),
          check: (r) =>
            has(
              r,
              "VariableDeclarator",
              (d) =>
                (d.id as Any).name === "ikkiBaravar" &&
                (d.init as Any)?.type === "ArrowFunctionExpression",
            ) &&
            !has(
              r,
              "FunctionDeclaration",
              (n) => (n.id as Any)?.name === "ikkiBaravar",
            ),
        },
        {
          label: t("14 chiqadi", "14 is printed"),
          check: (r) => printed(r, "14") && calls(r, "ikkiBaravar") >= 1,
        },
        NO_ERROR,
      ],
    },
  },
  {
    id: 11,
    group: FUNCTIONS,
    title: t(
      "Funksiyani funksiyaga berish: map va filter",
      "Passing functions to functions: map and filter",
    ),
    minutes: 9,
    intro: t(
      "Funksiyani boshqa funksiyaga argument qilib berish mumkin — bu “callback”. Massivlar bilan ishlashda bu juda kuchli: filter, map, forEach.",
      "A function can be passed to another function as an argument — a callback. With arrays this is very powerful: filter, map, forEach.",
    ),
    analogy: t(
      "Callback — ishchiga berilgan ko‘rsatma: “Har bir qutini och va qizil olmalarni ajrat”. Ishchi (filter) har qutiga sizning ko‘rsatmangizni qo‘llaydi.",
      "A callback is an instruction handed to a worker: “Open every box and pick out the red apples”. The worker (filter) applies your instruction to each box.",
    ),
    theory: [
      t(
        "Massiv — tartiblangan ro‘yxat: const sonlar = [1, 2, 3]; sonlar[0] — birinchi element, sonlar.length — elementlar soni.",
        "An array is an ordered list: const numbers = [1, 2, 3]; numbers[0] is the first item, numbers.length the count.",
      ),
      t(
        "filter(fn) — fn true qaytargan elementlardan yangi massiv yasaydi: sonlar.filter((n) => n % 2 === 0) → juftlar.",
        "filter(fn) builds a new array from the items fn returns true for: numbers.filter((n) => n % 2 === 0) → the evens.",
      ),
      t(
        "map(fn) — har elementni fn natijasiga almashtirgan yangi massiv: [1, 2, 3].map((n) => n * 10) → [10, 20, 30]. Asl massiv o‘zgarmaydi.",
        "map(fn) makes a new array with each item replaced by fn’s result: [1, 2, 3].map((n) => n * 10) → [10, 20, 30]. The original array stays as it is.",
      ),
      t(
        "Bosqichlarda callback har element uchun alohida chaqirilishini — call stack’da qisqa “anonymous” frame’lar paydo bo‘lishini ko‘rasiz.",
        "In the steps you see the callback called separately for each item — short “anonymous” frames appear on the call stack.",
      ),
    ],
    task: t(
      "juftlar massividan map yordamida kvadratlar massivini yasang va chiqaring: [4, 16, 36].",
      "Use map on the evens array to build an array of squares and print it: [4, 16, 36].",
    ),
    hint: t(
      "const kvadratlar = juftlar.map((n) => n * n); console.log(kvadratlar);",
      "const squares = juftlar.map((n) => n * n); console.log(squares);",
    ),
    widget: {
      type: "js",
      start:
        "const sonlar = [1, 2, 3, 4, 5, 6];\n\nconst juftlar = sonlar.filter((n) => n % 2 === 0);\nconsole.log(juftlar);\n",
      goals: [
        {
          label: t("map ga funksiya beriladi", "A function is passed to map"),
          check: (r) =>
            has(
              r,
              "CallExpression",
              (n) =>
                ((n.callee as Any).property as Any)?.name === "map" &&
                /Function/.test(
                  ((n.arguments as Any[])[0]?.type as string) ?? "",
                ),
            ),
        },
        {
          label: t("[4, 16, 36] chiqadi", "[4, 16, 36] is printed"),
          check: (r) => printedSome(r, (l) => l.includes("[4, 16, 36]")),
        },
        NO_ERROR,
      ],
    },
  },
  {
    id: 12,
    group: FUNCTIONS,
    title: t("Rekursiya va call stack", "Recursion and the call stack"),
    minutes: 10,
    intro: t(
      "Funksiya o‘zini o‘zi chaqirishi mumkin — bu rekursiya. Call stack’ning qanday o‘sishi va bo‘shashini ko‘rish uchun eng yaxshi misol.",
      "A function can call itself — that is recursion. It’s the best way to watch the call stack grow and empty.",
    ),
    analogy: t(
      "Matryoshka: har bir qo‘g‘irchoq ichida kichikrog‘i bor, eng kichigida esa hech narsa yo‘q — u to‘xtash nuqtasi.",
      "A matryoshka: each doll holds a smaller one, and the smallest holds nothing — that’s the stopping point.",
    ),
    theory: [
      t(
        "Rekursiv funksiyada ikki qism bo‘ladi: to‘xtash sharti (base case) va o‘zini kichikroq qiymat bilan chaqirish. faktorial(5) = 5 × faktorial(4), … , faktorial(1) = 1.",
        "A recursive function has two parts: the stopping condition (base case) and a call to itself with a smaller value. factorial(5) = 5 × factorial(4), … , factorial(1) = 1.",
      ),
      t(
        "Har chaqiruv stack’ka yangi frame qo‘shadi va har birida o‘zining n qiymati bor. To‘xtash shartiga yetgach, natijalar teskari tartibda qaytadi: 1 → 2 → 6 → 24 → 120.",
        "Each call adds a new frame to the stack, each with its own n. At the base case the results come back in reverse: 1 → 2 → 6 → 24 → 120.",
      ),
      t(
        "To‘xtash sharti bo‘lmasa, stack to‘lib ketadi: RangeError: Maximum call stack size exceeded. Bu “stack overflow” — dasturchilarning mashhur saytiga nom bergan xato.",
        "Without a base case the stack fills up: RangeError: Maximum call stack size exceeded. That’s a “stack overflow” — the error a famous programmers’ site is named after.",
      ),
    ],
    task: t(
      "faktorial(n) funksiyasini rekursiya bilan yozing: n === 1 bo‘lsa 1 qaytarsin, aks holda n * faktorial(n - 1). faktorial(5) ni chiqaring — 120. Bosqichlarda stack 5 qavatgacha o‘sib, keyin qisqarishini kuzating.",
      "Write faktorial(n) recursively: return 1 when n === 1, otherwise n * faktorial(n - 1). Print faktorial(5) — 120. Step through and watch the stack grow to 5 frames and shrink back.",
    ),
    hint: t(
      "function faktorial(n) { if (n === 1) return 1; return n * faktorial(n - 1); } console.log(faktorial(5));",
      "function faktorial(n) { if (n === 1) return 1; return n * faktorial(n - 1); } console.log(faktorial(5));",
    ),
    widget: {
      type: "js",
      start:
        'function sanash(n) {\n  if (n === 0) {\n    console.log("Start!");\n    return;\n  }\n  console.log(n);\n  sanash(n - 1);\n}\n\nsanash(3);\n',
      goals: [
        {
          label: t("faktorial o‘zini o‘zi chaqiradi", "faktorial calls itself"),
          check: (r) => calls(r, "faktorial") >= 5 && deepest(r) >= 6,
        },
        {
          label: t("120 chiqadi", "120 is printed"),
          check: (r) => printed(r, "120"),
        },
        NO_ERROR,
      ],
    },
  },
];

export const restoreProgress = (raw: unknown) => restoreLessons(raw, LESSONS);
