// Site-wide settings an admin controls without a deploy: the announcement
// banner, the home page headline, which sections are open and whether search
// engines may index the site. Stored as one JSON value; every read goes
// through `parseSiteConfig`, so a missing or damaged value falls back to the
// defaults field by field.

export type Bilingual = { uz: string; en: string };

export const SECTIONS = [
  // The directions, youngest first.
  { id: "kids", group: "main", label: "Academy Kids", href: "/kids" },
  {
    id: "junior",
    group: "main",
    label: "Academy Junior",
    href: "/junior",
  },
  { id: "academy", group: "main", label: "Academy labs", href: "/akademiya" },
  {
    id: "intermediate",
    group: "main",
    label: "Academy Intermediate",
    href: "/intermediate",
  },
  {
    id: "studentArea",
    group: "main",
    label: "Student portal",
    href: "/student",
  },
  {
    id: "challenges",
    group: "main",
    label: "CTF Challenges",
    href: "/challenges",
  },
  {
    id: "scams",
    group: "main",
    label: "Scam simulator",
    href: "/firibgarlik",
  },
  {
    id: "prompt",
    group: "main",
    label: "Prompt engineering",
    href: "/prompt-engineering",
  },
  // Labs inside the academy.
  {
    id: "network",
    group: "lab",
    label: "IP addressing lab",
    href: "/akademiya/network-basics",
  },
  {
    id: "linux",
    group: "lab",
    label: "Linux foundations lab",
    href: "/akademiya/linux-basics",
  },
  {
    id: "html",
    group: "lab",
    label: "HTML Basics",
    href: "/akademiya/html-basics",
  },
  {
    id: "security",
    group: "lab",
    label: "Web Security Lab",
    href: "/akademiya/web-security-lab",
  },
  {
    id: "httpbasics",
    group: "lab",
    label: "HTTP basics (animated)",
    href: "/akademiya/http-basics",
  },
  {
    id: "https",
    group: "lab",
    label: "HTTPS and TLS (animated)",
    href: "/akademiya/https",
  },
  {
    id: "bash",
    group: "lab",
    label: "Bash basics (animated)",
    href: "/akademiya/bash",
  },
  {
    id: "git",
    group: "lab",
    label: "Git and GitHub (animated)",
    href: "/akademiya/git",
  },
  {
    id: "javascript-start",
    group: "lab",
    label: "JavaScript: first steps (beginners)",
    href: "/akademiya/javascript-start",
  },
  {
    id: "javascript",
    group: "lab",
    label: "JavaScript basics and functions (animated)",
    href: "/akademiya/javascript",
  },
  {
    id: "javascript-arrays",
    group: "lab",
    label: "JavaScript arrays (animated)",
    href: "/akademiya/javascript-arrays",
  },
  {
    id: "crypto",
    group: "lab",
    label: "Cryptography basics (animated)",
    href: "/akademiya/crypto",
  },
  {
    id: "real-attacks",
    group: "lab",
    label: "Real cyberattacks (case studies)",
    href: "/akademiya/real-attacks",
  },
  {
    id: "ssh",
    group: "lab",
    label: "SSH (animated)",
    href: "/akademiya/ssh",
  },
  {
    id: "http",
    group: "lab",
    label: "HTTP in depth (Intermediate)",
    href: "/intermediate/http",
  },
  {
    id: "input",
    group: "lab",
    label: "Untrusted input (Intermediate)",
    href: "/intermediate/input",
  },
  {
    id: "browser",
    group: "lab",
    label: "Browser-side risks (Intermediate)",
    href: "/intermediate/browser",
  },
  {
    id: "access",
    group: "lab",
    label: "Access control (Intermediate)",
    href: "/intermediate/access",
  },
  {
    id: "api",
    group: "lab",
    label: "API security (Intermediate)",
    href: "/intermediate/api",
  },
  {
    id: "classic",
    group: "lab",
    label: "Classical ciphers (Intermediate)",
    href: "/intermediate/classic",
  },
  {
    id: "symmetric",
    group: "lab",
    label: "Symmetric encryption (Intermediate)",
    href: "/intermediate/symmetric",
  },
  {
    id: "hashes",
    group: "lab",
    label: "Hashes and passwords (Intermediate)",
    href: "/intermediate/hashes",
  },
  {
    id: "pubkey",
    group: "lab",
    label: "Public-key cryptography (Intermediate)",
    href: "/intermediate/pubkey",
  },
  {
    id: "tls",
    group: "lab",
    label: "TLS and certificates (Intermediate)",
    href: "/intermediate/tls",
  },
  {
    id: "tcpip",
    group: "lab",
    label: "TCP/IP in depth (Intermediate)",
    href: "/intermediate/tcpip",
  },
  {
    id: "traffic",
    group: "lab",
    label: "Traffic analysis (Intermediate)",
    href: "/intermediate/traffic",
  },
  {
    id: "firewall",
    group: "lab",
    label: "Firewalls and segmentation (Intermediate)",
    href: "/intermediate/firewall",
  },
  {
    id: "connections",
    group: "lab",
    label: "Secure connections (Intermediate)",
    href: "/intermediate/connections",
  },
  {
    id: "ids",
    group: "lab",
    label: "Intrusion detection (Intermediate)",
    href: "/intermediate/ids",
  },
  {
    id: "evidence",
    group: "lab",
    label: "Handling evidence (Intermediate)",
    href: "/intermediate/evidence",
  },
  {
    id: "filesystem",
    group: "lab",
    label: "File systems (Intermediate)",
    href: "/intermediate/filesystem",
  },
  {
    id: "logs",
    group: "lab",
    label: "Logs and artefacts (Intermediate)",
    href: "/intermediate/logs",
  },
  {
    id: "response",
    group: "lab",
    label: "Incident response (Intermediate)",
    href: "/intermediate/response",
  },
  {
    id: "report",
    group: "lab",
    label: "Writing the report (Intermediate)",
    href: "/intermediate/report",
  },
  {
    id: "stego",
    group: "lab",
    label: "Steganography: the idea (Intermediate)",
    href: "/intermediate/stego",
  },
  {
    id: "lsb",
    group: "lab",
    label: "Inside images (Intermediate)",
    href: "/intermediate/lsb",
  },
  {
    id: "metadata",
    group: "lab",
    label: "Metadata (Intermediate)",
    href: "/intermediate/metadata",
  },
  {
    id: "formats",
    group: "lab",
    label: "Audio and file formats (Intermediate)",
    href: "/intermediate/formats",
  },
  {
    id: "steganalysis",
    group: "lab",
    label: "Steganalysis (Intermediate)",
    href: "/intermediate/steganalysis",
  },
  {
    id: "siem",
    group: "lab",
    label: "Logs and SIEM (Intermediate)",
    href: "/intermediate/siem",
  },
  {
    id: "detection",
    group: "lab",
    label: "Detection rules (Intermediate)",
    href: "/intermediate/detection",
  },
  {
    id: "triage",
    group: "lab",
    label: "Alert triage (Intermediate)",
    href: "/intermediate/triage",
  },
  {
    id: "hunting",
    group: "lab",
    label: "Threat hunting (Intermediate)",
    href: "/intermediate/hunting",
  },
  {
    id: "phishing",
    group: "lab",
    label: "Phishing analysis (Intermediate)",
    href: "/intermediate/phishing",
  },
  {
    id: "ethics",
    group: "lab",
    label: "Ethics and law (Intermediate)",
    href: "/intermediate/ethics",
  },
  {
    id: "search",
    group: "lab",
    label: "Search technique (Intermediate)",
    href: "/intermediate/search",
  },
  {
    id: "infra",
    group: "lab",
    label: "Domains and infrastructure (Intermediate)",
    href: "/intermediate/infra",
  },
  {
    id: "geo",
    group: "lab",
    label: "Images and location (Intermediate)",
    href: "/intermediate/geo",
  },
  {
    id: "footprint",
    group: "lab",
    label: "Digital footprint (Intermediate)",
    href: "/intermediate/footprint",
  },
  {
    id: "stride",
    group: "lab",
    label: "Threat modelling (Intermediate)",
    href: "/intermediate/stride",
  },
  {
    id: "securecode",
    group: "lab",
    label: "Secure coding (Intermediate)",
    href: "/intermediate/securecode",
  },
  {
    id: "supplychain",
    group: "lab",
    label: "Dependencies and supply chain (Intermediate)",
    href: "/intermediate/supplychain",
  },
  {
    id: "autotest",
    group: "lab",
    label: "Automated security testing (Intermediate)",
    href: "/intermediate/autotest",
  },
  {
    id: "codereview",
    group: "lab",
    label: "Secure code review (Intermediate)",
    href: "/intermediate/codereview",
  },
  {
    id: "hardening",
    group: "lab",
    label: "Linux hardening (Intermediate)",
    href: "/intermediate/hardening",
  },
  {
    id: "windows",
    group: "lab",
    label: "Windows basics (Intermediate)",
    href: "/intermediate/windows",
  },
  {
    id: "authn",
    group: "lab",
    label: "Authentication (Intermediate)",
    href: "/intermediate/authn",
  },
  {
    id: "baseline",
    group: "lab",
    label: "Patching and baselines (Intermediate)",
    href: "/intermediate/baseline",
  },
  {
    id: "build",
    group: "lab",
    label: "How programs are built (Intermediate)",
    href: "/intermediate/build",
  },
  {
    id: "shared",
    group: "lab",
    label: "Shared responsibility (Intermediate)",
    href: "/intermediate/shared",
  },
  {
    id: "iam",
    group: "lab",
    label: "Identity and access (Intermediate)",
    href: "/intermediate/iam",
  },
  {
    id: "storage",
    group: "lab",
    label: "Storage and secrets (Intermediate)",
    href: "/intermediate/storage",
  },
  {
    id: "containers",
    group: "lab",
    label: "Containers (Intermediate)",
    href: "/intermediate/containers",
  },
  {
    id: "kubernetes",
    group: "lab",
    label: "Kubernetes basics (Intermediate)",
    href: "/intermediate/kubernetes",
  },
  {
    id: "manipulation",
    group: "lab",
    label: "Manipulation tactics (Intermediate)",
    href: "/intermediate/manipulation",
  },
  {
    id: "personal",
    group: "lab",
    label: "Personal protection (Intermediate)",
    href: "/intermediate/personal",
  },
  {
    id: "awareness",
    group: "lab",
    label: "Awareness programmes (Intermediate)",
    href: "/intermediate/awareness",
  },
  {
    id: "reporting",
    group: "lab",
    label: "Reporting incidents (Intermediate)",
    href: "/intermediate/reporting",
  },
  {
    id: "hostlogs",
    group: "lab",
    label: "Host logging and monitoring (Intermediate)",
    href: "/intermediate/hostlogs",
  },
  {
    id: "signing",
    group: "lab",
    label: "Signed software and updates (Intermediate)",
    href: "/intermediate/signing",
  },
  {
    id: "permissions",
    group: "lab",
    label: "App permissions and sandboxing (Intermediate)",
    href: "/intermediate/permissions",
  },
  {
    id: "eol",
    group: "lab",
    label: "End-of-life software (Intermediate)",
    href: "/intermediate/eol",
  },
  {
    id: "attachments",
    group: "lab",
    label: "Opening attachments safely (Intermediate)",
    href: "/intermediate/attachments",
  },
  {
    id: "ctf",
    group: "lab",
    label: "00:17 CTF investigation",
    href: "/akademiya/ctf",
  },
  {
    id: "missions",
    group: "lab",
    label: "Investigation missions",
    href: "/akademiya/missions",
  },
  {
    id: "studio",
    group: "lab",
    label: "HTML & CSS project studio",
    href: "/akademiya/studio",
  },
  {
    id: "defend",
    group: "lab",
    label: "Build & Defend",
    href: "/akademiya/defend",
  },
  // The author's portfolio: projects, research, lab write-ups, CTF, resources.
  {
    id: "portfolio",
    group: "extra",
    label: "Portfolio and articles",
    href: "/work",
  },
] as const;

export type SectionId = (typeof SECTIONS)[number]["id"];

export type SiteConfig = {
  announcement: { enabled: boolean; text: Bilingual; href: string };
  hero: { title: Bilingual; lead: Bilingual };
  sections: Record<SectionId, boolean>;
  // null follows the SITE_INDEXABLE environment variable.
  indexable: boolean | null;
  email: string;
};

const EMPTY: Bilingual = { uz: "", en: "" };

export const DEFAULT_CONFIG: SiteConfig = {
  announcement: { enabled: false, text: EMPTY, href: "" },
  hero: { title: EMPTY, lead: EMPTY },
  sections: Object.fromEntries(SECTIONS.map((s) => [s.id, true])) as Record<
    SectionId,
    boolean
  >,
  indexable: null,
  email: "",
};

const text = (value: unknown, max: number): string =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

const bilingual = (value: unknown, max: number): Bilingual => {
  const v = (value && typeof value === "object" ? value : {}) as Record<
    string,
    unknown
  >;
  return { uz: text(v.uz, max), en: text(v.en, max) };
};

// Internal paths, or https links.
export function safeHref(value: unknown) {
  const href = text(value, 300);
  if (/^\/(?!\/)[\w\-./#?=&%]*$/.test(href)) return href;
  try {
    const url = new URL(href);
    return url.protocol === "https:" ? url.toString() : "";
  } catch {
    return "";
  }
}

const EMAIL = /^[^\s@<>"]{1,64}@[^\s@<>"]{1,190}\.[a-z]{2,}$/i;

export function parseSiteConfig(raw: unknown): SiteConfig {
  const v = (raw && typeof raw === "object" ? raw : {}) as Record<
    string,
    unknown
  >;
  const a = (v.announcement ?? {}) as Record<string, unknown>;
  const h = (v.hero ?? {}) as Record<string, unknown>;
  const s = (v.sections ?? {}) as Record<string, unknown>;
  const email = text(v.email, 254);
  return {
    announcement: {
      enabled: a.enabled === true,
      text: bilingual(a.text, 200),
      href: safeHref(a.href),
    },
    hero: { title: bilingual(h.title, 80), lead: bilingual(h.lead, 300) },
    sections: Object.fromEntries(
      SECTIONS.map(({ id }) => [id, s[id] !== false]),
    ) as Record<SectionId, boolean>,
    indexable: typeof v.indexable === "boolean" ? v.indexable : null,
    email: EMAIL.test(email) ? email : "",
  };
}

/** The value in the visitor's language, or the other one when it is empty. */
export const pick = (value: Bilingual, locale: "uz" | "en") =>
  value[locale] || value[locale === "uz" ? "en" : "uz"];

/** The section a public path belongs to, if that section is switched off. */
export function closedSection(
  config: SiteConfig,
  path: string,
): SectionId | null {
  const portfolio = ["/work", "/research", "/labs", "/ctf", "/resources"];
  if (portfolio.some((p) => path === p || path.startsWith(`${p}/`)))
    return config.sections.portfolio ? null : "portfolio";
  const inside = (href: string) => path === href || path.startsWith(`${href}/`);
  const own = SECTIONS.filter(
    (s) => s.id !== "academy" && s.id !== "portfolio" && inside(s.href),
  );
  const section = own.sort((a, b) => b.href.length - a.href.length)[0];
  if (section) {
    if (!config.sections[section.id]) return section.id;
    // Labs also close with their level: the Academy, or Intermediate.
    const level = section.href.startsWith("/intermediate/")
      ? "intermediate"
      : "academy";
    if (section.group === "lab" && !config.sections[level]) return level;
    return null;
  }
  return path === "/akademiya" && !config.sections.academy ? "academy" : null;
}
