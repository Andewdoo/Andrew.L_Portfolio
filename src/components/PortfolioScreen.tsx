import Link from "next/link";
import {
  Github, Linkedin, Mail, Phone, Send, Sparkles, X,
} from "lucide-react";
import type { FormEvent, ReactNode, RefObject } from "react";

import { owner, panelTitles, pitwallProject, projects } from "@/data/content";
import { isHobbyPanel, PortfolioBackdrop, PortfolioHome, PortfolioNavigation, type ScreenPanel } from "./PortfolioHome";
import PortfolioInterests from "./PortfolioMore";
import PortfolioMusic from "./PortfolioMusic";
import PortfolioSkills from "./PortfolioSkills";
import "./portfolio-screen.css";
import "./portfolio-skills.css";

type Project = (typeof projects)[number];

function Art({ name, className = "" }: { name: string; className?: string }) {
  return <img className={"portfolio-art " + className} src={"/scene/desktop/art-" + name + ".webp"} alt="" draggable={false} />;
}

function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={"portfolio-cut portfolio-card " + className}>{children}</section>;
}

function ProjectCard({ project }: { project: Project }) {
  const art = "art" in project ? project.art : undefined;
  const featured = "featured" in project && project.featured;
  const projectPage = "href" in project ? project.href : undefined;
  const demo = "demo" in project ? project.demo : undefined;
  const code = "code" in project ? project.code : undefined;
  const hasCaseStudy = projectPage && (demo || code);

  return (
    <article className="portfolio-cut portfolio-project" data-wide={project === pitwallProject || undefined}>
      <div className="portfolio-cut portfolio-project-art" data-art={art} data-preview={"image" in project}>
        {art && <Art name={art} />}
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
      {(projectPage || demo || code) && <div className="portfolio-project-actions">
        {projectPage && (
          <Link className="portfolio-cut portfolio-action" href={projectPage}
            aria-label={hasCaseStudy ? "View Case Study for " + project.title : "View Project " + project.title}>
            {hasCaseStudy ? "View Case Study" : (
              <><span className="portfolio-play" aria-hidden="true" /> View Project</>
            )}
          </Link>
        )}
        {demo && (
          <a className={projectPage ? "portfolio-project-link" : "portfolio-cut portfolio-action"}
            href={demo} target="_blank" rel="noreferrer" aria-label={"Open " + project.title + " live demo"}>
            <span className="portfolio-play" aria-hidden="true" /> Live Demo
          </a>
        )}
        {code && (
          <a className="portfolio-project-link" href={code} target="_blank" rel="noreferrer" aria-label={"View " + project.title + " source code"}>
            <Github aria-hidden="true" /> Source Code
          </a>
        )}
      </div>}
    </article>
  );
}

function ProjectsScreen() {
  return (
    <div className="portfolio-project-grid">
      {projects.map((project) => <ProjectCard key={project.title} project={project} />)}
    </div>
  );
}

function ContactHero() {
  return (
    <header className="portfolio-hero portfolio-contact-hero">
      <h2 id="panel-title" tabIndex={-1}>{panelTitles.contact}</h2>
      <Art name="writing-black" />
    </header>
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
    <div className="portfolio-contact-grid">
      <Card className="portfolio-direct">
        <h3>Direct contact</h3>
        <address>
          <a href={"mailto:" + owner.email}>
            <Mail aria-hidden="true" />
            <span><span>Email</span>{owner.email}</span>
          </a>
          <a href={"tel:+1" + owner.phone.replaceAll("-", "")}>
            <Phone aria-hidden="true" />
            <span><span>Phone</span>{owner.phone}</span>
          </a>
        </address>
        <div className="portfolio-contact-socials">
          <a href={owner.github} target="_blank" rel="noreferrer"><Github aria-hidden="true" /> GitHub</a>
          <a href={owner.linkedin} target="_blank" rel="noreferrer"><Linkedin aria-hidden="true" /> LinkedIn</a>
        </div>
      </Card>
      <Card className="portfolio-compose">
        <h3 id="contact-compose-title">Write a message</h3>
        <form onSubmit={openDraft} aria-labelledby="contact-compose-title">
          <div className="portfolio-compose-fields">
            <label>
              Your name
              <input name="name" autoComplete="name" required maxLength={100} />
            </label>
            <label>
              Your email
              <input name="email" type="email" autoComplete="email" required maxLength={254} />
            </label>
          </div>
          <label>
            Your message
            <textarea name="message" required rows={5} maxLength={1200} />
          </label>
          <div className="portfolio-submit">
            <button type="submit" className="portfolio-cut portfolio-action"><Send aria-hidden="true" /> Open Email Draft</button>
            <p>Opens in your email app.</p>
          </div>
        </form>
      </Card>
    </div>
  );
}

const screens = { projects: ProjectsScreen, contact: ContactScreen };

type Props = {
  panel: ScreenPanel;
  closeRef: RefObject<HTMLButtonElement | null>;
  onClose: () => void;
  onNavigate: (panel: ScreenPanel) => void;
};

export default function PortfolioScreen({ panel, closeRef, onClose, onNavigate }: Props) {
  const hobby = isHobbyPanel(panel);
  const interests = hobby || panel === "more";
  const Screen = panel === "home" || panel === "skills" || interests ? null : screens[panel];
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
          {panel === "skills" ? <PortfolioSkills /> : panel === "music" ? <PortfolioMusic closeButton={closeButton} /> : interests ? (
            <PortfolioInterests panel={panel} onNavigate={onNavigate} />
          ) : Screen ? (
            <>
              {panel === "contact" ? <ContactHero /> : (
                <header className="portfolio-hero"><h2 id="panel-title" tabIndex={-1}>{panelTitles[panel]}</h2></header>
              )}
              <div className="portfolio-content"><Screen /></div>
            </>
          ) : <PortfolioHome inDialog onSelect={onNavigate} />}
        </div>
      </div>
    </div>
  );
}
