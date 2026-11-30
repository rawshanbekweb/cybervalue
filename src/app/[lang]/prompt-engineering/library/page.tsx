import { PeLibrary } from "@/components/playground/prompt-eng/PromptEngineering";
import { requireSection } from "@/lib/site-config-server";
import { metadata } from "@/lib/seo";

export const generateMetadata = () =>
  metadata(
    "Prompt library",
    "Ready prompt templates for teaching, coding, cybersecurity, business, writing, analysis and image generation, built with professional prompt engineering techniques.",
    "/prompt-engineering/library",
  );

export default async function PromptLibraryPage() {
  await requireSection("prompt");
  return <PeLibrary />;
}
