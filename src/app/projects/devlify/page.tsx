import type { Metadata } from "next";

import { DevlifyCaseStudy } from "@/components/sections/DevlifyCaseStudy";
import { devlifyProject, owner } from "@/data/content";

export const metadata: Metadata = {
  title: `${devlifyProject.title} | ${owner.name}`,
  description: devlifyProject.summary,
};

export default function DevlifyPage() {
  return <DevlifyCaseStudy />;
}
