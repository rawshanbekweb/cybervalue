// The prompt engineering glossary: the terms the course uses, in both
// languages, with a short plain definition.
import type { Text } from "../anim-lab/types";

export type Term = { term: string; also?: string; def: Text };

const t = (uz: string, en: string): Text => ({ uz, en });

export const GLOSSARY: Term[] = [
  {
    term: "Prompt",
    def: t(
      "Modelga beriladigan ko‘rsatma: savol, vazifa, ma’lumot va kutilgan natija tavsifi.",
      "The instruction given to a model: the question, task, material and a description of the expected result.",
    ),
  },
  {
    term: "Prompt engineering",
    def: t(
      "Modeldan kerakli natijani barqaror olish uchun promptlarni loyihalash, sinash va yaxshilash.",
      "Designing, testing and improving prompts so a model reliably gives the needed result.",
    ),
  },
  {
    term: "LLM",
    also: "Large Language Model",
    def: t(
      "Katta til modeli: juda ko‘p matnda o‘qitilgan, keyingi tokenni bashorat qiluvchi neyron tarmoq.",
      "A large language model: a neural network trained on vast text that predicts the next token.",
    ),
  },
  {
    term: "Token",
    def: t(
      "Model matnni o‘qiydigan bo‘lak: so‘z, so‘z qismi yoki belgi. Narx va limitlar tokenda o‘lchanadi.",
      "The piece a model reads text in: a word, part of a word or a symbol. Prices and limits are counted in tokens.",
    ),
  },
  {
    term: "Kontekst oynasi",
    also: "Context window",
    def: t(
      "Model bir vaqtda ko‘ra oladigan maksimal token soni: prompt, tarix, hujjatlar va javob.",
      "The most tokens a model can see at once: the prompt, history, documents and the answer.",
    ),
  },
  {
    term: "Temperature",
    def: t(
      "Tanlovning tasodifiylik darajasi: 0 — barqaror, yuqori — xilma-xil va ijodiy.",
      "How random the choice is: 0 — consistent, higher — varied and creative.",
    ),
  },
  {
    term: "Top-p",
    also: "nucleus sampling",
    def: t(
      "Faqat ehtimolliklar yig‘indisi p ga yetadigan eng yaxshi tokenlardan tanlash.",
      "Sampling only from the best tokens whose probabilities add up to p.",
    ),
  },
  {
    term: "Gallyutsinatsiya",
    also: "Hallucination",
    def: t(
      "Modelning ishonch bilan noto‘g‘ri yoki uydirma ma’lumot berishi.",
      "A model confidently giving wrong or invented information.",
    ),
  },
  {
    term: "Bilim chegarasi",
    also: "Knowledge cutoff",
    def: t(
      "Model o‘qitilgan ma’lumotlarning oxirgi sanasi; undan keyingisini u bilmaydi.",
      "The last date of a model’s training data; it doesn’t know what came after.",
    ),
  },
  {
    term: "System prompt",
    def: t(
      "Butun suhbat uchun doimiy ko‘rsatmalar: rol, uslub, qoidalar.",
      "Standing instructions for the whole conversation: role, style, rules.",
    ),
  },
  {
    term: "Rol berish",
    also: "Role prompting",
    def: t(
      "Modelga ma’lum mutaxassis sifatida javob berishni aytish.",
      "Telling the model to answer as a particular expert.",
    ),
  },
  {
    term: "Zero-shot",
    def: t(
      "Misolsiz, faqat ko‘rsatma bilan so‘rash.",
      "Asking with instructions only, no examples.",
    ),
  },
  {
    term: "Few-shot",
    def: t(
      "Promptga natijaning bir nechta namunasini qo‘shish.",
      "Adding a few samples of the result to the prompt.",
    ),
  },
  {
    term: "Ajratgich",
    also: "Delimiter",
    def: t(
      'Ma’lumotni ko‘rsatmadan ajratuvchi belgi: """, ###, XML teglar.',
      'A marker separating material from instructions: """, ###, XML tags.',
    ),
  },
  {
    term: "XML teglar",
    also: "XML tags",
    def: t(
      "<hujjat>…</hujjat> kabi nomli qavslar — prompt qismlarini aniq belgilash uchun.",
      "Named brackets like <document>…</document> that mark prompt parts clearly.",
    ),
  },
  {
    term: "Chain-of-thought",
    also: "CoT",
    def: t(
      "Modeldan javobdan oldin fikrlash qadamlarini yozishni so‘rash.",
      "Asking the model to write out its reasoning steps before the answer.",
    ),
  },
  {
    term: "Prompt zanjiri",
    also: "Prompt chaining",
    def: t(
      "Katta vazifani ketma-ket promptlarga bo‘lish: birining natijasi keyingisiga kiradi.",
      "Splitting a big task into a sequence of prompts, each feeding the next.",
    ),
  },
  {
    term: "Prefill",
    def: t(
      "Model javobining boshini oldindan yozib berish, masalan “{” — formatni boshqarish uchun.",
      "Writing the start of the model’s answer in advance, such as “{”, to steer the format.",
    ),
  },
  {
    term: "Structured output",
    def: t(
      "Javobni qat’iy sxema (masalan, JSON) bo‘yicha olish.",
      "Getting the answer in a strict schema, such as JSON.",
    ),
  },
  {
    term: "JSON",
    def: t(
      'Dasturlar oson o‘qiydigan ma’lumot formati: {"kalit": "qiymat"}.',
      'A data format programs read easily: {"key": "value"}.',
    ),
  },
  {
    term: "RAG",
    also: "Retrieval-Augmented Generation",
    def: t(
      "Javob berishdan oldin bazadan tegishli hujjatlarni topib, promptga qo‘shish.",
      "Finding relevant documents in a store and adding them to the prompt before answering.",
    ),
  },
  {
    term: "Embedding",
    def: t(
      "Matn ma’nosini ifodalovchi sonlar vektori; o‘xshash matnlarni qidirishda ishlatiladi.",
      "A vector of numbers representing a text’s meaning, used to search for similar text.",
    ),
  },
  {
    term: "Tool use",
    also: "function calling",
    def: t(
      "Modelning tashqi vositani (qidiruv, kalkulyator, API) chaqirishi.",
      "A model calling an external tool (search, calculator, an API).",
    ),
  },
  {
    term: "Agent",
    def: t(
      "Maqsadga yetish uchun o‘zi reja tuzib, vositalarni ketma-ket ishlatadigan model tizimi.",
      "A model system that plans and uses tools in steps to reach a goal.",
    ),
  },
  {
    term: "Prompt injection",
    def: t(
      "Ma’lumot ichiga yashirilgan ko‘rsatmalar bilan model xatti-harakatini o‘zgartirishga urinish.",
      "An attempt to change a model’s behaviour with instructions hidden in the material.",
    ),
  },
  {
    term: "Bilvosita injection",
    also: "Indirect prompt injection",
    def: t(
      "Zararli ko‘rsatma veb-sahifa, xat yoki hujjat orqali modelga yetib kelishi.",
      "Malicious instructions reaching the model through a web page, email or document.",
    ),
  },
  {
    term: "Jailbreak",
    def: t(
      "Model xavfsizlik qoidalarini aylanib o‘tishga qaratilgan urinish.",
      "An attempt to get around a model’s safety rules.",
    ),
  },
  {
    term: "Guardrails",
    def: t(
      "Model kirishi va chiqishini tekshiradigan himoya qoidalari va filtrlari.",
      "Protective rules and filters that check a model’s input and output.",
    ),
  },
  {
    term: "Eval",
    also: "evaluation",
    def: t(
      "Promptni test misollar to‘plamida tizimli sinash va natijani o‘lchash.",
      "Testing a prompt systematically on a set of test cases and measuring the results.",
    ),
  },
  {
    term: "Rubrika",
    also: "Rubric",
    def: t(
      "Javob sifatini baholash mezonlari va ball tizimi.",
      "Criteria and a scoring scheme for judging answer quality.",
    ),
  },
  {
    term: "LLM-as-judge",
    def: t(
      "Bir modelning javobini boshqa model rubrika bo‘yicha baholashi.",
      "One model grading another’s answers against a rubric.",
    ),
  },
  {
    term: "Grounding",
    def: t(
      "Javobni berilgan manbaga tayantirish va iqtibos bilan asoslash.",
      "Anchoring an answer in given sources and backing it with quotes.",
    ),
  },
  {
    term: "Fine-tuning",
    def: t(
      "Modelni o‘z ma’lumotlaringizda qo‘shimcha o‘qitish.",
      "Training a model further on your own data.",
    ),
  },
  {
    term: "Instruction tuning",
    def: t(
      "Modelni ko‘rsatmalarga amal qilishga o‘rgatish bosqichi.",
      "The training stage that teaches a model to follow instructions.",
    ),
  },
  {
    term: "RLHF",
    also: "Reinforcement Learning from Human Feedback",
    def: t(
      "Inson baholari asosida modelni yaxshilash usuli.",
      "Improving a model from human ratings.",
    ),
  },
  {
    term: "Multimodal",
    def: t(
      "Matn bilan birga rasm, ovoz yoki video bilan ham ishlay oladigan model.",
      "A model that works with images, audio or video as well as text.",
    ),
  },
  {
    term: "Latency",
    def: t(
      "Javob kelguncha ketadigan vaqt.",
      "How long it takes for the answer to arrive.",
    ),
  },
  {
    term: "Prompt shabloni",
    also: "Prompt template",
    def: t(
      "{{o‘zgaruvchi}} joylari bo‘lgan qayta ishlatiladigan prompt.",
      "A reusable prompt with {{variable}} slots.",
    ),
  },
  {
    term: "Versiyalash",
    also: "Prompt versioning",
    def: t(
      "Prompt o‘zgarishlarini tarix bilan saqlash va solishtirish.",
      "Keeping prompt changes with history so they can be compared.",
    ),
  },
  {
    term: "PII",
    also: "Personal data",
    def: t(
      "Shaxsni aniqlovchi ma’lumot: ism, telefon, pasport, manzil — modelga ehtiyotkorlik bilan beriladi.",
      "Information identifying a person — name, phone, passport, address — to share with models carefully.",
    ),
  },
  {
    term: "Tokenizer",
    also: "Tokenizator",
    def: t(
      "Matnni tokenlarga bo‘luvchi dastur; har model o‘z tokenizatoriga ega.",
      "The program that splits text into tokens; each model has its own.",
    ),
  },
  {
    term: "Logit",
    def: t(
      "Har mumkin bo‘lgan token uchun model hisoblagan xom ball; ehtimollikka aylantiriladi.",
      "The raw score a model computes for each possible token, later turned into a probability.",
    ),
  },
  {
    term: "Softmax",
    def: t(
      "Logitlarni yig‘indisi 1 ga teng ehtimolliklarga aylantiruvchi funksiya.",
      "The function that turns logits into probabilities that sum to 1.",
    ),
  },
  {
    term: "Greedy decoding",
    also: "Ochko‘z tanlash",
    def: t(
      "Har qadamda eng ehtimolli tokenni tanlash (temperature 0 ga yaqin).",
      "Always picking the most likely token (temperature near 0).",
    ),
  },
  {
    term: "Top-k",
    def: t(
      "Faqat eng ehtimolli k ta token orasidan tanlash.",
      "Sampling only from the k most likely tokens.",
    ),
  },
  {
    term: "Max tokens",
    also: "Javob chegarasi",
    def: t(
      "Model yozishi mumkin bo‘lgan eng ko‘p chiqish tokenlari soni.",
      "The most output tokens the model may write.",
    ),
  },
  {
    term: "Stop sequence",
    also: "To‘xtash ketma-ketligi",
    def: t(
      "Model shu matnga yetganda yozishni to‘xtatadi.",
      "Text at which the model stops writing.",
    ),
  },
  {
    term: "Seed",
    def: t(
      "Tasodifiy tanlovni takrorlanadigan qiluvchi son (ba’zi API’larda).",
      "A number that makes random sampling repeatable (in some APIs).",
    ),
  },
  {
    term: "Instruksiya",
    also: "Instruction",
    def: t(
      "Modelga nima qilishni aytuvchi qism — promptning yadrosi.",
      "The part that tells the model what to do — the core of a prompt.",
    ),
  },
  {
    term: "Kontekst",
    also: "Context",
    def: t(
      "Vazifa uchun fon: kim, nima uchun, qanday vaziyatda.",
      "Background for the task: who, why and in what situation.",
    ),
  },
  {
    term: "Auditoriya",
    also: "Audience",
    def: t(
      "Natijani kim o‘qishi; so‘z tanlovi va chuqurlikni belgilaydi.",
      "Who reads the result; it sets wording and depth.",
    ),
  },
  {
    term: "One-shot",
    def: t(
      "Promptda bitta namuna berish.",
      "Giving a single example in the prompt.",
    ),
  },
  {
    term: "Persona",
    def: t(
      "Modelga beriladigan xarakter yoki kasbiy rol.",
      "A character or professional role given to the model.",
    ),
  },
  {
    term: "Meta-prompt",
    def: t(
      "Boshqa promptni yozish yoki yaxshilash uchun ishlatiladigan prompt.",
      "A prompt used to write or improve another prompt.",
    ),
  },
  {
    term: "Self-consistency",
    also: "O‘z-o‘ziga moslik",
    def: t(
      "Bir savolga bir necha marta javob olib, eng ko‘p uchragan javobni tanlash.",
      "Sampling several answers to one question and taking the most common.",
    ),
  },
  {
    term: "Tree of thoughts",
    also: "Fikrlar daraxti",
    def: t(
      "Bir nechta yechim yo‘lini parallel ko‘rib, eng yaxshisini tanlash usuli.",
      "Exploring several solution paths in parallel and choosing the best.",
    ),
  },
  {
    term: "ReAct",
    def: t(
      "Fikrlash (Reason) va harakat (Act, vosita chaqirish) navbatma-navbat keladigan agent uslubi.",
      "An agent style alternating reasoning and acting (tool calls).",
    ),
  },
  {
    term: "Self-critique",
    also: "O‘z-o‘zini tekshirish",
    def: t(
      "Model o‘z javobini mezonlar bo‘yicha qayta ko‘rib, tuzatishi.",
      "The model reviewing and fixing its own answer against criteria.",
    ),
  },
  {
    term: "Extended thinking",
    also: "Kengaytirilgan fikrlash",
    def: t(
      "Model javobdan oldin ichki fikrlashga ko‘proq token sarflaydigan rejim.",
      "A mode where the model spends more tokens reasoning before answering.",
    ),
  },
  {
    term: "Chunking",
    also: "Bo‘laklash",
    def: t(
      "Hujjatni RAG uchun kichik qismlarga bo‘lish.",
      "Splitting documents into small pieces for RAG.",
    ),
  },
  {
    term: "Vektor baza",
    also: "Vector database",
    def: t(
      "Embeddinglarni saqlaydigan va o‘xshashlarini tez topadigan baza.",
      "A database storing embeddings and finding similar ones fast.",
    ),
  },
  {
    term: "Semantik qidiruv",
    also: "Semantic search",
    def: t(
      "So‘z emas, ma’no bo‘yicha qidirish.",
      "Searching by meaning, not exact words.",
    ),
  },
  {
    term: "Reranking",
    also: "Qayta saralash",
    def: t(
      "Topilgan bo‘laklarni savolga mosligi bo‘yicha qayta tartiblash.",
      "Reordering retrieved chunks by relevance to the question.",
    ),
  },
  {
    term: "Iqtibos",
    also: "Citation",
    def: t(
      "Javobdagi fikr qaysi manbadan olinganini ko‘rsatish.",
      "Showing which source a claim in the answer comes from.",
    ),
  },
  {
    term: "Function calling",
    also: "Funksiya chaqiruvi",
    def: t(
      "Tool use’ning boshqa nomi: model funksiya nomi va argumentlarini qaytaradi.",
      "Another name for tool use: the model returns a function name and arguments.",
    ),
  },
  {
    term: "JSON Schema",
    def: t(
      "JSON ma’lumot tuzilmasi va turlarini tavsiflovchi standart.",
      "A standard describing the structure and types of JSON data.",
    ),
  },
  {
    term: "Validatsiya",
    also: "Validation",
    def: t(
      "Model natijasi sxema va qoidalarga mosligini dasturda tekshirish.",
      "Checking in code that model output fits the schema and rules.",
    ),
  },
  {
    term: "MCP",
    also: "Model Context Protocol",
    def: t(
      "Modellarni vositalar va ma’lumot manbalariga ulash uchun ochiq protokol.",
      "An open protocol for connecting models to tools and data sources.",
    ),
  },
  {
    term: "Human-in-the-loop",
    also: "Inson nazorati",
    def: t(
      "Muhim qadamlarda inson tasdig‘i talab qilinadigan jarayon.",
      "A process where a person must approve important steps.",
    ),
  },
  {
    term: "Prompt leaking",
    also: "Prompt sizishi",
    def: t(
      "System prompt yoki maxfiy ko‘rsatmalarning foydalanuvchiga oshkor bo‘lishi.",
      "System prompts or hidden instructions being revealed to users.",
    ),
  },
  {
    term: "Data exfiltration",
    also: "Ma’lumot o‘g‘irlash",
    def: t(
      "Ma’lumotni ruxsatsiz tashqariga chiqarish — masalan, havola yoki vosita orqali.",
      "Moving data out without permission — e.g. via a link or a tool.",
    ),
  },
  {
    term: "Least privilege",
    also: "Eng kam huquq",
    def: t(
      "Faqat zarur minimal huquqlarni berish tamoyili.",
      "The principle of granting only the minimum rights needed.",
    ),
  },
  {
    term: "Red teaming",
    def: t(
      "Tizimni hujumchi nigohi bilan sinab, zaifliklarini oldindan topish.",
      "Testing a system as an attacker would, to find weaknesses first.",
    ),
  },
  {
    term: "OWASP LLM Top 10",
    def: t(
      "LLM ilovalaridagi eng muhim 10 xavf ro‘yxati; birinchi o‘rinda prompt injection.",
      "A list of the top 10 risks in LLM apps, led by prompt injection.",
    ),
  },
  {
    term: "Kontent filtri",
    also: "Content filter",
    def: t(
      "Kirish yoki chiqishdagi zararli kontentni aniqlovchi qatlam.",
      "A layer that detects harmful content in inputs or outputs.",
    ),
  },
  {
    term: "Test to‘plami",
    also: "Test set",
    def: t(
      "Promptni baholash uchun tanlangan kirish misollari va mezonlar.",
      "Input examples and criteria chosen to evaluate a prompt.",
    ),
  },
  {
    term: "Regressiya",
    also: "Regression",
    def: t(
      "Yangi versiya ilgari ishlagan holatni buzishi.",
      "A new version breaking a case that used to work.",
    ),
  },
  {
    term: "A/B test",
    def: t(
      "Ikki versiyani real foydalanuvchilarda solishtirish.",
      "Comparing two versions on real users.",
    ),
  },
  {
    term: "Golden answer",
    also: "Namunaviy javob",
    def: t(
      "Eval’da to‘g‘ri deb qabul qilingan mos yozuv javob.",
      "The reference answer an eval treats as correct.",
    ),
  },
  {
    term: "Prompt caching",
    also: "Prompt keshlash",
    def: t(
      "Takrorlanadigan prompt qismini keshlab, narx va kechikishni kamaytirish.",
      "Caching a repeated prompt prefix to cut cost and latency.",
    ),
  },
  {
    term: "Batch",
    def: t(
      "Ko‘p so‘rovni birga, arzonroq va sekinroq yuborish rejimi.",
      "Sending many requests together — cheaper but slower.",
    ),
  },
  {
    term: "Streaming",
    def: t(
      "Javobni tayyor bo‘lishini kutmay, bo‘lak-bo‘lak olish.",
      "Receiving the answer piece by piece as it’s generated.",
    ),
  },
  {
    term: "Rate limit",
    also: "So‘rov chegarasi",
    def: t(
      "Ma’lum vaqtda yuborish mumkin bo‘lgan so‘rov yoki token soni chegarasi.",
      "A cap on requests or tokens in a given time.",
    ),
  },
  {
    term: "Bias",
    also: "Moyillik",
    def: t(
      "Modelning ma’lum guruh yoki fikrga nisbatan tizimli og‘ishi.",
      "A model’s systematic skew toward certain groups or views.",
    ),
  },
  {
    term: "Anonimlashtirish",
    also: "Anonymisation",
    def: t(
      "Shaxsni aniqlovchi ma’lumotni olib tashlash yoki almashtirish.",
      "Removing or replacing personally identifying data.",
    ),
  },
];
