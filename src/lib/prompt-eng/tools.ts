// The prompt engineering course's offline tools. Nothing here calls a model:
// the analyzer reads a prompt for the parts a good prompt usually has, the
// sampler shows how temperature and top-p reshape a next-token distribution,
// and the tokenizer gives a rough, teaching-grade picture of tokens.
import type { Text } from "../anim-lab/types";

const t = (uz: string, en: string): Text => ({ uz, en });

// --- Prompt analyzer ------------------------------------------------------------

export type CheckId =
  | "role"
  | "task"
  | "context"
  | "audience"
  | "format"
  | "constraints"
  | "examples"
  | "delimiters"
  | "tone"
  | "steps";

export type Check = {
  id: CheckId;
  label: Text;
  /** What to add when the part is missing. */
  tip: Text;
  test: (prompt: string) => boolean;
};

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean);
const has = (s: string, re: RegExp) => re.test(s);

export const CHECKS: Check[] = [
  {
    id: "role",
    label: t("Rol", "Role"),
    tip: t(
      "Modelga kim bo‘lib javob berishini ayting: “Sen tajribali fizika o‘qituvchisisan.”",
      "Tell the model who it is: “You are an experienced physics teacher.”",
    ),
    test: (p) =>
      has(
        p,
        /\b(sen|siz)\b[^.\n]{0,80}(san|siz|sifatida|rolida)\b|\byou are\b|\bact as\b|\bas an? (expert|teacher|editor|analyst|engineer)|\brolida\b|\bsifatida javob\b|\bmutaxassis(san|siz)\b/i,
      ),
  },
  {
    id: "task",
    label: t("Aniq vazifa", "A clear task"),
    tip: t(
      "Nima qilish kerakligini fe’l bilan aniq yozing: “tushuntir”, “5 ta g‘oya ber”, “tahlil qil”.",
      "State the job with a verb: “explain”, “give 5 ideas”, “analyse”.",
    ),
    test: (p) =>
      has(
        p,
        /\b(yoz|yozing|tuz|tuzing|tushuntir|tushuntiring|tahlil qil|tahlil qiling|ber|bering|tarjima qil|qisqartir|xulosa(la| qil)|ro‘yxat(la)?|taqqosla|tasnifla|tekshir|baho(la)?|tayyorla|yarat|toping|top|aniqla|tavsiya qil|javob ber|write|explain|answer|grade|plan|summari[sz]e|list|analy[sz]e|translate|compare|create|draft|review|classify|extract|rewrite|generate|suggest|give me|find)\b/i,
      ),
  },
  {
    id: "context",
    label: t("Kontekst va maqsad", "Context and purpose"),
    tip: t(
      "Nima uchun kerakligini va vaziyatni yozing: “Bu matn ota-onalar majlisida o‘qiladi.”",
      "Say why it’s needed and the situation: “This will be read at a parents’ meeting.”",
    ),
    test: (p) =>
      words(p).length >= 25 &&
      has(
        p,
        /\b(uchun|maqsad|chunki|sababi|vaziyat|kontekst|loyiha|biz|bizning|bizda|men .{0,30}(ishlayman|o‘qituvchiman|dasturchiman)|because|so that|in order to|goal|purpose|context|background|we|we are|our|i am|i[’']m|i work|preparing|for use in|will be (used|read|shown))\b/i,
      ),
  },
  {
    id: "audience",
    label: t("Auditoriya", "Audience"),
    tip: t(
      "Kim o‘qishini ayting: “7-sinf o‘quvchilari”, “texnik bo‘lmagan rahbar”.",
      "Say who will read it: “7th graders”, “a non-technical manager”.",
    ),
    test: (p) =>
      has(
        p,
        /\b(o‘quvchi|talaba|bola|ota-ona|mijoz|rahbar|boshlovchi|yangi boshlovchi|mutaxassis|auditoriya|o‘quvchilar|\d+-sinf|student|pupil|kid|child|parent|customer|client|manager|beginner|expert|audience|reader|grade \d+|\d+(st|nd|rd|th) grade|graders?|year-old)/i,
      ),
  },
  {
    id: "format",
    label: t("Natija formati", "Output format"),
    tip: t(
      "Javob qanday ko‘rinishda bo‘lsin: ro‘yxat, jadval, JSON, 3 paragraf…",
      "Say what shape the answer takes: a list, a table, JSON, 3 paragraphs…",
    ),
    test: (p) =>
      has(
        p,
        /\b(ro‘yxat|jadval|json|markdown|paragraf|band|punkt|sarlavha|formati?|ustun|csv|xml|bullet|list|table|heading|paragraph|columns?|yaml|numbered|nuqtali|raqamlangan)\b/i,
      ),
  },
  {
    id: "constraints",
    label: t("Cheklovlar", "Constraints"),
    tip: t(
      "Chegaralar qo‘ying: uzunlik, nima qilmaslik kerak, qaysi manbalar: “100 so‘zdan oshmasin”.",
      "Set limits: length, what to avoid, which sources: “no more than 100 words”.",
    ),
    test: (p) =>
      has(
        p,
        /(\d+[\s-]*(ta|so‘z|so'z|jumla|gap|qator|belgi|daqiqa|words?|sentences?|lines?|characters?|bullets?|items?|points?|tips?|ideas?|questions?|minutes?|paragraphs?|[a-z]+ (tips|ideas|points|questions|examples)))|\b(oshmasin|ko‘pi bilan|kamida|qilma|ishlatma|yozma|qo‘shma|bo‘lmasin|faqat|maksimum|minimum|at most|no more than|at least|don’t|do not|avoid|only|never|without|no)\b/i,
      ),
  },
  {
    id: "examples",
    label: t("Misol", "Examples"),
    tip: t(
      "Kerakli natijaga 1–3 ta namuna bering (few-shot): “Masalan: …”.",
      "Give 1–3 samples of the result you want (few-shot): “For example: …”.",
    ),
    test: (p) =>
      has(
        p,
        /\b(masalan|misol|namuna|for example|e\.g\.|example|sample)\b|<example/i,
      ),
  },
  {
    id: "delimiters",
    label: t("Ajratgichlar", "Delimiters"),
    tip: t(
      'Ma’lumotni ko‘rsatmadan ajrating: <matn>…</matn>, """…""" yoki ###.',
      'Separate the data from the instructions: <text>…</text>, """…""" or ###.',
    ),
    test: (p) =>
      has(p, /<[a-z_]+>[\s\S]*<\/[a-z_]+>|"""|```|###|\[[A-Z_ ]{3,}\]/i),
  },
  {
    id: "tone",
    label: t("Ohang va uslub", "Tone and style"),
    tip: t(
      "Qanday ohangda yozilsin: rasmiy, do‘stona, qisqa va aniq…",
      "Say the tone: formal, friendly, short and plain…",
    ),
    test: (p) =>
      has(
        p,
        /\b(ohang|uslub|rasmiy|do‘stona|samimiy|sodda|ilmiy|qiziqarli|jiddiy|hazil|tone|style|formal|friendly|casual|plain|simple language|professional|playful|neutral)\b/i,
      ),
  },
  {
    id: "steps",
    label: t("Fikrlash qadamlari", "Reasoning steps"),
    tip: t(
      "Murakkab vazifada qadamlarni so‘rang: “Avval … keyin … oxirida …” yoki “bosqichma-bosqich o‘ylab ko‘r”.",
      "For hard tasks ask for steps: “First … then … finally …” or “think it through step by step”.",
    ),
    test: (p) =>
      has(
        p,
        /\b(qadam|bosqich|avval|keyin|so‘ng|oxirida|birinchi|ikkinchi|step|first|then|finally|think|reason)\b/i,
      ),
  },
];

export type Analysis = {
  score: number;
  max: number;
  passed: CheckId[];
  missing: Check[];
  words: number;
};

export function analyze(prompt: string): Analysis {
  const passed = CHECKS.filter((c) => c.test(prompt));
  return {
    score: passed.length,
    max: CHECKS.length,
    passed: passed.map((c) => c.id),
    missing: CHECKS.filter((c) => !c.test(prompt)),
    words: words(prompt).length,
  };
}

// --- Sampling: temperature and top-p ---------------------------------------------

export type Candidate = { token: string; p: number };

/** Re-weights a distribution by temperature, then keeps the top-p nucleus. */
export function reshape(
  candidates: Candidate[],
  temperature: number,
  topP = 1,
): Candidate[] {
  const sorted = [...candidates].sort((a, b) => b.p - a.p);
  let probs: number[];
  if (temperature <= 0.01) probs = sorted.map((_, i) => (i === 0 ? 1 : 0));
  else {
    const logits = sorted.map(
      (c) => Math.log(Math.max(c.p, 1e-9)) / temperature,
    );
    const max = Math.max(...logits);
    const exps = logits.map((l) => Math.exp(l - max));
    const sum = exps.reduce((a, b) => a + b, 0);
    probs = exps.map((e) => e / sum);
  }
  // Nucleus: the smallest top set whose mass reaches top-p.
  let mass = 0;
  const keep = probs.map((p) => {
    const inside = mass < topP - 1e-9;
    mass += p;
    return inside;
  });
  const kept = probs.map((p, i) => (keep[i] ? p : 0));
  const total = kept.reduce((a, b) => a + b, 0) || 1;
  return sorted.map((c, i) => ({ token: c.token, p: kept[i] / total }));
}

/** Picks a token; `roll` is a number in [0, 1). */
export function sample(dist: Candidate[], roll: number): string {
  let acc = 0;
  for (const c of dist) {
    acc += c.p;
    if (roll < acc) return c.token;
  }
  return dist.find((c) => c.p > 0)?.token ?? dist[0].token;
}

// --- A rough tokenizer -----------------------------------------------------------

/**
 * Splits text roughly the way subword tokenizers do: common short words stay
 * whole, punctuation and spaces attach, long or rare words break into
 * pieces. Real tokenizers differ by model; this is for building intuition
 * (text in Uzbek usually takes more tokens than the same text in English).
 */
const COMMON = new Set(
  (
    "the a an and or of to in is are was were it that this for on with as at by be have has not you we they i he she " +
    "what how why when where which who can will would should could do does did from your our my their there here " +
    "va bu u men sen biz siz ular bir ham uchun bilan lekin yoki emas bor yo‘q nima qanday qachon qayerda kim"
  ).split(" "),
);

export function tokenize(text: string): string[] {
  const out: string[] = [];
  const re = /(\s*)([\p{L}\p{M}‘’'ʻ]+|\d+|[^\s\p{L}\p{M}\d])/gu;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    const [, space, word] = m;
    const lead = space ? " " : "";
    if (/^\d+$/.test(word)) {
      for (let i = 0; i < word.length; i += 3)
        out.push((i === 0 ? lead : "") + word.slice(i, i + 3));
      continue;
    }
    const lower = word.toLowerCase();
    if (word.length <= 4 || COMMON.has(lower)) {
      out.push(lead + word);
      continue;
    }
    // Long words: English-like words in pieces of ~5, others of ~3–4.
    const ascii = /^[a-z]+$/i.test(word);
    const size = ascii ? 5 : 3;
    for (let i = 0; i < word.length; i += size)
      out.push((i === 0 ? lead : "") + word.slice(i, i + size));
  }
  return out;
}
