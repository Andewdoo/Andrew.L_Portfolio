import Link from "next/link";
import {
  ArrowUpRight, Github, Layers3, Linkedin, Mail, MessageSquare, Send, Sparkles, UserRound, Wrench, X,
} from "lucide-react";
import { useState, type FormEvent, type ReactNode, type RefObject } from "react";

import { engineeringFocus, owner, panelTitles, projects, skillGroups } from "@/data/content";
import { isHobbyPanel, PortfolioBackdrop, PortfolioHome, PortfolioNavigation, type ScreenPanel } from "./PortfolioHome";
import PortfolioInterests from "./PortfolioMore";
import PortfolioMusic from "./PortfolioMusic";
import "./portfolio-screen.css";

type Project = (typeof projects)[number];

function Art({ name, className = "" }: { name: string; className?: string }) {
  return <img className={"portfolio-art " + className} src={"/scene/desktop/art-" + name + ".webp"} alt="" draggable={false} />;
}

function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={"portfolio-cut portfolio-card " + className}>{children}</section>;
}

function ProjectCard({ project, featured }: { project: Project; featured: boolean }) {
  return (
    <article className={"portfolio-cut portfolio-project" + (featured ? " portfolio-project--featured" : "")}>
      <div className="portfolio-cut portfolio-project-art" data-art={project.art} data-preview={"image" in project}>
        <Art name={project.art} />
        {"image" in project && <img className="portfolio-project-preview" src={project.image} alt={project.alt} />}
      </div>
      <div className="portfolio-project-copy">
        <div className="portfolio-project-title">
          <h3>{project.title}</h3>
          {featured && <span className="portfolio-cut portfolio-featured-marker"><Sparkles aria-hidden="true" /> Featured project</span>}
        </div>
        <p>{project.summary}</p>
        {"contribution" in project && <p className="portfolio-contribution">{project.contribution}</p>}
        {"stack" in project && <ul className="portfolio-stack" aria-label={project.title + " technologies"}>
          {project.stack.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>}
      </div>
      <div className="portfolio-project-actions">
        {"href" in project ? (
          <Link className="portfolio-cut portfolio-action" href={project.href} aria-label={"View " + project.title}>
            <span className="portfolio-play" aria-hidden="true" /> View Project
          </Link>
        ) : (
          <>
            <a className="portfolio-cut portfolio-action" href={project.demo} target="_blank" rel="noreferrer" aria-label={"Open " + project.title + " live demo"}>
              <span className="portfolio-play" aria-hidden="true" /> Live Demo
            </a>
            <a className="portfolio-source" href={project.code} target="_blank" rel="noreferrer" aria-label={"View " + project.title + " source code"}>
              <Github aria-hidden="true" /> Source Code
            </a>
          </>
        )}
      </div>
    </article>
  );
}

const filters = [
  { label: "All", Icon: Layers3 },
  { label: "AI / ML", Icon: Sparkles },
  { label: "In progress", Icon: Wrench },
] as const;

function ProjectsScreen() {
  const [filter, setFilter] = useState<(typeof filters)[number]["label"]>("All");
  const visibleProjects = filter === "All" ? projects : projects.filter((project) => project.category === filter);
  const featured = visibleProjects.find((project) => "featured" in project && project.featured);
  const otherProjects = visibleProjects.filter((project) => project !== featured);
  return (
    <>
      {featured && <ProjectCard project={featured} featured />}
      <div className="portfolio-filters" role="group" aria-label="Filter projects">
        {filters.map(({ label, Icon }) => (
          <button className="portfolio-cut" type="button" key={label} aria-pressed={filter === label} onClick={() => setFilter(label)}>
            <Icon aria-hidden="true" /> {label}
          </button>
        ))}
      </div>
      {otherProjects.length > 0 && <div className="portfolio-project-grid">
        {otherProjects.map((project) => <ProjectCard key={project.title} project={project} featured={false} />)}
      </div>}
      <p className="portfolio-project-count" aria-live="polite">{visibleProjects.length} of {projects.length} projects shown</p>
    </>
  );
}

function SkillsScreen() {
  return (
    <>
      <section className="portfolio-skills-section" aria-labelledby="engineering-focus-heading">
        <h3 id="engineering-focus-heading">Engineering focus</h3>
        <div className="portfolio-focus-grid">
          {engineeringFocus.map(({ title, description }) => (
            <Card key={title} className="portfolio-skill-card portfolio-focus-card">
              <h4>{title}</h4>
              <p>{description}</p>
            </Card>
          ))}
        </div>
      </section>
      <section className="portfolio-skills-section" aria-labelledby="technical-skills-heading">
        <h3 id="technical-skills-heading">Technical skills</h3>
        <div className="portfolio-skills-grid">
          {skillGroups.map(({ title, items }) => (
            <Card key={title} className="portfolio-skill-card">
              <h4>{title}</h4>
              <ul className="portfolio-stack">{items.map((item) => <li key={item}>{item}</li>)}</ul>
            </Card>
          ))}
        </div>
      </section>
    </>
  );
}

function ContactScreen() {
  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const subject = "Portfolio message from " + String(fields.get("name")).trim();
    const message = String(fields.get("message")).trim() + "\r\n\r\nReply to " + String(fields.get("email")).trim();
    window.location.href = "mailto:" + owner.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(message);
  }

  return (
    <>
      <div className="portfolio-contact-grid">
        <div className="portfolio-cut portfolio-contact-art"><Art name="writing-black" /></div>
        <Card className="portfolio-compose">
          <form onSubmit={openDraft} aria-label="Write Andrew an email">
            <label>
              <UserRound aria-hidden="true" /><span className="portfolio-sr">Your name</span>
              <input name="name" autoComplete="name" placeholder="Your name" required maxLength={100} />
            </label>
            <label>
              <Mail aria-hidden="true" /><span className="portfolio-sr">Your email</span>
              <input name="email" type="email" autoComplete="email" placeholder="Your email" required maxLength={254} />
            </label>
            <label>
              <MessageSquare aria-hidden="true" /><span className="portfolio-sr">Your message</span>
              <textarea name="message" placeholder="Your message…" required rows={4} maxLength={1200} />
            </label>
            <div className="portfolio-submit">
              <button type="submit" className="portfolio-cut portfolio-action"><Send aria-hidden="true" /> Open Email Draft</button>
              <p>Opens in your email app.</p>
            </div>
          </form>
        </Card>
        <Card className="portfolio-direct">
          <h3><Mail aria-hidden="true" /> Direct Contact</h3>
          <address>
            <a href={"mailto:" + owner.email}><Mail aria-hidden="true" /><span>{owner.email}</span></a>
            <a href={owner.github} target="_blank" rel="noreferrer"><Github aria-hidden="true" /><span>GitHub</span><ArrowUpRight aria-hidden="true" /></a>
            <a href={owner.linkedin} target="_blank" rel="noreferrer"><Linkedin aria-hidden="true" /><span>LinkedIn</span><ArrowUpRight aria-hidden="true" /></a>
          </address>
          <p className="portfolio-contact-note"><Art name="laptop" /> <span>Get in touch about projects, software engineering, or AI.</span></p>
        </Card>
      </div>
    </>
  );
}

const screens = { projects: ProjectsScreen, skills: SkillsScreen, contact: ContactScreen };

type Props = {
  panel: ScreenPanel;
  closeRef: RefObject<HTMLButtonElement | null>;
  onClose: () => void;
  onNavigate: (panel: ScreenPanel) => void;
};

export default function PortfolioScreen({ panel, closeRef, onClose, onNavigate }: Props) {
  const hobby = isHobbyPanel(panel);
  const interests = hobby || panel === "more";
  const Screen = panel === "home" || interests ? null : screens[panel];
  const closeButton = (
    <button type="button" ref={closeRef} className="portfolio-screen-close" aria-label="Close panel" onClick={onClose}>
      <X aria-hidden="true" />
    </button>
  );

  return (
    <div className="portfolio-screen" data-screen={panel} data-hobby={hobby ? "" : undefined}>
      <PortfolioBackdrop />
      <div className="portfolio-shell">
        {panel !== "music" && closeButton}
        <PortfolioNavigation current={panel} onSelect={onNavigate} />
        <div className="portfolio-page">
          {panel === "music" ? <PortfolioMusic closeButton={closeButton} /> : interests ? (
            <PortfolioInterests panel={panel} onNavigate={onNavigate} />
          ) : Screen ? (
            <>
              <header className="portfolio-hero"><h2 id="panel-title" tabIndex={-1}>{panelTitles[panel]}</h2></header>
              <div className="portfolio-content"><Screen /></div>
            </>
          ) : <PortfolioHome inDialog onSelect={onNavigate} />}
        </div>
      </div>
    </div>
  );
}
