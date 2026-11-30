import { PeGlossary } from "@/components/playground/prompt-eng/PromptEngineering";
import { requireSection } from "@/lib/site-config-server";
import { metadata } from "@/lib/seo";

export const generateMetadata = () =>
  metadata(
    "Prompt engineering glossary",
    "The terms of prompt engineering and large language models, explained plainly in Uzbek and English.",
    "/prompt-engineering/glossary",
  );

export default async function PromptGlossaryPage() {
  await requireSection("prompt");
  return <PeGlossary />;
}
