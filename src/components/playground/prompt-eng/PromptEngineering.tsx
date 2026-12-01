"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  BookA,
  BookOpen,
  Blocks,
  Check,
  ClipboardList,
  Copy,
  GraduationCap,
  MessageSquareText,
  Search,
  ShieldCheck,
  Target,
  Wand2,
} from "lucide-react";
import { useT } from "../network-lab/use-t";
import { AnimLab, CommonWidgetView } from "../anim-lab/AnimLab";
import { useLocalStorageState } from "../useLocalStorageState";
import { restoreLessons } from "@/lib/anim-lab/types";
import { MODULES, PE_BASE, progressKey } from "@/lib/prompt-eng/modules";
import type { PeWidget } from "@/lib/prompt-eng/types";
import { analyze } from "@/lib/prompt-eng/tools";
import {
  CATEGORIES,
  LIBRARY,
  type LibraryCategory,
} from "@/lib/prompt-eng/library";
import { GLOSSARY } from "@/lib/prompt-eng/glossary";
import {
  AnalyzeWidget,
  AnalyzerPanel,
  CompareWidget,
  EvalWidget,
  SamplerWidget,
  TokensWidget,
} from "./PromptWidgets";
import "../bash-basics/bash-basics.css";
import "./prompt-eng.css";

// The hub's practice tools, in the order a learner meets them.
const TOOLS = [
  {
    href: `${PE_BASE}/builder`,
    icon: Blocks,
    title: "Prompt builder",
    desc: "Assemble a structured prompt field by field.",
  },
  {
    href: `${PE_BASE}/challenges`,
    icon: Target,
    title: "Prompt trainer",
    desc: "18 real briefs to turn into complete prompts.",
  },
  {
    href: `${PE_BASE}/defense`,
    icon: ShieldCheck,
    title: "Injection defence lab",
    desc: "Stop simulated attacks on AI apps, level by level.",
  },
  {
    href: `${PE_BASE}/playground`,
    icon: Wand2,
    title: "Prompt analyzer",
    desc: "Check any prompt for the parts it is missing.",
  },
  {
    href: `${PE_BASE}/library`,
    icon: BookOpen,
    title: "Prompt library",
    desc: "100+ ready templates in eight fields.",
  },
  {
    href: `${PE_BASE}/glossary`,
    icon: BookA,
    title: "Glossary",
    desc: "Every term of the course, explained simply.",
  },
  {
    href: `${PE_BASE}/cheatsheet`,
    icon: ClipboardList,
    title: "Cheat sheet",
    desc: "The whole course on one printable page.",
  },
  {
    href: "/intermediate/exam/prompt-engineering",
    icon: GraduationCap,
    title: "Final exam",
    desc: "40 questions; your teacher approves the result.",
  },
];

/** One module of the course, on the animated lab layout. */
export function PeModuleLab({ slug }: { slug: string }) {
  const { t, text } = useT();
  const mod = MODULES.find((m) => m.slug === slug)!;
  const index = MODULES.indexOf(mod);
  const prev = MODULES[index - 1];
  const next = MODULES[index + 1];
  return (
    <>
      <AnimLab
        lessons={mod.lessons}
        progressKey={progressKey(mod)}
        checkpoints={mod.checkpoint ? [mod.checkpoint] : []}
        back={{ href: PE_BASE, label: t("Prompt engineering") }}
        eyebrow={t("PROMPT ENGINEERING · MODULE {n}", { n: mod.number })}
        title={`${text(mod.title)}.`}
        subtitle={t("A professional course, in your browser.")}
        description={text(mod.summary)}
        badge={t("MODULE {n} / {total}", {
          n: mod.number,
          total: MODULES.length,
        })}
        icon={<MessageSquareText size={22} />}
        renderWidget={(widget: PeWidget, props) => {
          switch (widget.type) {
            case "sampler":
              return <SamplerWidget widget={widget} {...props} />;
            case "tokens":
              return <TokensWidget widget={widget} {...props} />;
            case "analyze":
              return (
                <AnalyzeWidget key={widget.start} widget={widget} {...props} />
              );
            case "compare":
              return <CompareWidget widget={widget} {...props} />;
            case "eval":
              return <EvalWidget widget={widget} {...props} />;
            default:
              return <CommonWidgetView widget={widget} {...props} />;
          }
        }}
      />
      <nav className="pe-module-nav" aria-label={t("Course modules")}>
        {prev ? (
          <Link className="pe-ghost" href={`${PE_BASE}/${prev.slug}`}>
            ← {t("Module {n}", { n: prev.number })}: {text(prev.title)}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link className="pe-ghost" href={`${PE_BASE}/${next.slug}`}>
            {t("Module {n}", { n: next.number })}: {text(next.title)} →
          </Link>
        ) : (
          <Link
            className="nl-primary"
            href="/intermediate/exam/prompt-engineering"
          >
            {t("Final exam")} →
          </Link>
        )}
      </nav>
    </>
  );
}

/** Where the learner is in the whole course, read from this browser. */
function readCourse() {
  let done = 0;
  let next = "";
  for (const m of MODULES) {
    let raw: unknown = {};
    try {
      raw = JSON.parse(window.localStorage.getItem(progressKey(m)) ?? "{}");
    } catch {
      raw = {};
    }
    const passed = restoreLessons(raw, m.lessons);
    done += Object.keys(passed).length;
    const open = m.lessons.find((l) => !passed[l.id]);
    if (!next && open) next = `${PE_BASE}/${m.slug}#lesson/${open.id}`;
  }
  return `${done}|${next}`;
}
const noSubscribe = () => () => {};

function CourseResume() {
  const { t } = useT();
  const snapshot = useSyncExternalStore(noSubscribe, readCourse, () => "0|");
  const [count, next] = snapshot.split("|");
  const done = Number(count);
  const total = MODULES.reduce((n, m) => n + m.lessons.length, 0);
  const href = next || `${PE_BASE}/${MODULES[0].slug}`;
  return (
    <>
      <Link className="nl-primary" href={href}>
        {done === 0
          ? t("Start the course")
          : done >= total
            ? t("Review the course")
            : t("Continue the course")}
      </Link>
      {done > 0 && (
        <span className="pe-course-progress">
          <progress value={done} max={total} aria-label={t("Progress")} />
          <small>
            {t("{done} of {total} lessons", { done, total })} ·{" "}
            {Math.round((done / total) * 100)}%
          </small>
        </span>
      )}
    </>
  );
}

/** A module card's progress, read from this browser. */
function ModuleProgress({ index }: { index: number }) {
  const { t } = useT();
  const mod = MODULES[index];
  const [raw] = useLocalStorageState<unknown>(progressKey(mod), {});
  const done = Object.keys(restoreLessons(raw, mod.lessons)).length;
  const total = mod.lessons.length;
  return (
    <div className="pe-mod-progress">
      <progress value={done} max={total} aria-label={t("Progress")} />
      <small>
        {done}/{total} {t("lessons")}
      </small>
    </div>
  );
}

/** The course overview: modules, tools and the prompt base. */
export function PeHub() {
  const { t, text } = useT();
  const lessons = MODULES.reduce((n, m) => n + m.lessons.length, 0);
  return (
    <div className="pe-hub">
      <header className="pe-hero">
        <span className="eyebrow">
          <span className="status-dot" />{" "}
          {t("NEW DIRECTION · PROFESSIONAL COURSE")}
        </span>
        <h1>
          {t("Prompt engineering.")}
          <br />
          <span>{t("Talk to AI like a professional.")}</span>
        </h1>
        <p>
          {t(
            "From how a language model works to secure, tested prompts for real work: clear instructions, examples, reasoning, evaluation, RAG and tools, prompt injection and a professional workflow. Every lesson is interactive and runs in your browser.",
          )}
        </p>
        <div className="pe-hero-stats">
          <span>
            <b>{MODULES.length}</b> {t("modules")}
          </span>
          <span>
            <b>{lessons}</b> {t("interactive lessons")}
          </span>
          <span>
            <b>{LIBRARY.length}</b> {t("ready prompts")}
          </span>
          <span>
            <b>{GLOSSARY.length}</b> {t("glossary terms")}
          </span>
        </div>
        <div className="pe-row">
          <CourseResume />
          <Link
            className="pe-ghost"
            href="/intermediate/exam/prompt-engineering"
          >
            {t("Final exam")}
          </Link>
        </div>
      </header>

      <section aria-labelledby="pe-tools-title">
        <h2 id="pe-tools-title">{t("Practice and tools")}</h2>
        <div className="pe-tools">
          {TOOLS.map((tool) => (
            <Link key={tool.href} className="pe-tool" href={tool.href}>
              <tool.icon size={20} aria-hidden="true" />
              <b>{t(tool.title)}</b>
              <small>{t(tool.desc)}</small>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="pe-modules-title">
        <h2 id="pe-modules-title">{t("Course programme")}</h2>
        <ol className="pe-modules">
          {MODULES.map((m, i) => {
            const ready = m.lessons.length > 0;
            return (
              <li
                key={m.slug}
                className={`pe-module ${ready ? "" : "is-soon"}`}
              >
                <span className="pe-mod-num">
                  {String(m.number).padStart(2, "0")}
                </span>
                <div>
                  <h3>
                    {ready ? (
                      <Link href={`${PE_BASE}/${m.slug}`}>{text(m.title)}</Link>
                    ) : (
                      text(m.title)
                    )}
                  </h3>
                  <p>{text(m.summary)}</p>
                  {m.outcomes.length > 0 && (
                    <ul className="pe-outcomes">
                      {m.outcomes.map((o, j) => (
                        <li key={j}>
                          <Check size={13} aria-hidden="true" /> {text(o)}
                        </li>
                      ))}
                    </ul>
                  )}
                  {ready ? (
                    <ModuleProgress index={i} />
                  ) : (
                    <span className="pe-soon">{t("Coming soon")}</span>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}

/** The analyzer as a standalone tool. */
export function PePlayground() {
  const { t } = useT();
  const [prompt, setPrompt] = useState("");
  const analysis = useMemo(() => analyze(prompt), [prompt]);
  return (
    <div className="pe-page">
      <Link className="nl-back" href={PE_BASE}>
        ← {t("Prompt engineering")}
      </Link>
      <h1>{t("Prompt analyzer")}</h1>
      <p className="pe-lead">
        {t(
          "Paste or write a prompt and see which parts of a strong prompt it has, with tips for what’s missing. It runs in your browser and never sends your text anywhere.",
        )}
      </p>
      <div className="pe-play">
        <div>
          <label className="pe-label" htmlFor="pe-play-prompt">
            {t("Your prompt")}
          </label>
          <textarea
            id="pe-play-prompt"
            className="pe-textarea"
            rows={16}
            maxLength={8000}
            value={prompt}
            placeholder={t("For example: You are an experienced teacher…")}
            onChange={(e) => setPrompt(e.target.value)}
          />
          <p className="al-muted">
            {t("{n} words", { n: analysis.words })} ·{" "}
            {t(
              "The analyzer checks a prompt’s structure, not whether the answer will be right — test real outputs too.",
            )}
          </p>
        </div>
        <AnalyzerPanel analysis={analysis} />
      </div>
    </div>
  );
}

/** The prompt base: search, filter by field, copy. */
export function PeLibrary() {
  const { t, text, locale } = useT();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<LibraryCategory | "all">("all");
  const [copied, setCopied] = useState("");
  const q = query.trim().toLowerCase();
  const items = LIBRARY.filter(
    (p) =>
      (category === "all" || p.category === category) &&
      (!q ||
        [p.title.uz, p.title.en, p.use.uz, p.use.en, p.prompt[locale]]
          .join(" ")
          .toLowerCase()
          .includes(q)),
  );
  const copy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(id);
      window.setTimeout(() => setCopied(""), 1800);
    } catch {
      setCopied("");
    }
  };
  return (
    <div className="pe-page">
      <Link className="nl-back" href={PE_BASE}>
        ← {t("Prompt engineering")}
      </Link>
      <h1>{t("Prompt library")}</h1>
      <p className="pe-lead">
        {t(
          "Ready templates built with the course’s techniques. Replace the parts in double curly brackets with your details, then test and adapt.",
        )}
      </p>
      <div className="pe-filters">
        <label className="pe-search">
          <Search size={15} aria-hidden="true" />
          <span className="visually-hidden">{t("Search prompts")}</span>
          <input
            type="search"
            value={query}
            placeholder={t("Search prompts…")}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <div className="pe-row" role="group" aria-label={t("Fields")}>
          <button
            type="button"
            className={`pe-chip ${category === "all" ? "is-on" : ""}`}
            aria-pressed={category === "all"}
            onClick={() => setCategory("all")}
          >
            {t("All")} ({LIBRARY.length})
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`pe-chip ${category === c.id ? "is-on" : ""}`}
              aria-pressed={category === c.id}
              onClick={() => setCategory(c.id)}
            >
              {text(c.label)} (
              {LIBRARY.filter((p) => p.category === c.id).length})
            </button>
          ))}
        </div>
      </div>
      <p className="al-muted" aria-live="polite">
        {t("{n} prompts", { n: items.length })}
      </p>
      <div className="pe-library">
        {items.map((p) => (
          <article key={p.id} className="pe-lib-card">
            <span className="eyebrow">
              {text(CATEGORIES.find((c) => c.id === p.category)!.label)}
            </span>
            <h2>{text(p.title)}</h2>
            <p>{text(p.use)}</p>
            <pre tabIndex={0}>{p.prompt[locale]}</pre>
            <div className="pe-row">
              <button
                type="button"
                className="pe-ghost"
                onClick={() => copy(p.id, p.prompt[locale])}
              >
                {copied === p.id ? <Check size={14} /> : <Copy size={14} />}{" "}
                {copied === p.id ? t("Copied") : t("Copy")}
              </button>
              <span className="pe-techs">
                {p.techniques.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

/** The glossary, searchable. */
export function PeGlossary() {
  const { t, text } = useT();
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const items = GLOSSARY.filter(
    (g) =>
      !q ||
      [g.term, g.also ?? "", g.def.uz, g.def.en]
        .join(" ")
        .toLowerCase()
        .includes(q),
  ).sort((a, b) => a.term.localeCompare(b.term));
  return (
    <div className="pe-page">
      <Link className="nl-back" href={PE_BASE}>
        ← {t("Prompt engineering")}
      </Link>
      <h1>{t("Glossary")}</h1>
      <label className="pe-search">
        <Search size={15} aria-hidden="true" />
        <span className="visually-hidden">{t("Search terms")}</span>
        <input
          type="search"
          value={query}
          placeholder={t("Search terms…")}
          onChange={(e) => setQuery(e.target.value)}
        />
      </label>
      <dl className="pe-glossary">
        {items.map((g) => (
          <div key={g.term}>
            <dt>
              {g.term}
              {g.also && <small> · {g.also}</small>}
            </dt>
            <dd>{text(g.def)}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
