import { PePlayground } from "@/components/playground/prompt-eng/PromptEngineering";
import { requireSection } from "@/lib/site-config-server";
import { metadata } from "@/lib/seo";

export const generateMetadata = () =>
  metadata(
    "Prompt analyzer",
    "Check a prompt for the parts a strong prompt has — role, task, context, audience, format, constraints, examples and more — with tips for what’s missing. Runs in your browser.",
    "/prompt-engineering/playground",
  );

export default async function PromptPlaygroundPage() {
  await requireSection("prompt");
  return <PePlayground />;
}
