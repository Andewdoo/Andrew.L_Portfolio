import Image from "next/image";
import {
  ArrowLeft, ArrowRight, CalendarDays, CircleDot, Gem, Shield,
} from "lucide-react";
import { useRef, useState, type RefObject } from "react";

import "./portfolio-games.css";

const library = [
  {
    id: "valorant", name: "Valorant", mark: "", category: "Competitive FPS",
    result: "Ascendant 3", resultLabel: "Current Rank",
    playingFor: "~4 Years",
    highlight: "My main game I have been playing on and off for 4 years, managed to reach Ascendant 3 through clean communication and composure under tough situations",
  },
  {
    id: "fortnite", name: "Fortnite", mark: "F", category: "Battle Royale",
    artwork: "fortnite-season-4.webp",
    result: "Diamond 2", resultLabel: "Current Rank", RankIcon: Gem,
    playingFor: "~8 years",
    highlight: "My childhood game that I still play to this day with my friends, many of my best and funniest childhood memories were on this game",
  },
  {
    id: "osu", name: "osu!", mark: "osu!", category: "Rhythm",
    result: "#102360", resultLabel: "Global Rank", RankIcon: CircleDot,
    playingFor: "~2 years",
    highlight: "A rythym game that keeps my coordination, concentration and timing on point before I play any intense aim heavy games",
  },
  {
    id: "roblox", name: "Roblox", mark: "", category: "Creation · Sandbox",
    result: "Just for fun", resultLabel: "Play & Build",
    playingFor: "~11 years",
    highlight: "the quick and easy game I play with friends when we just want a quick laugh",
  },
  {
    id: "league", name: "League of Legends", mark: "L", category: "MOBA · Strategy",
    result: "Unranked", resultLabel: "Current Rank", RankIcon: Shield,
    playingFor: "~3 months",
    highlight: "yea I dont even know, I just finished the tutorial",
  },
] as const;

const art = "/scene/games/";
type Game = (typeof library)[number];

function GameMark({ game }: { game: Game }) {
  return <span className="games-mark" data-game={game.id} aria-hidden="true"><span>{game.mark}</span></span>;
}

function RankIcon({ game }: { game: Game }) {
  if (game.id === "valorant") {
    return <Image className="games-rank-icon games-rank-ascendant" src={art + "ascendant.webp"} width={128} height={152} alt="" unoptimized />;
  }
  return "RankIcon" in game && <game.RankIcon className="games-rank-icon" aria-hidden="true" />;
}

function GameDetail({ game, titleRef, onClose }: {
  game: Game;
  titleRef: RefObject<HTMLHeadingElement | null>;
  onClose: () => void;
}) {
  const valorant = game.id === "valorant";
  const artwork = "artwork" in game ? game.artwork : `${valorant ? "valorant-detail" : game.id}.webp`;

  return (
    <section className="games-detail" id="games-detail" data-game={game.id} aria-labelledby="games-detail-title">
      <div className="games-detail-art">
        <Image src={art + artwork} alt="" fill sizes="(max-width: 760px) 95vw, 56vw" unoptimized />
      </div>
      <div className="games-detail-content">
        <button className="games-detail-back" type="button" onClick={onClose}>
          <ArrowLeft aria-hidden="true" /> Back to Games
        </button>
        <div className="games-detail-heading">
          <div className="games-detail-mark"><GameMark game={game} /></div>
          <div>
            <h3 id="games-detail-title" tabIndex={-1} ref={titleRef}>{game.name}</h3>
            <p>{game.category}</p>
          </div>
          <p className="games-detail-description">{game.highlight}</p>
        </div>

        <dl className="games-metrics">
          <div>
            <dt>{game.resultLabel}</dt>
            <dd><RankIcon game={game} />{game.result}</dd>
          </div>
          <div>
            <dt>Playing For</dt>
            <dd><CalendarDays className="games-duration-icon" aria-hidden="true" />{game.playingFor}</dd>
          </div>
        </dl>
      </div>
      {valorant && <blockquote className="games-detail-quote">“ Defuse<br />plant<br />win ”</blockquote>}
    </section>
  );
}

export default function PortfolioGames() {
  const [selected, setSelected] = useState<Game | null>(library[0]);
  const detailTitle = useRef<HTMLHeadingElement>(null);
  const selectedCard = useRef<HTMLButtonElement>(null);

  function openGame(game: Game) {
    setSelected(game);
    requestAnimationFrame(() => detailTitle.current?.focus({ preventScroll: true }));
  }

  function closeGame() {
    const card = selectedCard.current;
    setSelected(null);
    card?.focus({ preventScroll: true });
  }

  return (
    <div className="games-screen">
      <header className="games-hero">
        <p className="games-kicker">My Interests</p>
        <div className="games-hero-heading">
          <h2 id="panel-title" tabIndex={-1}>Games</h2>
        </div>
        <p className="games-intro">From tactical shooters to rhythm games, I enjoy a variety of games that challenge my reflexes, strategy and focus.</p>
      </header>

      <ul className="games-card-grid" aria-label="Games library">
        {library.map((game) => (
          <li key={game.id}>
            <button
              className="games-card"
              type="button"
              data-game={game.id}
              aria-expanded={selected === game}
              aria-controls={selected === game ? "games-detail" : undefined}
              ref={selected === game ? selectedCard : undefined}
              onClick={() => selected === game ? closeGame() : openGame(game)}
            >
              <span className="games-card-art">
                <Image
                  src={art + ("artwork" in game ? game.artwork : `${game.id}-card-hd.webp`)}
                  alt=""
                  fill
                  sizes="(max-width: 530px) 11rem, (max-width: 760px) 12rem, 20vw"
                  quality={90}
                />
              </span>
              <GameMark game={game} />
              <strong>{game.name}</strong>
              <span className="games-card-footer">
                <span className="games-rank"><RankIcon game={game} /> {game.result}</span>
                <span className="games-card-arrow" aria-hidden="true"><ArrowRight /></span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {selected && <GameDetail game={selected} titleRef={detailTitle} onClose={closeGame} />}
    </div>
  );
}
