// Module 2 · Clear instructions: being specific, context and audience, roles
// and system prompts, output formats, delimiters and XML tags, and examples.
import type { PeLesson } from "./types";

const t = (uz: string, en: string) => ({ uz, en });
const G1 = t("Aniq ko‘rsatma", "Clear instructions");
const G2 = t("Tuzilma va misollar", "Structure and examples");

export const M2_LESSONS: PeLesson[] = [
  {
    id: 1,
    group: G1,
    title: t("Aniq va to‘g‘ridan-to‘g‘ri yozing", "Be clear and direct"),
    minutes: 9,
    intro: t(
      "Eng keng tarqalgan xato — modeldan “o‘zi tushunib olishini” kutish. Model fikringizni o‘qiy olmaydi: nimani xohlasangiz, shuni yozing.",
      "The most common mistake is expecting the model to “just get it”. It can’t read your mind: write down what you want.",
    ),
    analogy: t(
      "Taksiga “meni yaxshi joyga olib bor” deyish o‘rniga manzilni ayting. Haydovchi ajoyib, lekin qayerga borishingizni bilmaydi.",
      "Instead of telling a taxi “take me somewhere nice”, give the address. The driver is great but doesn’t know where you’re going.",
    ),
    theory: [
      t(
        "Noaniq so‘zlarni aniq mezonlar bilan almashtiring: “qisqa” → “3 jumla”, “yaxshi” → “7-sinf tushunadigan, misollar bilan”, “bir nechta” → “5 ta”.",
        "Swap vague words for concrete criteria: “short” → “3 sentences”, “good” → “a 7th grader can follow it, with examples”, “some” → “5”.",
      ),
      t(
        "Natijani nima uchun ishlatishingizni ayting: “Bu matn sayt bosh sahifasiga qo‘yiladi” — model shunga mos uzunlik va ohang tanlaydi.",
        "Say what you’ll use the result for: “This goes on the website’s home page” — the model picks a fitting length and tone.",
      ),
      t(
        "Agar ko‘p narsa so‘rasangiz, raqamlangan ro‘yxat qilib yozing. Model ketma-ket ko‘rsatmalarga aniqroq amal qiladi.",
        "If you ask for several things, write them as a numbered list. Models follow sequential instructions more precisely.",
      ),
      t(
        "“Qilma” o‘rniga “qil” deb yozing: “Murakkab so‘z ishlatma” dan ko‘ra “Oddiy, kundalik so‘zlar bilan yoz” yaxshiroq ishlaydi.",
        "Say what to do rather than what not to: “Use plain everyday words” works better than “Don’t use complex words”.",
      ),
    ],
    task: t(
      "Har bir juftlikda qaysi prompt foydalanuvchi maqsadiga yaxshiroq javob olishini tanlang.",
      "In each pair, choose the prompt that gets an answer closer to the user’s goal.",
    ),
    hint: t(
      "Aniq miqdor, auditoriya va maqsad yozilgan promptni qidiring.",
      "Look for the prompt with a clear number, audience and purpose.",
    ),
    widget: {
      type: "compare",
      rounds: [
        {
          goal: t(
            "O‘qituvchi 5-sinf uchun fotosintez haqida qisqa tushuntirish xohlaydi.",
            "A teacher wants a short explanation of photosynthesis for 5th graders.",
          ),
          a: {
            prompt: "Fotosintez haqida yoz.",
            output:
              "Fotosintez — yashil o‘simliklar, suvo‘tlar va ayrim bakteriyalarda xlorofill ishtirokida yorug‘lik energiyasi kimyoviy bog‘lar energiyasiga aylanadigan murakkab biokimyoviy jarayon. U yorug‘lik va qorong‘ilik fazalaridan iborat bo‘lib, Kalvin sikli…",
          },
          b: {
            prompt:
              "5-sinf o‘quvchilari uchun fotosintezni 4 jumlada tushuntir. Kundalik hayotdan bitta misol keltir va ilmiy atamalarni oddiy so‘zlar bilan izohla.",
            output:
              "O‘simliklar o‘z ovqatini o‘zi tayyorlaydi! Ular quyosh nurini, havodagi karbonat angidridni va ildiz orqali olgan suvni ishlatadi. Shu “oshxona” jarayoni fotosintez deyiladi, natijada biz nafas oladigan kislorod chiqadi. Masalan, xonadagi gulni derazaga qo‘ysangiz, u tezroq o‘sadi — chunki ko‘proq “ovqat” tayyorlaydi.",
          },
          better: "b",
          explain: t(
            "B auditoriyani (5-sinf), uzunlikni (4 jumla) va uslubni (misol, oddiy so‘zlar) belgilaydi. A ga model umumiy, ilmiy darslik uslubida javob berdi.",
            "B sets the audience (5th grade), the length (4 sentences) and the style (an example, plain words). To A the model answered in a general textbook style.",
          ),
        },
        {
          goal: t(
            "Do‘kon egasi mijozga buyurtma kechikkani uchun uzr so‘rash xati kerak.",
            "A shop owner needs an apology email to a customer whose order is late.",
          ),
          a: {
            prompt:
              "Mijozga xat yoz. Buyurtma №4512 2 kunga kechikdi, sababi — omborda inventarizatsiya. Uzr so‘ra, yangi yetkazish sanasi 14-dekabr ekanini ayt va keyingi xaridga 10% chegirma kodi WAIT10 ni taklif qil. Ohang — samimiy va qisqa, 80 so‘zgacha.",
            output:
              "Hurmatli mijoz! Buyurtmangiz (№4512) ombordagi inventarizatsiya sababli 2 kunga kechikkani uchun chin dildan uzr so‘raymiz. Yangi yetkazish sanasi — 14-dekabr. Sabringiz uchun keyingi xaridingizga 10% chegirma: WAIT10. Bizni tanlaganingiz uchun rahmat!",
          },
          b: {
            prompt: "Mijozga uzr so‘rash xatini yoz.",
            output:
              "Hurmatli [Mijoz ismi], yuzaga kelgan noqulaylik uchun chuqur uzr so‘raymiz. Biz har doim xizmat sifatini yaxshilashga intilamiz va bunday holatlar takrorlanmasligi uchun choralar ko‘ramiz. [Muammo tafsilotlari]…",
          },
          better: "a",
          explain: t(
            "A da model ishlatishi kerak bo‘lgan barcha faktlar bor. B ga model faktlarni bilmagani uchun [qavs] ichida bo‘sh joy qoldirdi — xatni yana qo‘lda to‘ldirish kerak.",
            "A gives the model every fact it needs. To B the model left [bracketed] blanks because it didn’t know the facts — you’d have to fill them in by hand.",
          ),
        },
      ],
    },
  },
  {
    id: 2,
    group: G1,
    title: t("Kontekst va auditoriya", "Context and audience"),
    minutes: 10,
    intro: t(
      "Bir xil savolga 10 yoshli bolaga ham, professorga ham javob berish mumkin — lekin javoblar butunlay boshqacha. Kontekst modelga qaysi javob kerakligini aytadi.",
      "You can answer the same question for a 10-year-old or a professor — but the answers differ completely. Context tells the model which one you need.",
    ),
    analogy: t(
      "Shifokorga “boshim og‘riyapti” deyish yetmaydi — qachondan, qanday, nima qilganingizni aytsangiz, aniq tashxis qo‘yadi.",
      "Telling a doctor “my head hurts” isn’t enough — say since when, how and what you did, and they diagnose precisely.",
    ),
    theory: [
      t(
        "Kontekst — vaziyat haqida modelga kerak bo‘lgan ma’lumot: siz kimsiz, natija qayerda ishlatiladi, nima allaqachon bor, qanday cheklovlar mavjud.",
        "Context is what the model needs to know about the situation: who you are, where the result will be used, what already exists, what constraints apply.",
      ),
      t(
        "Auditoriya — kim o‘qiydi yoki eshitadi. U so‘z tanlovi, chuqurlik, misollar va uzunlikni belgilaydi: “texnik bo‘lmagan rahbar”, “9-sinf o‘quvchilari”, “tajribali dasturchilar”.",
        "The audience is who reads or hears it. It sets word choice, depth, examples and length: “a non-technical manager”, “9th graders”, “experienced developers”.",
      ),
      t(
        "Maqsadni ham yozing: “ular xavfsiz parol tuzishni o‘rganishi kerak” — model shu maqsadga xizmat qilmaydigan narsalarni tashlab ketadi.",
        "Write the goal too: “they must learn to make a strong password” — the model leaves out what doesn’t serve that goal.",
      ),
    ],
    task: t(
      "Bu juda noaniq promptni kengaytiring: aniq vazifa, kontekst (nima uchun, qayerda) va auditoriyani qo‘shing. Tahlilchi kamida 4 ball bersin.",
      "Expand this very vague prompt: add a clear task, the context (why, where) and the audience. Get the analyzer to give it at least 4 points.",
    ),
    hint: t(
      "Masalan: “Maktab radiosida 3 daqiqalik chiqish uchun 8-sinf o‘quvchilariga parollar xavfsizligi haqida matn yoz. Maqsad — ular kuchli parol tuzishni o‘rganishi. 5 ta oddiy maslahat ber.”",
      "For example: “Write a 3-minute school-radio talk for 8th graders on password safety. The goal is that they learn to build a strong password. Give 5 simple tips.”",
    ),
    widget: {
      type: "analyze",
      start: "Parollar haqida yoz.",
      need: ["task", "context", "audience"],
      minScore: 4,
    },
  },
  {
    id: 3,
    group: G1,
    title: t("Rol berish va system prompt", "Roles and the system prompt"),
    minutes: 10,
    intro: t(
      "Modelga rol berish — “Sen tajribali muharrirsan” — uning bilim sohasini, ohangini va sifat mezonini bir jumlada sozlaydi.",
      "Giving the model a role — “You are an experienced editor” — tunes its field, tone and quality bar in a single sentence.",
    ),
    analogy: t(
      "Teatrda aktyorga rol beriladi: u shu qahramon kabi gapiradi va o‘ylaydi. Rol qancha aniq bo‘lsa, o‘yin shuncha ishonarli.",
      "In a theatre an actor is given a role and speaks and thinks like that character. The more precise the role, the more convincing the act.",
    ),
    theory: [
      t(
        "Chat API’larida ikki turdagi ko‘rsatma bor: system prompt (butun suhbat uchun doimiy qoidalar: rol, uslub, cheklovlar) va user xabarlari (har bir aniq so‘rov).",
        "Chat APIs have two kinds of instruction: the system prompt (standing rules for the whole conversation: role, style, limits) and user messages (each specific request).",
      ),
      t(
        "Yaxshi rol — umumiy “yordamchi” emas, balki aniq mutaxassis: “Sen 10 yillik tajribaga ega kiberxavfsizlik bo‘yicha SOC tahlilchisisan, hisobotlarni texnik bo‘lmagan rahbarlarga tushuntirasan.”",
        "A good role isn’t a generic “assistant” but a specific expert: “You are a SOC analyst with 10 years’ experience who explains reports to non-technical managers.”",
      ),
      t(
        "Rol ma’lumot o‘rnini bosmaydi: “Sen shifokorsan” deb yozish modelni haqiqiy shifokor qilmaydi. Rol uslub va yondashuvni sozlaydi, faktlarni esa baribir tekshirish kerak.",
        "A role doesn’t replace facts: writing “you are a doctor” doesn’t make the model a real doctor. The role tunes style and approach; facts still need checking.",
      ),
    ],
    task: t(
      "Har bir juftlikda maqsadga mosroq javob olgan promptni tanlang.",
      "In each pair, choose the prompt whose answer better fits the goal.",
    ),
    hint: t(
      "Rol vazifaga va auditoriyaga mos keladimi — shunga qarang.",
      "Check whether the role fits the task and the audience.",
    ),
    widget: {
      type: "compare",
      rounds: [
        {
          goal: t(
            "Startap asoschisi biznes rejasining zaif tomonlarini bilmoqchi.",
            "A startup founder wants to know the weak points of their business plan.",
          ),
          a: {
            prompt: "Biznes rejamni ko‘rib chiq: <reja>…</reja>",
            output:
              "Ajoyib reja! G‘oyangiz juda qiziqarli va bozorda talab bor. Jamoangiz kuchli ko‘rinadi. Omad tilayman!",
          },
          b: {
            prompt:
              "Sen 50 dan ortiq startapga sarmoya kiritgan, talabchan venchur investorsan. Quyidagi biznes rejadagi 5 ta eng katta xavfni aniqla va har biriga bittadan savol ber, investor sifatida nimani so‘ragan bo‘larding: <reja>…</reja>",
            output:
              "1) Mijoz jalb qilish narxi ko‘rsatilmagan — bitta mijoz sizga qanchaga tushadi? 2) Raqobatchilar tahlili faqat ikki kompaniyani qamraydi — bozor yetakchisi X dan qanday farq qilasiz? 3) 12 oyda 10 000 foydalanuvchi prognozi nimaga asoslangan?…",
          },
          better: "b",
          explain: t(
            "B dagi talabchan investor roli va aniq vazifa (5 ta xavf, savollar) tanqidiy, foydali javob berdi. A ga model “yoqimli” umumiy maqtov bilan javob berdi.",
            "B’s demanding-investor role and concrete task (5 risks, questions) produced a critical, useful answer. To A the model replied with pleasant, generic praise.",
          ),
        },
        {
          goal: t(
            "IT bo‘limi xodimlarga fishing haqida ogohlantiruvchi qisqa e’lon yozmoqchi.",
            "The IT department wants a short phishing warning for all staff.",
          ),
          a: {
            prompt:
              "Sen kiberxavfsizlik bo‘yicha xodimlarni o‘qitadigan mutaxassissan, texnik bo‘lmagan odamlar bilan sodda tilda gaplashasan. Barcha xodimlar uchun soxta “parolingiz eskirdi” xatlari haqida 5 jumlalik ogohlantirish yoz: belgilari va nima qilish kerakligi.",
            output:
              "Diqqat: “Parolingiz eskirdi, shu havola orqali yangilang” degan xatlar kelyapti — bu firibgarlik. Belgilari: yuboruvchi manzili g‘alati, shoshiltiradi, havola kompaniya saytiga olib bormaydi. Hech qachon havola orqali parol kiritmang. Shubhali xatni IT bo‘limiga (ichki raqam 105) yuboring. Parolingizni faqat portalning o‘zida o‘zgartiring.",
          },
          b: {
            prompt: "Sen kiberxavfsizlik ekspertisan. Fishing haqida yoz.",
            output:
              "Fishing — ijtimoiy muhandislik hujumlarining bir turi bo‘lib, unda tajovuzkorlar SMTP protokoli zaifliklari, domen spoofing, homoglif hujumlari va DMARC/SPF/DKIM siyosatlarining yo‘qligidan foydalanadi…",
          },
          better: "a",
          explain: t(
            "Ikkalasida rol bor, lekin B da auditoriya va vazifa yo‘q — model ekspertlarga mo‘ljallangan texnik matn yozdi. A da rol auditoriyaga mos (sodda til) va vazifa aniq.",
            "Both have a role, but B lacks an audience and a task — the model wrote technical text for experts. In A the role fits the audience (plain language) and the task is clear.",
          ),
        },
      ],
    },
  },
  {
    id: 4,
    group: G1,
    title: t("Natija formatini belgilang", "Specify the output format"),
    minutes: 10,
    intro: t(
      "Javobni qanday ko‘rinishda olishni aytsangiz, uni darhol ishlatish mumkin: jadvalni Excel’ga ko‘chirish, JSON’ni dasturga berish, ro‘yxatni slaydga qo‘yish.",
      "Say what shape you want the answer in and you can use it straight away: paste a table into Excel, feed JSON to a program, drop a list onto a slide.",
    ),
    analogy: t(
      "Buyurtma berayotganda “pitsa” deyish yetmaydi — o‘lchami, qo‘shimchalar va qutida yoki likopchada ekanini aytasiz.",
      "Ordering “a pizza” isn’t enough — you say the size, the toppings, and whether it’s boxed or on a plate.",
    ),
    theory: [
      t(
        "Tuzilma: “raqamlangan ro‘yxat”, “3 ustunli jadval: Atama | Ta’rif | Misol”, “sarlavhali 3 paragraf”, “faqat JSON, boshqa matnsiz”.",
        "Structure: “a numbered list”, “a 3-column table: Term | Definition | Example”, “3 paragraphs with headings”, “JSON only, no other text”.",
      ),
      t(
        "Uzunlik: so‘z, jumla yoki band soni bilan ayting. “Qisqa” har kim uchun har xil.",
        "Length: give it in words, sentences or items. “Short” means different things to different people.",
      ),
      t(
        'Dastur o‘qiydigan natija uchun aniq sxema bering va namunani ko‘rsating: {"ism": string, "yosh": number}. Ko‘p API’larda “structured output” rejimi formatni kafolatlaydi.',
        'For results a program reads, give an exact schema and show a sample: {"name": string, "age": number}. Many APIs have a “structured output” mode that guarantees the format.',
      ),
      t(
        "Modelga javobni qayerdan boshlashni ham aytish mumkin (prefill): masalan javob “{” bilan boshlanishini so‘rash — keraksiz kirish so‘zlarini yo‘qotadi.",
        "You can also tell the model where to start (prefill): asking for the answer to begin with “{” drops any chatty preamble.",
      ),
    ],
    task: t(
      "Promptga aniq format (ro‘yxat, jadval yoki JSON) va cheklov (masalan, son yoki uzunlik) qo‘shing. Tahlilchi kamida 4 ball bersin.",
      "Add a clear format (list, table or JSON) and a constraint (such as a number or a length) to the prompt. Get the analyzer to give at least 4 points.",
    ),
    hint: t(
      "Masalan: “… 3 ustunli jadval ko‘rinishida ber: Atama | Ta’rif | Misol. 8 ta atamadan oshmasin.”",
      "For example: “… as a 3-column table: Term | Definition | Example. No more than 8 terms.”",
    ),
    widget: {
      type: "analyze",
      start: "Kiberxavfsizlikdagi asosiy atamalarni tushuntir.",
      need: ["task", "format", "constraints"],
      minScore: 4,
    },
  },
  {
    id: 5,
    group: G2,
    title: t("Ajratgichlar va XML teglar", "Delimiters and XML tags"),
    minutes: 9,
    intro: t(
      "Promptda ko‘rsatma ham, ma’lumot ham bo‘lsa, ularni aralashtirib yubormang. Teglar modelga qaysi qism nima ekanini aniq ko‘rsatadi.",
      "When a prompt holds both instructions and material, don’t blend them. Tags show the model exactly which part is which.",
    ),
    analogy: t(
      "Hujjatlar papkasidagi ajratuvchi varaqlar: “Shartnoma”, “Hisob-faktura”, “Xatlar” — kerakli narsa tez topiladi va aralashmaydi.",
      "Divider tabs in a file folder: “Contract”, “Invoice”, “Letters” — you find things fast and nothing gets mixed up.",
    ),
    theory: [
      t(
        "XML uslubidagi teglar: <hujjat>…</hujjat>, <misol>…</misol>, <qoidalar>…</qoidalar>. Teg nomlari erkin, lekin mazmunli va izchil bo‘lsin.",
        "XML-style tags: <document>…</document>, <example>…</example>, <rules>…</rules>. Tag names are free, but keep them meaningful and consistent.",
      ),
      t(
        "Ko‘rsatmada teglarga murojaat qiling: “<shikoyat> ichidagi matnni tahlil qil”. Javobni ham teglar ichida so‘rash mumkin: “<xulosa> ichida yoz” — keyin uni dastur bilan oson ajratib olasiz.",
        "Refer to the tags in the instruction: “Analyse the text in <complaint>”. You can ask for tagged output too: “Write it inside <summary>” — then code can pull it out easily.",
      ),
      t(
        "Xavfsizlik foydasi: foydalanuvchi matni teg ichida bo‘lsa, model uni ko‘rsatma emas, ma’lumot deb qabul qilishi osonroq. Bu prompt injection’ga qarshi birinchi (lekin yetarli bo‘lmagan) himoya qatlami.",
        "A safety bonus: when user text sits inside a tag, the model more easily treats it as data rather than instructions. It’s a first (but not sufficient) layer against prompt injection.",
      ),
    ],
    task: t(
      "Teglar bilan tuzilgan promptning har bir qismini bosib, vazifasini o‘qing.",
      "Click each part of the tagged prompt and read what it does.",
    ),
    hint: t("Barcha rangli qismlarni bosing.", "Click every highlighted part."),
    widget: {
      type: "anatomy",
      lines: [
        [
          {
            text: "Sen mijozlar bilan ishlash bo‘limi rahbarisan.",
            id: "role",
          },
        ],
        [{ text: "<shikoyat>", id: "open" }],
        [
          {
            text: "Buyurtmam 5 kun kechikdi, hech kim telefonni ko‘tarmadi…",
            id: "data",
          },
        ],
        [{ text: "</shikoyat>", id: "close" }],
        [{ text: "<qoidalar>", id: "rules" }],
        [
          {
            text: "- Uzr so‘ra, aybni boshqalarga to‘nkama. - 70 so‘zdan oshmasin.",
            id: "rules2",
          },
        ],
        [{ text: "</qoidalar>", id: "rules3" }],
        [
          {
            text: "<shikoyat> ga <qoidalar> asosida javob yoz va uni <javob> teglari ichiga qo‘y.",
            id: "task",
          },
        ],
      ],
      parts: [
        {
          id: "role",
          title: t("Rol", "Role"),
          body: t(
            "Javob kim nomidan yozilishi.",
            "Whose voice the reply is written in.",
          ),
        },
        {
          id: "open",
          title: t("Ochuvchi teg", "Opening tag"),
          body: t(
            "Ma’lumot qayerdan boshlanishini bildiradi.",
            "Marks where the material begins.",
          ),
        },
        {
          id: "data",
          title: t("Ma’lumot", "Material"),
          body: t(
            "Mijoz matni — u ko‘rsatma emas, tahlil qilinadigan ma’lumot. Teglar buni modelga aniq ko‘rsatadi.",
            "The customer’s text — it’s material to work on, not instructions. The tags make that clear to the model.",
          ),
        },
        {
          id: "close",
          title: t("Yopuvchi teg", "Closing tag"),
          body: t(
            "Ma’lumot shu yerda tugaydi — keyingi matn yana ko‘rsatma.",
            "The material ends here — what follows is instructions again.",
          ),
        },
        {
          id: "rules",
          title: t("Qoidalar bloki", "Rules block"),
          body: t(
            "Cheklovlar alohida blokda — o‘qish va o‘zgartirish oson.",
            "Constraints in their own block — easy to read and to change.",
          ),
        },
        {
          id: "rules2",
          title: t("Qoidalar", "Rules"),
          body: t(
            "Ohang va uzunlik talabi.",
            "The tone and length requirements.",
          ),
        },
        {
          id: "rules3",
          title: t("Blok oxiri", "End of block"),
          body: t("Qoidalar shu yerda tugaydi.", "The rules end here."),
        },
        {
          id: "task",
          title: t(
            "Teglarga murojaat qiluvchi vazifa",
            "A task that refers to the tags",
          ),
          body: t(
            "Ko‘rsatma teglar nomi bilan aniq qismlarga ishora qiladi va javobni ham teg ichida so‘raydi — natijani dastur bilan ajratib olish oson.",
            "The instruction points to parts by tag name and asks for a tagged answer — easy for code to extract.",
          ),
        },
      ],
    },
  },
  {
    id: 6,
    group: G2,
    title: t(
      "Misollar bilan o‘rgatish (few-shot)",
      "Teaching by example (few-shot)",
    ),
    minutes: 10,
    intro: t(
      "Ba’zan formatni so‘z bilan tushuntirishdan ko‘ra bitta-ikkita namuna ko‘rsatish samaraliroq. Bu “few-shot prompting” deyiladi.",
      "Sometimes showing one or two samples works better than describing the format in words. This is called few-shot prompting.",
    ),
    analogy: t(
      "Yangi xodimga “hisobotni chiroyli yoz” deyish o‘rniga o‘tgan oyning namunali hisobotini berasiz — u uslubni darhol tushunadi.",
      "Instead of telling a new hire “write the report nicely”, you hand them last month’s model report — they get the style at once.",
    ),
    theory: [
      t(
        "Zero-shot — misolsiz, faqat ko‘rsatma. One-shot — bitta misol. Few-shot — 2–5 misol. Misollar format, uslub va murakkab qoidalarni (masalan, tasniflash chegaralarini) ko‘rsatadi.",
        "Zero-shot: instructions only. One-shot: one example. Few-shot: 2–5 examples. Examples show format, style and subtle rules (like where classification lines fall).",
      ),
      t(
        "Misollar xilma-xil bo‘lsin: hammasi bir xil bo‘lsa, model ularni so‘zma-so‘z takrorlashga moyil bo‘ladi. Chegaraviy holatlarni ham qo‘shing.",
        "Make examples varied: if they’re all alike, the model tends to copy them word for word. Include edge cases too.",
      ),
      t(
        "Misollarni <misol> teglari ichiga qo‘ying va ko‘rsatmadan ajrating. Model misollardagi xatolarni ham o‘rganadi — ularni diqqat bilan tekshiring.",
        "Put examples in <example> tags, apart from the instructions. The model learns the examples’ mistakes too — check them carefully.",
      ),
    ],
    task: t(
      "Har bir juftlikda kerakli formatga yaqinroq javob olgan promptni tanlang.",
      "In each pair, choose the prompt whose answer is closer to the wanted format.",
    ),
    hint: t(
      "Qaysi promptda natija namunasi ko‘rsatilgan?",
      "Which prompt shows a sample of the result?",
    ),
    widget: {
      type: "compare",
      rounds: [
        {
          goal: t(
            "Sharhlarni “ijobiy / salbiy / aralash” deb, bir so‘z bilan belgilash kerak.",
            "Reviews must be labelled with one word: positive / negative / mixed.",
          ),
          a: {
            prompt:
              "Sharhni baholab ber: “Yetkazish tez, lekin quti ezilgan edi.”",
            output:
              "Bu sharh asosan ijobiy deb hisoblash mumkin, chunki mijoz yetkazib berish tezligidan mamnun. Biroq qadoqlash bilan bog‘liq muammo ham qayd etilgan, shuning uchun…",
          },
          b: {
            prompt:
              "Sharhni bitta so‘z bilan belgila: ijobiy, salbiy yoki aralash.\n<misol>“Juda mazali, yana buyurtma beraman” → ijobiy</misol>\n<misol>“Sovuq keldi, pulimni qaytaring” → salbiy</misol>\n<misol>“Narxi yaxshi, lekin kuryer qo‘pol edi” → aralash</misol>\nSharh: “Yetkazish tez, lekin quti ezilgan edi.” →",
            output: "aralash",
          },
          better: "b",
          explain: t(
            "Misollar formatni (bitta so‘z) va chegarani (“yaxshi + yomon = aralash”) ko‘rsatdi. A ga model tushuntirish bilan uzun javob berdi — uni dastur bilan qayta ishlash qiyin.",
            "The examples showed the format (one word) and the boundary (“good + bad = mixed”). To A the model gave a long explanation — hard to process with code.",
          ),
        },
        {
          goal: t(
            "Mahsulot nomlaridan qisqa, emoji’li Instagram sarlavhalari kerak.",
            "Short Instagram captions with an emoji are needed from product names.",
          ),
          a: {
            prompt:
              "Mahsulot uchun Instagram sarlavhasi yoz.\n<misol>Mahsulot: Qahva “Tong” → ☕ Tongingizni “Tong” bilan boshlang!</misol>\n<misol>Mahsulot: Choy “Bahor” → 🍃 Har qultumda bahor nafasi.</misol>\nMahsulot: Asal “Tog‘” →",
            output: "🍯 Tog‘ cho‘qqilaridan dasturxoningizga — “Tog‘” asali.",
          },
          b: {
            prompt: "Asal “Tog‘” uchun Instagram sarlavhasi yoz.",
            output:
              "Tabiiy va foydali “Tog‘” asali sizni kutmoqda! Bu asal tog‘li hududlarda yig‘ilgan bo‘lib, tarkibida ko‘plab vitaminlar mavjud. #asal #tabiiy #foydali #sog‘lom #tog‘ #mazali",
          },
          better: "a",
          explain: t(
            "Ikki namuna uslubni — emoji + bitta qisqa jumla — aniq ko‘rsatdi. B dagi javob uzun va xeshteglar bilan to‘la.",
            "Two samples showed the style exactly — an emoji plus one short line. B’s answer is long and full of hashtags.",
          ),
        },
      ],
    },
  },
  {
    id: 7,
    group: G2,
    title: t(
      "Amaliyot: to‘liq prompt yozamiz",
      "Practice: writing a complete prompt",
    ),
    minutes: 12,
    intro: t(
      "Endi barcha qismlarni birlashtiring: rol, kontekst, auditoriya, vazifa, format va cheklovlar. Bu — professional promptning “skeleti”.",
      "Now combine every part: role, context, audience, task, format and constraints. This is the skeleton of a professional prompt.",
    ),
    analogy: t(
      "Arxitektor chizmasi: har bir xona, o‘lcham va material ko‘rsatilgan — quruvchi taxmin qilmaydi.",
      "An architect’s drawing: every room, size and material is marked — the builder doesn’t have to guess.",
    ),
    theory: [
      t(
        "Shablon: [Rol] Sen …san. [Kontekst] Men …, natija … uchun kerak. [Auditoriya] … o‘qiydi. [Vazifa] … qil. [Format] … ko‘rinishida. [Cheklovlar] …dan oshmasin, … ishlatma. [Ma’lumot] <teg>…</teg>.",
        "Template: [Role] You are … [Context] I’m …, the result is for … [Audience] … will read it. [Task] Do … [Format] As … [Constraints] No more than …, avoid … [Material] <tag>…</tag>.",
      ),
      t(
        "Tahlilchi — yordamchi, hakam emas: u promptda qaysi qismlar borligini ko‘rsatadi, lekin javob sifatini kafolatlamaydi. Haqiqiy tekshiruv — natijani sinash (4-modulda o‘rganamiz).",
        "The analyzer is a helper, not a judge: it shows which parts the prompt has but can’t guarantee answer quality. The real check is testing the output (module 4).",
      ),
    ],
    task: t(
      "Quyidagi qisqa so‘rovni to‘liq professional promptga aylantiring: rol, vazifa, kontekst, auditoriya, format va cheklovlar bo‘lsin. Tahlilchi kamida 7 ball bersin.",
      "Turn the short request below into a complete professional prompt with a role, task, context, audience, format and constraints. Get the analyzer to at least 7 points.",
    ),
    hint: t(
      "Namuna: “Sen tajribali sayohat bloggerisan. Men Samarqandga birinchi marta keladigan xorijlik talabalar uchun qo‘llanma tayyorlayapman. 2 kunlik sayohat rejasini tuz: jadval ko‘rinishida (Kun | Vaqt | Joy | Nima uchun boriladi). Har kun 4 ta joydan oshmasin, ohang — do‘stona, narxlarni so‘mda yoz. Masalan: 1-kun, 09:00, Registon — …”",
      "Sample: “You are an experienced travel blogger. I’m preparing a guide for international students visiting Samarkand for the first time. Write a 2-day itinerary as a table (Day | Time | Place | Why go). No more than 4 places a day, friendly tone, prices in so‘m. For example: Day 1, 09:00, Registan — …”",
    ),
    widget: {
      type: "analyze",
      start: "Samarqandga sayohat rejasi.",
      need: ["role", "task", "context", "audience", "format", "constraints"],
      minScore: 7,
    },
  },
  {
    id: 8,
    group: G2,
    title: t("2-modul yakuni", "Module 2 wrap-up"),
    minutes: 6,
    intro: t(
      "Aniq ko‘rsatma yozish — prompt muhandisligining 80 foizi. Keling, asosiy qoidalarni tekshiramiz.",
      "Writing clear instructions is 80% of prompt engineering. Let’s check the key rules.",
    ),
    analogy: t(
      "Yaxshi topshiriq — yarim bajarilgan ish.",
      "A good brief is half the work done.",
    ),
    theory: [
      t(
        "Aniqlik, kontekst, auditoriya, rol, format, ajratgichlar va misollar — bu yettilik ko‘pchilik vazifalarda natijani keskin yaxshilaydi.",
        "Clarity, context, audience, role, format, delimiters and examples — these seven lift results sharply on most tasks.",
      ),
    ],
    task: t("Savollarga javob bering.", "Answer the questions."),
    hint: t("Har bir dars g‘oyasini eslang.", "Recall each lesson’s idea."),
    widget: {
      type: "quiz",
      questions: [
        {
          ask: t(
            "“Qisqa yoz” o‘rniga qaysi ko‘rsatma yaxshiroq?",
            "Which instruction beats “write it short”?",
          ),
          options: [
            t("“3 jumlada yoz”", "“Write it in 3 sentences”"),
            t("“Juda qisqa yoz”", "“Write it very short”"),
            t("“Uzun yozma”", "“Don’t write long”"),
          ],
          answer: 0,
          explain: t(
            "Aniq miqdor noaniqlikni yo‘qotadi.",
            "A concrete number removes ambiguity.",
          ),
        },
        {
          ask: t(
            "Foydalanuvchi matnini ko‘rsatmadan ajratish uchun nima ishlatiladi?",
            "What separates user text from the instructions?",
          ),
          options: [
            t(
              '<matn>…</matn> kabi teglar yoki """ ajratgichlar',
              'Tags like <text>…</text> or """ delimiters',
            ),
            t("Katta harflar", "Capital letters"),
            t("Undov belgisi", "Exclamation marks"),
          ],
          answer: 0,
          explain: t(
            "Teglar ma’lumot qayerda boshlanib tugashini aniq ko‘rsatadi.",
            "Tags show exactly where the material starts and ends.",
          ),
        },
        {
          ask: t("Few-shot prompting nima?", "What is few-shot prompting?"),
          options: [
            t(
              "Promptga natijaning bir nechta namunasini qo‘shish",
              "Adding a few samples of the result to the prompt",
            ),
            t(
              "Modelga bir necha marta savol berish",
              "Asking the model several times",
            ),
            t("Qisqa prompt yozish", "Writing a short prompt"),
          ],
          answer: 0,
          explain: t(
            "Namunalar format va uslubni so‘zdan ko‘ra yaxshiroq ko‘rsatadi.",
            "Samples show format and style better than words do.",
          ),
        },
        {
          ask: t(
            "System prompt odatda nima uchun ishlatiladi?",
            "What is the system prompt usually for?",
          ),
          options: [
            t(
              "Butun suhbat uchun rol, uslub va doimiy qoidalar",
              "The role, style and standing rules for the whole conversation",
            ),
            t("Faqat birinchi savol uchun", "Only the first question"),
            t("Modelni tezlashtirish uchun", "Making the model faster"),
          ],
          answer: 0,
          explain: t(
            "Har bir xabarga takrorlanmaydigan doimiy ko‘rsatmalar system promptda turadi.",
            "Standing instructions that aren’t repeated each message live in the system prompt.",
          ),
        },
        {
          ask: t(
            "“Sen shifokorsan” rolini berish javobni tibbiy jihatdan ishonchli qiladimi?",
            "Does the role “you are a doctor” make the answer medically reliable?",
          ),
          options: [
            t(
              "Yo‘q — rol uslubni sozlaydi, faktlarni tekshirish kerak",
              "No — a role tunes style; facts still need checking",
            ),
            t("Ha, to‘liq ishonchli", "Yes, fully reliable"),
          ],
          answer: 0,
          explain: t(
            "Rol bilim qo‘shmaydi — faqat yondashuv va ohangni o‘zgartiradi.",
            "A role adds no knowledge — it only changes approach and tone.",
          ),
        },
      ],
    },
  },
];
