"use client";
import { useTranslator } from "@/components/locale-provider";
import { ExpandIcon } from "./live-icons";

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
      <ExpandIcon size={16} /> {t("Full screen")}
    </button>
  );
}
