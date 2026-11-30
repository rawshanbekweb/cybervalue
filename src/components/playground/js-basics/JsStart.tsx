"use client";

import { Sparkles } from "lucide-react";
import { useT } from "../network-lab/use-t";
import { AnimLab, CommonWidgetView } from "../anim-lab/AnimLab";
import { LESSONS, PROGRESS_KEY, type Widget } from "@/lib/js-start/curriculum";
import { JsWidget } from "./JsBasics";

// Academy · JavaScript first steps: the gentle start before the full lab,
// on the same step-by-step player.
export function JsStart() {
  const { t } = useT();
  return (
    <AnimLab
      lessons={LESSONS}
      progressKey={PROGRESS_KEY}
      checkpoints={["jsstart-1"]}
      eyebrow={t("FOR BEGINNERS · ANIMATED")}
      title={t("JavaScript: first steps.")}
      subtitle={t("Change one small thing, press Run, see what happens.")}
      description={t(
        "A gentle start for complete beginners: show text, do sums, keep things in a box, collect points, choose with if, repeat with a loop and write your first function. Every lesson starts from code that already works.",
      )}
      badge={t("JAVASCRIPT / START")}
      icon={<Sparkles size={22} />}
      renderWidget={(widget: Widget, props) =>
        widget.type === "js" ? (
          <JsWidget key={widget.start} widget={widget} {...props} />
        ) : (
          <CommonWidgetView widget={widget} {...props} />
        )
      }
    />
  );
}
