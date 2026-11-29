import type { Metadata } from "next";
import Link from "next/link";

import { owner, pitwallProject } from "@/data/content";

export const metadata: Metadata = {
  title: `${pitwallProject.title} | ${owner.name}`,
  description: `Project page for ${pitwallProject.title} by ${owner.name}.`,
};

export default function PitwallPage() {
  return (
    <main className="project-page">
      <article>
        <Link href="/">Back to portfolio</Link>
        <h1>{pitwallProject.title}</h1>
        <p>{pitwallProject.summary}</p>
      </article>
    </main>
  );
}
