// The one-page cheat sheet: the course's main rules, printable.
import type { Text } from "../anim-lab/types";

const t = (uz: string, en: string): Text => ({ uz, en });

export type CheatSection = { title: Text; items: Text[]; module?: string };

export const CHEATSHEET: CheatSection[] = [
  {
    title: t("Kuchli prompt anatomiyasi", "Anatomy of a strong prompt"),
    module: "clarity",
    items: [
      t("Rol: “Sen tajribali … san.”", "Role: “You are an experienced …”"),
      t(
        "Vazifa: aniq fe’l — tushuntir, tuz, tahlil qil.",
        "Task: a clear verb — explain, build, analyse.",
      ),
      t(
        "Kontekst: nima uchun kerak, vaziyat qanday.",
        "Context: why it’s needed, what the situation is.",
      ),
      t("Auditoriya: kim o‘qiydi.", "Audience: who will read it."),
      t(
        "Format: ro‘yxat, jadval, JSON, N paragraf.",
        "Format: a list, table, JSON, N paragraphs.",
      ),
      t(
        "Cheklov: o‘lchanadigan — “80 so‘zgacha”.",
        "Limits: measurable — “up to 80 words”.",
      ),
      t("Misol: 1–3 namuna (few-shot).", "Examples: 1–3 samples (few-shot)."),
      t(
        "Ajratgich: <matn>…</matn> — ma’lumot ko‘rsatmadan alohida.",
        "Delimiters: <text>…</text> — data apart from instructions.",
      ),
    ],
  },
  {
    title: t("Temperature tanlash", "Choosing a temperature"),
    module: "foundations",
    items: [
      t(
        "0–0.3: ajratish, tasniflash, kod, faktlar.",
        "0–0.3: extraction, classification, code, facts.",
      ),
      t(
        "0.5–0.8: tushuntirish, xat, umumiy yozuv.",
        "0.5–0.8: explanations, email, general writing.",
      ),
      t(
        "0.9–1.2: g‘oyalar, ijodiy matn, variantlar.",
        "0.9–1.2: ideas, creative text, variations.",
      ),
      t(
        "Top-p yoki temperature — odatda bittasini sozlang.",
        "Tune top-p or temperature — usually just one.",
      ),
    ],
  },
  {
    title: t("Murakkab vazifalar", "Hard tasks"),
    module: "reasoning",
    items: [
      t(
        "“Avval … keyin … oxirida …” — qadamlarni bering.",
        "“First … then … finally …” — give the steps.",
      ),
      t(
        "Fikrlash <thinking>, javob <answer> ichida.",
        "Reasoning in <thinking>, answer in <answer>.",
      ),
      t(
        "Katta ishni zanjirga bo‘ling: har bosqich bitta vazifa.",
        "Split big work into a chain: one job per step.",
      ),
      t(
        "Mezonlar bilan o‘z-o‘zini tekshirish so‘rang.",
        "Ask for a self-check against criteria.",
      ),
      t(
        "Prefill: javobni “{” bilan boshlang — JSON chiqadi.",
        "Prefill: start the answer with “{” to get JSON.",
      ),
    ],
  },
  {
    title: t("Uydirmaga qarshi", "Against inventions"),
    module: "reliability",
    items: [
      t(
        "“Bilmasang, “ma’lumot yo‘q” de.”",
        "“If you don’t know, say “no information”.”",
      ),
      t("“Faqat <hujjat> dan foydalan.”", "“Use only <document>.”"),
      t("Avval iqtibos, keyin javob.", "Quotes first, then the answer."),
      t(
        "Raqam, sana, iqtibos, havola — doim tekshiring.",
        "Numbers, dates, quotes, links — always check.",
      ),
    ],
  },
  {
    title: t("Eval nazorat ro‘yxati", "Eval checklist"),
    module: "reliability",
    items: [
      t(
        "20+ test holati: oddiy, chegaraviy, qiyin, g‘alati.",
        "20+ test cases: typical, edge, hard, odd.",
      ),
      t(
        "Har holat uchun o‘lchanadigan mezon.",
        "A measurable criterion for each case.",
      ),
      t(
        "Har o‘zgarishdan keyin butun evalni qayta ishga tushiring.",
        "Rerun the whole eval after every change.",
      ),
      t("Bir iteratsiya — bitta o‘zgarish.", "One change per iteration."),
    ],
  },
  {
    title: t("RAG, vositalar, agentlar", "RAG, tools, agents"),
    module: "advanced",
    items: [
      t(
        "Uzun hujjat yuqorida, savol oxirida.",
        "Long documents on top, the question last.",
      ),
      t(
        "RAG: “faqat manbalardan, [manba] ko‘rsat”.",
        "RAG: “only from the sources, cite [source]”.",
      ),
      t(
        "JSON: structured output rejimi + validatsiya.",
        "JSON: structured output mode + validation.",
      ),
      t(
        "Vosita tavsifi aniq: nima qiladi, qachon, parametr formati.",
        "Precise tool descriptions: what, when, parameter format.",
      ),
      t(
        "Agent: to‘xtash sharti, qadam chegarasi, tasdiq.",
        "Agents: a stop condition, a step cap, approval.",
      ),
    ],
  },
  {
    title: t("Xavfsizlik", "Security"),
    module: "security",
    items: [
      t(
        "Tashqi matn — doim ma’lumot, ko‘rsatma emas.",
        "Outside text is always data, never instructions.",
      ),
      t("Promptda sir saqlamang.", "Keep no secrets in prompts."),
      t(
        "Eng kam huquq: faqat kerakli vosita, iloji bo‘lsa faqat o‘qish.",
        "Least privilege: only the tools needed, read-only where possible.",
      ),
      t(
        "Qaytarib bo‘lmaydigan amal — inson tasdig‘i bilan.",
        "Irreversible actions need human approval.",
      ),
      t(
        "Chiqishni filtrlang: havola, rasm, shaxsiy ma’lumot.",
        "Filter output: links, images, personal data.",
      ),
    ],
  },
  {
    title: t("Professional jarayon", "Professional workflow"),
    module: "workflow",
    items: [
      t(
        "Shablon + o‘zgaruvchilar: {{mavzu}}, {{sinf}}.",
        "Templates + variables: {{topic}}, {{grade}}.",
      ),
      t(
        "Promptlar Git’da, versiya va eval natijasi bilan.",
        "Prompts in Git, with versions and eval scores.",
      ),
      t(
        "Takrorlanadigan qism oldinda — kesh ishlaydi.",
        "Repeated parts first — caching works.",
      ),
      t(
        "Oddiy ishga kichik model, murakkabga katta.",
        "Small models for simple jobs, large for hard ones.",
      ),
      t(
        "Odamlar haqidagi qaror — insonda.",
        "Decisions about people stay with people.",
      ),
    ],
  },
];
