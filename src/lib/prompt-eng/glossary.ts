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
];
