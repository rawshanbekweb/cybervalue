import { notFound } from "next/navigation";
import { ProgressSync } from "@/components/playground/ProgressSync";
import { PeModuleLab } from "@/components/playground/prompt-eng/PromptEngineering";
import { requireSection } from "@/lib/site-config-server";
import { metadata } from "@/lib/seo";
import { moduleBySlug, READY } from "@/lib/prompt-eng/modules";
import { isLabId } from "@/lib/lab-progress";

type Props = { params: Promise<{ module: string }> };

export const dynamicParams = false;
export const generateStaticParams = () =>
  READY.map((m) => ({ module: m.slug }));

export async function generateMetadata({ params }: Props) {
  const mod = moduleBySlug((await params).module);
  if (!mod) return {};
  return metadata(
    `Prompt engineering · ${mod.title.en}`,
    mod.summary.en,
    `/prompt-engineering/${mod.slug}`,
  );
}

export default async function PromptModulePage({ params }: Props) {
  await requireSection("prompt");
  const mod = moduleBySlug((await params).module);
  if (!mod) notFound();
  return (
    <>
      {isLabId(mod.lab) && <ProgressSync lab={mod.lab} />}
      <PeModuleLab slug={mod.slug} />
    </>
  );
}
