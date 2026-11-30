import { Ellipsis, House } from "lucide-react";
import { panelTitles, type Panel } from "@/data/content";
import "./phone.css";

type Props = {
  onSelect: (panel: Panel, trigger: HTMLElement) => void;
};

const phoneApps = ["home", "projects", "skills", "contact", "photos", "resume", "more"] as const;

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
            {phoneApps.map((panel) => (
              <button type="button" key={panel} aria-haspopup="dialog"
                onClick={event => onSelect(panel, event.currentTarget)}>
                <span className="phone-app-icon" aria-hidden="true">
                  {panel === "home" ? <House /> : panel === "more" ? <Ellipsis /> : (
                    <img src={`/scene/desktop/${panel}.png`} alt="" draggable={false} />
                  )}
                </span>
                <span>{panel === "photos" ? "Photos" : panelTitles[panel]}</span>
              </button>
            ))}
          </nav>
        </section>
      </div>
    </main>
  );
}
