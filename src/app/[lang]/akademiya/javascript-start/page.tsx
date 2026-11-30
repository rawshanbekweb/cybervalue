import { ProgressSync } from "@/components/playground/ProgressSync";
import { JsStart } from "@/components/playground/js-basics/JsStart";
import { requireSection } from "@/lib/site-config-server";
import { metadata } from "@/lib/seo";

export const generateMetadata = () =>
  metadata(
    "JavaScript: first steps · animated lab for beginners",
    "A gentle start for complete beginners: text, sums, variables, if, loops and a first function — change one small thing, press Run and watch it work step by step.",
    "/akademiya/javascript-start",
  );

export default async function JavaScriptStartPage() {
  await requireSection("academy", "javascript-start");
  return (
    <>
      <ProgressSync lab="javascript-start" />
      <JsStart />
    </>
  );
}
