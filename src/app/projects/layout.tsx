import type { ReactNode } from "react";

export default function ProjectsLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <div className="project-route">{children}</div>;
}
