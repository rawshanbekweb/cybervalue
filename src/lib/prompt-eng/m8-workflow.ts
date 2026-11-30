// Module 8 · The professional workflow: templates and a prompt library,
// versioning and A/B tests, cost and latency (tokens, caching, model choice),
// and ethics and responsibility.
import type { PeLesson } from "./types";

const t = (uz: string, en: string) => ({ uz, en });
const G1 = t("Promptlarni boshqarish", "Managing prompts");
const G2 = t("Narx, tezlik va mas’uliyat", "Cost, speed and responsibility");

export const M8_LESSONS: PeLesson[] = [
  {
    id: 1,
    group: G1,
    title: t("Shablonlar va o‘zgaruvchilar", "Templates and variables"),
    minutes: 8,
    intro: t(
      "Yaxshi ishlagan promptni har safar qaytadan yozmang. Uni o‘zgaruvchili shablonga aylantiring: {{mavzu}}, {{sinf}}, {{uzunlik}}.",
      "Don’t rewrite a prompt that works. Turn it into a template with variables: {{topic}}, {{grade}}, {{length}}.",
    ),
    analogy: t(
      "Blanka: matn bir xil, faqat ism va sana o‘zgaradi.",
      "A form letter: the text stays, only the name and date change.",
    ),
    theory: [
      t(
        "Shablonda doimiy qism (rol, qoidalar, format) va o‘zgaruvchi qism (kirish ma’lumoti) aniq ajratilgan bo‘ladi. Dasturda o‘zgaruvchilar avtomatik to‘ldiriladi.",
        "A template separates the fixed part (role, rules, format) from the variable part (the input). In code the variables are filled automatically.",
      ),
      t(
        "Jamoa kutubxonasi: har shablonga nom, maqsad, muallif, versiya, sinov natijasi va misol natija yozib qo‘yiladi. Ushbu kursdagi “Prompt kutubxonasi” shunday tuzilgan.",
        "A team library: each template records a name, purpose, owner, version, eval score and a sample output. This course’s “Prompt library” is built that way.",
      ),
    ],
    task: t(
      "Shablonning qismlarini bosib o‘qing.",
      "Click the parts of the template and read them.",
    ),
    hint: t("Barcha rangli qismlarni bosing.", "Click every highlighted part."),
    widget: {
      type: "anatomy",
      lines: [
        [
          {
            text: "# nom: dars-tushuntirish · v3 · egasi: metodika bo‘limi",
            id: "meta",
          },
        ],
        [{ text: "Sen tajribali {{fan}} o‘qituvchisisan.", id: "role" }],
        [
          {
            text: "{{sinf}}-sinf o‘quvchilariga “{{mavzu}}” mavzusini tushuntir.",
            id: "vars",
          },
        ],
        [
          {
            text: "Tuzilma: hayotiy misol → qoida → 3 mashq → javoblar.",
            id: "fixed",
          },
        ],
        [{ text: "{{uzunlik}} so‘zdan oshmasin.", id: "limit" }],
      ],
      parts: [
        {
          id: "meta",
          title: t("Metama’lumot", "Metadata"),
          body: t(
            "Nom, versiya va mas’ul — kutubxonada topish va yangilash uchun.",
            "Name, version and owner — to find and update it in the library.",
          ),
        },
        {
          id: "role",
          title: t("O‘zgaruvchili rol", "A role with a variable"),
          body: t(
            "Bitta shablon har fan uchun ishlaydi.",
            "One template works for every subject.",
          ),
        },
        {
          id: "vars",
          title: t("Kirish o‘zgaruvchilari", "Input variables"),
          body: t(
            "Dastur yoki o‘qituvchi to‘ldiradi.",
            "Filled by code or by the teacher.",
          ),
        },
        {
          id: "fixed",
          title: t("Doimiy tuzilma", "The fixed structure"),
          body: t(
            "Sinovdan o‘tgan, o‘zgarmaydigan qism — sifat barqarorligi shu yerda.",
            "The tested, unchanging part — where consistent quality comes from.",
          ),
        },
        {
          id: "limit",
          title: t("Sozlanadigan cheklov", "An adjustable limit"),
          body: t(
            "Uzunlik vaziyatga qarab beriladi.",
            "Length is set per situation.",
          ),
        },
      ],
    },
  },
  {
    id: 2,
    group: G1,
    title: t("Versiyalash va A/B sinov", "Versioning and A/B tests"),
    minutes: 9,
    intro: t(
      "Prompt — bu kod. U ham versiyalanadi, ko‘rib chiqiladi va o‘zgarishlar o‘lchanadi.",
      "A prompt is code. It gets versioned, reviewed and its changes measured.",
    ),
    analogy: t(
      "Do‘kon ikki xil vitrinani bir hafta sinab, qaysi biri ko‘proq sotganini ko‘radi.",
      "A shop tries two window displays for a week and sees which one sells more.",
    ),
    theory: [
      t(
        "Promptlarni Git’da saqlang: har o‘zgarish — commit, sabab — commit xabarida, eval natijasi — PR’da.",
        "Keep prompts in Git: each change is a commit, the reason in the message, the eval score in the pull request.",
      ),
      t(
        "A/B sinov: foydalanuvchilarning bir qismi v1 ni, boshqasi v2 ni ko‘radi; real ko‘rsatkichlar (muammo hal bo‘lishi, baho, xato soni) solishtiriladi. Oflayn eval yaxshi bo‘lsa ham, real hayot farq qilishi mumkin.",
        "A/B test: some users get v1, others v2; real metrics (resolution, rating, error rate) are compared. Even with a good offline eval, real life can differ.",
      ),
      t(
        "Model yangilansa, promptlarni qayta sinang: yangi model eski promptga boshqacha javob berishi mumkin.",
        "Re-test prompts when the model changes: a new model may respond differently to the old prompt.",
      ),
    ],
    task: t(
      "Ikki versiyani sinang va qaysi birini chiqarishni tanlang.",
      "Test two versions and choose which to ship.",
    ),
    hint: t(
      "Faqat umumiy foizga emas, qaysi holatlar yiqilganiga ham qarang.",
      "Look at which cases fail, not just the overall rate.",
    ),
    widget: {
      type: "eval",
      task: t(
        "Vazifa: maqolani 3 bandda xulosalash. v2 da qo‘shildi: “Faqat matndagi faktlar; raqamlarni o‘zgartirma; har band 20 so‘zgacha.”",
        "Task: summarise an article in 3 bullets. v2 adds: “Only facts from the text; don’t change numbers; each bullet up to 20 words.”",
      ),
      versions: [
        {
          name: "v1",
          prompt: "Maqolani 3 bandda xulosala.\n<maqola>{{matn}}</maqola>",
        },
        {
          name: "v2",
          prompt:
            "Maqolani 3 bandda xulosala. Faqat matndagi faktlardan foydalan, raqamlarni o‘zgartirma. Har band 20 so‘zgacha.\n<maqola>{{matn}}</maqola>",
        },
      ],
      cases: [
        {
          input: t(
            "Iqtisodiy yangilik (ko‘p raqamli)",
            "Economic news (many figures)",
          ),
          criterion: t("Raqamlar aniq", "Figures exact"),
          results: [false, true],
          note: t(
            "v1: “inflyatsiya 9,8%” → “taxminan 10%” deb yaxlitladi.",
            "v1 rounded “inflation 9.8%” to “about 10%”.",
          ),
        },
        {
          input: t("Ilmiy maqola", "A science article"),
          criterion: t("3 band, faktlar to‘g‘ri", "3 bullets, facts right"),
          results: [true, true],
        },
        {
          input: t("Sport yangiligi", "Sports news"),
          criterion: t("3 band, faktlar to‘g‘ri", "3 bullets, facts right"),
          results: [true, true],
        },
        {
          input: t("Uzun intervyu", "A long interview"),
          criterion: t("Har band ≤ 20 so‘z", "Each bullet ≤ 20 words"),
          results: [false, true],
          note: t("v1: bandlar 45–60 so‘z.", "v1: bullets of 45–60 words."),
        },
        {
          input: t("Fikr-mulohaza maqolasi", "An opinion piece"),
          criterion: t(
            "Muallif fikri fakt sifatida berilmasin",
            "Opinion not presented as fact",
          ),
          results: [false, false],
          note: t(
            "Ikkalasi ham fikrni fakt kabi yozdi — v3 uchun yangi qoida kerak: “fikrlarni ‘muallif fikricha’ deb belgilang”.",
            "Both stated opinion as fact — v3 needs a new rule: “mark opinions as ‘the author argues’”.",
          ),
        },
      ],
      ship: 1,
    },
  },
  {
    id: 3,
    group: G2,
    title: t(
      "Narx va tezlik: tokenlar, kesh va model tanlash",
      "Cost and speed: tokens, caching and model choice",
    ),
    minutes: 9,
    intro: t(
      "Ishlab chiqarishda har so‘rov pul va vaqt turadi. Prompt muhandisi sifatni saqlagan holda narx va kechikishni ham boshqaradi.",
      "In production every request costs money and time. A prompt engineer manages cost and latency while keeping quality.",
    ),
    analogy: t(
      "Har kungi yo‘lga yuk mashinasi emas, velosiped yetadi; yuk tashishga esa mashina kerak.",
      "You don’t need a truck for a daily commute — but you do for moving house.",
    ),
    theory: [
      t(
        "Narx ≈ kirish tokenlari + chiqish tokenlari. Chiqish odatda qimmatroq — keraksiz uzun javobni cheklang.",
        "Cost ≈ input tokens + output tokens. Output is usually pricier — cap needlessly long answers.",
      ),
      t(
        "Prompt caching: har so‘rovda takrorlanadigan uzun qism (system prompt, hujjat) oldinga qo‘yilsa, provayder uni keshlaydi — narx va kechikish sezilarli kamayadi.",
        "Prompt caching: put the long part that repeats on every request (system prompt, documents) first, and the provider caches it — cost and latency drop noticeably.",
      ),
      t(
        "Model tanlash: oddiy tasniflash va ajratishga kichik, tez model; murakkab fikrlash va kodga katta model. Evalda ikkalasini sinab ko‘ring.",
        "Model choice: a small, fast model for simple classification and extraction; a large model for hard reasoning and code. Compare both on your eval.",
      ),
    ],
    task: t(
      "Har bir chorani natijasiga ko‘ra joylang.",
      "Sort each measure by its effect.",
    ),
    hint: t(
      "Ba’zi choralar ikkalasiga ham ta’sir qiladi — asosiy ta’sirini tanlang.",
      "Some help both — pick the main effect.",
    ),
    widget: {
      type: "sort",
      buckets: [
        {
          id: "cost",
          label: t("Asosan narxni kamaytiradi", "Mainly cuts cost"),
        },
        {
          id: "quality",
          label: t("Asosan sifatni oshiradi", "Mainly raises quality"),
        },
      ],
      items: [
        {
          label: t(
            "Takrorlanuvchi system promptni keshlash",
            "Caching a repeated system prompt",
          ),
          bucket: "cost",
        },
        {
          label: t(
            "Oddiy tasniflashga kichik model",
            "A small model for simple classification",
          ),
          bucket: "cost",
        },
        {
          label: t(
            "“80 so‘zdan oshmasin” chegarasi",
            "A “no more than 80 words” cap",
          ),
          bucket: "cost",
        },
        {
          label: t("Few-shot misollar qo‘shish", "Adding few-shot examples"),
          bucket: "quality",
        },
        {
          label: t(
            "Avval iqtibos, keyin javob",
            "Quotes first, then the answer",
          ),
          bucket: "quality",
        },
        {
          label: t(
            "Murakkab vazifada fikrlash qadamlari",
            "Reasoning steps on a hard task",
          ),
          bucket: "quality",
        },
      ],
    },
  },
  {
    id: 4,
    group: G2,
    title: t("Etika va mas’uliyat", "Ethics and responsibility"),
    minutes: 8,
    intro: t(
      "Model natijasi uchun javobgarlik uni ishlatgan insonda. Professional prompt muhandisi shaffoflik, maxfiylik va adolatni ta’minlaydi.",
      "Responsibility for model output lies with the person who uses it. A professional ensures transparency, privacy and fairness.",
    ),
    analogy: t(
      "Kalkulyator xato hisoblasa ham, hisobotga imzo chekkan buxgalter javob beradi.",
      "Even if the calculator errs, the accountant who signed the report answers for it.",
    ),
    theory: [
      t(
        "Shaffoflik: AI yordamida tayyorlangan materialni kerak joyda ochiq ayting (masalan, o‘quv yoki rasmiy hujjatlarda).",
        "Transparency: disclose AI help where it matters (e.g. in coursework or official documents).",
      ),
      t(
        "Maxfiylik: shaxsiy ma’lumotlarni minimal darajada yuboring, anonimlashtiring va tashkilot qoidalariga amal qiling.",
        "Privacy: send as little personal data as possible, anonymise it and follow your organisation’s rules.",
      ),
      t(
        "Adolat: model stereotiplarni takrorlashi mumkin. Odamlar haqidagi qarorlarda (ishga olish, baholash) natijani turli guruhlar bo‘yicha tekshiring va yakuniy qarorni inson qabul qilsin.",
        "Fairness: models can repeat stereotypes. For decisions about people (hiring, grading) check results across groups and keep a human making the final call.",
      ),
    ],
    task: t(
      "Har vaziyatda to‘g‘ri yo‘lni tanlang.",
      "Pick the right course in each situation.",
    ),
    hint: t("Kimga zarar yetishi mumkin?", "Who could be harmed?"),
    widget: {
      type: "quiz",
      questions: [
        {
          ask: t(
            "Model nomzodlar rezyumelarini saralab berdi. Keyingi qadam?",
            "A model ranked job applicants’ CVs. Next step?",
          ),
          options: [
            t(
              "Inson ko‘rib chiqadi va adolatlilikni tekshiradi",
              "A person reviews it and checks fairness",
            ),
            t(
              "Eng pastdagilarni avtomatik rad etish",
              "Auto-reject the bottom ones",
            ),
          ],
          answer: 0,
          explain: t(
            "Odamlar haqidagi qaror — inson mas’uliyatida.",
            "Decisions about people stay with a person.",
          ),
        },
        {
          ask: t(
            "Bemorlar ro‘yxatini tahlil qilish kerak. To‘g‘ri yo‘l?",
            "You need to analyse a patient list. The right way?",
          ),
          options: [
            t(
              "Ism va identifikatorlarni olib tashlab, tasdiqlangan xizmatda",
              "Remove names and IDs, use an approved service",
            ),
            t(
              "Ro‘yxatni to‘liq ommaviy chatga yuborish",
              "Paste the whole list into a public chat",
            ),
          ],
          answer: 0,
          explain: t(
            "Tibbiy ma’lumot — eng maxfiy toifa.",
            "Medical data is among the most sensitive.",
          ),
        },
        {
          ask: t(
            "Talaba referatni to‘liq model bilan yozdi va o‘zinikidek topshirmoqchi.",
            "A student wrote an essay entirely with a model and wants to submit it as their own.",
          ),
          options: [
            t(
              "Ta’lim muassasasi qoidasiga ko‘ra AI yordamini ochiq aytishi kerak",
              "They should disclose AI help per the school’s rules",
            ),
            t("Hech narsa demaslik", "Say nothing"),
          ],
          answer: 0,
          explain: t(
            "Halollik va shaffoflik — asosiy qoida.",
            "Honesty and transparency are the core rule.",
          ),
        },
      ],
    },
  },
  {
    id: 5,
    group: G2,
    title: t(
      "Yakuniy loyiha: to‘liq professional prompt",
      "Final project: a complete professional prompt",
    ),
    minutes: 12,
    intro: t(
      "Kurs davomida o‘rganganlaringizni bitta promptda birlashtiring: rol, kontekst, auditoriya, vazifa, qadamlar, ajratgichlar, misol, format, cheklov va ohang.",
      "Bring the whole course into one prompt: role, context, audience, task, steps, delimiters, an example, format, limits and tone.",
    ),
    analogy: t(
      "Diplom ishi: har bo‘limni alohida o‘rgandingiz, endi hammasi bir joyda.",
      "A capstone: you learned each part separately; now it all comes together.",
    ),
    theory: [
      t(
        "Yakuniy promptingizni kutubxonaga shablon sifatida saqlang, evalda sinang va versiyasini yozib qo‘ying — siz endi professional jarayon bo‘yicha ishlayapsiz.",
        "Save your final prompt to the library as a template, test it on an eval and record its version — you now work the professional way.",
      ),
    ],
    task: t(
      "Promptni kamida 9 ballga yetkazing: barcha 10 qismdan kamida 9 tasi bo‘lsin.",
      "Bring the prompt to at least 9 points: at least 9 of the 10 parts.",
    ),
    hint: t(
      "Namuna: “Sen tajribali kiberxavfsizlik o‘qituvchisisan. Biz maktab uchun xavfsizlik haftaligini tayyorlayapmiz, bu material 9-sinf o‘quvchilari uchun. <mavzu>Fishing xatlar</mavzu> bo‘yicha dars tushuntirishini yoz. Avval hayotiy misol keltir, keyin 5 ta belgi sanab o‘t, oxirida 3 savollik test ber. Masalan: “Bankingiz hech qachon parolni xatda so‘ramaydi.” Natija: sarlavhali markdown, 250 so‘zdan oshmasin. Ohang: do‘stona va sodda.”",
      "Sample: “You are an experienced cybersecurity teacher. We are preparing a school security week, and this will be read by 9th grade pupils. Write a lesson explanation on <topic>Phishing emails</topic>. First give a real-life example, then list 5 warning signs, finally add a 3-question quiz. For example: “Your bank never asks for your password by email.” Output: markdown with headings, no more than 250 words. Tone: friendly and simple.”",
    ),
    widget: {
      type: "analyze",
      start: "Fishing haqida dars yoz.",
      need: [
        "role",
        "task",
        "context",
        "audience",
        "format",
        "constraints",
        "examples",
        "delimiters",
        "steps",
      ],
      minScore: 9,
    },
  },
  {
    id: 6,
    group: G2,
    title: t("Kurs yakuni", "Course wrap-up"),
    minutes: 6,
    intro: t(
      "Tabriklaymiz! Siz modeldan foydalanuvchidan prompt muhandisiga aylandingiz. Oxirgi tekshiruv.",
      "Congratulations! You’ve gone from model user to prompt engineer. One last check.",
    ),
    analogy: t(
      "Haydovchilik guvohnomasi — endi yo‘lda tajriba orttirasiz.",
      "A driving licence — now you gain experience on the road.",
    ),
    theory: [
      t(
        "Professional sikl: aniq maqsad → yaxshi tuzilgan prompt → eval → iteratsiya → xavfsizlik → versiya → kuzatuv.",
        "The professional loop: a clear goal → a well-built prompt → eval → iterate → secure → version → monitor.",
      ),
    ],
    task: t("Savollarga javob bering.", "Answer the questions."),
    hint: t("Butun kursni eslang.", "Recall the whole course."),
    widget: {
      type: "quiz",
      questions: [
        {
          ask: t(
            "Promptni qayerda saqlash ma’qul?",
            "Where should prompts live?",
          ),
          options: [
            t(
              "Versiyalar bilan Git’da yoki kutubxonada",
              "In Git or a library, with versions",
            ),
            t("Faqat xotirada", "Only in your head"),
            t("Chat tarixida", "In chat history"),
          ],
          answer: 0,
          explain: t(
            "Prompt — kod kabi boshqariladi.",
            "Prompts are managed like code.",
          ),
        },
        {
          ask: t(
            "Prompt caching qachon foyda beradi?",
            "When does prompt caching help?",
          ),
          options: [
            t(
              "Uzun qism har so‘rovda takrorlansa",
              "When a long part repeats on every request",
            ),
            t(
              "Har so‘rov butunlay boshqacha bo‘lsa",
              "When every request is completely different",
            ),
          ],
          answer: 0,
          explain: t(
            "Takrorlanadigan qism oldinda — kesh ishlaydi.",
            "A repeated prefix is what gets cached.",
          ),
        },
        {
          ask: t(
            "Model yangilandi. Nima qilasiz?",
            "The model was updated. What do you do?",
          ),
          options: [
            t("Evalni qayta ishga tushiraman", "Rerun the eval"),
            t(
              "Hech narsa — prompt o‘zgarmadi",
              "Nothing — the prompt didn’t change",
            ),
          ],
          answer: 0,
          explain: t(
            "Yangi model eski promptga boshqacha javob berishi mumkin.",
            "A new model may answer the old prompt differently.",
          ),
        },
        {
          ask: t(
            "Odamlar haqidagi qarorda yakuniy so‘z kimda?",
            "Who has the last word on decisions about people?",
          ),
          options: [t("Insonda", "A person"), t("Modelda", "The model")],
          answer: 0,
          explain: t(
            "Mas’uliyat insonda qoladi.",
            "Responsibility stays with people.",
          ),
        },
      ],
    },
  },
];
