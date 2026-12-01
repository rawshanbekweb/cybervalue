import { PeBuilder } from "@/components/playground/prompt-eng/PeTools";
import { requireSection } from "@/lib/site-config-server";
import { metadata } from "@/lib/seo";

export const generateMetadata = () =>
  metadata(
    "Prompt builder",
    "Build a structured prompt field by field — role, task, context, audience, format, constraints and examples — with a live score. Runs in your browser.",
    "/prompt-engineering/builder",
  );

export default async function Page() {
  await requireSection("prompt");
  return <PeBuilder />;
}
