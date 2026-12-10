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

const focusDetails = {
  "Full-stack development": {
    steps: ["Client", "API", "Database"],
    topics: "Web applications · System design",
  },
  "Agentic orchestration": {
    steps: ["Orchestrator", "Agents", "Workers"],
    topics: "Task queues · Agent systems",
  },
  "Retrieval-augmented generation (RAG)": {
    steps: ["Embed", "Retrieve", "Generate"],
    topics: "Vector search · Data pipelines",
  },
};

type Technology = (typeof skillGroups)[number]["items"][number];

const technologyLogos: Record<Technology, readonly string[]> = {
  TypeScript: ["typescript.svg"],
  JavaScript: ["javascript.svg"],
  Python: ["python.svg"],
  SQL: [],
  "C/C++": ["c.svg", "cplusplus.svg"],
  "HTML/CSS": ["html5.svg", "css3.svg"],
  MATLAB: ["matlab.svg"],
  Lua: ["lua.svg"],
  React: ["react.svg"],
  "Next.js": ["nextjs.svg"],
  "Node.js": ["nodejs.svg"],
  FastAPI: ["fastapi.svg"],
  SQLAlchemy: ["sqlalchemy.svg"],
  Celery: ["celery.png"],
  "REST APIs": [],
  WebSockets: ["websocket.svg"],
  PostgreSQL: ["postgresql.svg"],
  MongoDB: ["mongodb.svg"],
  "AWS (EC2, S3)": ["aws.svg"],
  Docker: ["docker.png"],
  pgvector: [],
  Redis: ["redis.svg"],
  Git: ["git.svg"],
  "GitHub CI/CD": ["github.png"],
  pytest: ["pytest.svg"],
  LangGraph: ["langgraph.png"],
  LangChain: ["langchain.png"],
};

export default function PortfolioSkills() {
  return (
    <>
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
        <h2 id="panel-title" tabIndex={-1}>{panelTitles.skills}</h2>
        <p className="portfolio-skills-intro">My technical toolkit and areas of specialization.</p>
      </header>
      <div className="portfolio-skills-content">
        <section className="portfolio-skills-section" aria-labelledby="skills-focus">
          <h3 id="skills-focus">Focus</h3>
          <ul className="portfolio-focus-grid" role="list">
            {engineeringFocus.map(({ title, description }) => {
              const { steps, topics } = focusDetails[title];

              return (
                <li key={title} className="portfolio-skill-card portfolio-focus-card">
                  <div className="portfolio-focus-copy">
                    <h4>{title}</h4>
                    <p>{description}</p>
                  </div>
                  <ol className="portfolio-focus-flow" aria-label={`${title} workflow`}>
                    {steps.map((step) => <li key={step}>{step}</li>)}
                  </ol>
                  <p className="portfolio-focus-topics">{topics}</p>
                </li>
              );
            })}
          </ul>
        </section>
        <section className="portfolio-skills-section" aria-labelledby="skills-technical">
          <h3 id="skills-technical">Technicals</h3>
          <div className="portfolio-skills-grid">
            {skillGroups.map(({ title, items }, index) => {
              const headingId = `skill-group-${index}`;

              return (
                <section key={title} className="portfolio-skill-group">
                  <h4 id={headingId}>{title}</h4>
                  <ul className="portfolio-skill-list" aria-labelledby={headingId} role="list">
                    {items.map((item) => (
                      <li key={item}>
                        {technologyLogos[item].map((logo) => (
                          <img
                            key={logo}
                            className="portfolio-skill-logo"
                            src={`/images/skills/${logo}`}
                            width={24}
                            height={24}
                            alt=""
                            draggable={false}
                          />
                        ))}
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>
        </section>
      </div>
    </>
  );
}
