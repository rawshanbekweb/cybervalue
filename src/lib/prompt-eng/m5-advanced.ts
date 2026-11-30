// Module 5 · Advanced techniques: long context, retrieval (RAG), structured
// output, tool use and agents, and prompt caching for cost and speed.
import type { PeLesson } from "./types";

const t = (uz: string, en: string) => ({ uz, en });
const G1 = t("Katta ma’lumot bilan ishlash", "Working with lots of data");
const G2 = t("Model + dastur", "Model + code");

export const M5_LESSONS: PeLesson[] = [
  {
    id: 1,
    group: G1,
    title: t(
      "Uzun kontekst: hujjat qayerda turadi",
      "Long context: where the document goes",
    ),
    minutes: 8,
    intro: t(
      "Zamonaviy modellar yuzlab sahifani bir promptda o‘qiy oladi. Lekin tartib muhim: uzun ma’lumot yuqorida, savol esa oxirida.",
      "Modern models can read hundreds of pages in one prompt. But order matters: long data at the top, the question at the end.",
    ),
    analogy: t(
      "Imtihonda avval matnni o‘qiysiz, keyin savolga qaraysiz — savol esingizda yangi turadi.",
      "In an exam you read the passage, then the question — the question stays fresh in mind.",
    ),
    theory: [
      t(
        "Uzun hujjatlarni promptning boshiga, ko‘rsatma va savolni oxiriga qo‘ying. Bu ko‘p modellarda sifatni sezilarli oshiradi.",
        "Put long documents at the start of the prompt and the instructions and question at the end. With many models this noticeably improves quality.",
      ),
      t(
        "Har hujjatni teglarga o‘rang va metama’lumot qo‘shing: <hujjat><manba>…</manba><sana>…</sana><matn>…</matn></hujjat>.",
        "Wrap each document in tags with metadata: <document><source>…</source><date>…</date><content>…</content></document>.",
      ),
      t(
        "Kontekst oynasi cheksiz emas va har token pul turadi. Keraksiz qismlarni olib tashlang — faqat tegishli ma’lumot qolsin.",
        "The context window isn’t endless and every token costs money. Cut what’s irrelevant — keep only what matters.",
      ),
    ],
    task: t(
      "Qaysi prompt tuzilishi uzun hujjat uchun yaxshiroq?",
      "Which prompt layout works better for a long document?",
    ),
    hint: t("Savol qayerda turibdi?", "Where is the question?"),
    widget: {
      type: "compare",
      rounds: [
        {
          goal: t(
            "80 sahifali shartnomadan bekor qilish shartlarini topish.",
            "Find the termination terms in an 80-page contract.",
          ),
          a: {
            prompt:
              "Shartnomani bekor qilish shartlarini ro‘yxat qilib ber.\n\n{{80 sahifa shartnoma matni}}",
            output:
              "Shartnomada to‘lov tartibi, tomonlarning majburiyatlari va … (javob umumiy mazmunga og‘ib ketdi, bekor qilish shartlarining yarmi tushib qoldi)",
          },
          b: {
            prompt:
              "<shartnoma>\n{{80 sahifa shartnoma matni}}\n</shartnoma>\n\nYuqoridagi shartnomadan bekor qilish bilan bog‘liq barcha shartlarni top. Har birini band raqami bilan ro‘yxat qilib ber.",
            output:
              "1) 11.2-band: 30 kun oldin yozma ogohlantirish…\n2) 11.4-band: to‘lov 60 kun kechiksa…\n3) 14.1-band: fors-major 90 kundan oshsa…",
          },
          better: "b",
          explain: t(
            "B da hujjat tegga o‘ralgan va yuqorida, savol esa oxirida aniq turibdi. Model savolni “yangi” eslab, hujjatdan aniq bandlarni topdi.",
            "In B the document is tagged and on top, and the question sits clearly at the end. The model kept the question fresh and found the exact clauses.",
          ),
        },
      ],
    },
  },
  {
    id: 2,
    group: G1,
    title: t(
      "RAG: kerakli bo‘lakni topib, promptga qo‘shish",
      "RAG: retrieve the right chunk, add it to the prompt",
    ),
    minutes: 10,
    intro: t(
      "Kompaniyaning minglab hujjati bir promptga sig‘maydi. RAG (Retrieval-Augmented Generation) avval savolga mos bo‘laklarni qidiradi, keyin faqat ularni modelga beradi.",
      "A company’s thousands of documents won’t fit in one prompt. RAG (Retrieval-Augmented Generation) first searches for chunks that match the question, then gives only those to the model.",
    ),
    analogy: t(
      "Kutubxonachi butun kutubxonani emas, savolingizga mos 3 ta kitobni olib keladi.",
      "A librarian doesn’t bring the whole library — just the 3 books that fit your question.",
    ),
    theory: [
      t(
        "Bosqichlar: hujjatlar bo‘laklarga bo‘linadi → har bo‘lak vektorga (embedding) aylantiriladi → savol ham vektorga → eng yaqin bo‘laklar topiladi → ular promptga qo‘shiladi → model javob beradi.",
        "Steps: documents are split into chunks → each chunk becomes a vector (embedding) → so does the question → the closest chunks are found → they go into the prompt → the model answers.",
      ),
      t(
        "RAG prompti: “Faqat <manbalar> ichidagi ma’lumotdan foydalan, har fikr yoniga [manba] ni yoz, javob bo‘lmasa ayt.” — 4-moduldagi grounding shu yerda ishlaydi.",
        "A RAG prompt: “Use only what’s inside <sources>, cite [source] for each claim, say if the answer isn’t there.” — module 4’s grounding at work.",
      ),
      t(
        "Sifat ko‘pincha qidiruvga bog‘liq: noto‘g‘ri bo‘lak topilsa, eng yaxshi prompt ham yordam bermaydi.",
        "Quality often depends on retrieval: if the wrong chunk is found, even the best prompt can’t help.",
      ),
    ],
    task: t(
      "RAG jarayonini qadamma-qadam ko‘ring.",
      "Step through the RAG pipeline.",
    ),
    hint: t("Barcha qadamlarni o‘ting.", "Go through every step."),
    widget: {
      type: "sequence",
      actors: [
        { id: "user", label: t("Foydalanuvchi", "User"), icon: "user" },
        { id: "app", label: t("Ilova", "App"), icon: "laptop" },
        { id: "db", label: t("Vektor baza", "Vector DB"), icon: "server" },
        { id: "llm", label: t("Model", "Model"), icon: "terminal" },
      ],
      steps: [
        {
          from: "user",
          to: "app",
          label: "question",
          detail: t(
            "“Ta’tilni qanday rasmiylashtiraman?”",
            "“How do I apply for leave?”",
          ),
        },
        {
          from: "app",
          to: "db",
          label: "search(embed(q), k=3)",
          detail: t(
            "Savol embedding’ga aylantiriladi va eng yaqin bo‘laklar so‘raladi.",
            "The question becomes an embedding; the closest chunks are requested.",
          ),
        },
        {
          from: "db",
          to: "app",
          label: "[4.2, 4.3, template]",
          detail: t(
            "Kadrlar qoidalari 4.2, 4.3 va ariza namunasi.",
            "HR rules 4.2, 4.3 and the request template.",
          ),
          tone: "ok",
        },
        {
          from: "app",
          to: "llm",
          label: "prompt + chunks + q",
          detail: t(
            "“Faqat <manbalar> dan foydalan, [manba] ko‘rsat, bo‘lmasa ayt.”",
            "“Use only <sources>, cite [source], say if it’s not there.”",
          ),
        },
        {
          from: "llm",
          to: "app",
          label: "answer [4.2][4.3]",
          detail: t(
            "“HR tizimida ariza to‘ldiring [4.2], 14 kun oldin [4.3].”",
            "“Fill in the request in the HR system [4.2], 14 days ahead [4.3].”",
          ),
          tone: "ok",
        },
        {
          from: "app",
          to: "user",
          label: "answer + links",
          detail: t(
            "Foydalanuvchi manbani ochib tekshira oladi.",
            "The user can open the source and check.",
          ),
        },
      ],
    },
  },
  {
    id: 3,
    group: G1,
    title: t("RAG yoki uzun kontekst?", "RAG or long context?"),
    minutes: 6,
    intro: t(
      "Ikkalasi ham modelga ma’lumot berish usuli. Qachon qaysi biri mos kelishini ajrating.",
      "Both feed the model data. Learn when each one fits.",
    ),
    analogy: t(
      "Bitta kitobni to‘liq o‘qish mumkin; butun kutubxonani esa katalog orqali qidirasiz.",
      "You can read one book cover to cover; a whole library you search through the catalogue.",
    ),
    theory: [
      t(
        "Uzun kontekst: hujjatlar kam, kontekstga sig‘adi, butun matnni bog‘lab tushunish kerak (masalan, bitta shartnomani tahlil qilish).",
        "Long context: few documents that fit, and the whole text must be understood together (e.g. analysing one contract).",
      ),
      t(
        "RAG: hujjatlar juda ko‘p yoki tez-tez yangilanadi, javob odatda bir necha bo‘lakda (masalan, kompaniya bilimlar bazasi bo‘yicha chat-bot).",
        "RAG: too many documents or frequent updates, and the answer usually sits in a few chunks (e.g. a chatbot over a company knowledge base).",
      ),
    ],
    task: t(
      "Har bir vaziyatni mos usulga joylang.",
      "Sort each situation into the right approach.",
    ),
    hint: t(
      "Ma’lumot hajmi va yangilanish tezligiga qarang.",
      "Look at how much data there is and how often it changes.",
    ),
    widget: {
      type: "sort",
      buckets: [
        { id: "long", label: t("Uzun kontekst", "Long context") },
        { id: "rag", label: t("RAG", "RAG") },
      ],
      items: [
        {
          label: t(
            "Bitta 40 sahifali hisobotni xulosalash",
            "Summarise one 40-page report",
          ),
          bucket: "long",
        },
        {
          label: t(
            "Ikki shartnoma versiyasini solishtirish",
            "Compare two versions of a contract",
          ),
          bucket: "long",
        },
        {
          label: t("Bitta kitob bo‘yicha savol-javob", "Q&A about one book"),
          bucket: "long",
        },
        {
          label: t(
            "10 000 ta yordam maqolasi bo‘yicha bot",
            "A bot over 10,000 help articles",
          ),
          bucket: "rag",
        },
        {
          label: t(
            "Har kuni yangilanadigan narxlar bazasi",
            "A price list updated daily",
          ),
          bucket: "rag",
        },
        {
          label: t(
            "Universitetning barcha qoidalari arxivi",
            "A university’s whole rules archive",
          ),
          bucket: "rag",
        },
      ],
    },
  },
  {
    id: 4,
    group: G2,
    title: t(
      "Structured output: dastur o‘qiydigan javob",
      "Structured output: answers code can read",
    ),
    minutes: 9,
    intro: t(
      "Model natijasini dastur ishlatsa, javob qat’iy formatda bo‘lishi kerak: JSON sxemasi, aniq maydonlar va turlar.",
      "When code consumes the output, the answer must have a strict shape: a JSON schema, exact fields and types.",
    ),
    analogy: t(
      "Bankdagi blanka: har katakka nima yozilishi oldindan belgilangan — erkin insho emas.",
      "A bank form: what goes in each box is fixed in advance — not a free essay.",
    ),
    theory: [
      t(
        "Sxemani to‘liq bering: maydon nomlari, turlari, ruxsat etilgan qiymatlar (enum) va majburiy maydonlar. Bitta namunani ham qo‘shing.",
        "Give the full schema: field names, types, allowed values (enums) and required fields. Add one sample too.",
      ),
      t(
        "Ko‘p API’larda “structured output” yoki “JSON mode” rejimi bor — model sxemadan chetga chiqa olmaydi. Bu prompt ichidagi so‘rovdan ishonchliroq.",
        "Many APIs offer a “structured output” or “JSON mode” — the model can’t leave the schema. That’s more reliable than asking in the prompt.",
      ),
      t(
        "Baribir tekshiring: JSON’ni dasturda validatsiya qiling (masalan, zod yoki JSON Schema bilan) va xato bo‘lsa qayta so‘rang.",
        "Still validate: check the JSON in code (e.g. with zod or JSON Schema) and retry on errors.",
      ),
    ],
    task: t(
      "Structured output promptining qismlarini bosib o‘qing.",
      "Click the parts of the structured output prompt and read them.",
    ),
    hint: t("Barcha rangli qismlarni bosing.", "Click every highlighted part."),
    widget: {
      type: "anatomy",
      lines: [
        [{ text: "Quyidagi rezyumedan ma’lumot ajrat.", id: "task" }],
        [{ text: "<rezyume>{{matn}}</rezyume>", id: "data" }],
        [{ text: "Faqat JSON qaytar, boshqa matn yozma:", id: "only" }],
        [{ text: '{ "ism": string, "tajriba_yil": number,', id: "schema" }],
        [{ text: '  "daraja": "junior" | "middle" | "senior",', id: "enum" }],
        [{ text: '  "konikmalar": string[] }', id: "array" }],
        [{ text: "Ma’lumot topilmasa, qiymat null bo‘lsin.", id: "null" }],
      ],
      parts: [
        {
          id: "task",
          title: t("Vazifa", "The task"),
          body: t("Ajratib olish — extraction.", "Extraction."),
        },
        {
          id: "data",
          title: t("Kirish ma’lumoti", "The input"),
          body: t(
            "Teg ichida — ko‘rsatmadan ajratilgan.",
            "Tagged — kept apart from the instructions.",
          ),
        },
        {
          id: "only",
          title: t("Faqat JSON", "JSON only"),
          body: t(
            "“Mana natija:” kabi ortiqcha matn dasturni buzadi.",
            "Extra text like “Here is the result:” breaks the parser.",
          ),
        },
        {
          id: "schema",
          title: t("Maydon va turlar", "Fields and types"),
          body: t(
            "Raqam — number, matn — string. Dastur aynan shuni kutadi.",
            "Numbers as number, text as string. Exactly what the code expects.",
          ),
        },
        {
          id: "enum",
          title: t("Ruxsat etilgan qiymatlar (enum)", "Allowed values (enum)"),
          body: t(
            "Model “o‘rta daraja” deb o‘ylab topa olmaydi — faqat uch variant.",
            "The model can’t invent “mid-level” — only three options.",
          ),
        },
        {
          id: "array",
          title: t("Ro‘yxat (massiv)", "A list (array)"),
          body: t(
            "Ko‘nikmalar alohida elementlar sifatida.",
            "Skills as separate items.",
          ),
        },
        {
          id: "null",
          title: t("Yo‘q ma’lumot qoidasi", "The missing-data rule"),
          body: t(
            "Uydirma o‘rniga null — 4-moduldagi “bilmasang ayt”ning JSON varianti.",
            "null instead of an invention — the JSON form of module 4’s “say if you don’t know”.",
          ),
        },
      ],
    },
  },
  {
    id: 5,
    group: G2,
    title: t(
      "Tool use: model funksiya chaqiradi",
      "Tool use: the model calls functions",
    ),
    minutes: 10,
    intro: t(
      "Model internetga chiqmaydi va hisob-kitobda adashadi. Tool use’da siz unga vositalar (funksiyalar) tavsifini berasiz; model qaysi vositani qanday argument bilan chaqirishni aytadi, dasturingiz esa uni bajaradi.",
      "A model can’t browse and slips on arithmetic. With tool use you describe tools (functions); the model says which to call with which arguments, and your code runs it.",
    ),
    analogy: t(
      "Rahbar “ombordan qoldiqni tekshirib ber” deydi — u o‘zi omborga bormaydi, yordamchi boradi va natijani olib keladi.",
      "A manager says “check the stock in the warehouse” — they don’t go themselves; an assistant does and reports back.",
    ),
    theory: [
      t(
        "Vosita tavsifi: nom, nima qilishi (aniq!), parametrlar va ularning turlari. Model qaysi vositani tanlashni aynan shu tavsifdan biladi — tavsif ham prompt.",
        "A tool description: name, what it does (precisely!), parameters and their types. The model picks tools from this text — the description is a prompt too.",
      ),
      t(
        "Sikl: model → “get_weather(city=Toshkent)” → dastur bajaradi → natija modelga qaytadi → model yakuniy javob yozadi.",
        "The loop: model → “get_weather(city=Tashkent)” → your code runs it → the result goes back → the model writes the final answer.",
      ),
      t(
        "Xavfsizlik: o‘chirish, to‘lov, xat yuborish kabi vositalar uchun inson tasdig‘ini qo‘ying. Model chaqiruvini doim tekshiring.",
        "Safety: put human approval on tools that delete, pay or send email. Always validate the model’s call.",
      ),
    ],
    task: t(
      "Tool use siklini qadamma-qadam ko‘ring.",
      "Step through the tool use loop.",
    ),
    hint: t("Barcha qadamlarni o‘ting.", "Go through every step."),
    widget: {
      type: "sequence",
      actors: [
        { id: "user", label: t("Foydalanuvchi", "User"), icon: "user" },
        { id: "app", label: t("Ilova", "App"), icon: "laptop" },
        { id: "llm", label: t("Model", "Model"), icon: "terminal" },
        { id: "api", label: t("Ob-havo API", "Weather API"), icon: "globe" },
      ],
      steps: [
        {
          from: "user",
          to: "app",
          label: "umbrella?",
          detail: t("Oddiy savol.", "A plain question."),
        },
        {
          from: "app",
          to: "llm",
          label: "q + tools[]",
          detail: t(
            "get_forecast(city: string, date: string) — “berilgan shahar va sana uchun ob-havo prognozi”.",
            "get_forecast(city: string, date: string) — “the weather forecast for a city and date”.",
          ),
        },
        {
          from: "llm",
          to: "app",
          label: "get_forecast(…)",
          detail: t(
            '{"city":"Samarqand","date":"ertaga"} — model o‘zi javob uydirmadi, vosita so‘radi.',
            '{"city":"Samarkand","date":"tomorrow"} — the model asked for a tool instead of guessing.',
          ),
        },
        {
          from: "app",
          to: "api",
          label: "GET /forecast",
          detail: t(
            "Argumentlar tekshiriladi, keyin so‘rov yuboriladi.",
            "Arguments are validated, then the request is sent.",
          ),
          tone: "ok",
        },
        {
          from: "api",
          to: "app",
          label: "{rain: 70%}",
          detail: t("Haqiqiy ma’lumot.", "Real data."),
        },
        {
          from: "app",
          to: "llm",
          label: "tool_result",
          detail: t(
            "Natija modelga qaytariladi.",
            "The result goes back to the model.",
          ),
        },
        {
          from: "llm",
          to: "user",
          label: "answer",
          detail: t(
            "Javob haqiqiy ma’lumotga asoslangan.",
            "The answer rests on real data.",
          ),
          tone: "ok",
        },
      ],
    },
  },
  {
    id: 6,
    group: G2,
    title: t("Yaxshi vosita tavsifi", "A good tool description"),
    minutes: 7,
    intro: t(
      "Model vositani noto‘g‘ri tanlasa yoki noto‘g‘ri argument bersa, ko‘pincha sabab — noaniq tavsif.",
      "When a model picks the wrong tool or the wrong arguments, the cause is usually a vague description.",
    ),
    analogy: t(
      "Asbob qutisidagi yorliqlar: “narsa” emas, “10 mm kalit”.",
      "Labels in a toolbox: not “thing” but “10 mm spanner”.",
    ),
    theory: [
      t(
        "Tavsifda: nima qiladi, qachon ishlatiladi, qachon ishlatilmaydi, parametr formatlari (sana: YYYY-MM-DD), natija nima qaytaradi.",
        "In the description: what it does, when to use it, when not to, parameter formats (date: YYYY-MM-DD) and what it returns.",
      ),
    ],
    task: t(
      "Har juftlikda yaxshiroq vosita tavsifini tanlang.",
      "In each pair choose the better tool description.",
    ),
    hint: t(
      "Qaysi biri modelga ko‘proq aniqlik beradi?",
      "Which gives the model more precision?",
    ),
    widget: {
      type: "compare",
      rounds: [
        {
          goal: t(
            "Model mijoz buyurtmasining holatini topishi kerak.",
            "The model should look up a customer order’s status.",
          ),
          a: {
            prompt: "name: order\ndescription: buyurtma\nparams: id",
            output:
              "Model “order” ni yangi buyurtma yaratish uchun chaqirdi va id o‘rniga mijoz ismini berdi.",
          },
          b: {
            prompt:
              "name: get_order_status\ndescription: Buyurtma holatini qaytaradi (yo‘lda / yetkazildi / bekor). Faqat mavjud buyurtma uchun; yangi buyurtma yaratmaydi.\nparams: order_id (string, masalan “A-10293”)",
            output:
              'get_order_status({"order_id":"A-10293"}) → “yo‘lda, ertaga yetadi”.',
          },
          better: "b",
          explain: t(
            "B nomi, vazifasi, chegarasi va parametr formati bilan aniq — model to‘g‘ri chaqirdi.",
            "B is precise about name, job, limits and parameter format — the model called it correctly.",
          ),
        },
      ],
    },
  },
  {
    id: 7,
    group: G2,
    title: t(
      "Agentlar: rejalashtirish va harakat sikli",
      "Agents: the plan-and-act loop",
    ),
    minutes: 9,
    intro: t(
      "Agent — vositalarni ketma-ket ishlatib, maqsadga o‘zi yetadigan model: reja tuzadi, harakat qiladi, natijani kuzatadi va keyingi qadamni tanlaydi.",
      "An agent is a model that reaches a goal by itself using tools in turn: it plans, acts, observes the result and picks the next step.",
    ),
    analogy: t(
      "Stajyorga “hisobot tayyorla” desangiz, u ma’lumot yig‘adi, jadval qiladi, tekshiradi — har qadamda nima qilishni o‘zi hal qiladi.",
      "Tell an intern “prepare the report” and they gather data, build tables, check — deciding each step themselves.",
    ),
    theory: [
      t(
        "Agent prompti: aniq maqsad, mavjud vositalar, to‘xtash sharti (“qachon tugadi?”), cheklovlar (qaysi amallar taqiqlangan) va inson tasdig‘i talab qilinadigan joylar.",
        "An agent prompt: a clear goal, the available tools, a stop condition (“when is it done?”), limits (forbidden actions) and where human approval is needed.",
      ),
      t(
        "Xavflar: cheksiz sikl, qimmat chaqiruvlar, noto‘g‘ri amal. Qadamlar sonini cheklang va muhim amallarni tasdiqlashni talab qiling.",
        "Risks: endless loops, expensive calls, wrong actions. Cap the number of steps and require approval for important actions.",
      ),
      t(
        "Oddiy vazifaga agent kerak emas: ko‘pincha bitta prompt yoki qat’iy zanjir arzonroq va ishonchliroq.",
        "Simple tasks don’t need an agent: one prompt or a fixed chain is often cheaper and more reliable.",
      ),
    ],
    task: t("Savollarga javob bering.", "Answer the questions."),
    hint: t(
      "Agentning xavfsizlik qoidalarini eslang.",
      "Recall the agent safety rules.",
    ),
    widget: {
      type: "quiz",
      questions: [
        {
          ask: t(
            "Agent promptida nima albatta bo‘lishi kerak?",
            "What must an agent prompt include?",
          ),
          options: [
            t("To‘xtash sharti va cheklovlar", "A stop condition and limits"),
            t("Faqat rol", "Just a role"),
            t("Iloji boricha ko‘p emoji", "As many emoji as possible"),
          ],
          answer: 0,
          explain: t(
            "Aks holda agent qachon tugatishni bilmaydi va xavfli amal qilishi mumkin.",
            "Otherwise the agent doesn’t know when to stop and may act dangerously.",
          ),
        },
        {
          ask: t(
            "Agent mijozlarga ommaviy xat yubormoqchi. To‘g‘ri yo‘l?",
            "The agent wants to email all customers. The right approach?",
          ),
          options: [
            t(
              "Yuborishdan oldin inson tasdig‘i",
              "Human approval before sending",
            ),
            t("Darhol yuborish", "Send right away"),
            t("Xatni tasodifiy odamlarga yuborish", "Send it to random people"),
          ],
          answer: 0,
          explain: t(
            "Qaytarib bo‘lmaydigan amallar — tasdiq bilan.",
            "Irreversible actions need approval.",
          ),
        },
        {
          ask: t(
            "“Matnni ingliz tiliga tarjima qil” vazifasiga agent kerakmi?",
            "Does “translate this text into English” need an agent?",
          ),
          options: [
            t("Yo‘q — bitta prompt yetadi", "No — one prompt is enough"),
            t("Ha, doim", "Yes, always"),
          ],
          answer: 0,
          explain: t(
            "Agent — murakkab, ko‘p qadamli ish uchun.",
            "Agents are for complex, multi-step work.",
          ),
        },
        {
          ask: t(
            "Cheksiz siklga qarshi himoya?",
            "A guard against endless loops?",
          ),
          options: [
            t("Qadamlar sonini cheklash", "Capping the number of steps"),
            t("Temperature’ni oshirish", "Raising the temperature"),
            t("Vositalarni ko‘paytirish", "Adding more tools"),
          ],
          answer: 0,
          explain: t(
            "Masalan, “ko‘pi bilan 10 qadam”.",
            "For example, “at most 10 steps”.",
          ),
        },
      ],
    },
  },
  {
    id: 8,
    group: G2,
    title: t("5-modul yakuni", "Module 5 wrap-up"),
    minutes: 6,
    intro: t(
      "Uzun kontekst, RAG, structured output, tool use va agentlar — zamonaviy LLM ilovalarining asosi.",
      "Long context, RAG, structured output, tool use and agents — the backbone of modern LLM apps.",
    ),
    analogy: t(
      "Endi siz modelni nafaqat “so‘raysiz”, balki uni tizimga ulaysiz.",
      "Now you don’t just ask a model — you wire it into a system.",
    ),
    theory: [
      t(
        "Har texnika bir muammoni yechadi: ko‘p ma’lumot — RAG; dastur uchun javob — structured output; haqiqiy dunyo — tool use; ko‘p qadamli maqsad — agent.",
        "Each technique solves one problem: lots of data — RAG; answers for code — structured output; the real world — tool use; multi-step goals — agents.",
      ),
    ],
    task: t("Savollarga javob bering.", "Answer the questions."),
    hint: t("Har dars g‘oyasini eslang.", "Recall each lesson’s idea."),
    widget: {
      type: "quiz",
      questions: [
        {
          ask: t(
            "Uzun hujjat bilan savol qayerga qo‘yiladi?",
            "With a long document, where does the question go?",
          ),
          options: [
            t("Oxiriga, hujjatdan keyin", "At the end, after the document"),
            t("Boshiga", "At the start"),
            t("Hujjat o‘rtasiga", "In the middle of the document"),
          ],
          answer: 0,
          explain: t(
            "Savol “yangi” eslab qolinadi.",
            "The question stays fresh.",
          ),
        },
        {
          ask: t("RAG’da birinchi bosqich?", "The first stage of RAG?"),
          options: [
            t(
              "Savolga mos bo‘laklarni qidirish",
              "Retrieving chunks that match the question",
            ),
            t("Modelni qayta o‘qitish", "Retraining the model"),
            t("Javobni tarjima qilish", "Translating the answer"),
          ],
          answer: 0,
          explain: t("Retrieval — “R”.", "Retrieval is the “R”."),
        },
        {
          ask: t(
            "JSON javobning eng ishonchli yo‘li?",
            "The most reliable way to get JSON?",
          ),
          options: [
            t(
              "API’ning structured output rejimi + validatsiya",
              "The API’s structured output mode + validation",
            ),
            t("“Iltimos JSON yoz” deb so‘rash", "Asking “please write JSON”"),
            t("Temperature’ni oshirish", "Raising the temperature"),
          ],
          answer: 0,
          explain: t(
            "Rejim sxemani majburlaydi, validatsiya esa tekshiradi.",
            "The mode enforces the schema; validation checks it.",
          ),
        },
        {
          ask: t(
            "Tool use’da vositani kim bajaradi?",
            "In tool use, who runs the tool?",
          ),
          options: [
            t("Sizning dasturingiz", "Your code"),
            t("Modelning o‘zi", "The model itself"),
            t("Foydalanuvchi", "The user"),
          ],
          answer: 0,
          explain: t(
            "Model faqat chaqiruvni so‘raydi; bajarish va tekshirish — dasturda.",
            "The model only requests the call; running and checking it is your code’s job.",
          ),
        },
      ],
    },
  },
];
