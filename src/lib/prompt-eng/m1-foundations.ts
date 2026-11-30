// Module 1 · Foundations: what a language model does with a prompt —
// next-token prediction, tokens and the context window, temperature and
// top-p, and what models are good and bad at.
import type { PeLesson } from "./types";

const t = (uz: string, en: string) => ({ uz, en });
const G1 = t("Model qanday ishlaydi", "How a model works");
const G2 = t("Imkoniyat va cheklovlar", "Strengths and limits");

export const M1_LESSONS: PeLesson[] = [
  {
    id: 1,
    group: G1,
    title: t(
      "Prompt nima va nega u muhim",
      "What a prompt is, and why it matters",
    ),
    minutes: 8,
    intro: t(
      "Prompt — sun’iy intellekt modeliga beriladigan ko‘rsatma: savol, vazifa, ma’lumot va kutilgan natija tavsifi. Bir xil model yomon promptga o‘rtacha, yaxshi promptga esa ajoyib javob beradi.",
      "A prompt is the instruction you give an AI model: the question, the task, the material and a description of the result you expect. The same model gives an average answer to a weak prompt and an excellent one to a good prompt.",
    ),
    analogy: t(
      "Model — juda bilimdon, lekin sizni birinchi marta ko‘rayotgan yangi xodim. U sizning loyihangizni, auditoriyangizni va didingizni bilmaydi. Prompt — unga beriladigan topshiriq varaqasi: qancha aniq bo‘lsa, ish shuncha yaxshi.",
      "A model is a very knowledgeable new colleague who has never met you. It doesn’t know your project, your audience or your taste. The prompt is the brief you hand them: the clearer it is, the better the work.",
    ),
    theory: [
      t(
        "Prompt engineering — modeldan kerakli natijani barqaror olish uchun ko‘rsatmalarni loyihalash, sinash va yaxshilash. Bu “sehrli so‘zlar” emas, balki aniq yozish, tajriba qilish va natijani o‘lchash.",
        "Prompt engineering is designing, testing and improving instructions so a model reliably gives the result you need. It isn’t magic words but clear writing, experimenting and measuring results.",
      ),
      t(
        "Yaxshi prompt odatda bir nechta qismdan iborat: rol (kim bo‘lib javob beradi), kontekst (vaziyat va maqsad), vazifa (aniq fe’l), ma’lumot (ajratilgan holda), format (natija qanday ko‘rinishda) va cheklovlar (uzunlik, nima qilmaslik).",
        "A good prompt usually has several parts: a role (who answers), context (the situation and purpose), the task (a clear verb), the material (set apart), the format (what the result looks like) and constraints (length, what to avoid).",
      ),
      t(
        "Hamma qism har doim shart emas. Oddiy savolga bitta jumla yetadi. Lekin natija muhim bo‘lsa yoki takrorlanadigan ish bo‘lsa, har bir qism javob sifatini sezilarli oshiradi.",
        "Not every part is always needed. A simple question takes one sentence. But when the result matters or the job repeats, each part noticeably lifts the quality.",
      ),
      t(
        "“Oltin qoida”: promptingizni bu mavzuni bilmaydigan hamkasbga ko‘rsating. Agar u nima qilish kerakligini tushunmasa, model ham tushunmaydi.",
        "The golden rule: show your prompt to a colleague who doesn’t know the topic. If they wouldn’t know what to do, neither will the model.",
      ),
    ],
    task: t(
      "Quyidagi promptning har bir qismini bosib, u qanday vazifa bajarishini o‘qing.",
      "Click each part of the prompt below and read what job it does.",
    ),
    hint: t(
      "Rangli qismlarning har birini bosing — hammasini ko‘rib chiqqach, dars yakunlanadi.",
      "Click every highlighted part — once you’ve seen them all, the lesson is done.",
    ),
    widget: {
      type: "anatomy",
      lines: [
        [{ text: "Sen tajribali informatika o‘qituvchisisan.", id: "role" }],
        [
          {
            text: "Ertaga 7-sinfda “Internet xavfsizligi” bo‘yicha 15 daqiqalik suhbat o‘tkazaman.",
            id: "context",
          },
        ],
        [{ text: "O‘quvchilar uchun 5 ta qiziqarli savol tuz", id: "task" }],
        [{ text: "— har biriga qisqa to‘g‘ri javob bilan.", id: "task2" }],
        [
          {
            text: "Natija: raqamlangan ro‘yxat, “Savol / Javob” ko‘rinishida.",
            id: "format",
          },
        ],
        [
          {
            text: "Murakkab atamalar ishlatma, har savol 20 so‘zdan oshmasin.",
            id: "limits",
          },
        ],
      ],
      parts: [
        {
          id: "role",
          title: t("Rol", "Role"),
          body: t(
            "Model qaysi mutaxassis nuqtai nazaridan javob berishini belgilaydi: so‘z boyligi, chuqurlik va ohang shunga moslashadi.",
            "Sets which expert’s point of view the model answers from: vocabulary, depth and tone adjust to it.",
          ),
        },
        {
          id: "context",
          title: t("Kontekst", "Context"),
          body: t(
            "Vaziyat, auditoriya (7-sinf) va vaqt (15 daqiqa). Bularsiz model “umumiy” javob beradi.",
            "The situation, the audience (7th grade) and the time (15 minutes). Without them the model answers “in general”.",
          ),
        },
        {
          id: "task",
          title: t("Vazifa", "Task"),
          body: t(
            "Aniq fe’l va miqdor: “5 ta savol tuz”. Noaniq “savollar haqida o‘ylab ko‘r” emas.",
            "A clear verb and a number: “write 5 questions”. Not a vague “think about some questions”.",
          ),
        },
        {
          id: "task2",
          title: t("Vazifa tafsiloti", "Task detail"),
          body: t(
            "Natijada nima bo‘lishi kerakligi: har savolga javob ham. Aytmasangiz, model faqat savol beradi.",
            "What the result must contain: an answer for each question too. Don’t say it, and you get questions only.",
          ),
        },
        {
          id: "format",
          title: t("Format", "Format"),
          body: t(
            "Javob qanday ko‘rinishda kelishi. Format aniq bo‘lsa, natijani darhol ishlatish yoki dastur bilan qayta ishlash oson.",
            "What the answer looks like. With a clear format the result is ready to use or to process with code.",
          ),
        },
        {
          id: "limits",
          title: t("Cheklovlar", "Constraints"),
          body: t(
            "Chegaralar: nima qilmaslik va uzunlik. Ular natijani auditoriyaga moslaydi.",
            "Limits: what to avoid and how long. They fit the result to the audience.",
          ),
        },
      ],
    },
  },
  {
    id: 2,
    group: G1,
    title: t(
      "Til modeli keyingi so‘zni qanday tanlaydi",
      "How a language model picks the next word",
    ),
    minutes: 9,
    intro: t(
      "Katta til modeli (LLM) aslida bitta ishni bajaradi: matnning davomini bashorat qiladi. Har qadamda mumkin bo‘lgan keyingi bo‘laklar (tokenlar) uchun ehtimollik hisoblab, bittasini tanlaydi.",
      "A large language model (LLM) really does one thing: it predicts how text continues. At every step it scores the possible next pieces (tokens) with probabilities and picks one.",
    ),
    analogy: t(
      "Telefoningizdagi klaviatura keyingi so‘zni taklif qiladi — LLM ham shunday, faqat milliardlab matnda o‘qitilgan va butun kontekstni hisobga oladi.",
      "Your phone keyboard suggests the next word — an LLM does the same, only trained on billions of texts and taking the whole context into account.",
    ),
    theory: [
      t(
        "Model matnni o‘qib, keyingi token uchun ehtimolliklar ro‘yxatini chiqaradi: “Osmon rangi …” dan keyin “ko‘k” 60%, “moviy” 20% va hokazo. Keyin shu ro‘yxatdan bittasi tanlanadi va jarayon takrorlanadi.",
        "The model reads the text and produces a list of probabilities for the next token: after “The sky is …”, “blue” 60%, “clear” 20% and so on. One is picked from that list and the process repeats.",
      ),
      t(
        "Shuning uchun prompt shunchaki savol emas — u modelning “davom ettirish” yo‘nalishini belgilaydigan boshlang‘ich matn. Kontekst qancha aniq bo‘lsa, to‘g‘ri tokenlarning ehtimolligi shuncha yuqori.",
        "So a prompt isn’t just a question — it’s the opening text that steers where the continuation goes. The clearer the context, the more likely the right tokens become.",
      ),
      t(
        "Chat modellar qo‘shimcha ravishda “yordamchi” bo‘lishga o‘qitilgan (instruction tuning, RLHF): ular ko‘rsatmaga amal qilishga moyil. Lekin ichida baribir ehtimollik asosida keyingi tokenni tanlash ishlaydi.",
        "Chat models are also trained to be assistants (instruction tuning, RLHF), so they tend to follow instructions. Inside, it is still probability-based next-token choice.",
      ),
    ],
    task: t(
      "Model “Osmon rangi …” dan keyingi tokenni tanlayapti. “Token tanlash” tugmasini kamida 5 marta bosing va natijalar har safar bir xil emasligini kuzating.",
      "The model is choosing the token after “Osmon rangi …”. Press “Pick a token” at least 5 times and notice the result isn’t always the same.",
    ),
    hint: t(
      "Ustunlar balandligi — ehtimollik. Baland ustun ko‘proq tanlanadi, lekin har doim emas.",
      "Bar height is probability. Tall bars win more often, but not always.",
    ),
    widget: {
      type: "sampler",
      context: "Osmon rangi",
      candidates: [
        { token: " ko‘k", p: 0.58 },
        { token: " moviy", p: 0.2 },
        { token: " kulrang", p: 0.1 },
        { token: " qizg‘ish", p: 0.05 },
        { token: " tiniq", p: 0.04 },
        { token: " yashil", p: 0.02 },
        { token: " shokoladrang", p: 0.01 },
      ],
    },
  },
  {
    id: 3,
    group: G1,
    title: t("Tokenlar va kontekst oynasi", "Tokens and the context window"),
    minutes: 9,
    intro: t(
      "Model matnni so‘zlar bilan emas, tokenlar bilan o‘qiydi. Narx, tezlik va “qancha matn sig‘adi” — hammasi tokenlarda o‘lchanadi.",
      "Models read text in tokens, not words. Price, speed and “how much text fits” are all measured in tokens.",
    ),
    analogy: t(
      "Token — LEGO bo‘lakchasi. Ko‘p uchraydigan so‘z bitta bo‘lak, kam uchraydigan uzun so‘z esa bir nechta bo‘lakdan yig‘iladi.",
      "A token is a LEGO brick. A common word is one brick; a rare long word is built from several.",
    ),
    theory: [
      t(
        "Inglizcha matnda o‘rtacha 1 token ≈ 4 harf ≈ ¾ so‘z. O‘zbekcha, ayniqsa kirillcha yoki uzun qo‘shimchali so‘zlar, ko‘pincha ko‘proq tokenga bo‘linadi — bir xil ma’no uchun ko‘proq token sarflanadi.",
        "In English, on average 1 token ≈ 4 characters ≈ ¾ of a word. Uzbek — especially long words with suffixes or Cyrillic — often splits into more tokens, so the same meaning costs more tokens.",
      ),
      t(
        "Kontekst oynasi — model bir vaqtda “ko‘ra oladigan” maksimal token soni: sizning promptingiz, yuklangan hujjatlar, suhbat tarixi va modelning javobi — hammasi shu oynaga sig‘ishi kerak.",
        "The context window is the maximum number of tokens a model can “see” at once: your prompt, attached documents, the chat history and the model’s answer must all fit in it.",
      ),
      t(
        "Oyna to‘lsa, eski xabarlar kesiladi yoki model ularni yomonroq eslaydi. Uzun hujjatlarda muhim ko‘rsatmani oxiriga yaqin yoki aniq ajratilgan joyga qo‘yish foydali.",
        "When the window fills, old messages get cut or remembered less well. With long documents, put the key instruction near the end or clearly set apart.",
      ),
      t(
        "Bu yerdagi tokenizator — o‘quv namunasi. Har bir modelning tokenizatori boshqacha; aniq hisob uchun model provayderi beradigan vositadan foydalaning.",
        "The tokenizer here is a teaching model. Every model’s tokenizer differs; for exact counts use the tool your model provider gives you.",
      ),
    ],
    task: t(
      "Har bir namunani tanlab, token sonini solishtiring. O‘z matningizni ham yozib ko‘ring.",
      "Pick each sample and compare the token counts. Try your own text too.",
    ),
    hint: t(
      "Bir xil ma’noli inglizcha va o‘zbekcha jumlani taqqoslang — qaysi biri ko‘proq token oladi?",
      "Compare the English and Uzbek sentences with the same meaning — which takes more tokens?",
    ),
    widget: {
      type: "tokens",
      samples: [
        {
          label: t("Inglizcha", "English"),
          text: "Write a short email inviting parents to the school science fair.",
        },
        {
          label: t("O‘zbekcha", "Uzbek"),
          text: "Ota-onalarni maktabdagi ilmiy ko‘rgazmaga taklif qiluvchi qisqa xat yozing.",
        },
        {
          label: t("Kod", "Code"),
          text: "function add(a, b) { return a + b; }",
        },
        {
          label: t("Raqamlar", "Numbers"),
          text: "Telefon: +998 90 123 45 67, narx: 1250000 so‘m",
        },
      ],
    },
  },
  {
    id: 4,
    group: G1,
    title: t(
      "Temperature va top-p: ijod va aniqlik",
      "Temperature and top-p: creativity versus precision",
    ),
    minutes: 10,
    intro: t(
      "Bir xil promptga model har safar biroz boshqacha javob beradi. Buni ikki sozlama boshqaradi: temperature va top-p.",
      "A model answers the same prompt a little differently each time. Two settings control this: temperature and top-p.",
    ),
    analogy: t(
      "Temperature — oshpazning jur’ati: past bo‘lsa retseptga qat’iy amal qiladi, baland bo‘lsa yangi ziravorlar bilan tajriba qiladi.",
      "Temperature is a cook’s daring: low, they follow the recipe exactly; high, they experiment with new spices.",
    ),
    theory: [
      t(
        "Temperature = 0: model har doim eng ehtimolli tokenni oladi (deterministik). Faktlar, kod, ma’lumot ajratib olish va tasniflash uchun yaxshi.",
        "Temperature 0: the model always takes the most likely token (deterministic). Good for facts, code, extraction and classification.",
      ),
      t(
        "Temperature 0.7–1: muvozanat — tabiiy, xilma-xil matn. Temperature > 1: ehtimolliklar tekislanadi, kam uchraydigan so‘zlar ko‘payadi — g‘oyalar uchun foydali, lekin xato va “bema’ni”lik xavfi oshadi.",
        "Temperature 0.7–1: balanced, natural and varied text. Above 1: probabilities flatten and rare words appear more — useful for brainstorming, but errors and nonsense rise.",
      ),
      t(
        "Top-p (nucleus sampling) — ehtimolliklar yig‘indisi p ga yetguncha eng yaxshi tokenlarnigina qoldiradi. top-p = 0.9 “eng ehtimolsiz dumni” kesib tashlaydi. Odatda temperature yoki top-p’dan bittasini sozlash tavsiya etiladi.",
        "Top-p (nucleus sampling) keeps only the best tokens until their probabilities add up to p. top-p = 0.9 cuts off the unlikely tail. It’s usually advised to tune one of temperature or top-p, not both.",
      ),
      t(
        "Muhim: past temperature javobni to‘g‘riroq qilmaydi — faqat barqarorroq qiladi. Noto‘g‘ri prompt temperature 0 da ham noto‘g‘ri javob beradi, faqat har safar bir xil.",
        "Important: low temperature doesn’t make answers more correct — only more consistent. A bad prompt at temperature 0 still gives a wrong answer, just the same one every time.",
      ),
    ],
    task: t(
      "Temperature’ni 0 ga qo‘yib, bir necha marta token tanlang. Keyin 1.5 dan yuqoriga ko‘tarib yana tanlang. Oxirida top-p’ni 0.8 ga tushirib, qaysi tokenlar “o‘chib” qolishini ko‘ring.",
      "Set temperature to 0 and pick a few tokens. Then raise it above 1.5 and pick again. Finally drop top-p to 0.8 and see which tokens disappear.",
    ),
    hint: t(
      "Uchala tajribani ham bajaring: T = 0, T ≥ 1.5 va top-p ≤ 0.8 — har birida kamida bitta token tanlang.",
      "Do all three experiments: T = 0, T ≥ 1.5 and top-p ≤ 0.8 — pick at least one token in each.",
    ),
    widget: {
      type: "sampler",
      context: "Ertangi yig‘ilishda biz yangi",
      candidates: [
        { token: " loyihani", p: 0.42 },
        { token: " rejani", p: 0.22 },
        { token: " g‘oyalarni", p: 0.14 },
        { token: " byudjetni", p: 0.09 },
        { token: " jamoani", p: 0.06 },
        { token: " robotni", p: 0.04 },
        { token: " ajdarni", p: 0.03 },
      ],
      experiments: true,
    },
  },
  {
    id: 5,
    group: G2,
    title: t(
      "Model nimani yaxshi qiladi, nimada adashadi",
      "What models do well, and where they slip",
    ),
    minutes: 9,
    intro: t(
      "LLM — kuchli vosita, lekin hamma narsani bilmaydi. Professional prompt muhandisi modelning kuchli va zaif tomonlarini biladi va vazifani shunga qarab quradi.",
      "An LLM is a powerful tool, but it doesn’t know everything. A professional prompt engineer knows a model’s strengths and weaknesses and shapes the task around them.",
    ),
    analogy: t(
      "Model — ajoyib xotirali, lekin soatsiz va kalkulyatorsiz qamalgan olim: ko‘p narsani biladi, ammo bugungi yangiliklar va katta hisob-kitoblarni o‘zi tekshira olmaydi.",
      "A model is a scholar with a superb memory, locked in a room with no clock and no calculator: they know a lot, but can’t check today’s news or big sums by themselves.",
    ),
    theory: [
      t(
        "Kuchli tomonlar: matn yozish va tahrirlash, xulosa qilish, tarjima, uslubni o‘zgartirish, g‘oya berish, kod yozish va tushuntirish, ma’lumotni tasniflash va tuzilmaga solish.",
        "Strengths: writing and editing, summarising, translation, changing style, brainstorming, writing and explaining code, classifying and structuring information.",
      ),
      t(
        "Gallyutsinatsiya — model ishonch bilan noto‘g‘ri ma’lumot to‘qishi: mavjud bo‘lmagan kitob, noto‘g‘ri sana, uydirma iqtibos. Sababi: model “to‘g‘ri” emas, “ehtimolli” matn yaratadi.",
        "Hallucination is a model confidently inventing wrong facts: a book that doesn’t exist, a wrong date, a made-up quote. The reason: the model produces likely text, not necessarily true text.",
      ),
      t(
        "Bilim chegarasi (knowledge cutoff): model ma’lum sanagacha bo‘lgan ma’lumotda o‘qitilgan; undan keyingi voqealarni bilmaydi, agar unga qidiruv vositasi berilmagan bo‘lsa.",
        "Knowledge cutoff: a model is trained on data up to a certain date and doesn’t know later events unless it’s given a search tool.",
      ),
      t(
        "Aniq hisob-kitob, harflarni sanash, juda uzun ro‘yxatlarni xatosiz ko‘chirish — tokenlar bilan ishlash tufayli qiyin. Bunday joyda kod, kalkulyator yoki tashqi vosita ishlatish kerak.",
        "Exact arithmetic, counting letters, copying very long lists without error — hard because the model works in tokens. Use code, a calculator or an external tool there.",
      ),
    ],
    task: t(
      "Har bir vazifani to‘g‘ri guruhga joylang: model o‘zi yaxshi bajaradi, ehtiyotkorlik va tekshiruv kerak, yoki tashqi vosita (qidiruv, kalkulyator, kod) zarur.",
      "Sort each task: the model does it well alone, it needs care and checking, or it needs an external tool (search, calculator, code).",
    ),
    hint: t(
      "Bugungi kurs, katta ko‘paytirish — tashqi vosita. Iqtibos va manbalar — tekshiruv. Matnni qisqartirish — model o‘zi.",
      "Today’s exchange rate, a big multiplication — external tool. Quotes and sources — checking. Shortening text — the model alone.",
    ),
    widget: {
      type: "sort",
      buckets: [
        {
          id: "good",
          label: t("Model yaxshi bajaradi", "The model does it well"),
        },
        { id: "check", label: t("Tekshirish kerak", "Needs checking") },
        {
          id: "tool",
          label: t("Tashqi vosita kerak", "Needs an external tool"),
        },
      ],
      items: [
        {
          label: t(
            "Uzun maqolani 5 jumlaga qisqartirish",
            "Shortening a long article to 5 sentences",
          ),
          bucket: "good",
        },
        {
          label: t(
            "Rasmiy xatni do‘stona ohangga o‘tkazish",
            "Turning a formal letter friendly",
          ),
          bucket: "good",
        },
        {
          label: t(
            "Dars uchun 10 ta g‘oya berish",
            "Giving 10 ideas for a lesson",
          ),
          bucket: "good",
        },
        {
          label: t(
            "Ilmiy maqoladan iqtibos va manba keltirish",
            "Quoting a scientific paper with its source",
          ),
          bucket: "check",
        },
        {
          label: t("Tarixiy sanalar va ismlar", "Historical dates and names"),
          bucket: "check",
        },
        {
          label: t("Tibbiy yoki huquqiy maslahat", "Medical or legal advice"),
          bucket: "check",
        },
        {
          label: t("Bugungi dollar kursi", "Today’s dollar exchange rate"),
          bucket: "tool",
        },
        {
          label: t(
            "4827 × 9163 ni aniq hisoblash",
            "Computing 4827 × 9163 exactly",
          ),
          bucket: "tool",
        },
        {
          label: t(
            "Kecha bo‘lgan futbol o‘yini natijasi",
            "Last night’s football score",
          ),
          bucket: "tool",
        },
      ],
    },
  },
  {
    id: 6,
    group: G2,
    title: t(
      "1-modul yakuni: asoslarni tekshiramiz",
      "Module 1 wrap-up: checking the foundations",
    ),
    minutes: 6,
    intro: t(
      "Endi modelning ichki ishlashini bilasiz. Keyingi modulda shu bilim asosida aniq va kuchli ko‘rsatmalar yozishni o‘rganamiz.",
      "You now know how a model works inside. Next module, we build clear, strong instructions on top of that.",
    ),
    analogy: t(
      "Haydovchilik kursining nazariy qismi tugadi — endi rulga o‘tirish vaqti.",
      "The theory part of driving school is done — time to take the wheel.",
    ),
    theory: [
      t(
        "Asosiy g‘oyalar: model keyingi tokenni ehtimollik asosida tanlaydi; matn tokenlarda o‘lchanadi va kontekst oynasiga sig‘ishi kerak; temperature barqarorlik va xilma-xillikni boshqaradi; model ishonch bilan xato qilishi mumkin.",
        "Key ideas: the model picks the next token by probability; text is measured in tokens and must fit the context window; temperature trades consistency for variety; a model can be confidently wrong.",
      ),
    ],
    task: t("Savollarga javob bering.", "Answer the questions."),
    hint: t(
      "Har bir darsning asosiy g‘oyasini eslang.",
      "Recall each lesson’s main idea.",
    ),
    widget: {
      type: "quiz",
      questions: [
        {
          ask: t(
            "Til modeli aslida nima qiladi?",
            "What does a language model actually do?",
          ),
          options: [
            t(
              "Matnning davomini — keyingi tokenni bashorat qiladi",
              "Predicts how the text continues — the next token",
            ),
            t(
              "Internetdan javobni qidirib topadi",
              "Searches the internet for the answer",
            ),
            t(
              "Ma’lumotlar bazasidan tayyor javobni oladi",
              "Fetches a ready answer from a database",
            ),
          ],
          answer: 0,
          explain: t(
            "Qidiruv yoki baza — bu qo‘shimcha vositalar. Modelning o‘zi keyingi tokenni bashorat qiladi.",
            "Search or a database are extra tools. The model itself predicts the next token.",
          ),
        },
        {
          ask: t(
            "Kod va faktlarni ajratib olish uchun qaysi temperature mos?",
            "Which temperature suits code and extracting facts?",
          ),
          options: [
            t("0 ga yaqin", "Close to 0"),
            t("1.5 dan yuqori", "Above 1.5"),
            t("Farqi yo‘q", "It doesn’t matter"),
          ],
          answer: 0,
          explain: t(
            "Past temperature barqaror va takrorlanadigan javob beradi.",
            "A low temperature gives stable, repeatable answers.",
          ),
        },
        {
          ask: t(
            "Temperature 0 javobni to‘g‘riroq qiladimi?",
            "Does temperature 0 make the answer more correct?",
          ),
          options: [
            t("Yo‘q — faqat barqarorroq qiladi", "No — only more consistent"),
            t("Ha, har doim", "Yes, always"),
          ],
          answer: 0,
          explain: t(
            "Noto‘g‘ri prompt temperature 0 da ham noto‘g‘ri javob beradi — faqat har safar bir xil.",
            "A bad prompt is still wrong at temperature 0 — just the same each time.",
          ),
        },
        {
          ask: t(
            "Kontekst oynasi nimani bildiradi?",
            "What is the context window?",
          ),
          options: [
            t(
              "Model bir vaqtda ko‘ra oladigan maksimal token soni (prompt + tarix + javob)",
              "The most tokens a model can see at once (prompt + history + answer)",
            ),
            t(
              "Chat oynasining ekrandagi o‘lchami",
              "The size of the chat window on screen",
            ),
            t("Model o‘qitilgan sana", "The date the model was trained up to"),
          ],
          answer: 0,
          explain: t(
            "O‘qitilgan sana — bu “bilim chegarasi”, boshqa tushuncha.",
            "The training date is the “knowledge cutoff”, a different idea.",
          ),
        },
        {
          ask: t("Gallyutsinatsiya nima?", "What is a hallucination?"),
          options: [
            t(
              "Modelning ishonch bilan uydirma ma’lumot berishi",
              "A model confidently making up information",
            ),
            t("Model javob bermay qolishi", "A model failing to answer"),
            t("Juda uzun javob", "A very long answer"),
          ],
          answer: 0,
          explain: t(
            "Model “ehtimolli” matn yaratadi — u har doim ham haqiqat emas.",
            "A model produces likely text — which isn’t always true.",
          ),
        },
      ],
    },
  },
];
