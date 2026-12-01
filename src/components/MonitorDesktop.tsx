"use client";

import { useRef } from "react";
import type { Panel } from "@/data/content";
import { PortfolioHome, PortfolioNavigation } from "./PortfolioHome";

type Props = {
  onSelect: (panel: Panel, trigger: HTMLElement, monitor?: HTMLElement | null) => void;
};

export default function MonitorDesktop({ onSelect }: Props) {
  const monitor = useRef<HTMLDivElement>(null);

  return (
    <div className="monitor-desktop portfolio-theme" ref={monitor}>
      <PortfolioNavigation current="home" opensDialog onSelect={(panel, button) => {
        if (panel !== "home") onSelect(panel, button, monitor.current);
      }} />
      <PortfolioHome onSelect={(panel, button) => onSelect(panel, button, monitor.current)} />
    </div>
  );
}
