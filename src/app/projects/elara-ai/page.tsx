import type { Metadata } from "next";

import { ElaraCaseStudy } from "@/components/sections/ElaraCaseStudy";
import { elaraProject, owner } from "@/data/content";

export const metadata: Metadata = {
  title: `${elaraProject.title} | ${owner.name}`,
  description: elaraProject.summary,
};

export default function ElaraPage() {
  return <ElaraCaseStudy />;
}
