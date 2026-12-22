import { ProgressSync } from "@/components/playground/ProgressSync";
import { RealAttacks } from "@/components/playground/real-attacks/RealAttacks";
import { requireSection } from "@/lib/site-config-server";
import { metadata } from "@/lib/seo";

export const generateMetadata = () =>
  metadata(
    "Real cyberattacks · case studies",
    "Mirai, Equifax, WannaCry, Capital One, SolarWinds, Colonial Pipeline, Log4Shell and Uber replayed step by step: play the attacker on a network map, hunt the attack in logs, rebuild the timeline and cut the chain.",
    "/akademiya/real-attacks",
  );

export default async function RealAttacksPage() {
  await requireSection("academy", "real-attacks");
  return (
    <>
      <ProgressSync lab="real-attacks" />
      <RealAttacks />
    </>
  );
}
