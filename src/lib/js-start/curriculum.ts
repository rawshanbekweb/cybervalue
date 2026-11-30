// Academy · JavaScript first steps: a gentle start before the full
// JavaScript lab. Every lesson starts from code that already works; the
// student changes one small thing, runs it and watches the same step-by-step
// playback (memory, call stack, console) as the full lab.
import type { Node } from "acorn";
import { restoreLessons, type Lesson, type Text } from "../anim-lab/types";
import { nodes, type RunResult } from "../js-basics/interp";
import type { Goal, Widget } from "../js-basics/curriculum";

export type { Goal, Widget };

export const PROGRESS_KEY = "cybervalue:javascript-start:progress:v1";

const t = (uz: string, en: string): Text => ({ uz, en });

const FIRST = t("Birinchi qadamlar", "First steps");
const NEXT = t("Qaror va takrorlash", "Decisions and repeats");

type Any = Node & Record<string, unknown>;
const all = (r: RunResult) => nodes(r.ast) as Any[];
const has = (
  r: RunResult,
  type: string,
  test: (n: Any) => boolean = () => true,
) => all(r).some((n) => n.type === type && test(n));
const printed = (r: RunResult, line: string) => r.output.includes(line);
const calls = (r: RunResult, name: string) =>
  r.steps.filter((s) => s.event === "call" && s.detail?.startsWith(`${name}(`));
const initOf = (r: RunResult, name: string) =>
  all(r).find(
    (n) => n.type === "VariableDeclarator" && (n.id as Any).name === name,
  )?.init as Any | undefined;

const NO_ERROR: Goal = {
  label: t("Kod xatosiz ishlaydi", "The code runs without errors"),
  check: (r) => !r.error && !!r.ast,
};

export const LESSONS: Lesson<Widget>[] = [
  {
    id: 1,
    group: FIRST,
    title: t("Kompyuterga “Salom” deymiz", "Saying “Hello” to the computer"),
    minutes: 4,
    intro: t(
      "Dasturlash — kompyuterga buyruq berish. Birinchi buyruq juda oddiy: ekranga yozuv chiqarish.",
      "Programming is giving the computer instructions. The first one is very simple: show some text on the screen.",
    ),
    analogy: t(
      "console.log — kompyuterning og‘zi. Qavs ichiga nima yozsangiz, u shuni aytadi.",
      "console.log is the computer’s mouth. Whatever you put in the brackets, it says out loud.",
    ),
    theory: [
      t(
        'Matn har doim qo‘shtirnoq ichida yoziladi: "Salom". Qo‘shtirnoqni unutsangiz, kompyuter tushunmaydi.',
        'Text always goes in quotes: "Hello". Forget the quotes and the computer won’t understand.',
      ),
      t(
        "“Ishga tushirish” tugmasini bosing — o‘ng tomondagi “Konsol”da natija paydo bo‘ladi.",
        "Press “Run” — the result appears in the “Console” on the right.",
      ),
    ],
    task: t(
      "Avval kodni shundayligicha ishga tushiring. Keyin qo‘shtirnoq ichidagi so‘zlarni o‘z ismingiz bilan almashtiring va yana ishga tushiring.",
      "First run the code as it is. Then replace the words in the quotes with your own name and run it again.",
    ),
    hint: t(
      'console.log("Salom, men Aziza"); — faqat qo‘shtirnoq ichini o‘zgartiring.',
      'console.log("Hi, I am Aziza"); — only change what is inside the quotes.',
    ),
    widget: {
      type: "js",
      start: 'console.log("Salom, dunyo!");\n',
      goals: [
        {
          label: t(
            "Konsolga yangi matn chiqadi",
            "New text appears in the console",
          ),
          check: (r) =>
            r.output.some((l) => l.trim() !== "" && l !== "Salom, dunyo!"),
        },
        NO_ERROR,
      ],
    },
  },
  {
    id: 2,
    group: FIRST,
    title: t("Kompyuter — kalkulyator", "The computer is a calculator"),
    minutes: 4,
    intro: t(
      "Kompyuter hisoblashni juda yaxshi biladi. Unga misol bering — u javobni darhol aytadi.",
      "Computers are great at sums. Give it a problem and it answers at once.",
    ),
    analogy: t(
      "Xuddi telefondagi kalkulyator: + qo‘shish, - ayirish, * ko‘paytirish, / bo‘lish.",
      "Just like a phone calculator: + adds, - subtracts, * multiplies, / divides.",
    ),
    theory: [
      t(
        "Sonlar qo‘shtirnoqsiz yoziladi: console.log(2 + 3) → 5.",
        "Numbers go without quotes: console.log(2 + 3) → 5.",
      ),
      t(
        "Ko‘paytirish belgisi — yulduzcha *, bo‘lish — chiziq /.",
        "The multiplication sign is a star *, division is a slash /.",
      ),
      t(
        'Qiziq: "2" + "3" → 23. Qo‘shtirnoq ichidagi raqam — son emas, matn. Matnlar qo‘shilsa, yopishib qoladi.',
        'Fun fact: "2" + "3" → 23. A digit in quotes isn’t a number but text, and text sticks together.',
      ),
    ],
    task: t(
      "Ikkita yangi qator qo‘shing: biri 12 * 3 ni, ikkinchisi 20 / 5 ni chiqarsin. Konsolda 36 va 4 paydo bo‘lishi kerak.",
      "Add two new lines: one prints 12 * 3 and the other 20 / 5. The console should show 36 and 4.",
    ),
    hint: t(
      "console.log(12 * 3);\nconsole.log(20 / 5);",
      "console.log(12 * 3);\nconsole.log(20 / 5);",
    ),
    widget: {
      type: "js",
      start: 'console.log(2 + 3);\nconsole.log("2" + "3");\n',
      goals: [
        {
          label: t("12 * 3 → 36", "12 * 3 → 36"),
          check: (r) =>
            printed(r, "36") &&
            has(r, "BinaryExpression", (n) => n.operator === "*"),
        },
        {
          label: t("20 / 5 → 4", "20 / 5 → 4"),
          check: (r) =>
            printed(r, "4") &&
            has(r, "BinaryExpression", (n) => n.operator === "/"),
        },
        NO_ERROR,
      ],
    },
  },
  {
    id: 3,
    group: FIRST,
    title: t("O‘zgaruvchi — nomli quti", "A variable is a named box"),
    minutes: 5,
    intro: t(
      "Kompyuter narsalarni eslab qolishi uchun ularni “qutiga” soladi. Qutining nomi bor — shu nom bilan uni chaqiramiz.",
      "To remember things, the computer puts them in a box. The box has a name, and we use that name to get it.",
    ),
    analogy: t(
      "Maktab shkafingizni tasavvur qiling: eshigida ismingiz yozilgan, ichida kitoblaringiz.",
      "Picture your school locker: your name on the door, your books inside.",
    ),
    theory: [
      t(
        'let ism = "Ali"; — “ism” nomli quti yaratib, ichiga "Ali" ni soladi.',
        'let ism = "Ali"; makes a box called “ism” and puts "Ali" in it.',
      ),
      t(
        'Keyin qutining nomini yozsak, ichidagi narsa ishlatiladi: "Salom, " + ism → "Salom, Ali".',
        'Writing the box’s name later uses what is inside: "Salom, " + ism → "Salom, Ali".',
      ),
      t(
        "Ishga tushirgandan keyin o‘ng tomondagi “Xotira” panelida qutini ko‘rasiz.",
        "After you run it, you see the box in the “memory” panel on the right.",
      ),
    ],
    task: t(
      'Birinchi qatorda "Ali" o‘rniga o‘z ismingizni yozing. Boshqa hech narsani o‘zgartirmang. Ishga tushiring va xotira panelini kuzating.',
      'On the first line write your own name instead of "Ali". Change nothing else. Run it and watch the memory panel.',
    ),
    hint: t('let ism = "Madina";', 'let ism = "Madina";'),
    widget: {
      type: "js",
      start: 'let ism = "Ali";\nconsole.log("Salom, " + ism);\n',
      goals: [
        {
          label: t("ism qutisida yangi ism", "A new name in the ism box"),
          check: (r) => {
            const v = initOf(r, "ism")?.value;
            return typeof v === "string" && v.trim() !== "" && v !== "Ali";
          },
        },
        {
          label: t("“Salom, …” chiqadi", "“Salom, …” is printed"),
          check: (r) =>
            r.output.some((l) => l.startsWith("Salom, ") && l !== "Salom, Ali"),
        },
        NO_ERROR,
      ],
    },
  },
  {
    id: 4,
    group: FIRST,
    title: t("Ochko yig‘amiz", "Collecting points"),
    minutes: 5,
    intro: t(
      "O‘yinda ochko har safar ko‘payadi. Qutidagi narsani almashtirsa bo‘ladi — let shuning uchun kerak.",
      "In a game the score keeps growing. What’s in a box can be swapped — that’s what let is for.",
    ),
    analogy: t(
      "Cho‘chqa-bank: har safar tanga tashlaysiz, ichidagi pul ko‘payadi.",
      "A piggy bank: every time you drop a coin in, the money inside grows.",
    ),
    theory: [
      t(
        "ochko = ochko + 10; — “eski ochkoni ol, 10 qo‘sh, yana qutiga sol” degani.",
        "ochko = ochko + 10; means “take the old score, add 10, put it back in the box”.",
      ),
      t(
        "“Qadam” tugmalari bilan yursangiz, xotirada ochko qanday o‘sishini ko‘rasiz: 0 → 10 → …",
        "Step through and you see the score grow in memory: 0 → 10 → …",
      ),
    ],
    task: t(
      "ochko = ochko + 10; qatorini yana ikki marta yozing (nusxa ko‘chirsangiz ham bo‘ladi). Oxirida 30 chiqishi kerak.",
      "Write the ochko = ochko + 10; line twice more (copy it if you like). It should print 30 at the end.",
    ),
    hint: t(
      "let ochko = 0;\nochko = ochko + 10;\nochko = ochko + 10;\nochko = ochko + 10;\nconsole.log(ochko);",
      "let ochko = 0;\nochko = ochko + 10;\nochko = ochko + 10;\nochko = ochko + 10;\nconsole.log(ochko);",
    ),
    widget: {
      type: "js",
      start: "let ochko = 0;\nochko = ochko + 10;\nconsole.log(ochko);\n",
      goals: [
        {
          label: t("ochko uch marta oshadi", "The score goes up three times"),
          check: (r) =>
            all(r).filter(
              (n) =>
                (n.type === "AssignmentExpression" ||
                  n.type === "UpdateExpression") &&
                ((n.left ?? n.argument) as Any)?.name === "ochko",
            ).length >= 3,
        },
        {
          label: t("30 chiqadi", "30 is printed"),
          check: (r) => printed(r, "30"),
        },
        NO_ERROR,
      ],
    },
  },
  {
    id: 5,
    group: FIRST,
    title: t("Rostmi yoki yolg‘onmi?", "True or false?"),
    minutes: 4,
    intro: t(
      "Kompyuter savolga faqat ikki xil javob beradi: true (rost) yoki false (yolg‘on). Bu keyingi darsdagi “agar”lar uchun kerak.",
      "The computer answers a question in just two ways: true or false. We need this for the “if” in the next lesson.",
    ),
    analogy: t(
      "Chiroq tugmasi: yoniq yoki o‘chiq — o‘rtasi yo‘q.",
      "A light switch: on or off — nothing in between.",
    ),
    theory: [
      t(
        "Taqqoslash belgilari: > katta, < kichik, >= katta yoki teng, === teng.",
        "Comparison signs: > greater, < less, >= greater or equal, === equal.",
      ),
      t(
        "10 > 3 → true. 2 > 5 → false. 7 === 7 → true.",
        "10 > 3 → true. 2 > 5 → false. 7 === 7 → true.",
      ),
    ],
    task: t("Har bir savolga javob bering.", "Answer each question."),
    hint: t(
      "Matematikadagidek o‘ylang: 10 haqiqatan 3 dan kattami?",
      "Think like in maths: is 10 really bigger than 3?",
    ),
    widget: {
      type: "quiz",
      questions: [
        {
          ask: t(
            "console.log(10 > 3) nimani chiqaradi?",
            "What does console.log(10 > 3) print?",
          ),
          options: [t("true", "true"), t("false", "false")],
          answer: 0,
          explain: t(
            "10 haqiqatan 3 dan katta — rost.",
            "10 really is bigger than 3 — true.",
          ),
        },
        {
          ask: t(
            "console.log(2 > 5) nimani chiqaradi?",
            "What does console.log(2 > 5) print?",
          ),
          options: [t("true", "true"), t("false", "false")],
          answer: 1,
          explain: t(
            "2 kichik, 5 katta — yolg‘on.",
            "2 is smaller than 5 — false.",
          ),
        },
        {
          ask: t(
            "console.log(7 === 7) nimani chiqaradi?",
            "What does console.log(7 === 7) print?",
          ),
          options: [t("true", "true"), t("false", "false")],
          answer: 0,
          explain: t(
            "=== “tengmi?” deb so‘raydi. 7 va 7 teng.",
            "=== asks “equal?”. 7 and 7 are equal.",
          ),
        },
        {
          ask: t(
            "let yosh = 12; console.log(yosh >= 18) nimani chiqaradi?",
            "let yosh = 12; what does console.log(yosh >= 18) print?",
          ),
          options: [t("true", "true"), t("false", "false")],
          answer: 1,
          explain: t(
            "12 hali 18 ga yetmagan — yolg‘on.",
            "12 hasn’t reached 18 yet — false.",
          ),
        },
      ],
    },
  },
  {
    id: 6,
    group: NEXT,
    title: t("Agar… aks holda", "If… otherwise"),
    minutes: 5,
    intro: t(
      "Dastur vaziyatga qarab har xil ish qila oladi: “Agar yomg‘ir yog‘sa — soyabon ol”.",
      "A program can act differently depending on the situation: “If it rains — take an umbrella”.",
    ),
    analogy: t(
      "Svetofor: agar yashil bo‘lsa — yur, aks holda — kut.",
      "A traffic light: if it’s green — go, otherwise — wait.",
    ),
    theory: [
      t(
        "if (shart) { ... } — shart true bo‘lsa, ichidagi kod ishlaydi.",
        "if (condition) { ... } — when the condition is true, the code inside runs.",
      ),
      t(
        "else { ... } — “aks holda”: shart false bo‘lsa, shu qism ishlaydi.",
        "else { ... } means “otherwise”: when the condition is false, this part runs.",
      ),
    ],
    task: t(
      "yosh ni 5 ga o‘zgartiring. Endi hech narsa chiqmaydi! else qo‘shib, “Bog‘chaga boradi” deb chiqaradigan qiling.",
      "Change yosh to 5. Now nothing is printed! Add an else that prints “Bog‘chaga boradi”.",
    ),
    hint: t(
      'const yosh = 5;\nif (yosh >= 7) {\n  console.log("Maktabga boradi");\n} else {\n  console.log("Bog‘chaga boradi");\n}',
      'const yosh = 5;\nif (yosh >= 7) {\n  console.log("Maktabga boradi");\n} else {\n  console.log("Bog‘chaga boradi");\n}',
    ),
    widget: {
      type: "js",
      start:
        'const yosh = 12;\n\nif (yosh >= 7) {\n  console.log("Maktabga boradi");\n}\n',
      goals: [
        {
          label: t("yosh = 5", "yosh = 5"),
          check: (r) => initOf(r, "yosh")?.value === 5,
        },
        {
          label: t(
            "else bilan “Bog‘chaga boradi” chiqadi",
            "An else prints “Bog‘chaga boradi”",
          ),
          check: (r) =>
            has(r, "IfStatement", (n) => !!n.alternate) &&
            r.output.some((l) => /bog.?chaga boradi/i.test(l)),
        },
        NO_ERROR,
      ],
    },
  },
  {
    id: 7,
    group: NEXT,
    title: t("Takrorlash", "Repeating"),
    minutes: 5,
    intro: t(
      "Bir ishni 100 marta yozish shart emas. Kompyuterga “shuni 100 marta qil” deyish mumkin.",
      "No need to write something 100 times. You can tell the computer “do this 100 times”.",
    ),
    analogy: t(
      "Jismoniy tarbiya darsi: “10 marta o‘tirib-tur!” — siz sanab borasiz va 10 ga yetganda to‘xtaysiz.",
      "PE class: “10 squats!” — you count along and stop at 10.",
    ),
    theory: [
      t(
        "for (let i = 1; i <= 3; i++) — i 1 dan boshlanadi, 3 dan oshmaguncha davom etadi, har safar 1 ga oshadi.",
        "for (let i = 1; i <= 3; i++) — i starts at 1, keeps going while it’s 3 or less, and goes up by 1 each time.",
      ),
      t(
        "Xotira panelida i ning 1, 2, 3 bo‘lib o‘sishini ko‘rasiz.",
        "In the memory panel you see i grow: 1, 2, 3.",
      ),
    ],
    task: t(
      "Faqat bitta raqamni o‘zgartiring: “Salom!” 3 marta emas, 5 marta chiqsin.",
      "Change just one number so that “Salom!” is printed 5 times instead of 3.",
    ),
    hint: t("i <= 3 ni i <= 5 ga almashtiring.", "Change i <= 3 to i <= 5."),
    widget: {
      type: "js",
      start: 'for (let i = 1; i <= 3; i++) {\n  console.log("Salom!");\n}\n',
      goals: [
        {
          label: t("“Salom!” 5 marta chiqadi", "“Salom!” is printed 5 times"),
          check: (r) =>
            r.output.filter((l) => l === "Salom!").length === 5 &&
            has(r, "ForStatement"),
        },
        NO_ERROR,
      ],
    },
  },
  {
    id: 8,
    group: NEXT,
    title: t("Birinchi funksiyam", "My first function"),
    minutes: 5,
    intro: t(
      "Funksiya — nom berilgan buyruqlar to‘plami. Bir marta yozamiz, keyin nomini aytib xohlagancha ishlatamiz.",
      "A function is a named set of instructions. Write it once, then use it by name as often as you like.",
    ),
    analogy: t(
      "Qo‘shiq: so‘zlarini bir marta yodlaysiz, keyin “qo‘shiq ayt!” deyishsa, istalgancha kuylaysiz.",
      "A song: you learn the words once, then sing it whenever someone says “sing!”.",
    ),
    theory: [
      t(
        "function salom() { ... } — funksiyani yozish. Hali hech narsa bo‘lmaydi.",
        "function salom() { ... } writes the function. Nothing happens yet.",
      ),
      t(
        "salom(); — funksiyani chaqirish: endi ichidagi kod ishlaydi. Qavslar () shart!",
        "salom(); calls it: now the code inside runs. The brackets () are a must!",
      ),
      t(
        "Chaqirilganda o‘ngdagi “Call stack”da yangi quti paydo bo‘ladi, tugagach yo‘qoladi.",
        "When it’s called a new box appears in the “Call stack” on the right, and goes away when it ends.",
      ),
    ],
    task: t(
      "salom(); qatorini yana ikki marta yozing, shunda funksiya 3 marta ishlaydi.",
      "Write the salom(); line twice more so the function runs 3 times.",
    ),
    hint: t("salom();\nsalom();\nsalom();", "salom();\nsalom();\nsalom();"),
    widget: {
      type: "js",
      start:
        'function salom() {\n  console.log("Salom, do‘stim!");\n}\n\nsalom();\n',
      goals: [
        {
          label: t("salom() 3 marta chaqiriladi", "salom() is called 3 times"),
          check: (r) => calls(r, "salom").length >= 3,
        },
        NO_ERROR,
      ],
    },
  },
  {
    id: 9,
    group: NEXT,
    title: t("Funksiyaga ism beramiz", "Giving a function a name to use"),
    minutes: 6,
    intro: t(
      "Funksiyaga har safar boshqa narsa berish mumkin. Masalan, har kimni o‘z ismi bilan salomlashish.",
      "You can hand a function something different each time — for example, greet each person by name.",
    ),
    analogy: t(
      "Tabriknoma: matni bir xil, faqat “Hurmatli ___” qatoriga har safar boshqa ism yoziladi.",
      "A greeting card: the text is the same, only the “Dear ___” line gets a different name each time.",
    ),
    theory: [
      t(
        "function salom(ism) — qavs ichidagi ism — funksiyaga beriladigan narsa (parametr).",
        "function salom(ism) — the ism in the brackets is what the function receives (a parameter).",
      ),
      t(
        'salom("Ali") — chaqirganda qavs ichiga ism yozamiz. Funksiya ichida ism = "Ali" bo‘ladi.',
        'salom("Ali") — when calling, we put a name in the brackets. Inside the function, ism = "Ali".',
      ),
    ],
    task: t(
      "salom funksiyasini yana ikki marta, boshqa ismlar bilan chaqiring. Call stack’da har safar ism qanday o‘zgarishini kuzating.",
      "Call salom twice more with other names. Watch ism change in the call stack each time.",
    ),
    hint: t(
      'salom("Ali");\nsalom("Madina");\nsalom("Sardor");',
      'salom("Ali");\nsalom("Madina");\nsalom("Sardor");',
    ),
    widget: {
      type: "js",
      start:
        'function salom(ism) {\n  console.log("Salom, " + ism + "!");\n}\n\nsalom("Ali");\n',
      goals: [
        {
          label: t(
            "salom 3 marta, 3 xil ism bilan",
            "salom called 3 times with 3 different names",
          ),
          check: (r) =>
            new Set(calls(r, "salom").map((s) => s.detail)).size >= 3,
        },
        NO_ERROR,
      ],
    },
  },
  {
    id: 10,
    group: NEXT,
    title: t("Nimani o‘rgandik?", "What did we learn?"),
    minutes: 4,
    intro: t(
      "Tabriklaymiz! Siz birinchi dasturlaringizni yozdingiz. Keling, bilganlarimizni tekshiramiz.",
      "Congratulations! You’ve written your first programs. Let’s check what we know.",
    ),
    analogy: t(
      "Bu — yakuniy mashq. Keyingi bosqich: “JavaScript asoslari va funksiyalar” laboratoriyasi.",
      "This is the final practice. Next up: the “JavaScript basics and functions” lab.",
    ),
    theory: [
      t(
        "console.log — ekranga chiqarish. let — quti. if / else — tanlash. for — takrorlash. function — nomli buyruqlar.",
        "console.log shows things. let is a box. if / else chooses. for repeats. function is named instructions.",
      ),
      t(
        "Tayyor bo‘lsangiz, “JavaScript asoslari va funksiyalar” laboratoriyasiga o‘ting — u yerda shu mavzular chuqurroq.",
        "When you’re ready, move on to the “JavaScript basics and functions” lab — the same topics, in more depth.",
      ),
    ],
    task: t("Har bir savolga javob bering.", "Answer each question."),
    hint: t(
      "Oldingi darslarni eslang: har biri bitta g‘oyani o‘rgatgan.",
      "Think back to the earlier lessons: each taught one idea.",
    ),
    widget: {
      type: "quiz",
      questions: [
        {
          ask: t(
            "Ekranga yozuv chiqarish uchun nima yoziladi?",
            "What do you write to show text?",
          ),
          options: [
            t('console.log("Salom")', 'console.log("Salom")'),
            t("print Salom", "print Salom"),
            t("show(Salom)", "show(Salom)"),
          ],
          answer: 0,
          explain: t(
            "console.log va matn qo‘shtirnoq ichida.",
            "console.log, with the text in quotes.",
          ),
        },
        {
          ask: t(
            "let ochko = 5; ochko = ochko + 5; — endi ochko nechchi?",
            "let ochko = 5; ochko = ochko + 5; — what is ochko now?",
          ),
          options: [t("10", "10"), t("5", "5"), t("55", "55")],
          answer: 0,
          explain: t("5 ga yana 5 qo‘shildi.", "5 more was added to 5."),
        },
        {
          ask: t(
            "for (let i = 1; i <= 4; i++) — sikl necha marta aylanadi?",
            "for (let i = 1; i <= 4; i++) — how many times does it loop?",
          ),
          options: [t("4", "4"), t("3", "3"), t("5", "5")],
          answer: 0,
          explain: t(
            "i = 1, 2, 3, 4 — to‘rt marta.",
            "i = 1, 2, 3, 4 — four times.",
          ),
        },
        {
          ask: t(
            "function salom() { ... } yozildi. Uni ishga tushirish uchun nima kerak?",
            "function salom() { ... } is written. What runs it?",
          ),
          options: [
            t("salom();", "salom();"),
            t("Hech narsa, o‘zi ishlaydi", "Nothing, it runs by itself"),
            t("function salom;", "function salom;"),
          ],
          answer: 0,
          explain: t(
            "Funksiya faqat chaqirilganda — nomi va () bilan — ishlaydi.",
            "A function only runs when it’s called — its name and ().",
          ),
        },
      ],
    },
  },
];

export const restoreProgress = (raw: unknown) => restoreLessons(raw, LESSONS);
