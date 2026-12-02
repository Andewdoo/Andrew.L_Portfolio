import {
  ArrowRight, BarChart, Code2, Ellipsis, Folder, Gamepad2, GraduationCap, House, Mail, MapPin, MountainSnow, Music2,
} from "lucide-react";
import Image from "next/image";

import { about, panelTitles, type Panel } from "@/data/content";
import "./monitor.css";

const hobbies = [
  {
    panel: "music",
    description: "My listening taste and favorites.",
    cover: "/scene/desktop/hobby-music.webp",
    Icon: Music2,
  },
  {
    panel: "sports",
    description: "Badminton, swimming, and winter sports.",
    cover: "/scene/desktop/more-badminton.webp",
    Icon: MountainSnow,
  },
  {
    panel: "games",
    description: "Games I play and achievements.",
    cover: "/scene/desktop/hobby-games.webp",
    Icon: Gamepad2,
  },
] as const;

const mainTabs = [
  { panel: "home", Icon: House },
  { panel: "projects", Icon: Folder },
  { panel: "skills", Icon: BarChart },
  { panel: "contact", Icon: Mail },
] as const;

const moreTab = { panel: "more", Icon: Ellipsis } as const;

export type HobbyPanel = (typeof hobbies)[number]["panel"];
export type ScreenPanel = (typeof mainTabs)[number]["panel"] | HobbyPanel | typeof moreTab.panel;

export function isHobbyPanel(panel: Panel | null): panel is HobbyPanel {
  return hobbies.some((hobby) => hobby.panel === panel);
}

export function isScreenPanel(panel: Panel | null): panel is ScreenPanel {
  return panel === "more" || isHobbyPanel(panel) || mainTabs.some((tab) => tab.panel === panel);
}

type NavigationProps = {
  current: ScreenPanel;
  opensDialog?: boolean;
  onSelect: (panel: ScreenPanel, button: HTMLButtonElement) => void;
};

export function PortfolioNavigation({ current, opensDialog, onSelect }: NavigationProps) {
  const tabs = isHobbyPanel(current) ? [...mainTabs, ...hobbies] : [...mainTabs, moreTab];

  return (
    <nav className="portfolio-navigation" aria-label="Portfolio navigation">
      {tabs.map(({ panel: tab, Icon }) => (
        <button key={tab} type="button"
          aria-current={tab === current ? "page" : undefined}
          aria-haspopup={opensDialog && tab !== "home" ? "dialog" : undefined}
          onClick={(event) => onSelect(tab, event.currentTarget)}>
          <Icon aria-hidden="true" />
          <span>{panelTitles[tab]}</span>
        </button>
      ))}
    </nav>
  );
}

export function PortfolioBackdrop() {
  return <div className="portfolio-landscape" aria-hidden="true"><span /></div>;
}

type HobbyCardsProps = {
  inDialog?: boolean;
  onSelect: (panel: HobbyPanel, button: HTMLButtonElement) => void;
};

export function HobbyCards({ inDialog = false, onSelect }: HobbyCardsProps) {
  return (
    <div className="portfolio-more-grid">
      {hobbies.map(({ panel, description, cover, Icon }) => (
        <button className="portfolio-hobby" key={panel} type="button"
          aria-haspopup={inDialog ? undefined : "dialog"} onClick={(event) => onSelect(panel, event.currentTarget)}>
          <Image className="portfolio-hobby-cover" src={cover} alt="" fill
            sizes={inDialog ? "(max-width: 580px) 94vw, 28vw" : "13vw"} />
          <span className="portfolio-hobby-copy">
            <strong><Icon aria-hidden="true" />{panelTitles[panel]}</strong>
            <span>{description}</span>
          </span>
          <ArrowRight className="portfolio-hobby-arrow" aria-hidden="true" />
        </button>
      ))}
    </div>
  );
}

export function PortfolioHome({ inDialog = false, onSelect }: HobbyCardsProps) {
  const Heading = inDialog ? "h2" : "h1";
  const MoreHeading = inDialog ? "h3" : "h2";
  const moreTitleId = inDialog ? "dialog-home-more-title" : "monitor-home-more-title";

  return (
    <section className="portfolio-home" aria-labelledby={inDialog ? "panel-title" : "monitor-home-title"}>
      <div className="portfolio-home-hero">
        <Image className="portfolio-home-portrait" src="/images/andrew-liu-portrait.webp" alt="Andrew Liu in a black hoodie"
          width={900} height={900} sizes={inDialog ? "(max-width: 600px) 68vw, 28vw" : "13vw"} priority={!inDialog} />
        <div className="portfolio-home-copy">
          <Heading id={inDialog ? "panel-title" : "monitor-home-title"} tabIndex={inDialog ? -1 : undefined}>Hi, I’m Andrew.</Heading>
          <p className="portfolio-home-intro">{about.intro}</p>
          <ul className="portfolio-home-facts">
            <li><MapPin aria-hidden="true" /> <span>{about.location}</span></li>
            <li><GraduationCap aria-hidden="true" /> <span>{about.school}</span></li>
            <li><Code2 aria-hidden="true" /> <span>{about.program}</span></li>
          </ul>
        </div>
      </div>
      <section className="portfolio-home-more" aria-labelledby={moreTitleId}>
        <header className="portfolio-more-heading">
          <MoreHeading id={moreTitleId} className="portfolio-more-title">More About Me</MoreHeading>
          <p>Things I enjoy outside of engineering.</p>
        </header>
        <HobbyCards inDialog={inDialog} onSelect={onSelect} />
      </section>
    </section>
  );
}
