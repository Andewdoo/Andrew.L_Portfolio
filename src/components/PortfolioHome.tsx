import { BarChart, Code2, Ellipsis, Folder, GraduationCap, House, Mail, MapPin } from "lucide-react";
import Image from "next/image";
import type { RefObject } from "react";

import { about, panelTitles, type Panel } from "@/data/content";
import "./monitor.css";

const portfolioTabs = {
  home: House,
  projects: Folder,
  skills: BarChart,
  contact: Mail,
  more: Ellipsis,
};

const tabs = ["home", "projects", "skills", "contact", "more"] as const;
export type ScreenPanel = (typeof tabs)[number];

export function isScreenPanel(panel: Panel | null): panel is ScreenPanel {
  return tabs.some((tab) => tab === panel);
}

type NavigationProps = {
  current: ScreenPanel;
  homeRef?: RefObject<HTMLButtonElement | null>;
  opensDialog?: boolean;
  onSelect: (panel: ScreenPanel, button: HTMLButtonElement) => void;
};

export function PortfolioNavigation({ current, homeRef, opensDialog, onSelect }: NavigationProps) {
  return (
    <nav className="portfolio-navigation" aria-label="Portfolio navigation">
      {tabs.map((tab) => {
        const Icon = portfolioTabs[tab];
        return (
          <button key={tab} type="button" ref={tab === "home" ? homeRef : undefined}
            aria-current={tab === current ? "page" : undefined}
            aria-haspopup={opensDialog && tab !== "home" ? "dialog" : undefined}
            onClick={(event) => onSelect(tab, event.currentTarget)}>
            <Icon aria-hidden="true" />
            <span>{panelTitles[tab]}</span>
          </button>
        );
      })}
    </nav>
  );
}

export function PortfolioBackdrop() {
  return <div className="portfolio-landscape" aria-hidden="true"><span /></div>;
}

export function PortfolioHome({ inDialog = false }: { inDialog?: boolean }) {
  const Heading = inDialog ? "h2" : "h1";

  return (
    <section className="portfolio-home" aria-labelledby={inDialog ? "panel-title" : "monitor-home-title"}>
      <p className="portfolio-eyebrow">About Me</p>
      <div className="portfolio-home-hero">
        <Image className="portfolio-home-portrait" src="/images/andrew-liu-portrait.webp" alt="Andrew Liu in a black hoodie"
          width={900} height={900} sizes={inDialog ? "(max-width: 600px) 68vw, 28vw" : "13vw"} priority={!inDialog} />
        <div className="portfolio-home-copy">
          <Heading id={inDialog ? "panel-title" : "monitor-home-title"}>Hi, I’m Andrew.</Heading>
          <p className="portfolio-home-intro">{about.intro}</p>
          <ul className="portfolio-home-facts">
            <li><MapPin aria-hidden="true" /> <span>{about.location}</span></li>
            <li><GraduationCap aria-hidden="true" /> <span>{about.school}</span></li>
            <li><Code2 aria-hidden="true" /> <span>{about.program}</span></li>
          </ul>
        </div>
      </div>
    </section>
  );
}
