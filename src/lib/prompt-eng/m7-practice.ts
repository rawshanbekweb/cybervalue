// Module 7 · Practice by field: teaching, coding, cybersecurity (defensive),
// business writing, data analysis and image generation. Each lesson applies
// the earlier techniques to one kind of real work.
import type { PeLesson } from "./types";

const t = (uz: string, en: string) => ({ uz, en });
const G1 = t("Ta’lim va dasturlash", "Teaching and coding");
const G2 = t("Biznes, xavfsizlik va tasvir", "Business, security and images");

export const M7_LESSONS: PeLesson[] = [
  {
    id: 1,
    group: G1,
    title: t(
      "O‘qituvchi uchun: dars va test",
      "For teachers: lessons and tests",
    ),
    minutes: 10,
    intro: t(
      "Model dars rejasi, tushuntirish, mashq va test tuzishda kuchli yordamchi. Kalit — sinf, mavzu, maqsad va formatni aniq berish.",
      "A model is a strong helper for lesson plans, explanations, exercises and tests. The key is giving the grade, topic, goal and format precisely.",
    ),
    analogy: t(
      "Tajribali hamkasbga topshiriq bergandek: “7-sinf, 45 daqiqa, mavzu — kasrlar, oxirida 5 savollik test.”",
      "Like briefing an experienced colleague: “Grade 7, 45 minutes, fractions, a 5-question quiz at the end.”",
    ),
    theory: [
      t(
        "Test uchun: savollar soni, qiyinlik darajasi, to‘g‘ri javob va izoh, noto‘g‘ri variantlar ishonarli bo‘lishi (tipik xatolar asosida).",
        "For a test: number of questions, difficulty, the right answer with an explanation, and believable wrong options (built from typical mistakes).",
      ),
      t(
        "Faktlarni tekshiring: model ba’zan noto‘g‘ri “to‘g‘ri javob” belgilaydi. Testni o‘quvchilarga berishdan oldin o‘zingiz yechib ko‘ring.",
        "Check facts: a model sometimes marks a wrong answer as right. Solve the test yourself before giving it to pupils.",
      ),
    ],
    task: t(
      "O‘qituvchi promptini yaxshilang: rol, vazifa, auditoriya, format, cheklovlar va misol bo‘lsin.",
      "Improve the teacher’s prompt: include a role, task, audience, format, constraints and an example.",
    ),
    hint: t(
      "Namuna: “Sen tajribali matematika o‘qituvchisisan. 6-sinf o‘quvchilari uchun kasrlarni qo‘shish mavzusida 5 ta test savoli tuz. Har savolda 4 variant, to‘g‘ri javob va 1 jumlalik izoh bo‘lsin. Noto‘g‘ri variantlar tipik xatolarga asoslansin. Masalan: 1/2 + 1/3 = ? (A) 2/5 (B) 5/6 … Natija: raqamlangan ro‘yxat.”",
      "Sample: “You are an experienced maths teacher. Write 5 quiz questions on adding fractions for 6th grade pupils. Each has 4 options, the right answer and a 1-sentence explanation. Base the wrong options on typical mistakes. For example: 1/2 + 1/3 = ? (A) 2/5 (B) 5/6 … Output: a numbered list.”",
    ),
    widget: {
      type: "analyze",
      start: "Kasrlar haqida test tuz.",
      need: ["role", "task", "audience", "format", "constraints", "examples"],
      minScore: 6,
    },
  },
  {
    id: 2,
    group: G1,
    title: t(
      "Dasturchi uchun: kod yozish va code review",
      "For developers: writing and reviewing code",
    ),
    minutes: 10,
    intro: t(
      "Kod uchun promptda til va versiya, mavjud kod, kutilgan xatti-harakat, cheklovlar va testlar muhim.",
      "For code, a prompt needs the language and version, the existing code, the expected behaviour, constraints and tests.",
    ),
    analogy: t(
      "Yaxshi tiket: nima buzilgan, qanday takrorlanadi, nima kutilgan — dasturchi darhol ishga tushadi.",
      "A good ticket: what’s broken, how to reproduce it, what’s expected — a developer can start at once.",
    ),
    theory: [
      t(
        "Code review prompti: “Xavfsizlik, xatolar va o‘qilishni tekshir. Har muammo uchun: qator, jiddiylik (yuqori/o‘rta/past), sabab va tuzatish.”",
        "A code review prompt: “Check security, bugs and readability. For each issue: line, severity (high/medium/low), why, and a fix.”",
      ),
      t(
        "Model yozgan kodni doim ishga tushiring va test qiling: u mavjud bo‘lmagan kutubxona yoki funksiyani “eslab qolgan” bo‘lishi mumkin.",
        "Always run and test model-written code: it may “remember” a library or function that doesn’t exist.",
      ),
    ],
    task: t(
      "Har juftlikda yaxshiroq natija bergan promptni tanlang.",
      "In each pair choose the prompt that worked better.",
    ),
    hint: t(
      "Qaysi prompt kontekst va aniq talablar bergan?",
      "Which prompt gave context and precise requirements?",
    ),
    widget: {
      type: "compare",
      rounds: [
        {
          goal: t("Login funksiyasini tekshirish.", "Review a login function."),
          a: {
            prompt: "Bu kod yaxshimi?\n{{kod}}",
            output: "Kod yaxshi ko‘rinadi, lekin izohlar qo‘shsangiz bo‘ladi.",
          },
          b: {
            prompt:
              "Sen senior Node.js dasturchisan. <kod> dagi Express login funksiyasini xavfsizlik, xato va o‘qilish bo‘yicha tekshir. Har muammo uchun: qator, jiddiylik (yuqori/o‘rta/past), sabab va tuzatilgan kod. Eng jiddiylardan boshla.\n<kod>{{kod}}</kod>",
            output:
              "1) 12-qator · yuqori: parol bcrypt o‘rniga oddiy === bilan solishtirilmoqda…\n2) 20-qator · o‘rta: login urinishlari cheklanmagan (rate limit)…\n3) 5-qator · past: o‘zgaruvchi nomi noaniq…",
          },
          better: "b",
          explain: t(
            "B rol, til, tekshirish mezonlari va javob formatini berdi — natijada aniq, ustuvorlikka ega va tuzatish mumkin bo‘lgan ro‘yxat chiqdi.",
            "B gave a role, the stack, review criteria and an output format — the result is precise, prioritised and actionable.",
          ),
        },
      ],
    },
  },
  {
    id: 3,
    group: G1,
    title: t("Ma’lumot tahlili", "Data analysis"),
    minutes: 8,
    intro: t(
      "Jadval va raqamlar bilan ishlashda modelga ma’lumot tuzilmasini, savolni va natija ko‘rinishini aniq bering. Hisob-kitobni esa iloji bo‘lsa kod bajarsin.",
      "With tables and numbers, give the model the data’s structure, the question and the output shape. Let code do the arithmetic where possible.",
    ),
    analogy: t(
      "Tahlilchi raqamlarni boshda emas, Excel’da hisoblaydi — keyin xulosa yozadi.",
      "An analyst computes in a spreadsheet, not in their head — then writes conclusions.",
    ),
    theory: [
      t(
        "Model katta raqamlarni “ko‘z bilan” qo‘shishda adashadi. Yaxshi yo‘l: modeldan hisoblaydigan kod (SQL, Python) yozishni so‘rang yoki code execution vositasidan foydalaning.",
        "Models slip when adding big numbers “by eye”. Better: ask for code (SQL, Python) that computes it, or use a code execution tool.",
      ),
      t(
        "Xulosalarni raqamga bog‘lang: “Har xulosa yoniga uni tasdiqlovchi raqamni yoz.”",
        "Tie conclusions to numbers: “Next to each conclusion, write the figure that supports it.”",
      ),
    ],
    task: t(
      "Har ishni kim bajarishi kerakligini joylang.",
      "Sort who should do each job.",
    ),
    hint: t(
      "Aniq hisob — kodga; ma’no va matn — modelga.",
      "Exact computation goes to code; meaning and wording to the model.",
    ),
    widget: {
      type: "sort",
      buckets: [
        { id: "code", label: t("Kod / vosita", "Code / a tool") },
        { id: "model", label: t("Model", "The model") },
      ],
      items: [
        {
          label: t("10 000 qatorning yig‘indisi", "The sum of 10,000 rows"),
          bucket: "code",
        },
        {
          label: t("Oylik o‘sish foizi", "Month-over-month growth %"),
          bucket: "code",
        },
        { label: t("Median va o‘rtacha", "Median and mean"), bucket: "code" },
        {
          label: t(
            "Natijalardan 3 ta xulosa yozish",
            "Writing 3 takeaways from the results",
          ),
          bucket: "model",
        },
        {
          label: t("Rahbar uchun qisqa izoh", "A short note for a manager"),
          bucket: "model",
        },
        {
          label: t(
            "Tahlil uchun SQL so‘rov qoralamasi",
            "Drafting the SQL query for the analysis",
          ),
          bucket: "model",
        },
      ],
    },
  },
  {
    id: 4,
    group: G2,
    title: t("Biznes yozishmalari", "Business writing"),
    minutes: 8,
    intro: t(
      "Xat, e’lon, taklif — ohang, auditoriya va maqsad hal qiladi. Modelga vaziyatni to‘liq tushuntiring va kerakli ohangni bering.",
      "Emails, announcements, proposals — tone, audience and goal decide everything. Explain the situation fully and set the tone.",
    ),
    analogy: t(
      "Rahbarga va do‘stga bir xil xabarni turlicha yozasiz.",
      "You write the same news differently to your boss and to a friend.",
    ),
    theory: [
      t(
        "Formula: kimga + nima bo‘ldi + nima kerak + ohang + uzunlik. Masalan: “Mijozga, yetkazish 3 kun kechikdi, uzr so‘rab 10% chegirma taklif qil, samimiy va qisqa, 80 so‘z.”",
        "Formula: to whom + what happened + what’s needed + tone + length. E.g. “To a customer, delivery is 3 days late, apologise and offer 10% off, warm and brief, 80 words.”",
      ),
      t(
        "Shaxsiy va maxfiy ma’lumotlarni (mijoz telefoni, shartnoma summasi) ommaviy xizmatlarga yubormang — kompaniya qoidalariga amal qiling.",
        "Don’t paste personal or confidential data (customer phone numbers, contract sums) into public services — follow company policy.",
      ),
    ],
    task: t(
      "Yaxshiroq natija bergan promptni tanlang.",
      "Choose the prompt that worked better.",
    ),
    hint: t(
      "Ohang va vaziyat qayerda berilgan?",
      "Where are the tone and situation given?",
    ),
    widget: {
      type: "compare",
      rounds: [
        {
          goal: t(
            "Mijozga yetkazish kechikkani haqida xat.",
            "An email to a customer about a late delivery.",
          ),
          a: {
            prompt:
              "Mijozga xat yoz: buyurtmasi 3 kun kechikadi. Samimiy uzr so‘ra, sababini qisqa ayt (ombor inventarizatsiyasi), yangi sanani ber (15-dekabr) va keyingi xarid uchun 10% chegirma kodi (SORRY10) taklif qil. Ohang: iliq, rasmiy emas. 80 so‘zdan oshmasin.",
            output:
              "Assalomu alaykum, Dilnoza! Buyurtmangiz biroz kechikayotgani uchun chin dildan uzr so‘raymiz — omborimizda inventarizatsiya o‘tkazilmoqda. Buyurtmangiz 15-dekabrda yetib boradi. Sabringiz uchun rahmat: keyingi xaridingizda SORRY10 kodi bilan 10% chegirma oling!",
          },
          b: {
            prompt: "Kechikish haqida xat yoz.",
            output:
              "Hurmatli mijoz! Ushbu xat orqali Sizga ma’lum qilamizki, texnik sabablarga ko‘ra yetkazib berish muddati o‘zgarishi mumkin. Noqulayliklar uchun uzr so‘raymiz.",
          },
          better: "a",
          explain: t(
            "A vaziyat, sabab, yangi sana, kompensatsiya, ohang va uzunlikni berdi — xat aniq va iliq chiqdi. B dagi xat rasmiy, noaniq va foydasiz.",
            "A gave the situation, cause, new date, compensation, tone and length — the email is clear and warm. B’s is stiff, vague and useless.",
          ),
        },
      ],
    },
  },
  {
    id: 5,
    group: G2,
    title: t(
      "Kiberxavfsizlik: himoyachi uchun promptlar",
      "Cybersecurity: prompts for defenders",
    ),
    minutes: 9,
    intro: t(
      "Himoyachilar modeldan log tahlili, fishing xatni aniqlash, xavfsizlik siyosati qoralamasi va o‘quv materiallari uchun foydalanadi.",
      "Defenders use models for log analysis, spotting phishing, drafting security policies and training material.",
    ),
    analogy: t(
      "Navbatchi tahlilchining yordamchisi: shubhali joylarni ajratib, birinchi xulosani tayyorlaydi — qarorni esa inson qabul qiladi.",
      "A SOC analyst’s assistant: it flags the suspicious parts and drafts a first take — a person makes the call.",
    ),
    theory: [
      t(
        "Log tahlili: logni teg ichida bering, nimani qidirish (muvaffaqiyatsiz kirishlar, g‘alati IP, vaqt) va javob formatini (jadval: vaqt, IP, hodisa, xavf) ayting.",
        "Log analysis: put the log in tags, say what to look for (failed logins, odd IPs, timing) and the output format (table: time, IP, event, risk).",
      ),
      t(
        "Maxfiy loglar, parollar va ichki IP’larni ommaviy modellarga yubormang — tashkilot tasdiqlagan, ma’lumotni saqlamaydigan xizmatdan foydalaning yoki ma’lumotni anonimlashtiring.",
        "Don’t send confidential logs, passwords or internal IPs to public models — use an approved service that doesn’t retain data, or anonymise first.",
      ),
      t(
        "Model xulosasi — gipoteza. Har topilmani asl log bilan tasdiqlang.",
        "A model’s finding is a hypothesis. Confirm every finding against the raw log.",
      ),
    ],
    task: t(
      "Log tahlili promptining qismlarini bosib o‘qing.",
      "Click the parts of the log analysis prompt and read them.",
    ),
    hint: t("Barcha rangli qismlarni bosing.", "Click every highlighted part."),
    widget: {
      type: "anatomy",
      lines: [
        [{ text: "Sen SOC tahlilchisisan.", id: "role" }],
        [{ text: "<log>{{anonimlashtirilgan auth.log}}</log>", id: "log" }],
        [
          {
            text: "Brute-force belgilarini top: bir IP dan 5 daqiqada 10+ muvaffaqiyatsiz kirish.",
            id: "rule",
          },
        ],
        [
          {
            text: "Natija: jadval — IP, urinishlar soni, vaqt oralig‘i, xavf (yuqori/o‘rta/past).",
            id: "format",
          },
        ],
        [
          {
            text: "Faqat logdagi ma’lumotga tayan; ishonch past bo‘lsa, belgilab qo‘y.",
            id: "ground",
          },
        ],
        [{ text: "Oxirida 3 ta himoya tavsiyasi ber.", id: "advice" }],
      ],
      parts: [
        {
          id: "role",
          title: t("Rol", "The role"),
          body: t("Himoyachi nuqtayi nazari.", "A defender’s point of view."),
        },
        {
          id: "log",
          title: t("Anonimlashtirilgan ma’lumot", "Anonymised data"),
          body: t(
            "Maxfiy qiymatlar oldindan almashtirilgan; teg bilan ajratilgan.",
            "Sensitive values replaced beforehand; fenced in tags.",
          ),
        },
        {
          id: "rule",
          title: t("Aniq aniqlash qoidasi", "A precise detection rule"),
          body: t(
            "“Shubhali narsa” emas — o‘lchanadigan mezon.",
            "Not “anything suspicious” — a measurable rule.",
          ),
        },
        {
          id: "format",
          title: t("Jadval formati", "A table format"),
          body: t(
            "Natijani tez ko‘rib chiqish va hisobotga qo‘shish oson.",
            "Quick to review and paste into a report.",
          ),
        },
        {
          id: "ground",
          title: t("Grounding", "Grounding"),
          body: t(
            "Uydirma IP yoki hodisa bo‘lmasligi uchun.",
            "So no invented IPs or events appear.",
          ),
        },
        {
          id: "advice",
          title: t("Amaliy tavsiya", "Practical advice"),
          body: t(
            "Masalan: fail2ban, MFA, kalit bilan kirish.",
            "E.g. fail2ban, MFA, key-based login.",
          ),
        },
      ],
    },
  },
  {
    id: 6,
    group: G2,
    title: t(
      "Tasvir generatsiyasi uchun promptlar",
      "Prompts for image generation",
    ),
    minutes: 8,
    intro: t(
      "Tasvir modellari matnni boshqacha o‘qiydi: ular uchun obyekt, uslub, kompozitsiya, yorug‘lik va rang muhim.",
      "Image models read text differently: they care about the subject, style, composition, lighting and colour.",
    ),
    analogy: t(
      "Fotografga topshiriq: kim/nima, qayerda, qanday yorug‘lik, qaysi burchak, qanday kayfiyat.",
      "Briefing a photographer: who or what, where, what light, which angle, what mood.",
    ),
    theory: [
      t(
        "Tuzilma: obyekt + harakat + muhit + uslub (fotorealistik, akvarel, 3D) + kompozitsiya (yaqin plan, yuqoridan) + yorug‘lik (tong, studiya) + rang palitrasi + format (16:9).",
        "Structure: subject + action + setting + style (photoreal, watercolour, 3D) + composition (close-up, top-down) + lighting (dawn, studio) + palette + aspect ratio (16:9).",
      ),
      t(
        "Haqiqiy odamlar, brendlar va mualliflik huquqi bilan himoyalangan personajlarni so‘ramang; tayyor tasvirlarni ishlatishda litsenziyani tekshiring.",
        "Don’t request real people, brands or copyrighted characters; check licences before using generated images.",
      ),
    ],
    task: t(
      "Har bir bo‘lakni tasvir promptidagi qismiga joylang.",
      "Sort each fragment into its part of an image prompt.",
    ),
    hint: t(
      "Nima tasvirlangan, qanday chizilgan va qanday yoritilgan?",
      "What is shown, how it’s drawn and how it’s lit?",
    ),
    widget: {
      type: "sort",
      buckets: [
        { id: "subject", label: t("Obyekt va muhit", "Subject and setting") },
        {
          id: "style",
          label: t("Uslub va kompozitsiya", "Style and composition"),
        },
        { id: "light", label: t("Yorug‘lik va rang", "Light and colour") },
      ],
      items: [
        {
          label: t(
            "Registon maydonidagi choyxona",
            "A teahouse on a city square",
          ),
          bucket: "subject",
        },
        {
          label: t("Kitob o‘qiyotgan qiz", "A girl reading a book"),
          bucket: "subject",
        },
        {
          label: t("Akvarel uslubida", "In watercolour style"),
          bucket: "style",
        },
        {
          label: t("Yaqin plan, past burchakdan", "Close-up, from a low angle"),
          bucket: "style",
        },
        {
          label: t("Oltin soat, iliq yorug‘lik", "Golden hour, warm light"),
          bucket: "light",
        },
        {
          label: t("Ko‘k va moviy palitra", "A blue and turquoise palette"),
          bucket: "light",
        },
      ],
    },
  },
  {
    id: 7,
    group: G2,
    title: t("7-modul yakuni", "Module 7 wrap-up"),
    minutes: 6,
    intro: t(
      "Har sohada bir xil tamoyillar ishlaydi — faqat tafsilotlar o‘zgaradi.",
      "The same principles work in every field — only the details change.",
    ),
    analogy: t(
      "Yaxshi oshpaz har xil taom pishiradi, lekin pichoq va olov bilan ishlash qoidalari bir xil.",
      "A good cook makes many dishes, but the rules for knife and fire stay the same.",
    ),
    theory: [
      t(
        "Rol, kontekst, aniq vazifa, format, cheklov, misol, grounding va tekshiruv — har sohada.",
        "Role, context, a clear task, format, limits, examples, grounding and checking — in every field.",
      ),
    ],
    task: t("Savollarga javob bering.", "Answer the questions."),
    hint: t("Har dars g‘oyasini eslang.", "Recall each lesson’s idea."),
    widget: {
      type: "quiz",
      questions: [
        {
          ask: t(
            "Model tuzgan testni o‘quvchilarga berishdan oldin?",
            "Before giving a model-made test to pupils?",
          ),
          options: [
            t(
              "O‘zingiz yechib, javoblarni tekshirasiz",
              "Solve it yourself and check the answers",
            ),
            t("Darhol tarqatasiz", "Hand it out at once"),
          ],
          answer: 0,
          explain: t(
            "Model ba’zan noto‘g‘ri javobni “to‘g‘ri” deb belgilaydi.",
            "Models sometimes mark a wrong answer as right.",
          ),
        },
        {
          ask: t(
            "Katta jadval yig‘indisini kim hisoblashi kerak?",
            "Who should total a big table?",
          ),
          options: [
            t("Kod yoki hisoblash vositasi", "Code or a computation tool"),
            t("Model “ko‘z bilan”", "The model “by eye”"),
          ],
          answer: 0,
          explain: t("Aniq hisob — kodga.", "Exact maths goes to code."),
        },
        {
          ask: t(
            "Maxfiy logni tahlil qilishdan oldin?",
            "Before analysing a confidential log?",
          ),
          options: [
            t(
              "Anonimlashtirish yoki tasdiqlangan xizmatdan foydalanish",
              "Anonymise it or use an approved service",
            ),
            t(
              "Istalgan ommaviy chatga yuborish",
              "Paste it into any public chat",
            ),
          ],
          answer: 0,
          explain: t(
            "Ma’lumot himoyasi — birinchi o‘rinda.",
            "Data protection comes first.",
          ),
        },
        {
          ask: t(
            "Tasvir promptida “oltin soat” nimaga tegishli?",
            "In an image prompt, “golden hour” describes?",
          ),
          options: [
            t("Yorug‘lik", "Lighting"),
            t("Obyekt", "The subject"),
            t("Fayl formati", "The file format"),
          ],
          answer: 0,
          explain: t(
            "Quyosh botishidan oldingi iliq yorug‘lik.",
            "The warm light before sunset.",
          ),
        },
      ],
    },
  },
];
