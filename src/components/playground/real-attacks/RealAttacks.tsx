"use client";

import { Skull } from "lucide-react";
import { useT } from "../network-lab/use-t";
import { AnimLab, CommonWidgetView } from "../anim-lab/AnimLab";
import {
  BreakerWidget,
  ChainWidget,
  LogHuntWidget,
  TimelineWidget,
} from "./AttackWidgets";
import {
  CHECKPOINT,
  LESSONS,
  PROGRESS_KEY,
} from "@/lib/real-attacks/curriculum";
import type { Widget } from "@/lib/real-attacks/types";
import "./real-attacks.css";

// Academy · Real cyberattacks: documented incidents replayed step by step on
// a map, hunted in logs, cut link by link and put in order on a timeline.
export function RealAttacks() {
  const { t } = useT();
  return (
    <AnimLab
      lessons={LESSONS}
      progressKey={PROGRESS_KEY}
      checkpoints={[CHECKPOINT]}
      eyebrow={t("CASE STUDIES · INTERACTIVE")}
      title={t("Real cyberattacks.")}
      subtitle={t("Replay them step by step, then learn to stop them.")}
      description={t(
        "Eight famous attacks taken apart: Mirai, Equifax, WannaCry, Capital One, SolarWinds, Colonial Pipeline, Log4Shell and Uber. In each one you play the attacker on a map of the victim’s network, then switch sides: hunt the attack in real-looking logs, put the events in order and choose the controls that would have stopped it.",
      )}
      badge={t("CYBERATTACKS / CASES")}
      icon={<Skull size={22} />}
      renderWidget={(widget: Widget, props) => {
        switch (widget.type) {
          case "chain":
            return (
              <ChainWidget key={widget.stages[0].log} {...widget} {...props} />
            );
          case "loghunt":
            return <LogHuntWidget key={widget.source} {...widget} {...props} />;
          case "breaker":
            return <BreakerWidget {...widget} {...props} />;
          case "timeline":
            return <TimelineWidget {...widget} {...props} />;
          default:
            return <CommonWidgetView widget={widget} {...props} />;
        }
      }}
    />
  );
}
