import { ProgressSync } from "@/components/playground/ProgressSync";
import { JsArrays } from "@/components/playground/js-arrays/JsArrays";
import { requireSection } from "@/lib/site-config-server";
import { metadata } from "@/lib/seo";

export const generateMetadata = () =>
  metadata(
    "JavaScript arrays · animated lab",
    "Indexes, push and pop, loops, search, slice and splice, copies and references, map, filter, reduce and sort, arrays of objects and 2D boards — every array drawn and animated in memory, with a practical exam checked by hidden tests.",
    "/akademiya/javascript-arrays",
  );

export default async function JavaScriptArraysPage() {
  await requireSection("academy", "javascript-arrays");
  return (
    <>
      <ProgressSync lab="javascript-arrays" />
      <JsArrays />
    </>
  );
}
