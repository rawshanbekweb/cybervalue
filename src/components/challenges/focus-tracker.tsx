"use client";
import { useEffect } from "react";

/**
 * Tells the server which challenge card a team member opened, so teammates
 * see "👀 name" on it. Cards are <details id="c-<challengeId>">.
 */
export function FocusTracker({ slug }: { slug: string }) {
  useEffect(() => {
    let last: string | null = null;
    const send = (challengeId: string | null) => {
      if (challengeId === last) return;
      last = challengeId;
      void fetch(`/challenges/${encodeURIComponent(slug)}/focus`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ challengeId }),
        keepalive: true,
      }).catch(() => {});
    };
    const onToggle = (event: Event) => {
      const card = event.target as HTMLElement;
      if (!(card instanceof HTMLDetailsElement) || !card.id.startsWith("c-"))
        return;
      if (card.open) send(card.id.slice(2));
      else if (!document.querySelector("details.ctf-card[open]")) send(null);
    };
    // "toggle" does not bubble; listen in the capture phase.
    document.addEventListener("toggle", onToggle, true);
    return () => document.removeEventListener("toggle", onToggle, true);
  }, [slug]);
  return null;
}
