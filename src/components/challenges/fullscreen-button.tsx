"use client";
import { useTranslator } from "@/components/locale-provider";

/** Puts the page into full screen, for a projector. */
export function FullscreenButton() {
  const t = useTranslator();
  return (
    <button
      type="button"
      className="ctf-button is-ghost ctf-live-full"
      onClick={() => {
        if (document.fullscreenElement) void document.exitFullscreen();
        else void document.documentElement.requestFullscreen?.();
      }}
    >
      ⛶ {t("Full screen")}
    </button>
  );
}
