import PortfolioGames from "./PortfolioGames";
import { HobbyCards, type HobbyPanel } from "./PortfolioHome";
import PortfolioSports from "./PortfolioSports";
import "./portfolio-more.css";

export default function PortfolioInterests({ panel, onNavigate }: {
  panel: Exclude<HobbyPanel, "music"> | "more";
  onNavigate: (panel: HobbyPanel | "more") => void;
}) {
  if (panel === "games") return <PortfolioGames />;
  if (panel === "sports") return <PortfolioSports onBack={() => onNavigate("more")} />;

  return (
    <div className="more-screen">
      <header className="more-hero">
        <div>
          <h2 id="panel-title" tabIndex={-1}>More About Me</h2>
          <p>Things I enjoy outside of engineering.</p>
        </div>
      </header>
      <HobbyCards inDialog onSelect={onNavigate} />
    </div>
  );
}
