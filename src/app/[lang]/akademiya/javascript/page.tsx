import { ProgressSync } from "@/components/playground/ProgressSync";
import { JsBasics } from "@/components/playground/js-basics/JsBasics";
import { requireSection } from "@/lib/site-config-server";
import { metadata } from "@/lib/seo";

export const generateMetadata = () =>
  metadata(
    "JavaScript basics and functions · animated lab",
    "Variables, types, conditions and loops, then functions: parameters, return, scope, arrow functions, callbacks and recursion — watch every run step by step through memory and the call stack.",
    "/akademiya/javascript",
  );

export default async function JavaScriptPage() {
  await requireSection("academy", "javascript");
  return (
    <>
      <ProgressSync lab="javascript" />
      <JsBasics />
    </>
  );
}
