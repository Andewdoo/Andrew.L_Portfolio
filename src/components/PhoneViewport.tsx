import { portfolioApps, type Panel } from "@/data/content";
import "./phone.css";

type Props = {
  onSelect: (panel: Panel, trigger: HTMLElement) => void;
};

export default function PhoneViewport({ onSelect }: Props) {
  return (
    <main className="phone-viewport" aria-label="Andrew Liu’s portfolio">
      <div className="phone-room" aria-hidden="true" />
      <div className="phone-foreground">
        <div className="phone-grip" aria-hidden="true" />
        <section className="phone-screen" aria-labelledby="phone-title">
          <header className="phone-heading">
            <h1 id="phone-title">Andrew Liu</h1>
          </header>
          <nav className="phone-apps" aria-label="Portfolio apps">
            {portfolioApps.map(({ panel, label }) => (
              <button type="button" key={panel} aria-haspopup="dialog"
                onClick={event => onSelect(panel, event.currentTarget)}>
                <span className="phone-app-icon" data-app={panel} aria-hidden="true" style={{
                  backgroundImage: `url(/scene/desktop/${panel}.png)`,
                }} />
                <span>{label}</span>
              </button>
            ))}
          </nav>
        </section>
      </div>
    </main>
  );
}
