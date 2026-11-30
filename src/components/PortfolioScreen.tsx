import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight, BriefcaseBusiness, Code2, Database, Gamepad2, Github, Laptop, Layers3, Linkedin,
  Mail, MessageSquare, MountainSnow, Music2, Network, Send, Sparkles, UserRound, Wrench, X,
} from "lucide-react";
import { useState, type FormEvent, type ReactNode, type RefObject } from "react";

import { owner, panelTitles, projects, skiPhoto, skillGroups } from "@/data/content";
import { PortfolioBackdrop, PortfolioHome, PortfolioNavigation, type ScreenPanel } from "./PortfolioHome";
import "./portfolio-screen.css";

type Project = (typeof projects)[number];

function Art({ name, className = "" }: { name: string; className?: string }) {
  return <img className={"portfolio-art " + className} src={"/scene/desktop/art-" + name + ".webp"} alt="" draggable={false} />;
}

function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={"portfolio-cut portfolio-card " + className}>{children}</section>;
}

function MoreScreen() {
  return (
    <div className="portfolio-more-grid">
      <Card className="portfolio-hobby">
        <h3><Music2 aria-hidden="true" /> Music</h3>
        <p>Listening picks coming soon.</p>
      </Card>
      <Card className="portfolio-hobby">
        <h3><MountainSnow aria-hidden="true" /> Sports</h3>
        <p>Skiing and canoeing.</p>
        <figure>
          <Image src={skiPhoto.image} alt={skiPhoto.alt} width={640} height={360} sizes="(max-width: 700px) 90vw, 27vw" />
          <figcaption>{skiPhoto.title}</figcaption>
        </figure>
      </Card>
      <Card className="portfolio-hobby">
        <h3><Gamepad2 aria-hidden="true" /> Games</h3>
        <p>Game picks coming soon.</p>
      </Card>
    </div>
  );
}

function ProjectCard({ project, featured }: { project: Project; featured: boolean }) {
  return (
    <article className={"portfolio-cut portfolio-project" + (featured ? " portfolio-project--featured" : "")}>
      <div className="portfolio-cut portfolio-project-art" data-preview={"image" in project}>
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

const skillIcons = [Code2, Laptop, Layers3, Database, Sparkles, Wrench] as const;
const skillArt = ["laptop", "evidence", "laptop", "toolbox", "tutor", "toolbox"] as const;
const coreSkills = ["TypeScript", "React", "FastAPI", "PostgreSQL"];

function SkillsScreen() {
  return (
    <>
      <div className="portfolio-skills-top">
        <Card className="portfolio-skills-summary">
          <h3 className="portfolio-cut portfolio-plaque"><Code2 aria-hidden="true" /> Developer Toolkit</h3>
          <ul className="portfolio-meters">
            {skillGroups.slice(0, 4).map(({ title, items }) => (
              <li key={title}>
                <span>{title}</span>
                <span className="portfolio-meter" aria-hidden="true">
                  {Array.from({ length: 6 }, (_, index) => <i key={index} data-filled={index < items.length} />)}
                </span>
                <span>{items.length}<span className="portfolio-sr"> tools</span></span>
              </li>
            ))}
          </ul>
        </Card>
        <Card className="portfolio-tree-card">
          <h3 className="portfolio-cut portfolio-plaque"><Network aria-hidden="true" /> Skill Tree</h3>
          <div className="portfolio-tree" role="group" aria-label="Jump to a skill group">
            <span className="portfolio-cut portfolio-tree-root"><Code2 aria-hidden="true" /></span>
            <ul>
              {skillGroups.map(({ title }, index) => {
                const Icon = skillIcons[index];
                return (
                  <li key={title}>
                    <button type="button" className="portfolio-cut" aria-label={title} title={title}
                      onClick={() => document.getElementById("portfolio-skill-" + index)?.focus()}>
                      <Icon aria-hidden="true" />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </Card>
        <Card className="portfolio-loadout">
          <h3 className="portfolio-cut portfolio-plaque"><BriefcaseBusiness aria-hidden="true" /> Current Loadout</h3>
          <ul>{coreSkills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
        </Card>
      </div>
      <div className="portfolio-skills-grid">
        {skillGroups.map(({ title, items }, index) => {
          const Icon = skillIcons[index];
          return (
            <Card key={title} className="portfolio-skill-card">
              <h3 id={"portfolio-skill-" + index} tabIndex={-1} className="portfolio-cut portfolio-plaque"><Icon aria-hidden="true" /> {title}</h3>
              <Art name={skillArt[index]} />
              <ul className="portfolio-list">{items.map((item) => <li key={item}>{item}</li>)}</ul>
            </Card>
          );
        })}
      </div>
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
        <div className="portfolio-cut portfolio-contact-art"><Art name="writing" /></div>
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

const screens = { projects: ProjectsScreen, skills: SkillsScreen, contact: ContactScreen, more: MoreScreen };

type Props = {
  panel: ScreenPanel;
  closeRef: RefObject<HTMLButtonElement | null>;
  onClose: () => void;
  onNavigate: (panel: ScreenPanel) => void;
  fromPhone: boolean;
};

export default function PortfolioScreen({ panel, closeRef, onClose, onNavigate, fromPhone }: Props) {
  const Screen = panel === "home" ? null : screens[panel];

  return (
    <div className="portfolio-screen" data-screen={panel}>
      <PortfolioBackdrop />
      <div className="portfolio-shell">
        <PortfolioNavigation current={panel} homeRef={fromPhone ? undefined : closeRef} onSelect={(destination) => {
          if (destination === "home" && !fromPhone) onClose();
          else onNavigate(destination);
        }} />
        {fromPhone && (
          <button type="button" ref={closeRef} className="portfolio-phone-close" aria-label="Close panel" onClick={onClose}>
            <X aria-hidden="true" />
          </button>
        )}
        {Screen ? (
          <div className="portfolio-screen-body">
            <header className="portfolio-hero"><h2 id="panel-title" className="portfolio-eyebrow">{panelTitles[panel]}</h2></header>
            <div className="portfolio-content"><Screen /></div>
          </div>
        ) : <PortfolioHome inDialog />}
      </div>
    </div>
  );
}
