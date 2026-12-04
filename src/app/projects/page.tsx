import type { Metadata } from "next";

import RoomExperience from "@/components/RoomExperience";
import { owner } from "@/data/content";

export const metadata: Metadata = {
  title: `Projects | ${owner.name}`,
};

export default function ProjectsPage() {
  return <RoomExperience openProjects />;
}
