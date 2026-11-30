// The prompt engineering course: eight modules from how a model works to a
// professional workflow. Modules without lessons yet show as "coming soon".
import { M1_LESSONS } from "./m1-foundations";
import { M2_LESSONS } from "./m2-clarity";
import { M3_LESSONS } from "./m3-reasoning";
import { M4_LESSONS } from "./m4-reliability";
import { M5_LESSONS } from "./m5-advanced";
import { M6_LESSONS } from "./m6-security";
import { M7_LESSONS } from "./m7-practice";
import { M8_LESSONS } from "./m8-workflow";
import type { PeModule, Text } from "./types";

const t = (uz: string, en: string): Text => ({ uz, en });

export const PE_BASE = "/prompt-engineering";

export const MODULES: PeModule[] = [
  {
    slug: "foundations",
    lab: "pe-foundations",
    number: 1,
    title: t(
      "Asoslar: model qanday ishlaydi",
      "Foundations: how a model works",
    ),
    summary: t(
      "Keyingi tokenni bashorat qilish, tokenlar va kontekst oynasi, temperature va top-p, modelning kuchli va zaif tomonlari.",
      "Next-token prediction, tokens and the context window, temperature and top-p, a model’s strengths and limits.",
    ),
    outcomes: [
      t(
        "Model javobni qanday yaratishini tushuntira olasiz",
        "Explain how a model produces an answer",
      ),
      t(
        "Temperature’ni vazifaga mos tanlaysiz",
        "Choose a temperature to suit the task",
      ),
      t(
        "Gallyutsinatsiya xavfini oldindan ko‘rasiz",
        "Anticipate where hallucinations happen",
      ),
    ],
    lessons: M1_LESSONS,
    checkpoint: "pe-1",
  },
  {
    slug: "clarity",
    lab: "pe-clarity",
    number: 2,
    title: t("Aniq ko‘rsatma yozish", "Writing clear instructions"),
    summary: t(
      "Aniqlik, kontekst va auditoriya, rol va system prompt, natija formati, XML teglar va few-shot misollar.",
      "Clarity, context and audience, roles and the system prompt, output formats, XML tags and few-shot examples.",
    ),
    outcomes: [
      t(
        "Har qanday vazifa uchun to‘liq prompt tuzasiz",
        "Build a complete prompt for any task",
      ),
      t(
        "Natijani kerakli formatda olasiz",
        "Get results in the format you need",
      ),
      t("Misollar bilan uslubni o‘rgatasiz", "Teach a style through examples"),
    ],
    lessons: M2_LESSONS,
    checkpoint: "pe-2",
  },
  {
    slug: "reasoning",
    lab: "pe-reasoning",
    number: 3,
    title: t("Fikrlash va murakkab vazifalar", "Reasoning and complex tasks"),
    summary: t(
      "Chain-of-thought, vazifani bo‘laklarga ajratish, prompt zanjirlari, o‘z-o‘zini tekshirish va prefill.",
      "Chain-of-thought, breaking tasks down, prompt chaining, self-checking and prefill.",
    ),
    outcomes: [
      t(
        "Murakkab vazifani qadamlarga bo‘lib, model fikrlashini boshqarasiz",
        "Break hard tasks into steps and steer the model’s reasoning",
      ),
      t(
        "Bir nechta promptni zanjirga ulaysiz",
        "Chain several prompts together",
      ),
      t(
        "Model o‘z javobini tekshirishini yo‘lga qo‘yasiz",
        "Make the model check its own answer",
      ),
    ],
    lessons: M3_LESSONS,
    checkpoint: "pe-3",
  },
  {
    slug: "reliability",
    lab: "pe-reliability",
    number: 4,
    title: t("Ishonchlilik va baholash", "Reliability and evaluation"),
    summary: t(
      "Gallyutsinatsiyani kamaytirish, manbaga tayanish, “bilmasam ayt”, rubrikalar va promptlarni sinovdan o‘tkazish (evals).",
      "Reducing hallucinations, grounding in sources, “say when you don’t know”, rubrics and testing prompts (evals).",
    ),
    outcomes: [
      t(
        "Uydirmalarni manba va “bilmayman” qoidasi bilan kamaytirasiz",
        "Cut inventions with sources and an “I don’t know” rule",
      ),
      t(
        "Promptni test to‘plamida (eval) o‘lchaysiz",
        "Measure a prompt on a test set (an eval)",
      ),
      t(
        "Rubrika va LLM-as-judge bilan baholaysiz",
        "Grade with rubrics and LLM-as-judge",
      ),
    ],
    lessons: M4_LESSONS,
    checkpoint: "pe-4",
  },
  {
    slug: "advanced",
    lab: "pe-advanced",
    number: 5,
    title: t("Ilg‘or texnikalar", "Advanced techniques"),
    summary: t(
      "Uzun kontekst, RAG, vositalar (tool use), structured output va agentlar.",
      "Long context, RAG, tool use, structured output and agents.",
    ),
    outcomes: [
      t(
        "Uzun hujjatlar va RAG uchun prompt tuzasiz",
        "Write prompts for long documents and RAG",
      ),
      t(
        "Dastur o‘qiydigan JSON natija olasiz",
        "Get JSON output that code can read",
      ),
      t(
        "Vositalar va agentlarni xavfsiz loyihalaysiz",
        "Design tools and agents safely",
      ),
    ],
    lessons: M5_LESSONS,
    checkpoint: "pe-5",
  },
  {
    slug: "security",
    lab: "pe-security",
    number: 6,
    title: t(
      "Xavfsizlik: prompt injection va himoya",
      "Security: prompt injection and defence",
    ),
    summary: t(
      "Prompt injection, bilvosita injection, ma’lumot sizishi, guardrails va xavfsiz LLM ilovalari.",
      "Prompt injection, indirect injection, data leaks, guardrails and safe LLM apps.",
    ),
    outcomes: [
      t(
        "Direct va indirect prompt injection’ni taniysiz",
        "Recognise direct and indirect prompt injection",
      ),
      t("Himoyalangan system prompt yozasiz", "Write a hardened system prompt"),
      t(
        "LLM ilovasiga ko‘p qatlamli himoya qurasiz",
        "Build layered defences into an LLM app",
      ),
    ],
    lessons: M6_LESSONS,
    checkpoint: "pe-6",
  },
  {
    slug: "practice",
    lab: "pe-practice",
    number: 7,
    title: t("Sohalar bo‘yicha amaliyot", "Practice by field"),
    summary: t(
      "Ta’lim, dasturlash, kiberxavfsizlik, biznes yozishmalari va tasvir generatsiyasi uchun promptlar.",
      "Prompts for teaching, coding, cybersecurity, business writing and image generation.",
    ),
    outcomes: [
      t(
        "Ta’lim, dasturlash va biznes uchun ishonchli promptlar yozasiz",
        "Write dependable prompts for teaching, coding and business",
      ),
      t(
        "Xavfsizlik tahlilida modeldan to‘g‘ri foydalanasiz",
        "Use models properly in security analysis",
      ),
      t("Tasvir uchun prompt tuzasiz", "Compose prompts for images"),
    ],
    lessons: M7_LESSONS,
    checkpoint: "pe-7",
  },
  {
    slug: "workflow",
    lab: "pe-workflow",
    number: 8,
    title: t("Professional ish jarayoni", "The professional workflow"),
    summary: t(
      "Prompt kutubxonasi, versiyalash, A/B sinov, narx va tezlik, etika va mas’uliyat.",
      "A prompt library, versioning, A/B tests, cost and latency, ethics and responsibility.",
    ),
    outcomes: [
      t(
        "Promptlarni shablon va versiya bilan boshqarasiz",
        "Manage prompts with templates and versions",
      ),
      t("Narx va tezlikni optimallashtirasiz", "Optimise cost and latency"),
      t("AI’dan mas’uliyatli foydalanasiz", "Use AI responsibly"),
    ],
    lessons: M8_LESSONS,
    checkpoint: "pe-8",
  },
];

export const READY = MODULES.filter((m) => m.lessons.length > 0);

export const moduleBySlug = (slug: string) =>
  MODULES.find((m) => m.slug === slug && m.lessons.length > 0) ?? null;

export const progressKey = (m: PeModule) => `cybervalue:${m.lab}:progress:v1`;
