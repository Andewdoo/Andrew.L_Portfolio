import { Database, Layers3, MoonStar, Network } from "lucide-react";
import type { ReactNode } from "react";

import { engineeringFocus, panelTitles, skillGroups } from "@/data/content";

const backgroundCode = [
  `def build_team_observation(engine: RaceEngine, team_id: str) -> TeamObservation:
    snapshot = engine.snapshot()
    team = snapshot.teams[team_id]
    track = snapshot.track
    delay = 8 if track.visibility < 0.55 else 0
    history = engine.observation_history()
    feed = next(
        (state for state in reversed(history) if state.tick <= snapshot.tick - delay),
        history[0],
    )

    # Read rivals from the latest visible track state.
    rivals = [
        observe_car(car, track.visibility, feed.tick)
        for car in feed.cars
        if car.team_id != team_id
    ]

    return TeamObservation(
        team_id=team_id,
        lap=team.current_lap,
        tick=snapshot.tick,
        weather=track.weather,
        opponents=tuple(rivals),
    )


def observe_car(car: RaceCar, visibility: float, tick: int) -> Opponent:
    completed = [stop for stop in car.pit_history if stop.exit_tick is not None]
    latest = completed[-1] if completed else None
    compound = latest.compound if latest and visibility >= 0.55 else None
    trend = lap_time_delta(car.lap_times)

    return Opponent(
        team_id=car.team_id,
        observed_at=tick,
        position=car.position,
        compound=compound,
        pace_trend=trend,
        confidence="high" if compound else "estimated",
    )


def lap_time_delta(times: tuple[float, ...]) -> float | None:
    if len(times) < 2:
        return None
    previous, latest = times[-2:]
    return round(latest - previous, 3)


def publish_observation(stream: RaceStream, observation: TeamObservation):
    stream.publish("race.observation", observation.model_dump())`,
  `class RaceStrategy:
    def __init__(self, policy: StrategyPolicy):
        self.policy = policy
        self.decisions = []

    def evaluate(self, observation: TeamObservation) -> Decision:
        candidates = self.policy.available_actions(observation)
        best = max(candidates, key=lambda action: self.score(action, observation))

        decision = Decision(
            lap=observation.lap,
            tick=observation.tick,
            action=best,
            reason="expected pace advantage",
        )
        self.decisions.append(decision)
        return decision

    def score(self, action: RaceAction, observation: TeamObservation) -> float:
        pace = self.policy.expected_pace(action, observation)
        traffic = self.policy.traffic_cost(action, observation.opponents)
        wear = self.policy.tyre_degradation(action, observation.lap)
        return pace - traffic - wear


async def run_strategy(engine: RaceEngine, stream: RaceStream):
    strategy = RaceStrategy(StrategyPolicy())

    async for update in stream.subscribe("race.state"):
        engine.advance(update)
        observation = build_team_observation(engine, update.team_id)

        # Evaluate only once the current lap has been recorded.
        if not update.lap_complete:
            continue

        decision = strategy.evaluate(observation)
        await stream.send("race.decision", decision.model_dump())

    return tuple(strategy.decisions)


def summarize(decisions: tuple[Decision, ...]) -> dict:
    return {
        "total": len(decisions),
        "pit_stops": sum(decision.action.kind == "pit" for decision in decisions),
        "last_lap": decisions[-1].lap if decisions else 0,
    }`,
];

const pythonTokens = /(#.*)|("[^"]*")|(\b(?:and|async|await|class|continue|def|else|for|if|in|is|lambda|not|None|return)\b)|(\b[A-Z][A-Za-z]+\b)|(\b\d+(?:\.\d+)?\b)/g;
const syntaxKinds = ["comment", "string", "keyword", "type", "number"];

function highlightLine(line: string) {
  const parts: ReactNode[] = [];
  let offset = 0;

  for (const token of line.matchAll(pythonTokens)) {
    const kind = syntaxKinds.find((_, index) => token[index + 1] !== undefined);
    parts.push(
      line.slice(offset, token.index),
      <span key={token.index} data-syntax={kind}>{token[0]}</span>,
    );
    offset = token.index + token[0].length;
  }

  parts.push(line.slice(offset));
  return parts;
}

const focusIcons = {
  "Full-stack development": Layers3,
  "Agentic orchestration": Network,
  "Retrieval-augmented generation (RAG)": Database,
};

// Column positions in the technology icon strip, counted from the left.
type Technology = (typeof skillGroups)[number]["items"][number];

const technologyIcons: Record<Exclude<Technology, "Lua">, number> = {
  TypeScript: 0,
  JavaScript: 1,
  Python: 2,
  SQL: 3,
  "C/C++": 4,
  "HTML/CSS": 5,
  MATLAB: 6,
  React: 7,
  "Next.js": 8,
  "Node.js": 9,
  FastAPI: 10,
  SQLAlchemy: 11,
  Celery: 12,
  "REST APIs": 13,
  WebSockets: 14,
  PostgreSQL: 15,
  MongoDB: 16,
  "AWS (EC2, S3)": 17,
  Docker: 18,
  pgvector: 19,
  Redis: 20,
  Git: 21,
  "GitHub CI/CD": 22,
  pytest: 23,
  LangGraph: 24,
  LangChain: 25,
};

const lastIconColumn = Object.keys(technologyIcons).length - 1;

export default function PortfolioSkills() {
  return (
    <div className="portfolio-skills">
      <div className="portfolio-skills-code" aria-hidden="true">
        {backgroundCode.map((source) => (
          <pre key={source.slice(0, source.indexOf("\n"))}>
            <code>
              {source.split("\n").map((line, index) => <span key={index}>{highlightLine(line)}</span>)}
            </code>
          </pre>
        ))}
      </div>
      <header className="portfolio-skills-hero">
        <span aria-hidden="true">Skills</span>
        <h2 id="panel-title" tabIndex={-1}>{panelTitles.skills}</h2>
        <p>Technology, systems, and AI — with an engineering focus.</p>
      </header>
      <section className="portfolio-skills-section" aria-labelledby="engineering-focus-heading">
        <h3 id="engineering-focus-heading">Engineering focus</h3>
        <div className="portfolio-focus-grid">
          {engineeringFocus.map(({ title, description }) => {
            const Icon = focusIcons[title];
            return (
              <article key={title} className="portfolio-skill-card portfolio-focus-card">
                <span className="portfolio-focus-icon" aria-hidden="true"><Icon /></span>
                <div className="portfolio-focus-copy">
                  <h4>{title}</h4>
                  <p>{description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <section className="portfolio-skills-section" aria-labelledby="technical-skills-heading">
        <h3 id="technical-skills-heading">Technical skills</h3>
        <div className="portfolio-skills-grid">
          {skillGroups.map(({ title, items }) => (
            <section key={title} className="portfolio-skill-card portfolio-skill-group" data-languages={title === "Languages" || undefined}>
              <h4>{title}</h4>
              <ul className="portfolio-skill-badges" role="list">
                {items.map((item) => (
                  <li key={item}>
                    {item === "Lua" ? (
                      <MoonStar className="portfolio-skill-badge-icon portfolio-skill-badge-icon--lua" aria-hidden="true" />
                    ) : (
                      <span className="portfolio-skill-badge-icon" aria-hidden="true"
                        style={{ backgroundPositionX: `${technologyIcons[item] / lastIconColumn * 100}%` }} />
                    )}
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>
    </div>
  );
}
