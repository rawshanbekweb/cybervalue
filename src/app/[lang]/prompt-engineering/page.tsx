import { PeHub } from "@/components/playground/prompt-eng/PromptEngineering";
import { requireSection } from "@/lib/site-config-server";
import { metadata } from "@/lib/seo";

export const generateMetadata = () =>
  metadata(
    "Prompt engineering · professional course",
    "A professional prompt engineering course in Uzbek and English: how language models work, clear instructions, examples, reasoning, evaluation, RAG and tools, prompt injection and a professional workflow — with interactive lessons, a prompt analyzer and a prompt library.",
    "/prompt-engineering",
  );

export default async function PromptEngineeringPage() {
  await requireSection("prompt");
  return <PeHub />;
}
