import type { Text } from "../network/ip";

// What the lab pages, the student page and the admin show about each
// checkpoint. The questions themselves live in questions.ts (server side).
export type CheckpointMeta = {
  id: string;
  lab: Text;
  title: Text;
  covers: Text;
  href: string;
  // Percent needed to pass.
  pass: number;
  /** Set for checkpoints of the Intermediate level. */
  level?: "intermediate";
};

export const CHECKPOINT_META: readonly CheckpointMeta[] = [
  {
    id: "network-1",
    lab: { uz: "IP manzillash laboratoriyasi", en: "IP addressing lab" },
    title: {
      uz: "Nazorat: IP, mask va gateway",
      en: "Checkpoint: IP, mask and gateway",
    },
    covers: { uz: "1–6-darslar · 12 savol", en: "Lessons 1–6 · 12 questions" },
    href: "/akademiya/network-basics#checkpoints",
    pass: 70,
  },
  {
    id: "network-2",
    lab: { uz: "IP manzillash laboratoriyasi", en: "IP addressing lab" },
    title: {
      uz: "Nazorat: manzillar qayerdan keladi",
      en: "Checkpoint: where addresses come from",
    },
    covers: {
      uz: "7–12-darslar · 10 savol",
      en: "Lessons 7–12 · 10 questions",
    },
    href: "/akademiya/network-basics#checkpoints",
    pass: 70,
  },
  {
    id: "linux-1",
    lab: { uz: "Linux laboratoriyasi", en: "Linux lab" },
    title: { uz: "Nazorat: Linux asoslari", en: "Checkpoint: Linux basics" },
    covers: {
      uz: "Barcha darslardan 10 savol",
      en: "10 questions from every lesson",
    },
    href: "/akademiya/linux-basics#checkpoints",
    pass: 70,
  },
  {
    id: "html-1",
    lab: { uz: "HTML asoslari", en: "HTML Basics" },
    title: { uz: "Nazorat: HTML asoslari", en: "Checkpoint: HTML basics" },
    covers: {
      uz: "Barcha 12 darsdan 10 savol",
      en: "10 questions from all 12 lessons",
    },
    href: "/akademiya/html-basics#checkpoints",
    pass: 70,
  },
  {
    id: "security-1",
    lab: { uz: "Veb-xavfsizlik laboratoriyasi", en: "Web Security Lab" },
    title: {
      uz: "Nazorat: veb-xavfsizlik asoslari",
      en: "Checkpoint: web security basics",
    },
    covers: {
      uz: "HTTP, auth, SQLi, XSS, IDOR · 12 savol",
      en: "HTTP, auth, SQLi, XSS, IDOR · 12 questions",
    },
    href: "/akademiya/web-security-lab#checkpoints",
    pass: 70,
  },
  {
    id: "httpbasics-1",
    lab: { uz: "HTTP protokoli", en: "HTTP basics" },
    title: {
      uz: "Nazorat: so‘rov, javob, metod va holat kodi",
      en: "Checkpoint: requests, responses, methods and status codes",
    },
    covers: {
      uz: "Barcha darslardan 10 savol",
      en: "10 questions from every lesson",
    },
    href: "/akademiya/http-basics#checkpoints",
    pass: 70,
  },
  {
    id: "https-1",
    lab: { uz: "HTTPS va TLS", en: "HTTPS and TLS" },
    title: {
      uz: "Nazorat: shifrlash, TLS va sertifikatlar",
      en: "Checkpoint: encryption, TLS and certificates",
    },
    covers: {
      uz: "Barcha darslardan 10 savol",
      en: "10 questions from every lesson",
    },
    href: "/akademiya/https#checkpoints",
    pass: 70,
  },
  {
    id: "bash-1",
    lab: { uz: "Bash asoslari", en: "Bash basics" },
    title: {
      uz: "Nazorat: o‘zgaruvchi, sikl va skript",
      en: "Checkpoint: variables, loops and scripts",
    },
    covers: {
      uz: "Barcha darslardan 10 savol",
      en: "10 questions from every lesson",
    },
    href: "/akademiya/bash#checkpoints",
    pass: 70,
  },
  {
    id: "git-1",
    lab: { uz: "Git va GitHub", en: "Git and GitHub" },
    title: {
      uz: "Nazorat: commit, tarmoq va GitHub",
      en: "Checkpoint: commits, branches and GitHub",
    },
    covers: {
      uz: "Barcha darslardan 10 savol",
      en: "10 questions from every lesson",
    },
    href: "/akademiya/git#checkpoints",
    pass: 70,
  },
  {
    id: "js-1",
    lab: { uz: "JavaScript asoslari", en: "JavaScript basics" },
    title: {
      uz: "Nazorat: JavaScript va funksiyalar",
      en: "Checkpoint: JavaScript and functions",
    },
    covers: {
      uz: "Barcha darslardan 10 savol",
      en: "10 questions from every lesson",
    },
    href: "/akademiya/javascript#checkpoints",
    pass: 70,
  },
  {
    id: "jsarr-1",
    lab: { uz: "JavaScript: massivlar", en: "JavaScript: arrays" },
    title: {
      uz: "Nazorat: JavaScript massivlari",
      en: "Checkpoint: JavaScript arrays",
    },
    covers: {
      uz: "Barcha darslardan 10 savol",
      en: "10 questions from every lesson",
    },
    href: "/akademiya/javascript-arrays#checkpoints",
    pass: 70,
  },
  {
    id: "jsstart-1",
    lab: { uz: "JavaScript: birinchi qadamlar", en: "JavaScript: first steps" },
    title: {
      uz: "Nazorat: JavaScript’dagi birinchi qadamlar",
      en: "Checkpoint: first steps in JavaScript",
    },
    covers: {
      uz: "Barcha darslardan 10 ta oson savol",
      en: "10 easy questions from every lesson",
    },
    href: "/akademiya/javascript-start#checkpoints",
    pass: 70,
  },
  {
    id: "pe-1",
    lab: {
      uz: "Prompt engineering: asoslar",
      en: "Prompt engineering: foundations",
    },
    title: {
      uz: "Nazorat: model qanday ishlaydi",
      en: "Checkpoint: how a model works",
    },
    covers: { uz: "1-moduldan 10 savol", en: "10 questions from module 1" },
    href: "/prompt-engineering/foundations#checkpoints",
    pass: 70,
  },
  {
    id: "pe-2",
    lab: {
      uz: "Prompt engineering: aniq ko‘rsatma",
      en: "Prompt engineering: clear instructions",
    },
    title: {
      uz: "Nazorat: aniq ko‘rsatma yozish",
      en: "Checkpoint: writing clear instructions",
    },
    covers: { uz: "2-moduldan 10 savol", en: "10 questions from module 2" },
    href: "/prompt-engineering/clarity#checkpoints",
    pass: 70,
  },
  {
    id: "pe-3",
    lab: {
      uz: "Prompt engineering: fikrlash",
      en: "Prompt engineering: reasoning",
    },
    title: {
      uz: "Nazorat: fikrlash va murakkab vazifalar",
      en: "Checkpoint: reasoning and complex tasks",
    },
    covers: { uz: "3-moduldan 10 savol", en: "10 questions from module 3" },
    href: "/prompt-engineering/reasoning#checkpoints",
    pass: 70,
  },
  {
    id: "pe-4",
    lab: {
      uz: "Prompt engineering: ishonchlilik",
      en: "Prompt engineering: reliability",
    },
    title: {
      uz: "Nazorat: ishonchlilik va baholash",
      en: "Checkpoint: reliability and evaluation",
    },
    covers: { uz: "4-moduldan 10 savol", en: "10 questions from module 4" },
    href: "/prompt-engineering/reliability#checkpoints",
    pass: 70,
  },
  {
    id: "pe-5",
    lab: {
      uz: "Prompt engineering: ilg‘or texnikalar",
      en: "Prompt engineering: advanced techniques",
    },
    title: {
      uz: "Nazorat: RAG, vositalar va agentlar",
      en: "Checkpoint: RAG, tools and agents",
    },
    covers: { uz: "5-moduldan 10 savol", en: "10 questions from module 5" },
    href: "/prompt-engineering/advanced#checkpoints",
    pass: 70,
  },
  {
    id: "pe-6",
    lab: {
      uz: "Prompt engineering: xavfsizlik",
      en: "Prompt engineering: security",
    },
    title: {
      uz: "Nazorat: prompt injection va himoya",
      en: "Checkpoint: prompt injection and defence",
    },
    covers: { uz: "6-moduldan 10 savol", en: "10 questions from module 6" },
    href: "/prompt-engineering/security#checkpoints",
    pass: 70,
  },
  {
    id: "pe-7",
    lab: {
      uz: "Prompt engineering: amaliyot",
      en: "Prompt engineering: practice",
    },
    title: {
      uz: "Nazorat: sohalar bo‘yicha amaliyot",
      en: "Checkpoint: practice by field",
    },
    covers: { uz: "7-moduldan 10 savol", en: "10 questions from module 7" },
    href: "/prompt-engineering/practice#checkpoints",
    pass: 70,
  },
  {
    id: "pe-8",
    lab: {
      uz: "Prompt engineering: professional jarayon",
      en: "Prompt engineering: professional workflow",
    },
    title: {
      uz: "Nazorat: professional ish jarayoni",
      en: "Checkpoint: the professional workflow",
    },
    covers: { uz: "8-moduldan 10 savol", en: "10 questions from module 8" },
    href: "/prompt-engineering/workflow#checkpoints",
    pass: 70,
  },

  {
    id: "ssh-1",
    lab: { uz: "SSH", en: "SSH" },
    title: {
      uz: "Nazorat: SSH ulanish va kalitlar",
      en: "Checkpoint: SSH connections and keys",
    },
    covers: {
      uz: "Barcha darslardan 10 savol",
      en: "10 questions from every lesson",
    },
    href: "/akademiya/ssh#checkpoints",
    pass: 70,
  },
  {
    id: "crypto-1",
    lab: { uz: "Kriptografiya asoslari", en: "Cryptography basics" },
    title: {
      uz: "Nazorat: kodlash, hash, shifr va imzo",
      en: "Checkpoint: encoding, hashes, ciphers and signatures",
    },
    covers: {
      uz: "Barcha darslardan 10 savol",
      en: "10 questions from every lesson",
    },
    href: "/akademiya/crypto#checkpoints",
    pass: 70,
  },
  {
    id: "attacks-1",
    lab: { uz: "Real kiberhujumlar tahlili", en: "Real cyberattacks" },
    title: {
      uz: "Nazorat: real kiberhujumlar",
      en: "Checkpoint: real cyberattacks",
    },
    covers: {
      uz: "Sakkiz hujumdan 10 savol",
      en: "10 questions on the eight attacks",
    },
    href: "/akademiya/real-attacks#checkpoints",
    pass: 70,
  },
  {
    id: "http-1",
    level: "intermediate",
    lab: { uz: "HTTP chuqurroq", en: "HTTP in depth" },
    title: {
      uz: "Nazorat: HTTP, cookie, CORS va sarlavhalar",
      en: "Checkpoint: HTTP, cookies, CORS and headers",
    },
    covers: {
      uz: "1–10-darslar · 12 savol",
      en: "Lessons 1–10 · 12 questions",
    },
    href: "/intermediate/http#checkpoints",
    pass: 70,
  },
  {
    id: "input-1",
    level: "intermediate",
    lab: { uz: "Kiritilgan ma’lumot xavfi", en: "Untrusted input" },
    title: {
      uz: "Nazorat: inyeksiya, tekshiruv va kodlash",
      en: "Checkpoint: injection, validation and encoding",
    },
    covers: {
      uz: "1–9-darslar · 10 savol",
      en: "Lessons 1–9 · 10 questions",
    },
    href: "/intermediate/input#checkpoints",
    pass: 70,
  },
  {
    id: "browser-1",
    level: "intermediate",
    lab: { uz: "Brauzer tomonidagi xavflar", en: "Browser-side risks" },
    title: {
      uz: "Nazorat: XSS, CSP va CSRF",
      en: "Checkpoint: XSS, CSP and CSRF",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/browser#checkpoints",
    pass: 70,
  },
  {
    id: "access-1",
    level: "intermediate",
    lab: { uz: "Kirish nazorati", en: "Access control" },
    title: {
      uz: "Nazorat: IDOR, JWT va MFA",
      en: "Checkpoint: IDOR, JWT and MFA",
    },
    covers: {
      uz: "1–9-darslar · 10 savol",
      en: "Lessons 1–9 · 10 questions",
    },
    href: "/intermediate/access#checkpoints",
    pass: 70,
  },
  {
    id: "api-1",
    level: "intermediate",
    lab: { uz: "API xavfsizligi", en: "API security" },
    title: {
      uz: "Nazorat: API xavfsizligi",
      en: "Checkpoint: API security",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/api#checkpoints",
    pass: 70,
  },
  {
    id: "classic-1",
    level: "intermediate",
    lab: { uz: "Klassik shifrlar", en: "Classical ciphers" },
    title: {
      uz: "Nazorat: klassik shifrlar",
      en: "Checkpoint: classical ciphers",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/classic#checkpoints",
    pass: 70,
  },
  {
    id: "symmetric-1",
    level: "intermediate",
    lab: { uz: "Simmetrik shifrlash", en: "Symmetric encryption" },
    title: {
      uz: "Nazorat: simmetrik shifrlash",
      en: "Checkpoint: symmetric encryption",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/symmetric#checkpoints",
    pass: 70,
  },
  {
    id: "hashes-1",
    level: "intermediate",
    lab: { uz: "Xesh va parollar", en: "Hashes and passwords" },
    title: {
      uz: "Nazorat: xesh va parollar",
      en: "Checkpoint: hashes and passwords",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/hashes#checkpoints",
    pass: 70,
  },
  {
    id: "pubkey-1",
    level: "intermediate",
    lab: { uz: "Ochiq kalitli kriptografiya", en: "Public-key cryptography" },
    title: {
      uz: "Nazorat: ochiq kalitli kriptografiya",
      en: "Checkpoint: public-key cryptography",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/pubkey#checkpoints",
    pass: 70,
  },
  {
    id: "tls-1",
    level: "intermediate",
    lab: { uz: "TLS va sertifikatlar", en: "TLS and certificates" },
    title: {
      uz: "Nazorat: TLS va sertifikatlar",
      en: "Checkpoint: TLS and certificates",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/tls#checkpoints",
    pass: 70,
  },
  {
    id: "tcpip-1",
    level: "intermediate",
    lab: { uz: "TCP/IP chuqurroq", en: "TCP/IP in depth" },
    title: {
      uz: "Nazorat: TCP/IP chuqurroq",
      en: "Checkpoint: TCP/IP in depth",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/tcpip#checkpoints",
    pass: 70,
  },
  {
    id: "traffic-1",
    level: "intermediate",
    lab: { uz: "Trafik tahlili", en: "Traffic analysis" },
    title: {
      uz: "Nazorat: Trafik tahlili",
      en: "Checkpoint: Traffic analysis",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/traffic#checkpoints",
    pass: 70,
  },
  {
    id: "firewall-1",
    level: "intermediate",
    lab: { uz: "Firewall va segmentlash", en: "Firewalls and segmentation" },
    title: {
      uz: "Nazorat: Firewall va segmentlash",
      en: "Checkpoint: Firewalls and segmentation",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/firewall#checkpoints",
    pass: 70,
  },
  {
    id: "connections-1",
    level: "intermediate",
    lab: { uz: "Xavfsiz ulanishlar", en: "Secure connections" },
    title: {
      uz: "Nazorat: Xavfsiz ulanishlar",
      en: "Checkpoint: Secure connections",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/connections#checkpoints",
    pass: 70,
  },
  {
    id: "ids-1",
    level: "intermediate",
    lab: { uz: "Hujumni aniqlash", en: "Intrusion detection" },
    title: {
      uz: "Nazorat: Hujumni aniqlash",
      en: "Checkpoint: Intrusion detection",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/ids#checkpoints",
    pass: 70,
  },
  {
    id: "evidence-1",
    level: "intermediate",
    lab: { uz: "Dalil bilan ishlash", en: "Handling evidence" },
    title: {
      uz: "Nazorat: Dalil bilan ishlash",
      en: "Checkpoint: Handling evidence",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/evidence#checkpoints",
    pass: 70,
  },
  {
    id: "filesystem-1",
    level: "intermediate",
    lab: { uz: "Fayl tizimlari", en: "File systems" },
    title: {
      uz: "Nazorat: Fayl tizimlari",
      en: "Checkpoint: File systems",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/filesystem#checkpoints",
    pass: 70,
  },
  {
    id: "logs-1",
    level: "intermediate",
    lab: { uz: "Loglar va artefaktlar", en: "Logs and artefacts" },
    title: {
      uz: "Nazorat: Loglar va artefaktlar",
      en: "Checkpoint: Logs and artefacts",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/logs#checkpoints",
    pass: 70,
  },
  {
    id: "response-1",
    level: "intermediate",
    lab: { uz: "Hodisaga javob", en: "Incident response" },
    title: {
      uz: "Nazorat: Hodisaga javob",
      en: "Checkpoint: Incident response",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/response#checkpoints",
    pass: 70,
  },
  {
    id: "report-1",
    level: "intermediate",
    lab: { uz: "Hisobot yozish", en: "Writing the report" },
    title: {
      uz: "Nazorat: Hisobot yozish",
      en: "Checkpoint: Writing the report",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/report#checkpoints",
    pass: 70,
  },
  {
    id: "stego-1",
    level: "intermediate",
    lab: { uz: "Steganografiya: asosiy g‘oya", en: "Steganography: the idea" },
    title: {
      uz: "Nazorat: Steganografiya, asosiy g‘oya",
      en: "Checkpoint: Steganography, the idea",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/stego#checkpoints",
    pass: 70,
  },
  {
    id: "lsb-1",
    level: "intermediate",
    lab: { uz: "Rasm ichida", en: "Inside images" },
    title: {
      uz: "Nazorat: Rasm ichida",
      en: "Checkpoint: Inside images",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/lsb#checkpoints",
    pass: 70,
  },
  {
    id: "metadata-1",
    level: "intermediate",
    lab: { uz: "Metama’lumotlar", en: "Metadata" },
    title: {
      uz: "Nazorat: Metama’lumotlar",
      en: "Checkpoint: Metadata",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/metadata#checkpoints",
    pass: 70,
  },
  {
    id: "formats-1",
    level: "intermediate",
    lab: { uz: "Ovoz va fayl formatlari", en: "Audio and file formats" },
    title: {
      uz: "Nazorat: Ovoz va fayl formatlari",
      en: "Checkpoint: Audio and file formats",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/formats#checkpoints",
    pass: 70,
  },
  {
    id: "steganalysis-1",
    level: "intermediate",
    lab: { uz: "Steganaliz", en: "Steganalysis" },
    title: {
      uz: "Nazorat: Steganaliz",
      en: "Checkpoint: Steganalysis",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/steganalysis#checkpoints",
    pass: 70,
  },
  {
    id: "siem-1",
    level: "intermediate",
    lab: { uz: "Loglar va SIEM", en: "Logs and SIEM" },
    title: {
      uz: "Nazorat: Loglar va SIEM",
      en: "Checkpoint: Logs and SIEM",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/siem#checkpoints",
    pass: 70,
  },
  {
    id: "detection-1",
    level: "intermediate",
    lab: { uz: "Aniqlash qoidalari", en: "Detection rules" },
    title: {
      uz: "Nazorat: Aniqlash qoidalari",
      en: "Checkpoint: Detection rules",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/detection#checkpoints",
    pass: 70,
  },
  {
    id: "triage-1",
    level: "intermediate",
    lab: { uz: "Ogohlantirishni saralash", en: "Alert triage" },
    title: {
      uz: "Nazorat: Ogohlantirishni saralash",
      en: "Checkpoint: Alert triage",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/triage#checkpoints",
    pass: 70,
  },
  {
    id: "hunting-1",
    level: "intermediate",
    lab: { uz: "Tahdid izlash", en: "Threat hunting" },
    title: {
      uz: "Nazorat: Tahdid izlash",
      en: "Checkpoint: Threat hunting",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/hunting#checkpoints",
    pass: 70,
  },
  {
    id: "phishing-1",
    level: "intermediate",
    lab: { uz: "Fishing tahlili", en: "Phishing analysis" },
    title: {
      uz: "Nazorat: Fishing tahlili",
      en: "Checkpoint: Phishing analysis",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/phishing#checkpoints",
    pass: 70,
  },
  {
    id: "ethics-1",
    level: "intermediate",
    lab: { uz: "Axloq va qonun", en: "Ethics and law" },
    title: {
      uz: "Nazorat: Axloq va qonun",
      en: "Checkpoint: Ethics and law",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/ethics#checkpoints",
    pass: 70,
  },
  {
    id: "search-1",
    level: "intermediate",
    lab: { uz: "Qidiruv texnikasi", en: "Search technique" },
    title: {
      uz: "Nazorat: Qidiruv texnikasi",
      en: "Checkpoint: Search technique",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/search#checkpoints",
    pass: 70,
  },
  {
    id: "infra-1",
    level: "intermediate",
    lab: { uz: "Domen va infratuzilma", en: "Domains and infrastructure" },
    title: {
      uz: "Nazorat: Domen va infratuzilma",
      en: "Checkpoint: Domains and infrastructure",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/infra#checkpoints",
    pass: 70,
  },
  {
    id: "geo-1",
    level: "intermediate",
    lab: { uz: "Rasm va joylashuv", en: "Images and location" },
    title: {
      uz: "Nazorat: Rasm va joylashuv",
      en: "Checkpoint: Images and location",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/geo#checkpoints",
    pass: 70,
  },
  {
    id: "footprint-1",
    level: "intermediate",
    lab: { uz: "Raqamli iz", en: "Digital footprint" },
    title: {
      uz: "Nazorat: Raqamli iz",
      en: "Checkpoint: Digital footprint",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/footprint#checkpoints",
    pass: 70,
  },
  {
    id: "stride-1",
    level: "intermediate",
    lab: { uz: "Tahdid modeli", en: "Threat modelling" },
    title: {
      uz: "Nazorat: Tahdid modeli",
      en: "Checkpoint: Threat modelling",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/stride#checkpoints",
    pass: 70,
  },
  {
    id: "securecode-1",
    level: "intermediate",
    lab: { uz: "Xavfsiz kod yozish", en: "Secure coding" },
    title: {
      uz: "Nazorat: Xavfsiz kod yozish",
      en: "Checkpoint: Secure coding",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/securecode#checkpoints",
    pass: 70,
  },
  {
    id: "supplychain-1",
    level: "intermediate",
    lab: {
      uz: "Kutubxonalar va ta’minot zanjiri",
      en: "Dependencies and supply chain",
    },
    title: {
      uz: "Nazorat: Kutubxonalar va ta’minot zanjiri",
      en: "Checkpoint: Dependencies and supply chain",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/supplychain#checkpoints",
    pass: 70,
  },
  {
    id: "autotest-1",
    level: "intermediate",
    lab: {
      uz: "Avtomatik xavfsizlik tekshiruvlari",
      en: "Automated security testing",
    },
    title: {
      uz: "Nazorat: Avtomatik xavfsizlik tekshiruvlari",
      en: "Checkpoint: Automated security testing",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/autotest#checkpoints",
    pass: 70,
  },
  {
    id: "codereview-1",
    level: "intermediate",
    lab: { uz: "Xavfsiz kod ko‘rigi", en: "Secure code review" },
    title: {
      uz: "Nazorat: Xavfsiz kod ko‘rigi",
      en: "Checkpoint: Secure code review",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/codereview#checkpoints",
    pass: 70,
  },
  {
    id: "hardening-1",
    level: "intermediate",
    lab: { uz: "Linux mustahkamlash", en: "Linux hardening" },
    title: {
      uz: "Nazorat: Linux mustahkamlash",
      en: "Checkpoint: Linux hardening",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/hardening#checkpoints",
    pass: 70,
  },
  {
    id: "windows-1",
    level: "intermediate",
    lab: { uz: "Windows asoslari", en: "Windows basics" },
    title: {
      uz: "Nazorat: Windows asoslari",
      en: "Checkpoint: Windows basics",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/windows#checkpoints",
    pass: 70,
  },
  {
    id: "authn-1",
    level: "intermediate",
    lab: { uz: "Autentifikatsiya", en: "Authentication" },
    title: {
      uz: "Nazorat: Autentifikatsiya",
      en: "Checkpoint: Authentication",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/authn#checkpoints",
    pass: 70,
  },
  {
    id: "baseline-1",
    level: "intermediate",
    lab: {
      uz: "Yangilanish va bazaviy sozlamalar",
      en: "Patching and baselines",
    },
    title: {
      uz: "Nazorat: Yangilanish va bazaviy sozlamalar",
      en: "Checkpoint: Patching and baselines",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/baseline#checkpoints",
    pass: 70,
  },
  {
    id: "build-1",
    level: "intermediate",
    lab: { uz: "Dastur qanday quriladi", en: "How programs are built" },
    title: {
      uz: "Nazorat: Dastur qanday quriladi",
      en: "Checkpoint: How programs are built",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/build#checkpoints",
    pass: 70,
  },
  {
    id: "shared-1",
    level: "intermediate",
    lab: { uz: "Mas’uliyat taqsimoti", en: "Shared responsibility" },
    title: {
      uz: "Nazorat: Mas’uliyat taqsimoti",
      en: "Checkpoint: Shared responsibility",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/shared#checkpoints",
    pass: 70,
  },
  {
    id: "iam-1",
    level: "intermediate",
    lab: { uz: "Kirish va huquqlar", en: "Identity and access" },
    title: {
      uz: "Nazorat: Kirish va huquqlar",
      en: "Checkpoint: Identity and access",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/iam#checkpoints",
    pass: 70,
  },
  {
    id: "storage-1",
    level: "intermediate",
    lab: { uz: "Saqlash va maxfiy kalitlar", en: "Storage and secrets" },
    title: {
      uz: "Nazorat: Saqlash va maxfiy kalitlar",
      en: "Checkpoint: Storage and secrets",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/storage#checkpoints",
    pass: 70,
  },
  {
    id: "containers-1",
    level: "intermediate",
    lab: { uz: "Konteynerlar", en: "Containers" },
    title: {
      uz: "Nazorat: Konteynerlar",
      en: "Checkpoint: Containers",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/containers#checkpoints",
    pass: 70,
  },
  {
    id: "kubernetes-1",
    level: "intermediate",
    lab: { uz: "Kubernetes asoslari", en: "Kubernetes basics" },
    title: {
      uz: "Nazorat: Kubernetes asoslari",
      en: "Checkpoint: Kubernetes basics",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/kubernetes#checkpoints",
    pass: 70,
  },
  {
    id: "manipulation-1",
    level: "intermediate",
    lab: { uz: "Aldash usullari", en: "Manipulation tactics" },
    title: {
      uz: "Nazorat: Aldash usullari",
      en: "Checkpoint: Manipulation tactics",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/manipulation#checkpoints",
    pass: 70,
  },
  {
    id: "personal-1",
    level: "intermediate",
    lab: { uz: "Shaxsiy himoya", en: "Personal protection" },
    title: {
      uz: "Nazorat: Shaxsiy himoya",
      en: "Checkpoint: Personal protection",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/personal#checkpoints",
    pass: 70,
  },
  {
    id: "awareness-1",
    level: "intermediate",
    lab: { uz: "Xabardorlik dasturlari", en: "Awareness programmes" },
    title: {
      uz: "Nazorat: Xabardorlik dasturlari",
      en: "Checkpoint: Awareness programmes",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/awareness#checkpoints",
    pass: 70,
  },
  {
    id: "reporting-1",
    level: "intermediate",
    lab: { uz: "Hodisani xabar qilish", en: "Reporting incidents" },
    title: {
      uz: "Nazorat: Hodisani xabar qilish",
      en: "Checkpoint: Reporting incidents",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/reporting#checkpoints",
    pass: 70,
  },
  {
    id: "hostlogs-1",
    level: "intermediate",
    lab: {
      uz: "Host loglari va monitoring",
      en: "Host logging and monitoring",
    },
    title: {
      uz: "Nazorat: Host loglari va monitoring",
      en: "Checkpoint: Host logging and monitoring",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/hostlogs#checkpoints",
    pass: 70,
  },
  {
    id: "signing-1",
    level: "intermediate",
    lab: {
      uz: "Imzolangan dasturlar va yangilanishlar",
      en: "Signed software and updates",
    },
    title: {
      uz: "Nazorat: Imzolangan dasturlar va yangilanishlar",
      en: "Checkpoint: Signed software and updates",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/signing#checkpoints",
    pass: 70,
  },
  {
    id: "permissions-1",
    level: "intermediate",
    lab: {
      uz: "Ilova ruxsatlari va sandbox",
      en: "App permissions and sandboxing",
    },
    title: {
      uz: "Nazorat: Ilova ruxsatlari va sandbox",
      en: "Checkpoint: App permissions and sandboxing",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/permissions#checkpoints",
    pass: 70,
  },
  {
    id: "eol-1",
    level: "intermediate",
    lab: { uz: "Muddati o‘tgan dasturlar", en: "End-of-life software" },
    title: {
      uz: "Nazorat: Muddati o‘tgan dasturlar",
      en: "Checkpoint: End-of-life software",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/eol#checkpoints",
    pass: 70,
  },
  {
    id: "attachments-1",
    level: "intermediate",
    lab: { uz: "Ilovalarni xavfsiz ochish", en: "Opening attachments safely" },
    title: {
      uz: "Nazorat: Ilovalarni xavfsiz ochish",
      en: "Checkpoint: Opening attachments safely",
    },
    covers: {
      uz: "1–8-darslar · 10 savol",
      en: "Lessons 1–8 · 10 questions",
    },
    href: "/intermediate/attachments#checkpoints",
    pass: 70,
  },
];

export const checkpointMeta = (id: string) =>
  CHECKPOINT_META.find((c) => c.id === id) ?? null;

/** The beginner-level checkpoints, which the "every checkpoint" awards count. */
export const BEGINNER_CHECKPOINTS = CHECKPOINT_META.filter((c) => !c.level);
