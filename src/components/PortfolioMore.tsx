import Image from "next/image";
import {
  ArrowLeft, Blocks, ChevronDown, Crosshair, Gamepad2,
  Medal, MountainSnow, Swords, Trophy,
} from "lucide-react";
import { useState, type ReactNode } from "react";

import { panelTitles, skiPhoto } from "@/data/content";
import { HobbyCards, type MorePanel } from "./PortfolioHome";
import PortfolioMusic from "./PortfolioMusic";
import "./portfolio-more.css";

function MoreHero({ title, description, children }: { title: string; description: string; children?: ReactNode }) {
  return (
    <header className="more-hero">
      <div>
        <h2 id="panel-title" tabIndex={-1}>{title}</h2>
        <p>{description}</p>
        {children}
      </div>
    </header>
  );
}

function SportsScreen() {
  return (
    <>
      <MoreHero title="Sports" description="Skiing, badminton, and canoeing." />
      <div className="sports-grid">
        <article className="more-card sports-card">
          <h3><MountainSnow aria-hidden="true" /> Skiing</h3>
          <p>I ski on weekends and during reading week.</p>
          <Image src={skiPhoto.image} alt={skiPhoto.alt} width={640} height={480} sizes="(max-width: 580px) 94vw, 42vw" />
        </article>
        <article className="more-card sports-card">
          <h3><Medal aria-hidden="true" /> Badminton</h3>
          <p>I played competitively in high school and ranked in the Canadian top 10 in doubles.</p>
          <Image src="/scene/desktop/more-badminton.webp" alt="A shuttlecock resting on a badminton racket" width={900} height={450} sizes="(max-width: 580px) 94vw, 42vw" />
        </article>
      </div>
    </>
  );
}

const gameFilters = ["All", "Competitive", "Casual"] as const;
const games = [
  { name: "Valorant", category: "Competitive", description: "Competitive · Peak rank", result: "Immortal 1", Icon: Crosshair, tone: "red" },
  { name: "League of Legends", category: "Competitive", description: "Competitive · Peak rank", result: "Diamond II", Icon: Swords, tone: "blue" },
  { name: "Roblox", category: "Casual", description: "Built and shipped a small real-time strategy game.", result: "105,000+", resultLabel: "Factory Score (OA)", Icon: Blocks, tone: "silver" },
] as const;

function GamesScreen() {
  const [filter, setFilter] = useState<(typeof gameFilters)[number]>("All");
  const visible = games.filter((game) => filter === "All" || game.category === filter);

  return (
    <>
      <MoreHero title="Games" description="Games I play and some highlights.">
        <div className="more-controls" role="group" aria-label="Filter games">
          {gameFilters.map((choice) => (
            <button className="more-control" key={choice} type="button" aria-pressed={choice === filter} onClick={() => setFilter(choice)}>{choice}</button>
          ))}
        </div>
      </MoreHero>
      <div className="games-list">
        {visible.map(({ name, description, result, Icon, tone, ...game }) => (
          <article className="more-card game-row" key={name}>
            <span className="game-icon" data-tone={tone}><Icon aria-hidden="true" /></span>
            <div><h3>{name}</h3><p>{description}</p></div>
            <div className="game-result">
              <Trophy aria-hidden="true" />
              <div><strong>{result}</strong>{"resultLabel" in game && <span>{game.resultLabel}</span>}</div>
            </div>
          </article>
        ))}
        {filter !== "Competitive" && (
          <details className="more-card game-other">
            <summary className="game-row">
              <span className="game-icon"><Gamepad2 aria-hidden="true" /></span>
              <span><strong>Other games</strong><span>Genshin Impact, Minecraft, and more.</span></span>
              <ChevronDown className="game-toggle" aria-hidden="true" />
            </summary>
            <ul>
              <li>Genshin Impact</li>
              <li>Minecraft</li>
            </ul>
          </details>
        )}
      </div>
    </>
  );
}

const moreScreens = { sports: SportsScreen, games: GamesScreen };

export default function PortfolioMore({ panel, onNavigate }: { panel: MorePanel; onNavigate: (panel: MorePanel) => void }) {
  if (panel === "music") return <PortfolioMusic onBack={() => onNavigate("more")} />;

  const Screen = panel === "more" ? null : moreScreens[panel];

  return (
    <div className="more-screen">
      {Screen && (
        <div className="more-breadcrumb">
          <button type="button" onClick={() => onNavigate("more")}><ArrowLeft aria-hidden="true" /> More</button>
          <span aria-hidden="true">/</span>
          <span>{panelTitles[panel]}</span>
        </div>
      )}
      {Screen ? <Screen /> : (
        <>
          <MoreHero title="More About Me" description="Things I enjoy outside of engineering." />
          <HobbyCards inDialog onSelect={onNavigate} />
        </>
      )}
    </div>
  );
}
