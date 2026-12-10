import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowDown, ArrowLeft, CircuitBoard, CloudRain, Github, Gauge } from "lucide-react";

import { owner, pitwallProject } from "@/data/content";

import styles from "./PitwallCaseStudy.module.css";

const sections = [
  { id: "inspiration", name: "Overview" },
  { id: "system", name: "Architecture" },
  { id: "stack", name: "Tech stack" },
  { id: "race-replay", name: "Race walkthrough" },
  { id: "build", name: "Engineering challenges" },
  { id: "results", name: "Results" },
];

const crews = [
  {
    id: "A", mode: "Commander judgment",
    description: "The Commander considers specialist advice and chooses an order without a numerical ranking.",
    call: "Pit at 55% tire condition",
    replay: "Weather challenged the existing medium-tire plan. Strategy’s response lacked the required evidence, and the Commander still ordered intermediates.",
    accepted: "50.7 s",
  },
  {
    id: "B", mode: "Spectator-set influence",
    description: "The spectator sets five specialist weights at setup. The weights total 100% and stay locked across all three rounds.",
    call: "Pit at 55% tire condition",
    replay: "Strategy cited Weather’s challenge in its revision. The crew kept the existing threshold and replaced the planned medium tires with intermediates.",
    accepted: "51.8 s",
  },
  {
    id: "C", mode: "Pitmaster-adjusted influence",
    description: "The Pitmaster may propose new weights during the race. The system applies them only in the pit lane or between rounds, if they still pass validation.",
    call: "Pit at the next legal entry",
    replay: "Strategy preferred waiting for 55%. Tires and Weather favored the next pit entry. The weighted fallback selected intermediates without a condition threshold.",
    accepted: "52.5 s",
  },
];

const raceLoop = [
  { title: "Capture race state", copy: "Weather changes and condition thresholds trigger team-specific observations. Each immutable observation identifies the round, team, trigger and active race time." },
  { title: "Deliberate in parallel", copy: "I route each event to relevant specialists. They propose typed actions, challenge conflicting advice with evidence and can revise before the Commander chooses an order." },
  { title: "Apply a legal order", copy: "A single engine boundary sequences arrivals. It verifies the observation, crew configuration and current race state before applying a pit plan or pace change." },
  { title: "Commit and broadcast", copy: "SQLite records elapsed clock inputs and decision outcomes. FastAPI sends committed snapshots over WebSocket. React uses the server sequence to keep updates in order." },
];

const stack = [
  { area: "Dashboard", tools: "React · TypeScript · Vite · SVG", purpose: "I drew Canopy Circuit in SVG and built a live broadcast with synchronized telemetry, radio, and decision inspection." },
  { area: "Simulation & transport", tools: "Python 3.12 · FastAPI · Pydantic · WebSocket", purpose: "Python advances the simulation and runs the crews. Pydantic validates typed payloads, WebSocket carries live state, and REST handles controls and saved history." },
  { area: "Agent reasoning", tools: "DeepSeek · HTTPX · FakeLLM", purpose: "I built event routing, crew deliberation and command selection in Python. HTTPX calls DeepSeek, and scripted FakeLLM responses exercise the same decision path offline." },
  { area: "Storage & testing", tools: "SQLite · SQLAlchemy · pytest · Vitest · Playwright", purpose: "SQLite stores race journals and replay checkpoints. I tested mechanics, delayed provider responses, browser behavior and replay against recorded state." },
];

const milestones = [
  { title: "Prototype the strategy loop", copy: "I started with a seeded simulator and a four-crew prototype. Scripted providers made it possible to check tire tradeoffs, routing, disagreement and replay before using live inference." },
  { title: "Move to a continuous race", copy: "The prototype paused at shared decision points. I rewrote the runtime around one active-time clock and independent crews, then kept the old archive reader available for historical races." },
  { title: "Build the broadcast dashboard", copy: "I paired the illustrated Canopy Circuit and car telemetry with Timeline, Graph, Agents and Evidence views. They share team, round and source selections while the race overview stays live." },
  { title: "Validate with live crews", copy: "I staged offline and browser runs, then used bounded DeepSeek races to test behavior the fixtures could only simulate, including late replies, malformed orders and live Pitmaster changes." },
];

const challenges = [
  {
    title: "Slow replies could arrive after the decision had changed.",
    fix: "I gave each team its own queue, canceled superseded inference and checked the observation and crew configuration again when an order returned.",
    evidence: "A delayed-provider browser test showed cars moving and another crew completing work while Team A was still waiting.",
  },
  {
    title: "Routine calls exhausted the live request budget.",
    fix: "I reserved capacity for decisive events and round reviews, used local guidance on routine triggers, and allowed up to three concurrent requests per team under a shared cap.",
    evidence: "The first live attempt reached its 500-call ceiling in Round 3. The December 3 browser run classified all three rounds with 325 attempts.",
  },
  {
    title: "A convincing radio message could get the numbers wrong.",
    fix: "I computed pit costs from engine rules and validated model replies against typed directives. A malformed reply could receive one correction within its original eight-second deadline.",
    evidence: "An early reply described a combined stop as about eight seconds even though the engine measured 14. Shorter reply instructions later cut overlong-summary errors from 59 to zero across two recorded runs.",
  },
  {
    title: "A seed alone could not reproduce live timing.",
    fix: "I recorded elapsed clock inputs and the order in which race decisions took effect. Replay feeds those records through the versioned engine with the model provider disabled.",
    evidence: "All 5,254 checkpoints matched in the December 3 replay. The same race reopened in the browser with its recorded weight changes.",
  },
];

const weights = [
  { role: "Strategy", value: "18%" },
  { role: "Tires", value: "26%" },
  { role: "Weather", value: "22%" },
  { role: "Reliability & Risk", value: "22%" },
  { role: "Opponent Analysis", value: "12%" },
];

function SectionHeading({ label, title, children }: Readonly<{ label: string; title: string; children: ReactNode }>) {
  return (
    <header className={styles.sectionHeading}>
      <p className={styles.label}>{label}</p>
      <h2>{title}</h2>
      <p>{children}</p>
    </header>
  );
}

export function PitwallCaseStudy() {
  return (
    <article className={styles.page} id="pitwall-top">
      <a className={styles.skipLink} href="#pitwall-main">Skip to case study</a>
      <header className={styles.topBar}>
        <div className={styles.shell}>
          <Link href="/projects" className={styles.backLink}><ArrowLeft aria-hidden="true" />Back to portfolio</Link>
          <p>{owner.name} <span>/</span> Project case study</p>
        </div>
      </header>

      <main id="pitwall-main" tabIndex={-1}>
        <section className={styles.hero} aria-labelledby="pitwall-title">
          <div className={styles.shell}>
            <header className={styles.heroGrid}>
              <div>
                <p className={styles.label}>Real-time AI race strategy</p>
                <h1 id="pitwall-title">{pitwallProject.title}</h1>
              </div>
              <div>
                <p className={styles.heroStatement}>The race keeps moving while the crews decide.</p>
                <p className={styles.heroDescription}>I built a racing simulator where three AI pit crews manage tires, pace and risk in real time. Every call leaves a record of what the crew knew, what it ordered and what happened on track.</p>
                <div className={styles.heroActions}>
                  <a className={styles.sourceButton} href={pitwallProject.code} target="_blank" rel="noreferrer" aria-label="View Pitwall source code"><Github aria-hidden="true" /> Source Code</a>
                  <a className={styles.replayLink} href="#race-replay">Follow a pit call <ArrowDown aria-hidden="true" /></a>
                </div>
              </div>
            </header>

            <figure className={styles.heroVisual}>
              <div className={styles.screenBar}>
                <span><span className={styles.liveries} aria-hidden="true"><i /><i /><i /></span> Canopy Circuit</span>
                <span>Recorded DeepSeek run</span>
              </div>
              <Image
                src="/images/pitwall/broadcast-dashboard.webp"
                alt="Pitwall broadcast showing the rain-soaked Canopy Circuit, three team cars, live standings and Team C’s recorded weight changes"
                width={1680}
                height={945}
                sizes="100vw"
                priority
              />
              <figcaption>The broadcast keeps the race in view while you inspect a crew’s decisions and telemetry.</figcaption>
            </figure>

            <dl className={styles.proofStrip}>
              <div><dt>AI pit crews</dt><dd>3</dd></div>
              <div><dt>Race format</dt><dd>3 × 5 laps</dd></div>
              <div><dt>Project work</dt><dd>Design & full-stack build</dd></div>
              <div><dt>Development</dt><dd>Oct–Dec 2026</dd></div>
            </dl>
          </div>
        </section>

        <nav className={styles.contents} aria-label="Case study sections">
          <ul className={styles.shell}>
            {sections.map(({ id, name }) => <li key={id}><a href={`#${id}`}>{name}</a></li>)}
          </ul>
        </nav>

        <section className={`${styles.shell} ${styles.section}`} id="inspiration">
          <div className={styles.split}>
            <SectionHeading label="Project overview" title="Why pit now?">
              Rain, tire wear and a rival’s move can all make a pit stop worthwhile. I wanted to make the decision visible, from the evidence available to the crew through the time lost in pit lane.
            </SectionHeading>
            <aside className={styles.idea}>
              <h3>Same race, three ways to decide</h3>
              <p>I gave each team the same circuit and race rules, then varied how the Commander weighs specialist advice. Cars carry their tire and car condition between rounds, so a call in one round can change the options available in the next.</p>
            </aside>
          </div>
          <div className={styles.crewGrid} aria-label="Crew decision models">
            {crews.map((crew) => (
              <article className={styles.crewCard} data-team={crew.id} key={crew.id}>
                <p className={styles.teamLabel}><span aria-hidden="true">{crew.id}</span> Team {crew.id}</p>
                <h3>{crew.mode}</h3>
                <p>{crew.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.sectionBand} id="system">
          <div className={`${styles.shell} ${styles.section}`}>
            <SectionHeading label="Architecture" title="From race event to engine action">
              Each crew has five specialists in Strategy, Tires, Weather, Reliability &amp; Risk, and Opponent Analysis, plus a Commander and a Pitmaster. Cars follow their current orders at one race second per real second while crews deliberate independently.
            </SectionHeading>
            <ol className={styles.flow} aria-label="Race decision lifecycle">
              {raceLoop.map(({ title, copy }) => <li key={title}><h3>{title}</h3><p>{copy}</p></li>)}
            </ol>
            <div className={styles.boundaries}>
              <article>
                <CircuitBoard aria-hidden="true" />
                <div>
                  <h3>The engine owns the outcome</h3>
                  <p>I modeled grip, wear, incidents and pit service in the simulation. Crossing 85%, 55% or 30% tire or car condition can trigger a review. A crew can call for the next legal stop or set a threshold for a later one.</p>
                </div>
              </article>
              <article>
                <Gauge aria-hidden="true" />
                <div>
                  <h3>Crews reason from limited telemetry</h3>
                  <p>Agents see their own telemetry and public standings. Future weather, random draws and rival radio stay private. The dashboard reconnects to the latest committed snapshot and can inspect older rounds from the journal.</p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className={`${styles.shell} ${styles.section}`} id="stack">
          <SectionHeading label="Tech stack" title="A local, replayable system">
            The React client talks to one FastAPI process. I can run the full workflow with scripted reasoning offline or connect to DeepSeek for live crew decisions.
          </SectionHeading>
          <dl className={styles.stack}>
            {stack.map(({ area, tools, purpose }) => (
              <div key={area}>
                <dt>{area}</dt>
                <dd><strong>{tools}</strong><p>{purpose}</p></dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={styles.sectionBand} id="race-replay">
          <div className={`${styles.shell} ${styles.section}`}>
            <SectionHeading label="Recorded race walkthrough" title="Rain hits at 42 seconds.">
              In the November 27 DeepSeek run at Canopy Circuit (seed 37), all three cars were on medium slicks when the rain arrived. Every crew eventually fitted intermediates, but the timing and decision paths differed.
            </SectionHeading>
            <figure className={styles.figure}>
              <Image
                src="/images/pitwall/rain-crossover.webp"
                alt="Pitwall’s rain crossover replay at 1:15.6, with the cars near the pit exit and all three intermediate-tire stops complete"
                width={1312}
                height={363}
                sizes="100vw"
              />
              <figcaption><CloudRain aria-hidden="true" /> Journal frame 561. By 1:15.6, all three crews had completed the switch to intermediates.</figcaption>
            </figure>
            <div className={styles.crewGrid} aria-label="Recorded pit decisions">
              {crews.map((crew) => (
                <article className={styles.crewCard} data-team={crew.id} key={crew.id}>
                  <p className={styles.teamLabel}><span aria-hidden="true">{crew.id}</span> Team {crew.id}</p>
                  <h3>{crew.call}</h3>
                  <p>{crew.replay}</p>
                  <p className={styles.decisionTime}>Order accepted at <strong>{crew.accepted}</strong></p>
                </article>
              ))}
            </div>
            <div className={styles.resultNote}>
              <strong>8.0 s per stop</strong>
              <p>Each car spent two seconds entering, four seconds changing tires and two seconds exiting. The journal links the accepted order to the measured service.</p>
            </div>
          </div>
        </section>

        <section className={`${styles.shell} ${styles.section}`} id="build">
          <SectionHeading label="Development" title="How I built PITWALL">
            I started with a seeded prototype. The biggest rewrite came when I put the crews on a shared real-time clock and let each team finish decisions at its own pace.
          </SectionHeading>
          <ol className={styles.milestones} aria-label="Build milestones">
            {milestones.map(({ title, copy }) => <li key={title}><h3>{title}</h3><p>{copy}</p></li>)}
          </ol>
          <h3 className={styles.subheading}>Engineering challenges</h3>
          <div className={styles.challenges}>
            {challenges.map(({ title, fix, evidence }) => (
              <article key={title}>
                <h4>{title}</h4>
                <dl>
                  <div><dt>What I changed</dt><dd>{fix}</dd></div>
                  <div><dt>What I observed</dt><dd>{evidence}</dd></div>
                </dl>
              </article>
            ))}
          </div>
        </section>

        <section className={`${styles.shell} ${styles.section}`} id="results">
          <SectionHeading label="Verified results" title="A full live race, replayed exactly.">
            In the December 3 browser run, all three rounds reached classification and Team A won with 26 points. Team B’s configuration stayed locked. Team C applied two pit-lane changes and one intermission change.
          </SectionHeading>
          <dl className={styles.resultsStrip}>
            <div><dt>Recorded checkpoints matched on replay</dt><dd>5,254</dd></div>
            <div><dt>DeepSeek attempts in the full live run</dt><dd>325</dd></div>
            <div><dt>Valid first attempts, out of 318 admitted</dt><dd>300</dd></div>
          </dl>
          <div className={styles.resultsGrid}>
            <figure className={styles.figure}>
              <Image
                src="/images/pitwall/pitmaster-history.webp"
                alt="The reopened Agents inspector shows Team C’s first weight change committed at 1:08.4, with before, proposed and committed shares for all five specialists"
                width={1180}
                height={452}
                sizes="(max-width: 900px) 100vw, 60vw"
              />
              <figcaption>Read-only race history shows the proposal and the weights that actually took effect.</figcaption>
            </figure>
            <div className={styles.weights}>
              <p className={styles.label}>Team C · First pit visit</p>
              <h3>More influence for Tires</h3>
              <p>Medium tires were at 51.84% on a wet track. At 1:08.4, the Pitmaster’s first proposal moved the crew from equal 20% shares to this mix.</p>
              <dl>{weights.map(({ role, value }) => <div key={role}><dt>{role}</dt><dd>{value}</dd></div>)}</dl>
            </div>
          </div>
          <div className={styles.scope}>
            <h3>What the verification covered</h3>
            <p>The project recorded 495 passing backend tests, 124 frontend tests and five scenario validations. A separate offline balance sweep ran 25 races across five weather setups and recorded 200 finishes out of 216 round starters. Pitwall runs locally, and a fresh live run can yield different decisions and results.</p>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.shell}>
          <p><strong>Pitwall</strong><span>{owner.name} · Design and engineering</span></p>
          <div><a href="#pitwall-top">Back to top</a><Link href="/projects">All projects</Link></div>
        </div>
      </footer>
    </article>
  );
}
