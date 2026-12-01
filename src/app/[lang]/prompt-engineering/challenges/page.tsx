import { PeChallenges } from "@/components/playground/prompt-eng/PeTools";
import { requireSection } from "@/lib/site-config-server";
import { metadata } from "@/lib/seo";

export const generateMetadata = () =>
  metadata(
    "Prompt trainer",
    "Eighteen real briefs from school, code and business to turn into complete prompts, checked by the analyzer as you type.",
    "/prompt-engineering/challenges",
  );

export default async function Page() {
  await requireSection("prompt");
  return <PeChallenges />;
}
