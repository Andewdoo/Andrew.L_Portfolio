"use client";

import { useRef } from "react";
import { portfolioApps, type Panel } from "@/data/content";
import "./monitor.css";

type Props = {
  onSelect: (panel: Panel, trigger: HTMLElement, photoIndex?: number) => void;
};

function Sprite({ name }: { name: string }) {
  return <img className="monitor-sprite" src={`/scene/desktop/${name}.png`} alt="" draggable={false} />;
}

export default function MonitorDesktop({ onSelect }: Props) {
  const firstApp = useRef<HTMLButtonElement>(null);

  return (
    <div className="monitor-desktop">
      <nav className="monitor-shortcuts" aria-label="Desktop shortcuts">
        <button type="button" onClick={() => firstApp.current?.focus({ preventScroll: true })}>
          <Sprite name="monitor" /><span>Portfolio</span>
        </button>
        <button type="button" aria-haspopup="dialog" onClick={event => onSelect("projects", event.currentTarget)}>
          <Sprite name="folder" /><span>Projects</span>
        </button>
        <button type="button" aria-haspopup="dialog" onClick={event => onSelect("photos", event.currentTarget)}>
          <Sprite name="photos" /><span>Photos</span>
        </button>
      </nav>
      <section className="monitor-launcher" aria-label="My portfolio">
        <p className="monitor-kicker">My portfolio</p>
        <div className="monitor-controller" aria-hidden="true"><Sprite name="controller" /></div>
        <h2 className="monitor-welcome"><img src="/scene/desktop/welcome.png" alt="Welcome!" draggable={false} /></h2>
        <p className="monitor-prompt">Choose an option to begin</p>
        <nav className="monitor-apps" aria-label="Portfolio apps">
          {portfolioApps.map(({ panel, label }, index) => (
            <button type="button" key={panel} ref={index === 0 ? firstApp : undefined}
              className={index > 3 ? "monitor-extra-app" : undefined} aria-haspopup="dialog"
              onClick={event => onSelect(panel, event.currentTarget)}>
              <span className="monitor-tile" aria-hidden="true" />
              <Sprite name={panel} /><span className="monitor-app-name">{label}</span>
            </button>
          ))}
        </nav>
      </section>
    </div>
  );
}
