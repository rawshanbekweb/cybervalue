// Certificates the site issues by itself once a student meets the rule. The
// rule id is stored with the certificate, so each one is issued only once.
import { BEGINNER_CHECKPOINTS, CHECKPOINT_META } from "../checkpoints/meta";
import { LAB_PROGRESS, type LabId } from "../lab-progress";
import { DOMAINS } from "../intermediate/roadmap";
import { DOMAIN_EXAM_PASS } from "../domain-exam/content";

export type AwardFacts = {
  // Lessons finished per lab.
  labs: Partial<Record<LabId, number>>;
  // Best checkpoint percent per checkpoint id.
  checkpoints: Record<string, number>;
  // Percent of each Intermediate final exam a teacher approved, by domain id.
  exams?: Record<string, number>;
};

export type AwardRule = {
  id: string;
  title: string;
  earned: (facts: AwardFacts) => boolean;
  // Printed on the certificate, e.g. "intermediate".
  level?: string;
};

const passed = (facts: AwardFacts, id: string) => {
  const meta = CHECKPOINT_META.find((c) => c.id === id);
  return meta !== undefined && (facts.checkpoints[id] ?? -1) >= meta.pass;
};
const finished = (facts: AwardFacts, lab: LabId) =>
  (facts.labs[lab] ?? 0) >= LAB_PROGRESS[lab].total;
const examPassed = (facts: AwardFacts, domain: string) =>
  (facts.exams?.[domain] ?? -1) >= DOMAIN_EXAM_PASS;

// One certificate per Intermediate domain, for its approved final exam, and
// one for the whole level once every domain's exam is passed.
const EXAM_AWARDS: AwardRule[] = [
  ...DOMAINS.map((d) => ({
    id: `exam-${d.id}`,
    title: `${d.title.uz} (Academy Intermediate)`,
    level: "intermediate",
    earned: (f: AwardFacts) => examPassed(f, d.id),
  })),
  {
    id: "intermediate-all",
    title: "Academy Intermediate: barcha yo‘nalishlar",
    level: "intermediate",
    earned: (f) => DOMAINS.every((d) => examPassed(f, d.id)),
  },
];

// Titles are in Uzbek, like the certificates the teacher issues.
export const AWARD_RULES: readonly AwardRule[] = [
  {
    id: "lab-network",
    title: "IP manzillash va tarmoq asoslari",
    earned: (f) =>
      finished(f, "network") &&
      passed(f, "network-1") &&
      passed(f, "network-2"),
  },
  {
    id: "lab-linux",
    title: "Linux asoslari",
    earned: (f) => finished(f, "linux") && passed(f, "linux-1"),
  },
  {
    id: "lab-html",
    title: "HTML asoslari",
    earned: (f) => finished(f, "html") && passed(f, "html-1"),
  },
  {
    id: "lab-security",
    title: "Veb-xavfsizlik asoslari",
    earned: (f) => finished(f, "security") && passed(f, "security-1"),
  },
  {
    id: "lab-httpbasics",
    title: "HTTP protokoli asoslari",
    earned: (f) => finished(f, "httpbasics") && passed(f, "httpbasics-1"),
  },
  {
    id: "lab-https",
    title: "HTTPS va TLS",
    earned: (f) => finished(f, "https") && passed(f, "https-1"),
  },
  {
    id: "lab-bash",
    title: "Bash asoslari",
    earned: (f) => finished(f, "bash") && passed(f, "bash-1"),
  },
  {
    id: "lab-git",
    title: "Git va GitHub",
    earned: (f) => finished(f, "git") && passed(f, "git-1"),
  },
  {
    id: "lab-javascript-start",
    title: "JavaScript: birinchi qadamlar",
    earned: (f) => finished(f, "javascript-start") && passed(f, "jsstart-1"),
  },
  {
    id: "lab-javascript",
    title: "JavaScript asoslari va funksiyalar",
    earned: (f) => finished(f, "javascript") && passed(f, "js-1"),
  },
  {
    id: "lab-javascript-arrays",
    title: "JavaScript: massivlar",
    earned: (f) => finished(f, "javascript-arrays") && passed(f, "jsarr-1"),
  },
  {
    id: "lab-ssh",
    title: "SSH: masofadan ulanish",
    earned: (f) => finished(f, "ssh") && passed(f, "ssh-1"),
  },
  {
    id: "lab-crypto",
    title: "Kriptografiya asoslari",
    earned: (f) => finished(f, "crypto") && passed(f, "crypto-1"),
  },
  {
    id: "lab-real-attacks",
    title: "Real kiberhujumlar tahlili",
    earned: (f) => finished(f, "real-attacks") && passed(f, "attacks-1"),
  },
  {
    id: "checkpoints-all",
    title: "Barcha laboratoriya nazoratlari",
    // The beginner labs; Intermediate modules have their own awards.
    earned: (f) => BEGINNER_CHECKPOINTS.every((c) => passed(f, c.id)),
  },
  {
    id: "lab-http",
    title: "HTTP chuqurroq (Intermediate)",
    earned: (f) => finished(f, "http") && passed(f, "http-1"),
  },
  {
    id: "lab-input",
    title: "Kiritilgan ma’lumot xavfi (Intermediate)",
    earned: (f) => finished(f, "input") && passed(f, "input-1"),
  },
  {
    id: "lab-browser",
    title: "Brauzer tomonidagi xavflar (Intermediate)",
    earned: (f) => finished(f, "browser") && passed(f, "browser-1"),
  },
  {
    id: "lab-access",
    title: "Kirish nazorati (Intermediate)",
    earned: (f) => finished(f, "access") && passed(f, "access-1"),
  },
  {
    id: "lab-api",
    title: "API xavfsizligi (Intermediate)",
    earned: (f) => finished(f, "api") && passed(f, "api-1"),
  },
  {
    id: "lab-classic",
    title: "Klassik shifrlar (Intermediate)",
    earned: (f) => finished(f, "classic") && passed(f, "classic-1"),
  },
  {
    id: "lab-symmetric",
    title: "Simmetrik shifrlash (Intermediate)",
    earned: (f) => finished(f, "symmetric") && passed(f, "symmetric-1"),
  },
  {
    id: "lab-hashes",
    title: "Xesh va parollar (Intermediate)",
    earned: (f) => finished(f, "hashes") && passed(f, "hashes-1"),
  },
  {
    id: "lab-pubkey",
    title: "Ochiq kalitli kriptografiya (Intermediate)",
    earned: (f) => finished(f, "pubkey") && passed(f, "pubkey-1"),
  },
  {
    id: "lab-tls",
    title: "TLS va sertifikatlar (Intermediate)",
    earned: (f) => finished(f, "tls") && passed(f, "tls-1"),
  },
  {
    id: "lab-tcpip",
    title: "TCP/IP chuqurroq (Intermediate)",
    earned: (f) => finished(f, "tcpip") && passed(f, "tcpip-1"),
  },
  {
    id: "lab-traffic",
    title: "Trafik tahlili (Intermediate)",
    earned: (f) => finished(f, "traffic") && passed(f, "traffic-1"),
  },
  {
    id: "lab-firewall",
    title: "Firewall va segmentlash (Intermediate)",
    earned: (f) => finished(f, "firewall") && passed(f, "firewall-1"),
  },
  {
    id: "lab-connections",
    title: "Xavfsiz ulanishlar (Intermediate)",
    earned: (f) => finished(f, "connections") && passed(f, "connections-1"),
  },
  {
    id: "lab-ids",
    title: "Hujumni aniqlash (Intermediate)",
    earned: (f) => finished(f, "ids") && passed(f, "ids-1"),
  },
  {
    id: "lab-evidence",
    title: "Dalil bilan ishlash (Intermediate)",
    earned: (f) => finished(f, "evidence") && passed(f, "evidence-1"),
  },
  {
    id: "lab-filesystem",
    title: "Fayl tizimlari (Intermediate)",
    earned: (f) => finished(f, "filesystem") && passed(f, "filesystem-1"),
  },
  {
    id: "lab-logs",
    title: "Loglar va artefaktlar (Intermediate)",
    earned: (f) => finished(f, "logs") && passed(f, "logs-1"),
  },
  {
    id: "lab-response",
    title: "Hodisaga javob (Intermediate)",
    earned: (f) => finished(f, "response") && passed(f, "response-1"),
  },
  {
    id: "lab-report",
    title: "Hisobot yozish (Intermediate)",
    earned: (f) => finished(f, "report") && passed(f, "report-1"),
  },
  {
    id: "lab-stego",
    title: "Steganografiya: asosiy g‘oya (Intermediate)",
    earned: (f) => finished(f, "stego") && passed(f, "stego-1"),
  },
  {
    id: "lab-lsb",
    title: "Rasm ichida (Intermediate)",
    earned: (f) => finished(f, "lsb") && passed(f, "lsb-1"),
  },
  {
    id: "lab-metadata",
    title: "Metama’lumotlar (Intermediate)",
    earned: (f) => finished(f, "metadata") && passed(f, "metadata-1"),
  },
  {
    id: "lab-formats",
    title: "Ovoz va fayl formatlari (Intermediate)",
    earned: (f) => finished(f, "formats") && passed(f, "formats-1"),
  },
  {
    id: "lab-steganalysis",
    title: "Steganaliz (Intermediate)",
    earned: (f) => finished(f, "steganalysis") && passed(f, "steganalysis-1"),
  },
  {
    id: "lab-siem",
    title: "Loglar va SIEM (Intermediate)",
    earned: (f) => finished(f, "siem") && passed(f, "siem-1"),
  },
  {
    id: "lab-detection",
    title: "Aniqlash qoidalari (Intermediate)",
    earned: (f) => finished(f, "detection") && passed(f, "detection-1"),
  },
  {
    id: "lab-triage",
    title: "Ogohlantirishni saralash (Intermediate)",
    earned: (f) => finished(f, "triage") && passed(f, "triage-1"),
  },
  {
    id: "lab-hunting",
    title: "Tahdid izlash (Intermediate)",
    earned: (f) => finished(f, "hunting") && passed(f, "hunting-1"),
  },
  {
    id: "lab-phishing",
    title: "Fishing tahlili (Intermediate)",
    earned: (f) => finished(f, "phishing") && passed(f, "phishing-1"),
  },
  {
    id: "lab-ethics",
    title: "Axloq va qonun (Intermediate)",
    earned: (f) => finished(f, "ethics") && passed(f, "ethics-1"),
  },
  {
    id: "lab-search",
    title: "Qidiruv texnikasi (Intermediate)",
    earned: (f) => finished(f, "search") && passed(f, "search-1"),
  },
  {
    id: "lab-infra",
    title: "Domen va infratuzilma (Intermediate)",
    earned: (f) => finished(f, "infra") && passed(f, "infra-1"),
  },
  {
    id: "lab-geo",
    title: "Rasm va joylashuv (Intermediate)",
    earned: (f) => finished(f, "geo") && passed(f, "geo-1"),
  },
  {
    id: "lab-footprint",
    title: "Raqamli iz (Intermediate)",
    earned: (f) => finished(f, "footprint") && passed(f, "footprint-1"),
  },
  {
    id: "lab-stride",
    title: "Tahdid modeli (Intermediate)",
    earned: (f) => finished(f, "stride") && passed(f, "stride-1"),
  },
  {
    id: "lab-securecode",
    title: "Xavfsiz kod yozish (Intermediate)",
    earned: (f) => finished(f, "securecode") && passed(f, "securecode-1"),
  },
  {
    id: "lab-supplychain",
    title: "Kutubxonalar va ta’minot zanjiri (Intermediate)",
    earned: (f) => finished(f, "supplychain") && passed(f, "supplychain-1"),
  },
  {
    id: "lab-autotest",
    title: "Avtomatik xavfsizlik tekshiruvlari (Intermediate)",
    earned: (f) => finished(f, "autotest") && passed(f, "autotest-1"),
  },
  {
    id: "lab-codereview",
    title: "Xavfsiz kod ko‘rigi (Intermediate)",
    earned: (f) => finished(f, "codereview") && passed(f, "codereview-1"),
  },
  {
    id: "lab-hardening",
    title: "Linux mustahkamlash (Intermediate)",
    earned: (f) => finished(f, "hardening") && passed(f, "hardening-1"),
  },
  {
    id: "lab-windows",
    title: "Windows asoslari (Intermediate)",
    earned: (f) => finished(f, "windows") && passed(f, "windows-1"),
  },
  {
    id: "lab-authn",
    title: "Autentifikatsiya (Intermediate)",
    earned: (f) => finished(f, "authn") && passed(f, "authn-1"),
  },
  {
    id: "lab-baseline",
    title: "Yangilanish va bazaviy sozlamalar (Intermediate)",
    earned: (f) => finished(f, "baseline") && passed(f, "baseline-1"),
  },
  {
    id: "lab-build",
    title: "Dastur qanday quriladi (Intermediate)",
    earned: (f) => finished(f, "build") && passed(f, "build-1"),
  },
  {
    id: "lab-shared",
    title: "Mas’uliyat taqsimoti (Intermediate)",
    earned: (f) => finished(f, "shared") && passed(f, "shared-1"),
  },
  {
    id: "lab-iam",
    title: "Kirish va huquqlar (Intermediate)",
    earned: (f) => finished(f, "iam") && passed(f, "iam-1"),
  },
  {
    id: "lab-storage",
    title: "Saqlash va maxfiy kalitlar (Intermediate)",
    earned: (f) => finished(f, "storage") && passed(f, "storage-1"),
  },
  {
    id: "lab-containers",
    title: "Konteynerlar (Intermediate)",
    earned: (f) => finished(f, "containers") && passed(f, "containers-1"),
  },
  {
    id: "lab-kubernetes",
    title: "Kubernetes asoslari (Intermediate)",
    earned: (f) => finished(f, "kubernetes") && passed(f, "kubernetes-1"),
  },
  {
    id: "lab-manipulation",
    title: "Aldash usullari (Intermediate)",
    earned: (f) => finished(f, "manipulation") && passed(f, "manipulation-1"),
  },
  {
    id: "lab-personal",
    title: "Shaxsiy himoya (Intermediate)",
    earned: (f) => finished(f, "personal") && passed(f, "personal-1"),
  },
  {
    id: "lab-awareness",
    title: "Xabardorlik dasturlari (Intermediate)",
    earned: (f) => finished(f, "awareness") && passed(f, "awareness-1"),
  },
  {
    id: "lab-reporting",
    title: "Hodisani xabar qilish (Intermediate)",
    earned: (f) => finished(f, "reporting") && passed(f, "reporting-1"),
  },
  {
    id: "lab-hostlogs",
    title: "Host loglari va monitoring (Intermediate)",
    earned: (f) => finished(f, "hostlogs") && passed(f, "hostlogs-1"),
  },
  {
    id: "lab-signing",
    title: "Imzolangan dasturlar va yangilanishlar (Intermediate)",
    earned: (f) => finished(f, "signing") && passed(f, "signing-1"),
  },
  {
    id: "lab-permissions",
    title: "Ilova ruxsatlari va sandbox (Intermediate)",
    earned: (f) => finished(f, "permissions") && passed(f, "permissions-1"),
  },
  {
    id: "lab-eol",
    title: "Muddati o‘tgan dasturlar (Intermediate)",
    earned: (f) => finished(f, "eol") && passed(f, "eol-1"),
  },
  {
    id: "lab-attachments",
    title: "Ilovalarni xavfsiz ochish (Intermediate)",
    earned: (f) => finished(f, "attachments") && passed(f, "attachments-1"),
  },
  ...EXAM_AWARDS,
];

/** Rules met by these facts and not issued yet. */
export function newAwards(facts: AwardFacts, issued: Iterable<string>) {
  const have = new Set(issued);
  return AWARD_RULES.filter((rule) => !have.has(rule.id) && rule.earned(facts));
}
