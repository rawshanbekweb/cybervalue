// More library templates across every field.
import type { Text } from "../anim-lab/types";
import type { LibraryPrompt } from "./library";

const t = (uz: string, en: string): Text => ({ uz, en });

export const LIBRARY_4: LibraryPrompt[] = [
  {
    id: "differentiate",
    category: "education",
    title: t("Topshiriqni darajalarga moslash", "Differentiate a task"),
    use: t(
      "Bir topshiriqni kuchli va qiynalayotgan o‘quvchilarga moslash.",
      "Adapting one task for stronger and struggling pupils.",
    ),
    prompt: t(
      "<topshiriq>{{topshiriq}}</topshiriq> ni {{sinf}}-sinf uchun uch darajada qayta yoz: A — yordamchi qadamlar va namunali boshlanish bilan, B — asl daraja, C — qo‘shimcha murakkab savol bilan. Maqsad bir xil qolsin.",
      "Rewrite <task>{{task}}</task> for grade {{grade}} at three levels: A — with scaffolded steps and a worked start, B — the original level, C — with an extra challenge question. Keep the learning goal the same.",
    ),
    techniques: ["delimiters", "audience", "format"],
  },
  {
    id: "study-guide",
    category: "education",
    title: t("Imtihonga tayyorlanish qo‘llanmasi", "Exam study guide"),
    use: t(
      "Mavzular bo‘yicha qisqa takrorlash materiali.",
      "A short revision sheet by topic.",
    ),
    prompt: t(
      "<mavzular>{{mavzular}}</mavzular> bo‘yicha {{sinf}}-sinf uchun imtihon qo‘llanmasi tuz: har mavzu — 3 asosiy fikr, 1 formula yoki qoida (bo‘lsa), 1 tipik xato, 2 mashq savoli (javoblar oxirida). 2 sahifadan oshmasin.",
      "Make an exam study guide for grade {{grade}} on <topics>{{topics}}</topics>: per topic — 3 key ideas, 1 formula or rule (if any), 1 common mistake, 2 practice questions (answers at the end). No more than 2 pages.",
    ),
    techniques: ["delimiters", "format", "constraints"],
  },
  {
    id: "analogy-maker",
    category: "education",
    title: t("O‘xshatish topish", "Analogy maker"),
    use: t(
      "Abstrakt tushunchani hayotiy misol bilan tushuntirish.",
      "Explaining an abstract idea with an everyday comparison.",
    ),
    prompt: t(
      "“{{tushuncha}}” uchun {{auditoriya}} ga tanish hayotdan 5 ta o‘xshatish ber. Har biri: o‘xshatish (1 jumla), qaysi jihati mos keladi, qayerda o‘xshatish “buziladi” (cheklovi).",
      "Give 5 everyday analogies for “{{concept}}” that {{audience}} would know. Each: the analogy (1 sentence), what it captures, and where it breaks down (its limit).",
    ),
    techniques: ["audience", "format", "constraints"],
  },
  {
    id: "language-partner",
    category: "education",
    title: t("Til o‘rganish sherigi", "Language practice partner"),
    use: t(
      "Chet tilida suhbat mashqi.",
      "Conversation practice in a foreign language.",
    ),
    prompt: t(
      "Sen {{til}} tilida suhbatdoshsan, mening darajam {{daraja}}. Mavzu: {{mavzu}}. Qisqa jumlalarda gaplash, har javobingdan keyin mening xatolarimni qavs ichida tuzat va bitta yangi so‘zni izohla. Men “stop” deguncha davom et.",
      "You are a {{language}} conversation partner; my level is {{level}}. Topic: {{topic}}. Speak in short sentences; after each reply, correct my mistakes in brackets and explain one new word. Continue until I say “stop”.",
    ),
    techniques: ["role", "audience", "constraints"],
  },
  {
    id: "docstrings",
    category: "coding",
    title: t("Izoh va docstring yozish", "Docstrings and comments"),
    use: t(
      "Kodga tushunarli hujjat qo‘shish.",
      "Adding clear documentation to code.",
    ),
    prompt: t(
      "<kod>{{kod}}</kod> dagi har funksiya uchun {{uslub}} uslubida docstring yoz: nima qiladi, parametrlar, qaytaradigan qiymat, xatolar, qisqa misol. Kod mantiqini o‘zgartirma; murakkab qatorlarga qisqa izoh qo‘sh.",
      "Write {{style}}-style docstrings for each function in <code>{{code}}</code>: what it does, parameters, return value, errors, a short example. Don’t change the logic; add brief comments to tricky lines.",
    ),
    techniques: ["delimiters", "format", "constraints"],
  },
  {
    id: "perf-review",
    category: "coding",
    title: t("Unumdorlikni tahlil qilish", "Performance review"),
    use: t("Sekin kodning sababini topish.", "Finding why code is slow."),
    prompt: t(
      "<kod>{{kod}}</kod> sekin ishlayapti (kirish hajmi: {{hajm}}). Murakkablikni (Big-O) bahola, eng qimmat 3 joyni ko‘rsat va har biriga tuzatish ber. O‘zgarishdan keyin xatti-harakat bir xil qolishini tekshiradigan test taklif qil.",
      "<code>{{code}}</code> is slow (input size: {{size}}). Estimate its complexity (Big-O), point out the 3 most expensive spots with a fix for each, and suggest a test proving behaviour stays the same after the change.",
    ),
    techniques: ["delimiters", "steps", "format"],
  },
  {
    id: "schema-design",
    category: "coding",
    title: t("Ma’lumotlar bazasi sxemasi", "Database schema design"),
    use: t(
      "Yangi ilova uchun jadvallar loyihasi.",
      "Designing tables for a new app.",
    ),
    prompt: t(
      "Ilova: {{tavsif}}. {{dbms}} uchun sxema loyihala: jadvallar, ustunlar va turlari, birlamchi va tashqi kalitlar, indekslar. Keyin CREATE TABLE so‘rovlari va 3 ta asosiy so‘rov namunasi. Har muhim qaroringni bir jumlada asosla.",
      "App: {{description}}. Design a {{dbms}} schema: tables, columns and types, primary and foreign keys, indexes. Then the CREATE TABLE statements and 3 sample core queries. Justify each important decision in one sentence.",
    ),
    techniques: ["context", "format", "steps"],
  },
  {
    id: "pr-description",
    category: "coding",
    title: t("Pull request tavsifi", "Pull request description"),
    use: t(
      "Ko‘rib chiquvchiga tushunarli PR matni.",
      "A PR text reviewers can follow.",
    ),
    prompt: t(
      "<diff>{{diff}}</diff> uchun PR tavsifi yoz: Nima o‘zgardi (3 band), Nega, Qanday tekshirildi, Ko‘rib chiquvchi e’tibor berishi kerak bo‘lgan joylar. Markdown, 150 so‘zgacha. Diff’da yo‘q narsani da’vo qilma.",
      "Write a PR description for <diff>{{diff}}</diff>: What changed (3 bullets), Why, How it was tested, Where reviewers should look closely. Markdown, up to 150 words. Claim nothing not in the diff.",
    ),
    techniques: ["delimiters", "format", "constraints"],
  },
  {
    id: "error-messages",
    category: "coding",
    title: t("Foydalanuvchiga xato xabarlari", "User-facing error messages"),
    use: t(
      "Texnik xatolarni tushunarli matnga aylantirish.",
      "Turning technical errors into helpful text.",
    ),
    prompt: t(
      "Quyidagi texnik xatolar uchun foydalanuvchiga ko‘rinadigan xabar yoz: {{xatolar}}. Har xabar: nima bo‘ldi (oddiy tilda), foydalanuvchi nima qila oladi, 25 so‘zgacha. Ayblovchi ohang va texnik atamalarsiz. Jadval: kod | xabar.",
      "Write user-facing messages for these technical errors: {{errors}}. Each: what happened (plain words), what the user can do, up to 25 words. No blaming tone, no jargon. Table: code | message.",
    ),
    techniques: ["audience", "tone", "format"],
  },
  {
    id: "cve-explainer",
    category: "security",
    title: t(
      "Zaiflikni dasturchilarga tushuntirish",
      "Explain a vulnerability to developers",
    ),
    use: t(
      "Xavfsizlik e’lonini jamoa uchun amaliy qilish.",
      "Making a security advisory actionable for a team.",
    ),
    prompt: t(
      "<elon>{{xavfsizlik_eloni}}</elon> ni bizning jamoa ({{stek}}) uchun tushuntir: zaiflik nima (2 jumla), bizga ta’sir qiladimi va qanday tekshirish mumkin, yangilash yoki vaqtinchalik himoya qadamlari. Faqat e’londagi ma’lumot; noaniq joyni ochiq ayt.",
      "Explain <advisory>{{security_advisory}}</advisory> for our team ({{stack}}): what the weakness is (2 sentences), whether it affects us and how to check, upgrade or interim mitigation steps. Only information from the advisory; state uncertainties plainly.",
    ),
    techniques: ["delimiters", "context", "steps"],
  },
  {
    id: "ir-checklist",
    category: "security",
    title: t("Hodisaga javob nazorat ro‘yxati", "Incident response checklist"),
    use: t(
      "Hodisa paytida nima qilishni oldindan tayyorlash.",
      "Preparing what to do during an incident.",
    ),
    prompt: t(
      "{{tashkilot}} uchun “{{hodisa_turi}}” hodisasiga javob nazorat ro‘yxatini tuz: aniqlash, cheklash, yo‘q qilish, tiklash, xulosa. Har bosqichda 3–5 aniq harakat, mas’ul rol va kimga xabar berish. Sodda, chop etishga mos.",
      "Write an incident response checklist for a “{{incident_type}}” incident at {{organisation}}: detect, contain, eradicate, recover, lessons learned. Each stage: 3–5 concrete actions, the owner role and who to notify. Plain and printable.",
    ),
    techniques: ["steps", "format", "constraints"],
  },
  {
    id: "privacy-explainer",
    category: "security",
    title: t(
      "Maxfiylik siyosatini soddalashtirish",
      "Privacy policy in plain words",
    ),
    use: t(
      "Uzun siyosatdan asosiy fikrlarni olish.",
      "Pulling the essentials from a long policy.",
    ),
    prompt: t(
      "<siyosat>{{matn}}</siyosat> ni oddiy foydalanuvchi uchun xulosala: qanday ma’lumot yig‘iladi, nima uchun, kimga beriladi, qancha saqlanadi, mening huquqlarim, qanday rad etaman. Har bandga matndan qisqa iqtibos qo‘sh. Matnda yo‘q bo‘lsa — “ko‘rsatilmagan”.",
      "Summarise <policy>{{text}}</policy> for an ordinary user: what data is collected, why, who it’s shared with, how long it’s kept, my rights, how to opt out. Add a short quote from the text to each point. If missing — “not stated”.",
    ),
    techniques: ["delimiters", "audience", "constraints"],
  },
  {
    id: "access-review",
    category: "security",
    title: t("Kirish huquqlarini ko‘rib chiqish", "Access review"),
    use: t(
      "Kimda ortiqcha huquq borligini topish.",
      "Finding who has more access than needed.",
    ),
    prompt: t(
      "<royxat>{{foydalanuvchi_va_huquqlar}}</royxat> va <rollar>{{rol_talablari}}</rollar> asosida eng kam huquq tamoyiliga zid holatlarni top. Jadval: foydalanuvchi | ortiqcha huquq | nega ortiqcha | tavsiya (olib tashlash/tekshirish). Qaror — inson tomonidan; sen faqat tavsiya ber.",
      "From <list>{{users_and_permissions}}</list> and <roles>{{role_requirements}}</roles>, find breaches of least privilege. Table: user | excess permission | why it’s excess | recommendation (remove/review). A person decides; you only recommend.",
    ),
    techniques: ["delimiters", "format", "constraints"],
  },
  {
    id: "persona",
    category: "business",
    title: t("Mijoz personasi", "Customer persona"),
    use: t(
      "Tadqiqot ma’lumotidan mijoz portreti.",
      "A customer profile from research data.",
    ),
    prompt: t(
      "<tadqiqot>{{intervyu_va_sorovnoma}}</tadqiqot> asosida 2 ta mijoz personasi tuz: ism (to‘qima), yosh oralig‘i, maqsadlar, og‘riqli nuqtalar, qaror qabul qilish omillari, bizning mahsulotdan kutganlari. Har xususiyat tadqiqotdagi qaysi faktga tayanishini ko‘rsat.",
      "From <research>{{interviews_and_surveys}}</research> create 2 customer personas: a made-up name, age range, goals, pain points, decision factors, what they expect from our product. Show which research fact each trait rests on.",
    ),
    techniques: ["delimiters", "format", "constraints"],
  },
  {
    id: "faq-builder",
    category: "business",
    title: t("Hujjatdan FAQ", "FAQ from documents"),
    use: t(
      "Mijozlar uchun savol-javob bo‘limi.",
      "A Q&A section for customers.",
    ),
    prompt: t(
      "<hujjatlar>{{matn}}</hujjatlar> asosida mijozlar uchun 12 ta FAQ tuz. Savollar mijoz tilida, javoblar 50 so‘zgacha va faqat hujjatdagi ma’lumotdan. Javob hujjatda bo‘lmagan muhim savollarni alohida “Javobsiz savollar” ro‘yxatiga yoz.",
      "Build 12 customer FAQs from <documents>{{text}}</documents>. Questions in the customer’s words, answers up to 50 words and only from the documents. List important questions the documents don’t answer under “Unanswered questions”.",
    ),
    techniques: ["delimiters", "constraints", "format"],
  },
  {
    id: "product-description",
    category: "business",
    title: t("Mahsulot tavsifi", "Product description"),
    use: t(
      "Onlayn do‘kon uchun sotuvchi matn.",
      "Selling copy for an online shop.",
    ),
    prompt: t(
      "{{mahsulot}} uchun onlayn do‘kon tavsifi yoz. Xususiyatlar: {{xususiyatlar}}. Auditoriya: {{auditoriya}}. Tuzilma: jozibali birinchi jumla, 4 ta foyda (xususiyat emas — mijozga nima beradi), texnik ma’lumotlar ro‘yxati. 120 so‘zgacha, mubolag‘asiz.",
      "Write an online shop description for {{product}}. Features: {{features}}. Audience: {{audience}}. Structure: a compelling first line, 4 benefits (not features — what it does for the buyer), a spec list. Up to 120 words, no exaggeration.",
    ),
    techniques: ["audience", "format", "constraints"],
  },
  {
    id: "okr-draft",
    category: "business",
    title: t("OKR qoralamasi", "OKR draft"),
    use: t(
      "Jamoa maqsadlarini o‘lchanadigan qilish.",
      "Making team goals measurable.",
    ),
    prompt: t(
      "{{jamoa}} jamoasi uchun {{davr}} ga OKR tuz. Strategik yo‘nalish: {{yonalish}}. 3 ta Objective (ilhomlantiruvchi, sifat), har biriga 3 ta Key Result (raqamli, muddatli, o‘lchanadigan). Har KR qanday o‘lchanishini yoz.",
      "Draft OKRs for the {{team}} team for {{period}}. Strategic direction: {{direction}}. 3 Objectives (inspiring, qualitative), each with 3 Key Results (numeric, time-bound, measurable). Say how each KR is measured.",
    ),
    techniques: ["context", "format", "constraints"],
  },
  {
    id: "press-release",
    category: "business",
    title: t("Press-reliz", "Press release"),
    use: t("Yangilik haqida rasmiy e’lon.", "An official news announcement."),
    prompt: t(
      "{{kompaniya}} uchun press-reliz yoz: {{yangilik}}. Tuzilma: sarlavha, shahar va sana, birinchi paragrafda kim-nima-qachon-qayerda-nega, rahbar iqtibosi ({{iqtibos_mazmuni}}), tafsilotlar, kompaniya haqida, media aloqa. 300 so‘zgacha. Berilmagan raqam yoki iqtibos uydirma.",
      "Write a press release for {{company}}: {{news}}. Structure: headline, city and date, a first paragraph with who-what-when-where-why, a leader quote ({{quote_gist}}), details, about the company, media contact. Up to 300 words. Invent no figures or quotes.",
    ),
    techniques: ["format", "constraints", "steps"],
  },
  {
    id: "cover-letter",
    category: "writing",
    title: t("Motivatsion xat", "Cover letter"),
    use: t(
      "Vakansiyaga mos shaxsiy xat.",
      "A personal letter tailored to a job.",
    ),
    prompt: t(
      "<vakansiya>{{vakansiya}}</vakansiya> va <tajriba>{{mening_tajribam}}</tajriba> asosida motivatsion xat yoz: nega aynan shu kompaniya, 2 ta mos yutug‘im (raqam bo‘lsa), nima olib kelaman, xushmuomala yakun. 250 so‘zgacha, shablon iboralarsiz, faqat berilgan faktlar.",
      "From <job>{{job_ad}}</job> and <experience>{{my_experience}}</experience> write a cover letter: why this company, 2 matching achievements (with numbers if given), what I’ll bring, a polite close. Up to 250 words, no clichés, only given facts.",
    ),
    techniques: ["delimiters", "constraints", "tone"],
  },
  {
    id: "slide-outline",
    category: "writing",
    title: t("Taqdimot rejasi", "Presentation outline"),
    use: t(
      "Slaydlar tuzilmasi va spiker matni.",
      "Slide structure and speaker notes.",
    ),
    prompt: t(
      "“{{mavzu}}” bo‘yicha {{daqiqa}} daqiqalik taqdimot uchun {{soni}} slayd rejasini tuz. Auditoriya: {{auditoriya}}. Har slayd: sarlavha, 3 tagacha qisqa band, vizual g‘oya, 2–3 jumlalik spiker matni. Oxirgi slayd — aniq chaqiriq.",
      "Outline {{count}} slides for a {{minutes}}-minute talk on “{{topic}}”. Audience: {{audience}}. Each slide: title, up to 3 short bullets, a visual idea, 2–3 sentences of speaker notes. The last slide is a clear call to action.",
    ),
    techniques: ["audience", "format", "constraints"],
  },
  {
    id: "argument-check",
    category: "analysis",
    title: t("Dalilni tanqidiy tekshirish", "Critique an argument"),
    use: t(
      "Mantiqiy xatolar va zaif joylarni topish.",
      "Finding logical flaws and weak spots.",
    ),
    prompt: t(
      "<matn>{{matn}}</matn> dagi asosiy da’voni va uni qo‘llab-quvvatlovchi dalillarni ajrat. Keyin: yashirin farazlar, mantiqiy xatolar (nomi va iqtibos bilan), yetishmayotgan dalil va eng kuchli qarshi dalil. Betaraf ohangda.",
      "Identify the main claim in <text>{{text}}</text> and the reasons supporting it. Then: hidden assumptions, logical fallacies (named, with a quote), missing evidence and the strongest counter-argument. Neutral tone.",
    ),
    techniques: ["delimiters", "steps", "tone"],
  },
  {
    id: "interview-guide",
    category: "analysis",
    title: t("Tadqiqot intervyusi savollari", "Research interview guide"),
    use: t(
      "Foydalanuvchi bilan suhbat uchun savollar.",
      "Questions for a user interview.",
    ),
    prompt: t(
      "“{{tadqiqot_maqsadi}}” bo‘yicha {{auditoriya}} bilan 30 daqiqalik intervyu rejasini tuz: tanishuv, 8–10 ochiq savol (yo‘naltiruvchi emas), har biriga 1 ta chuqurlashtiruvchi savol, yakun. Javobni oldindan taxmin qiladigan savollardan qoch.",
      "Write a 30-minute interview guide with {{audience}} about “{{research_goal}}”: intro, 8–10 open (non-leading) questions, a follow-up probe for each, close. Avoid questions that presume the answer.",
    ),
    techniques: ["audience", "format", "constraints"],
  },
  {
    id: "ab-result",
    category: "analysis",
    title: t("A/B test natijasini talqin qilish", "Interpret an A/B test"),
    use: t(
      "Tajriba natijasidan to‘g‘ri xulosa chiqarish.",
      "Drawing the right conclusion from an experiment.",
    ),
    prompt: t(
      "A/B test natijalari: <natija>{{raqamlar}}</natija>. Avval statistik ahamiyatni hisoblaydigan Python kodi yoz. Keyin: natija ishonchlimi, namuna hajmi yetarlimi, qanday xavf yoki chalg‘ituvchi omillar bor, tavsiya (chiqarish/davom ettirish/to‘xtatish). Raqamni boshda hisoblama.",
      "A/B test results: <results>{{numbers}}</results>. First write Python to compute statistical significance. Then: is the result reliable, is the sample big enough, what risks or confounders exist, and a recommendation (ship/keep running/stop). Don’t compute in your head.",
    ),
    techniques: ["delimiters", "steps", "constraints"],
  },
  {
    id: "meeting-prep",
    category: "productivity",
    title: t("Uchrashuvga tayyorgarlik", "Meeting prep"),
    use: t(
      "Muhim suhbat oldidan savollar va maqsad.",
      "Questions and goals before an important talk.",
    ),
    prompt: t(
      "Ertaga {{kim}} bilan {{mavzu}} bo‘yicha uchrashuvim bor. Mening maqsadim: {{maqsad}}. Tayyorla: 3 ta asosiy fikrim, 5 ta beradigan savolim, menga berilishi mumkin bo‘lgan 3 qiyin savol va qisqa javoblar, uchrashuv oxirida kelishilishi kerak bo‘lgan narsa.",
      "Tomorrow I meet {{who}} about {{topic}}. My goal: {{goal}}. Prepare: my 3 key points, 5 questions to ask, 3 tough questions I might get with short answers, and what we should agree on by the end.",
    ),
    techniques: ["context", "format", "steps"],
  },
  {
    id: "img-logo",
    category: "images",
    title: t("Logotip konsepti", "Logo concept"),
    use: t("Original logotip g‘oyalari.", "Original logo ideas."),
    prompt: t(
      "{{nom}} uchun original logotip konsepti: {{soha}} sohasi, qadriyatlar — {{qadriyatlar}}. Oddiy geometrik belgi, 2 rangdan ko‘p emas ({{ranglar}}), tekis vektor, oq fonda, kichik o‘lchamda ham o‘qiladigan, mavjud brendlarga o‘xshamasin, 1:1.",
      "An original logo concept for {{name}}: {{field}}, values — {{values}}. A simple geometric mark, no more than 2 colours ({{colours}}), flat vector on white, readable at small sizes, not resembling existing brands, 1:1.",
    ),
    techniques: ["constraints", "format"],
  },
];
