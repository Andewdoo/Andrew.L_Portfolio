import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft, CircuitBoard, CloudRain, Flag, Gauge, Radio } from "lucide-react";

import { owner, pitwallProject } from "@/data/content";

import styles from "./PitwallCaseStudy.module.css";

const sections = [
  { id: "inspiration", name: "Inspiration" },
  { id: "system", name: "How it works" },
  { id: "race-replay", name: "Race walkthrough" },
  { id: "build", name: "Build & challenges" },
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
  { title: "Capture an observation", copy: "The Python engine owns the race clock, weather, wear and incidents. An event captures a timestamped, team-scoped view." },
  { title: "Deliberate in parallel", copy: "Relevant specialists propose actions. The crew shares conflicting evidence in a bounded exchange and records any revisions." },
  { title: "Validate the race order", copy: "The Commander selects a typed order. Race control rechecks freshness, current conditions and legality before the engine applies it." },
  { title: "Journal the outcome", copy: "SQLite records observations, arrivals, applied orders and effects. FastAPI streams committed state to React over WebSocket, with REST for setup and history." },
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
    fix: "Give each crew independent work, cancel superseded requests, and recheck the observation and authority revision when an order returns.",
    evidence: "A delayed-provider browser test showed cars moving and another crew completing work while Team A was still waiting.",
  },
  {
    title: "Routine calls exhausted the live request budget.",
    fix: "Reserve capacity for decisive events and round reviews. Use local guidance for routine triggers and give each team up to three concurrent requests.",
    evidence: "The first live attempt reached its 500-call ceiling in Round 3. The December 3 browser run classified all three rounds with 325 attempts.",
  },
  {
    title: "A convincing radio message could get the numbers wrong.",
    fix: "Compute pit costs from the engine’s service rules. Validate model replies against typed directives and allow one correction within the original deadline.",
    evidence: "An early reply described a combined stop as about eight seconds even though the engine measured 14. Shorter reply instructions later cut overlong-summary errors from 59 to zero across two recorded runs.",
  },
  {
    title: "A seed alone could not reproduce live timing.",
    fix: "Journal elapsed inputs and the order of accepted decisions. Replay applies that history through the versioned engine without contacting a model.",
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
            <div className={styles.heroGrid}>
              <header className={styles.heroCopy}>
                <p className={styles.label}><Flag aria-hidden="true" /> Real-time AI race strategy</p>
                <h1 id="pitwall-title">{pitwallProject.title}</h1>
                <p className={styles.heroStatement}>The race keeps moving while the crews decide.</p>
                <p className={styles.heroDescription}>Three AI pit crews manage tires, pace and risk on the same circuit. Follow what each crew knew, the order it gave, and what happened on track.</p>
                <a className={styles.button} href="#race-replay"><Radio aria-hidden="true" /> Follow a pit call</a>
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
                  sizes="(max-width: 900px) 94vw, (max-width: 1400px) 57vw, 800px"
                  priority
                />
                <figcaption>The broadcast keeps the race in view while you inspect a crew’s decisions and telemetry.</figcaption>
              </figure>
            </div>

            <dl className={styles.proofStrip}>
              <div><dt>AI pit crews</dt><dd>3</dd></div>
              <div><dt>Race format</dt><dd>3 × 5 laps</dd></div>
              <div><dt>Project work</dt><dd>Design & full-stack build</dd></div>
              <div><dt>Build timeline</dt><dd>Oct–Dec 2026</dd></div>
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
            <SectionHeading label="Inspiration" title="Why is everyone pitting now?">
              A racing broadcast shows the stops, the gaps and the leaderboard. The pit wall has a harder problem. It has to decide whether the rain, tire wear or a rival’s move is worth giving up track position right now.
            </SectionHeading>
            <aside className={styles.idea}>
              <Flag aria-hidden="true" />
              <h3>Make the decision visible.</h3>
              <p>I built Pitwall to explore what happens when AI specialists share a goal but see different evidence. Racing gives those disagreements a deadline and measurable consequences. An early stop costs track time. Staying on slicks in the rain changes grip, wear and spin risk.</p>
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
            <SectionHeading label="Implementation" title="From race event to engine action.">
              Each crew has five specialists in Strategy, Tires, Weather, Reliability & Risk, and Opponent Analysis, plus a Commander and a Pitmaster. One active race second equals one real second. Cars follow their current orders while the crews deliberate independently.
            </SectionHeading>
            <ol className={styles.flow} aria-label="Race decision lifecycle">
              {raceLoop.map(({ title, copy }) => <li key={title}><h3>{title}</h3><p>{copy}</p></li>)}
            </ol>
            <div className={styles.boundaries}>
              <article><CircuitBoard aria-hidden="true" /><div><h3>The engine owns the outcome</h3><p>Specialists advise and Commanders select. The engine applies orders, advances time, runs pit service and updates standings.</p></div></article>
              <article><Gauge aria-hidden="true" /><div><h3>Each crew works with limited information</h3><p>Agents see permitted telemetry and public standings. Future weather, hidden random draws and rival radio stay private.</p></div></article>
            </div>
          </div>
        </section>

        <section className={`${styles.shell} ${styles.section}`} id="race-replay">
          <SectionHeading label="Recorded race walkthrough" title="Rain hits at 42 seconds.">
            In the November 27 DeepSeek run at Canopy Circuit (seed 37), all three cars were on medium slicks when the rain arrived. Every crew eventually fitted intermediates, but the timing and decision paths differed.
          </SectionHeading>
          <figure className={styles.figure}>
            <Image
              src="/images/pitwall/rain-crossover.webp"
              alt="Pitwall’s rain crossover replay at 1:15.6, with the cars near the pit exit and all three intermediate-tire stops complete"
              width={1312}
              height={363}
              sizes="(max-width: 1350px) 94vw, 1280px"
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
        </section>

        <section className={styles.sectionBand} id="build">
          <div className={`${styles.shell} ${styles.section}`}>
            <div className={styles.split}>
              <SectionHeading label="Development" title="How the build evolved.">
                The project started with repeatable mechanics and grew into a real-time strategy broadcast. The biggest rewrite came when the cars had to keep moving through every provider delay and crew disagreement.
              </SectionHeading>
              <ol className={styles.milestones}>
                {milestones.map(({ title, copy }) => <li key={title}><h3>{title}</h3><p>{copy}</p></li>)}
              </ol>
            </div>
            <h3 className={styles.subheading}>Challenges and fixes</h3>
            <div className={styles.challenges}>
              {challenges.map(({ title, fix, evidence }) => (
                <article key={title}>
                  <h4>{title}</h4>
                  <dl>
                    <div><dt>Fix</dt><dd>{fix}</dd></div>
                    <div><dt>Evidence</dt><dd>{evidence}</dd></div>
                  </dl>
                </article>
              ))}
            </div>
            <dl className={styles.stack}>
              <div><dt>Interface</dt><dd>React · TypeScript · Vite · SVG</dd></div>
              <div><dt>Simulation & API</dt><dd>Python · FastAPI · Pydantic · WebSocket</dd></div>
              <div><dt>Inference</dt><dd>DeepSeek · HTTPX · FakeLLM fixtures</dd></div>
              <div><dt>Persistence & checks</dt><dd>SQLite · pytest · Vitest · Playwright</dd></div>
            </dl>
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
                sizes="(max-width: 850px) 94vw, 57vw"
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
