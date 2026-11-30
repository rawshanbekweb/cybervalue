// Module 3 · Reasoning and complex tasks: chain-of-thought, structured
// thinking, breaking tasks down, prompt chains, self-critique and prefill.
import type { PeLesson } from "./types";

const t = (uz: string, en: string) => ({ uz, en });
const G1 = t("Modelga o‘ylash imkonini bering", "Give the model room to think");
const G2 = t("Murakkab vazifalarni boshqarish", "Managing complex tasks");

export const M3_LESSONS: PeLesson[] = [
  {
    id: 1,
    group: G1,
    title: t(
      "Chain-of-thought: bosqichma-bosqich o‘ylash",
      "Chain-of-thought: thinking step by step",
    ),
    minutes: 9,
    intro: t(
      "Murakkab savolga model darhol javob bersa, ko‘pincha adashadi. Javobdan oldin fikrlash qadamlarini yozishga ruxsat bersangiz, aniqlik keskin oshadi.",
      "When a model answers a hard question instantly, it often slips. Let it write its reasoning steps before the answer and accuracy jumps.",
    ),
    analogy: t(
      "Matematika imtihonida “faqat javobni yoz” deyilsa, xato ko‘payadi. “Yechimni ko‘rsat” deyilsa, o‘quvchi har qadamni tekshiradi.",
      "In a maths exam, “just write the answer” breeds mistakes. “Show your working” makes the student check every step.",
    ),
    theory: [
      t(
        "Model har bir tokenni oldingi tokenlarga qarab yaratadi. Fikrlash qadamlarini yozish — modelga “qoralama qog‘oz” berish: keyingi qadamlar oldingi hisob-kitobga tayanadi.",
        "A model makes each token from the ones before it. Writing out reasoning gives it scratch paper: later steps can lean on earlier working.",
      ),
      t(
        "Eng oddiy usul: “Javob berishdan oldin bosqichma-bosqich o‘ylab ko‘r.” Yaxshiroq usul — qadamlarni o‘zingiz ko‘rsatish: “Avval ma’lumotlarni ajrat, keyin formulani tanla, so‘ng hisobla, oxirida tekshir.”",
        "The simplest form: “Think step by step before answering.” Better: spell the steps out yourself: “First list the data, then pick the formula, then compute, then check.”",
      ),
      t(
        "Chain-of-thought matematika, mantiq, ko‘p shartli qarorlar va tahlil uchun foydali. Oddiy faktik savol yoki tarjimada u faqat javobni uzaytiradi va narxni oshiradi.",
        "Chain-of-thought helps with maths, logic, multi-condition decisions and analysis. For a simple factual question or a translation it only lengthens the answer and the bill.",
      ),
      t(
        "Ba’zi zamonaviy modellar “reasoning” rejimiga ega va ichida o‘zi o‘ylaydi. Ularga ham aniq qadamlar va tekshirish mezonlarini berish foydali.",
        "Some modern models have a built-in reasoning mode that thinks internally. Even then, clear steps and checking criteria help.",
      ),
    ],
    task: t(
      "Har bir juftlikda to‘g‘ri natijaga olib kelgan promptni tanlang.",
      "In each pair, choose the prompt that led to the right result.",
    ),
    hint: t(
      "Qaysi prompt modelga hisoblashdan oldin o‘ylash imkonini bergan?",
      "Which prompt let the model think before answering?",
    ),
    widget: {
      type: "compare",
      rounds: [
        {
          goal: t(
            "Do‘konda daftar 4500 so‘m, ruchka 2000 so‘m. Ali 3 ta daftar va 4 ta ruchka oldi, 50 000 so‘m berdi. Qaytim qancha? (To‘g‘ri javob: 28 500)",
            "A notebook costs 4,500 so‘m, a pen 2,000. Ali buys 3 notebooks and 4 pens and pays 50,000. What’s the change? (Correct: 28,500)",
          ),
          a: {
            prompt:
              "Daftar 4500 so‘m, ruchka 2000 so‘m. Ali 3 ta daftar va 4 ta ruchka olib, 50 000 so‘m berdi. Qaytimni faqat son bilan yoz.",
            output: "30 500",
          },
          b: {
            prompt:
              "Daftar 4500 so‘m, ruchka 2000 so‘m. Ali 3 ta daftar va 4 ta ruchka olib, 50 000 so‘m berdi. Qaytim qancha?\nAvval har bir mahsulot narxini alohida hisobla, keyin jamini, so‘ng qaytimni. Oxirgi qatorda faqat “Javob: …” yoz.",
            output:
              "Daftarlar: 3 × 4500 = 13 500\nRuchkalar: 4 × 2000 = 8 000\nJami: 13 500 + 8 000 = 21 500\nQaytim: 50 000 − 21 500 = 28 500\nJavob: 28 500",
          },
          better: "b",
          explain: t(
            "A da model hisobni “ko‘z bilan” qildi va adashdi. B da qadamlar yozildi — har biri oldingisiga tayandi va natija to‘g‘ri chiqdi. Oxirgi qator formati javobni dastur bilan ajratib olishni ham osonlashtiradi.",
            "In A the model did the sum “by eye” and slipped. In B the steps were written out, each built on the last, and the result was right. The final-line format also makes the answer easy for code to pull out.",
          ),
        },
        {
          goal: t(
            "Fransuzcha “Bonjour” so‘zini o‘zbekchaga tarjima qilish.",
            "Translating the French word “Bonjour” into English.",
          ),
          a: {
            prompt:
              "“Bonjour” so‘zini o‘zbekchaga tarjima qil. Faqat tarjimani yoz.",
            output: "Salom",
          },
          b: {
            prompt:
              "“Bonjour” so‘zini o‘zbekchaga tarjima qil. Javob berishdan oldin so‘zning kelib chiqishi, grammatikasi va ishlatilish kontekstini bosqichma-bosqich batafsil tahlil qil.",
            output:
              "1-qadam: “Bonjour” fransuz tilidagi so‘z bo‘lib, “bon” (yaxshi) va “jour” (kun) qismlaridan tashkil topgan. 2-qadam: Grammatik jihatdan… 3-qadam: Kontekst… Xulosa: “Salom” yoki “Xayrli kun”.",
          },
          better: "a",
          explain: t(
            "Oddiy tarjima uchun fikrlash qadamlari kerak emas: ular javobni uzaytiradi, vaqt va tokenni behuda sarflaydi. Chain-of-thought — murakkab vazifalar uchun.",
            "A simple translation needs no reasoning steps: they lengthen the answer and waste time and tokens. Chain-of-thought is for complex tasks.",
          ),
        },
      ],
    },
  },
  {
    id: 2,
    group: G1,
    title: t(
      "Fikrlash va javobni ajratish",
      "Separating the thinking from the answer",
    ),
    minutes: 8,
    intro: t(
      "Foydalanuvchi modelning qoralamasini ko‘rishi shart emas. Fikrlash va yakuniy javobni teglar bilan ajratsangiz, dastur faqat javobni ko‘rsatadi.",
      "Users don’t need to see the model’s scratch work. Separate the thinking and the final answer with tags and your app shows only the answer.",
    ),
    analogy: t(
      "Oshpaz oshxonada tajriba qiladi, mehmonga esa faqat tayyor taom chiqadi.",
      "A cook experiments in the kitchen; the guest is served only the finished dish.",
    ),
    theory: [
      t(
        "Promptda yozing: “Avval <fikrlash> teglari ichida tahlil qil, keyin yakuniy javobni <javob> ichida ber.” Dastur faqat <javob> qismini ajratib oladi.",
        "Write in the prompt: “First analyse inside <thinking> tags, then give the final answer inside <answer>.” Your code pulls out only the <answer> part.",
      ),
      t(
        "Bu tekshirishni ham osonlashtiradi: noto‘g‘ri javob bo‘lsa, <fikrlash> qismida model qayerda adashganini ko‘rasiz va promptni aniq tuzatasiz.",
        "It also makes debugging easy: if the answer is wrong, <thinking> shows where the model went astray, so you can fix the prompt precisely.",
      ),
      t(
        "Muhim: fikrlash matni ham model tomonidan yaratilgan va xato bo‘lishi mumkin — u “haqiqiy ichki jarayon” ning aniq yozuvi emas.",
        "Note: the thinking text is generated too and can be wrong — it isn’t an exact record of the model’s inner process.",
      ),
    ],
    task: t(
      "Tuzilgan fikrlash promptining har bir qismini bosib o‘qing.",
      "Click each part of the structured-thinking prompt and read it.",
    ),
    hint: t("Barcha rangli qismlarni bosing.", "Click every highlighted part."),
    widget: {
      type: "anatomy",
      lines: [
        [
          {
            text: "Quyidagi shikoyatni o‘qi va qaysi bo‘limga yuborishni hal qil:",
            id: "task",
          },
        ],
        [{ text: "<shikoyat>{{matn}}</shikoyat>", id: "data" }],
        [
          {
            text: "Bo‘limlar: Yetkazib berish, To‘lov, Mahsulot sifati, Boshqa.",
            id: "options",
          },
        ],
        [
          {
            text: "Avval <fikrlash> ichida: asosiy muammo nima, qaysi so‘zlar dalil?",
            id: "think",
          },
        ],
        [
          {
            text: "Keyin <javob> ichida faqat bo‘lim nomini yoz.",
            id: "answer",
          },
        ],
      ],
      parts: [
        {
          id: "task",
          title: t("Vazifa", "Task"),
          body: t(
            "Aniq qaror: qaysi bo‘limga.",
            "A clear decision: which department.",
          ),
        },
        {
          id: "data",
          title: t("Ma’lumot", "Material"),
          body: t(
            "Mijoz matni teg ichida — ko‘rsatmadan ajratilgan.",
            "The customer’s text in a tag — set apart from the instructions.",
          ),
        },
        {
          id: "options",
          title: t("Variantlar ro‘yxati", "The list of options"),
          body: t(
            "Yopiq ro‘yxat: model faqat shulardan tanlaydi, yangisini o‘ylab topmaydi.",
            "A closed list: the model picks only from these and doesn’t invent new ones.",
          ),
        },
        {
          id: "think",
          title: t("Fikrlash bloki", "The thinking block"),
          body: t(
            "Model qarordan oldin dalillarni yozadi — aniqlik oshadi va xatoni topish oson.",
            "The model writes its evidence before deciding — more accurate, and errors are easy to find.",
          ),
        },
        {
          id: "answer",
          title: t("Javob bloki", "The answer block"),
          body: t(
            "Dastur faqat shu qismni o‘qiydi; foydalanuvchi qoralamani ko‘rmaydi.",
            "Code reads only this part; the user never sees the scratch work.",
          ),
        },
      ],
    },
  },
  {
    id: 3,
    group: G2,
    title: t("Vazifani bo‘laklarga ajratish", "Breaking a task down"),
    minutes: 9,
    intro: t(
      "Bitta ulkan prompt bilan “hammasini birdan” so‘rash — xatolarning eng keng tarqalgan sababi. Katta vazifani kichik, aniq qadamlarga bo‘ling.",
      "Asking for “everything at once” in one giant prompt is a top cause of errors. Split a big job into small, clear steps.",
    ),
    analogy: t(
      "Uy qurishda bitta odam bir kunda hamma narsani qilmaydi: avval poydevor, keyin devor, keyin tom — har birining o‘z tekshiruvi bor.",
      "Nobody builds a house all in one day: foundation, then walls, then roof — each with its own inspection.",
    ),
    theory: [
      t(
        "Belgilar: vazifada bir nechta turli ish bor (o‘qish, tahlil qilish, yozish, tarjima), natija uzun, yoki har bosqichni alohida tekshirish kerak.",
        "Signs: the job mixes several kinds of work (reading, analysing, writing, translating), the output is long, or each stage needs its own check.",
      ),
      t(
        "Har bir kichik qadamning bitta aniq maqsadi bo‘lsin. Shunda har bir promptni alohida sinab, alohida yaxshilash mumkin.",
        "Give each small step one clear goal. Then each prompt can be tested and improved on its own.",
      ),
      t(
        "Oddiy vazifani bo‘lish shart emas: “xatni rasmiylashtir” bitta promptda yaxshi bajariladi.",
        "Don’t split a simple task: “make this email formal” works fine in one prompt.",
      ),
    ],
    task: t(
      "Har bir vazifani joylang: bitta prompt yetadimi yoki uni bir necha qadamga bo‘lgan ma’qulmi?",
      "Sort each task: is one prompt enough, or is it better split into several steps?",
    ),
    hint: t(
      "Bir nechta turdagi ish va uzun natija — qadamlarga bo‘ling.",
      "Several kinds of work and a long output — split it.",
    ),
    widget: {
      type: "sort",
      buckets: [
        { id: "one", label: t("Bitta prompt yetadi", "One prompt is enough") },
        {
          id: "chain",
          label: t("Qadamlarga bo‘lish kerak", "Split into steps"),
        },
      ],
      items: [
        {
          label: t("Xatni rasmiy ohangga o‘tkazish", "Making an email formal"),
          bucket: "one",
        },
        {
          label: t(
            "Jumlani inglizchaga tarjima qilish",
            "Translating a sentence",
          ),
          bucket: "one",
        },
        {
          label: t(
            "Matndan 5 ta kalit so‘z ajratish",
            "Pulling 5 keywords from a text",
          ),
          bucket: "one",
        },
        {
          label: t(
            "50 sahifalik shartnomani o‘qib, xavfli bandlarni topish va rahbarga xulosa yozish",
            "Reading a 50-page contract, finding risky clauses and writing a summary for the boss",
          ),
          bucket: "chain",
        },
        {
          label: t(
            "200 ta mijoz sharhini tasniflash, statistikasini chiqarish va hisobot tayyorlash",
            "Classifying 200 reviews, computing stats and preparing a report",
          ),
          bucket: "chain",
        },
        {
          label: t(
            "Kursning 10 ta darsi uchun reja, matn va testlar tayyorlash",
            "Preparing plans, texts and tests for a 10-lesson course",
          ),
          bucket: "chain",
        },
      ],
    },
  },
  {
    id: 4,
    group: G2,
    title: t("Prompt zanjiri (chaining)", "Prompt chaining"),
    minutes: 10,
    intro: t(
      "Prompt zanjiri — bir promptning natijasi keyingisining kirishi bo‘ladigan ketma-ketlik. Har bo‘g‘in kichik, tekshiriladigan ish bajaradi.",
      "A prompt chain is a sequence where one prompt’s output becomes the next one’s input. Each link does a small, checkable job.",
    ),
    analogy: t(
      "Zavod konveyeri: bir stansiya kesadi, ikkinchisi payvandlaydi, uchinchisi bo‘yaydi — va har birida sifat nazorati bor.",
      "A factory line: one station cuts, the next welds, the third paints — with a quality check at each.",
    ),
    theory: [
      t(
        "Misol: 1) hujjatdan faktlarni JSON ko‘rinishida ajrat → 2) faktlarni xavf bo‘yicha baholab, tartibla → 3) rahbar uchun 1 sahifalik xulosa yoz. Har bosqich natijasini dastur tekshiradi.",
        "Example: 1) extract the facts from a document as JSON → 2) rate and rank them by risk → 3) write a one-page summary for the boss. Code checks each stage’s output.",
      ),
      t(
        "Bo‘g‘inlar orasida ma’lumot teglar yoki JSON orqali uzatiladi — aniq tuzilma keyingi promptning ishini osonlashtiradi.",
        "Data passes between links in tags or JSON — a clear structure makes the next prompt’s job easier.",
      ),
      t(
        "Afzalligi: xato qaysi bosqichda ekanini aniq ko‘rasiz, har bo‘g‘inga mos model va temperature tanlaysiz, bosqichlarni parallel bajarish mumkin.",
        "Benefits: you see exactly which stage failed, choose a model and temperature per link, and can run stages in parallel.",
      ),
    ],
    task: t(
      "Shartnomani tahlil qiluvchi uch bo‘g‘inli zanjirni oxirigacha kuzating.",
      "Follow a three-link chain that analyses a contract, all the way through.",
    ),
    hint: t(
      "“Keyingi” tugmasini bosib, har bir xabar qayerga ketishini ko‘ring.",
      "Press “Next” and watch where each message goes.",
    ),
    widget: {
      type: "sequence",
      actors: [
        { id: "user", label: t("Ilova", "App"), icon: "laptop" },
        { id: "p1", label: t("1: Ajratish", "1: Extract"), icon: "terminal" },
        { id: "p2", label: t("2: Baholash", "2: Rate"), icon: "shield" },
        { id: "p3", label: t("3: Xulosa", "3: Summarise"), icon: "server" },
      ],
      steps: [
        {
          from: "user",
          to: "p1",
          label: "<shartnoma>…</shartnoma>",
          detail: t(
            "Ilova shartnoma matnini birinchi promptga yuboradi: “Barcha majburiyat, muddat va jarima bandlarini JSON ro‘yxat qilib ajrat.”",
            "The app sends the contract to the first prompt: “Extract every obligation, deadline and penalty clause as a JSON list.”",
          ),
        },
        {
          from: "p1",
          to: "user",
          label: "[{band, matn}, …]",
          detail: t(
            "Natija — JSON. Ilova uni tekshiradi: format to‘g‘rimi, bo‘sh emasmi? Xato bo‘lsa, shu bosqich qayta ishlanadi.",
            "The result is JSON. The app checks it: valid format, not empty? If not, only this stage reruns.",
          ),
          tone: "ok",
        },
        {
          from: "user",
          to: "p2",
          label: "JSON → xavf?",
          detail: t(
            "Ikkinchi prompt faqat bandlar ro‘yxatini oladi: “Har bir bandni xavf darajasi (yuqori/o‘rta/past) bo‘yicha baholab, sababini yoz.”",
            "The second prompt gets only the clause list: “Rate each clause high/medium/low risk and give the reason.”",
          ),
        },
        {
          from: "p2",
          to: "user",
          label: "[{band, xavf, sabab}]",
          detail: t(
            "Baholangan ro‘yxat qaytadi. Bu bosqichni temperature 0 bilan ishlatish mumkin — barqaror baholash uchun.",
            "The rated list comes back. This stage can run at temperature 0 for consistent ratings.",
          ),
          tone: "ok",
        },
        {
          from: "user",
          to: "p3",
          label: "yuqori xavflar",
          detail: t(
            "Uchinchi prompt faqat yuqori xavfli bandlarni oladi: “Rahbar uchun 1 sahifalik, jargonsiz xulosa yoz.”",
            "The third prompt gets only high-risk clauses: “Write a one-page, jargon-free summary for the boss.”",
          ),
        },
        {
          from: "p3",
          to: "user",
          label: "xulosa.md",
          detail: t(
            "Tayyor xulosa. Har bo‘g‘in kichik, alohida sinalgan — butun zanjir bitta ulkan promptdan ancha ishonchli.",
            "The finished summary. Each link is small and tested on its own — the chain is far more reliable than one giant prompt.",
          ),
          tone: "ok",
        },
      ],
    },
  },
  {
    id: 5,
    group: G2,
    title: t("O‘z-o‘zini tekshirish va tanqid", "Self-checking and critique"),
    minutes: 9,
    intro: t(
      "Model o‘z javobini mezonlar bo‘yicha qayta ko‘rib chiqsa, ko‘p xatolarni o‘zi topadi. Bu usul “self-critique” yoki “reflection” deyiladi.",
      "When a model reviews its own answer against criteria, it catches many of its own mistakes. This is called self-critique or reflection.",
    ),
    analogy: t(
      "Insho yozib bo‘lgach, uni ertasi kuni yangi ko‘z bilan o‘qiysiz — xatolar o‘zi ko‘rinadi.",
      "After writing an essay you reread it the next day with fresh eyes — the mistakes jump out.",
    ),
    theory: [
      t(
        "Ikki bosqichli usul: 1) qoralama yoz; 2) qoralamani aniq ro‘yxat bo‘yicha tekshir (faktlar, talablar, uzunlik, ohang) va tuzatilgan versiyani ber.",
        "A two-pass method: 1) write a draft; 2) check the draft against an explicit list (facts, requirements, length, tone) and give a corrected version.",
      ),
      t(
        "Tekshiruv mezonlari aniq bo‘lsin: “yaxshilab tekshir” emas, “har bir raqam manbada bormi? 100 so‘zdan oshmaganmi? har talab bajarildimi?”.",
        "Make the checks concrete: not “check it well” but “is every number in the source? under 100 words? every requirement met?”.",
      ),
      t(
        "Tekshiruvni alohida prompt (yoki boshqa model) bajarsa, ko‘proq xato topiladi — chunki u qoralamani yozgan “o‘ziga” xayrixoh emas.",
        "A separate prompt (or another model) doing the check finds more — it isn’t partial to “its own” draft.",
      ),
    ],
    task: t(
      "Har bir juftlikda ishonchliroq natija bergan promptni tanlang.",
      "In each pair, choose the prompt that gave the more reliable result.",
    ),
    hint: t(
      "Qaysi promptda aniq tekshiruv ro‘yxati bor?",
      "Which prompt includes a concrete checklist?",
    ),
    widget: {
      type: "compare",
      rounds: [
        {
          goal: t(
            "Mahsulot tavsifi: 60 so‘zgacha, uchta xususiyat, narx 249 000 so‘m.",
            "A product blurb: up to 60 words, three features, price 249,000 so‘m.",
          ),
          a: {
            prompt:
              "“AquaPro” suv idishi uchun tavsif yoz: 60 so‘zgacha, 3 xususiyat (12 soat sovuq saqlaydi, 750 ml, BPA’siz), narx 249 000 so‘m.\nYozib bo‘lgach, tekshir: (1) 60 so‘zdan oshmadimi? (2) uchala xususiyat bormi? (3) narx to‘g‘rimi? Har bandga ha/yo‘q yoz, “yo‘q” bo‘lsa tuzat va faqat yakuniy matnni <yakuniy> ichida ber.",
            output:
              "Tekshiruv: (1) 64 so‘z — yo‘q, qisqartiraman. (2) ha. (3) ha.\n<yakuniy>AquaPro — har kuni yoningizda! 750 ml hajm, 12 soat davomida ichimlikni sovuq saqlaydi va BPA’siz materialdan. Sport, o‘qish va sayohat uchun ideal. Narxi: 249 000 so‘m.</yakuniy>",
          },
          b: {
            prompt:
              "“AquaPro” suv idishi uchun tavsif yoz: 60 so‘zgacha, 3 xususiyat (12 soat sovuq saqlaydi, 750 ml, BPA’siz), narx 249 000 so‘m.",
            output:
              "AquaPro — sizning ishonchli hamrohingiz! Zamonaviy dizayn va yuqori sifatli materiallar bilan tayyorlangan bu idish 750 ml sig‘imga ega va ichimligingizni 12 soat davomida sovuq saqlaydi. U sport zalida, ofisda, maktabda va uzoq sayohatlarda sizga hamroh bo‘ladi. Faqat 299 000 so‘m!",
          },
          better: "a",
          explain: t(
            "B da model uzunlikni oshirdi, “BPA’siz”ni unutdi va narxni noto‘g‘ri yozdi. A dagi aniq tekshiruv ro‘yxati model o‘z xatosini (64 so‘z) topib tuzatishiga olib keldi.",
            "In B the model ran long, dropped “BPA-free” and got the price wrong. A’s concrete checklist made the model catch and fix its own slip (64 words).",
          ),
        },
      ],
    },
  },
  {
    id: 6,
    group: G2,
    title: t(
      "Prefill: javob boshini o‘zingiz yozing",
      "Prefill: writing the start of the answer",
    ),
    minutes: 8,
    intro: t(
      "Ko‘p API’larda model javobining birinchi so‘zlarini oldindan berish mumkin. Bu formatni va yo‘nalishni juda aniq boshqaradi.",
      "Many APIs let you supply the first words of the model’s reply. It steers format and direction very precisely.",
    ),
    analogy: t(
      "Xat shablonida “Hurmatli …” deb boshlab qo‘ysangiz, davomi albatta rasmiy bo‘ladi.",
      "Start a letter template with “Dear …” and the rest is sure to be formal.",
    ),
    theory: [
      t(
        "JSON kerak bo‘lsa, javobni “{” bilan boshlang — model “Albatta! Mana JSON:” kabi kirish so‘zlarini yozmaydi.",
        "Need JSON? Start the reply with “{” — the model won’t write “Sure! Here’s the JSON:”.",
      ),
      t(
        "Rolda qolishi uchun: javobni personaj nomi bilan boshlang, masalan “[Sardor, mijozlar bo‘limi]:”.",
        "To stay in character: start the reply with the persona’s name, like “[Sardor, support]:”.",
      ),
      t(
        "Prefill hamma joyda mavjud emas va reasoning rejimidagi ba’zi modellarda cheklangan — hujjatlarni tekshiring. Mavjud bo‘lmasa, structured output rejimi yoki aniq format ko‘rsatmasidan foydalaning.",
        "Prefill isn’t available everywhere and is limited on some reasoning-mode models — check the docs. Otherwise use structured output mode or a precise format instruction.",
      ),
    ],
    task: t("Savollarga javob bering.", "Answer the questions."),
    hint: t(
      "Prefill — javobning boshlanishi, prompt emas.",
      "Prefill is the start of the answer, not the prompt.",
    ),
    widget: {
      type: "quiz",
      questions: [
        {
          ask: t(
            "Model JSON’dan oldin “Albatta, mana natija:” deb yozyapti. Prefill bilan qanday to‘xtatasiz?",
            "The model writes “Sure, here’s the result:” before the JSON. How does prefill stop that?",
          ),
          options: [
            t("Javobni “{” bilan boshlab beraman", "Start the reply with “{”"),
            t("Promptga “ILTIMOS” deb qo‘shaman", "Add “PLEASE” to the prompt"),
            t("Temperature’ni 2 ga qo‘yaman", "Set temperature to 2"),
          ],
          answer: 0,
          explain: t(
            "Javob “{” dan boshlangani uchun model to‘g‘ridan-to‘g‘ri JSON’ni davom ettiradi.",
            "With the reply starting at “{”, the model goes straight on with the JSON.",
          ),
        },
        {
          ask: t("Prefill qayerga yoziladi?", "Where does prefill go?"),
          options: [
            t(
              "Assistant (model) javobining boshiga",
              "At the start of the assistant’s reply",
            ),
            t("System promptning oxiriga", "At the end of the system prompt"),
            t("Foydalanuvchi xabari oldiga", "Before the user’s message"),
          ],
          answer: 0,
          explain: t(
            "Prefill — model “o‘zi aytgan” deb davom ettiradigan javob boshlanishi.",
            "Prefill is the beginning of the reply, which the model continues as its own words.",
          ),
        },
        {
          ask: t(
            "Prefill mavjud bo‘lmasa, JSON uchun eng ishonchli yo‘l?",
            "Without prefill, what’s the most reliable route to JSON?",
          ),
          options: [
            t(
              "Structured output (JSON schema) rejimi",
              "Structured output (JSON schema) mode",
            ),
            t("Uzunroq prompt yozish", "Writing a longer prompt"),
            t("Bir necha marta so‘rash", "Asking several times"),
          ],
          answer: 0,
          explain: t(
            "Structured output formatni API darajasida kafolatlaydi.",
            "Structured output guarantees the format at the API level.",
          ),
        },
      ],
    },
  },
  {
    id: 7,
    group: G2,
    title: t(
      "Amaliyot: murakkab vazifa uchun prompt",
      "Practice: a prompt for a complex task",
    ),
    minutes: 12,
    intro: t(
      "Endi murakkab tahliliy vazifa uchun prompt yozing: aniq qadamlar, ajratilgan ma’lumot, tuzilgan natija.",
      "Now write a prompt for a complex analytical task: explicit steps, separated material, a structured result.",
    ),
    analogy: t(
      "Tergovchi rejasi: dalillarni yig‘, guvohlarni so‘roq qil, versiyalarni solishtir, xulosa yoz.",
      "A detective’s plan: gather evidence, question witnesses, compare theories, write the conclusion.",
    ),
    theory: [
      t(
        "Murakkab promptning tuzilmasi: rol → vazifa → ma’lumot (teglar ichida) → qadamlar (avval…, keyin…, oxirida…) → natija formati → cheklovlar.",
        "The shape of a complex prompt: role → task → material (in tags) → steps (first…, then…, finally…) → output format → constraints.",
      ),
    ],
    task: t(
      "Do‘kon sotuv ma’lumotlarini tahlil qiluvchi prompt yozing: rol, aniq vazifa, ma’lumot uchun teglar, fikrlash qadamlari, format va cheklovlar. Tahlilchi kamida 7 ball bersin.",
      "Write a prompt that analyses a shop’s sales data: a role, a clear task, tags for the data, reasoning steps, a format and constraints. Get at least 7 points from the analyzer.",
    ),
    hint: t(
      "Namuna: “Sen tajribali biznes tahlilchisan. Men do‘kon egasiman, keyingi oy uchun xarid rejasi kerak. <sotuvlar>{{csv}}</sotuvlar> ichidagi ma’lumotni tahlil qil. Avval eng ko‘p va eng kam sotilgan 5 tadan mahsulotni top, keyin oylik o‘zgarishni hisobla, oxirida xarid bo‘yicha 3 tavsiya ber. Natija: jadval va 3 bandli ro‘yxat, 200 so‘zdan oshmasin.”",
      "Sample: “You are an experienced business analyst. I’m a shop owner and need a purchasing plan for next month. Analyse the data in <sales>{{csv}}</sales>. First find the 5 best and 5 worst sellers, then compute the monthly change, finally give 3 purchasing recommendations. Output: a table and a 3-item list, no more than 200 words.”",
    ),
    widget: {
      type: "analyze",
      start: "Sotuvlarni tahlil qil.",
      need: ["role", "task", "delimiters", "steps", "format"],
      minScore: 7,
    },
  },
  {
    id: 8,
    group: G2,
    title: t("3-modul yakuni", "Module 3 wrap-up"),
    minutes: 6,
    intro: t(
      "Murakkab vazifalarni boshqarishning asosiy vositalarini tekshiramiz.",
      "Let’s check the main tools for managing complex tasks.",
    ),
    analogy: t(
      "Endi siz modelga nafaqat “nima”, balki “qanday” qilishni ham o‘rgatasiz.",
      "Now you teach the model not just what to do, but how.",
    ),
    theory: [
      t(
        "Chain-of-thought, fikrlash/javob ajratish, vazifani bo‘lish, zanjirlar, o‘z-o‘zini tekshirish va prefill — murakkab ishni boshqariladigan qiladi.",
        "Chain-of-thought, separating thinking from answers, splitting tasks, chains, self-checks and prefill make complex work manageable.",
      ),
    ],
    task: t("Savollarga javob bering.", "Answer the questions."),
    hint: t("Har dars g‘oyasini eslang.", "Recall each lesson’s idea."),
    widget: {
      type: "quiz",
      questions: [
        {
          ask: t(
            "Chain-of-thought qachon eng foydali?",
            "When is chain-of-thought most useful?",
          ),
          options: [
            t(
              "Ko‘p bosqichli hisob, mantiq va tahlilda",
              "In multi-step maths, logic and analysis",
            ),
            t("Bitta so‘zni tarjima qilishda", "Translating a single word"),
            t("Har qanday savolda", "For every question"),
          ],
          answer: 0,
          explain: t(
            "Oddiy vazifada u faqat javobni uzaytiradi.",
            "On simple tasks it only lengthens the answer.",
          ),
        },
        {
          ask: t(
            "Nega fikrlash va javob turli teglarga ajratiladi?",
            "Why separate thinking and answer into different tags?",
          ),
          options: [
            t(
              "Dastur faqat javobni ko‘rsatishi va xatoni topish oson bo‘lishi uchun",
              "So code shows only the answer and errors are easy to find",
            ),
            t("Model tezroq ishlashi uchun", "So the model runs faster"),
            t("Token tejash uchun", "To save tokens"),
          ],
          answer: 0,
          explain: t(
            "Fikrlash bloki debugging uchun foydali, foydalanuvchiga esa toza javob ko‘rsatiladi.",
            "The thinking block helps debugging; the user sees a clean answer.",
          ),
        },
        {
          ask: t(
            "Prompt zanjirining asosiy afzalligi?",
            "The main advantage of a prompt chain?",
          ),
          options: [
            t(
              "Har bosqichni alohida sinash va xato joyini aniq ko‘rish",
              "Testing each stage separately and seeing exactly where it fails",
            ),
            t("Har doim arzonroq", "It’s always cheaper"),
            t("Bitta promptdan qisqaroq", "It’s shorter than one prompt"),
          ],
          answer: 0,
          explain: t(
            "Kichik, tekshiriladigan bo‘g‘inlar butun tizimni ishonchli qiladi.",
            "Small, checkable links make the whole system reliable.",
          ),
        },
        {
          ask: t(
            "Self-critique uchun qaysi ko‘rsatma yaxshiroq?",
            "Which instruction is better for self-critique?",
          ),
          options: [
            t(
              "“Har raqam manbada bormi, 100 so‘zdan oshmadimi — tekshir”",
              "“Check: is every number in the source, is it under 100 words?”",
            ),
            t("“Yaxshilab tekshir”", "“Check it well”"),
            t("“Xatosiz yoz”", "“Write it without mistakes”"),
          ],
          answer: 0,
          explain: t(
            "Aniq mezonlar — samarali tekshiruv.",
            "Concrete criteria make the check effective.",
          ),
        },
      ],
    },
  },
];
