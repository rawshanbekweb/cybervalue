"use client";
import { useEffect, useState } from "react";
import { useTranslator } from "@/components/locale-provider";

/**
 * Category buttons and an "unsolved only" switch above the challenge board.
 * The board stays server-rendered; this only hides sections and cards, so
 * it works the same after the board refreshes itself.
 */
export function BoardFilter({
  categories,
}: {
  categories: { name: string; count: number; solved: number }[];
}) {
  const t = useTranslator();
  const [category, setCategory] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const apply = () => {
      document
        .querySelectorAll<HTMLElement>("[data-ctf-category]")
        .forEach((section) => {
          section.hidden =
            category !== null && section.dataset.ctfCategory !== category;
        });
      document
        .querySelectorAll<HTMLElement>(".ctf-card.is-solved")
        .forEach((card) => {
          card.hidden = open;
        });
    };
    apply();
    // The board re-renders itself every 20 seconds; keep the filter on.
    const observer = new MutationObserver(apply);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [category, open]);
  return (
    <div className="ctf-filter" role="group" aria-label={t("Filter")}>
      <button
        type="button"
        aria-pressed={category === null}
        onClick={() => setCategory(null)}
      >
        {t("All")}
      </button>
      {categories.map((c) => (
        <button
          key={c.name}
          type="button"
          aria-pressed={category === c.name}
          onClick={() => setCategory(category === c.name ? null : c.name)}
        >
          {c.name}{" "}
          <span className="ctf-filter-count">
            {c.solved}/{c.count}
          </span>
        </button>
      ))}
      <label className="ctf-filter-toggle">
        <input
          type="checkbox"
          checked={open}
          onChange={(e) => setOpen(e.target.checked)}
        />
        {t("Unsolved only")}
      </label>
    </div>
  );
}
