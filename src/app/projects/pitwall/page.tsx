import type { Metadata } from "next";

import { PitwallCaseStudy } from "@/components/sections/PitwallCaseStudy";
import { owner, pitwallProject } from "@/data/content";

export const metadata: Metadata = {
  title: `${pitwallProject.title} | ${owner.name}`,
  description: pitwallProject.summary,
};

export default function PitwallPage() {
  return <PitwallCaseStudy />;
}
