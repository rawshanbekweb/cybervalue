import { LabMessages } from "@/components/i18n/lab-messages";

// The course is built on the lab layout and reads the lab dictionaries.
export default function PromptEngineeringLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <LabMessages>{children}</LabMessages>;
}
