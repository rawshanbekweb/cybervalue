import { PeDefense } from "@/components/playground/prompt-eng/PeTools";
import { requireSection } from "@/lib/site-config-server";
import { metadata } from "@/lib/seo";

export const generateMetadata = () =>
  metadata(
    "Injection defence lab",
    "A game about defending AI apps from prompt injection: switch on the right defences and run the attack, level by level.",
    "/prompt-engineering/defense",
  );

export default async function Page() {
  await requireSection("prompt");
  return <PeDefense />;
}
