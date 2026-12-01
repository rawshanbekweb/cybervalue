import { PeCheatsheet } from "@/components/playground/prompt-eng/PeTools";
import { requireSection } from "@/lib/site-config-server";
import { metadata } from "@/lib/seo";

export const generateMetadata = () =>
  metadata(
    "Prompt engineering cheat sheet",
    "The prompt engineering course on one printable page: prompt anatomy, temperature, reasoning, evals, RAG, tools and security.",
    "/prompt-engineering/cheatsheet",
  );

export default async function Page() {
  await requireSection("prompt");
  return <PeCheatsheet />;
}
