export const owner = {
  name: "Andrew Liu",
  role: "Software Engineer",
  intro: "I build full-stack software with a focus on learning and making AI research easier to verify.",
  email: "ahanliu0311@gmail.com",
  phone: "647-268-6367",
  github: "https://github.com/Andewdoo",
  linkedin: "https://www.linkedin.com/in/andrew-liu-13099336a",
  resume: "/Andrew-Liu-Resume.pdf",
};

export const about = {
  location: "Markham, ON",
  program: "Computer Engineering",
  school: "McMaster Engineering",
  intro: "Computer Engineering student at McMaster University, passionate about building AI systems, full-stack apps, and interactive experiences.",
};

export const panelTitles = {
  home: "Home",
  projects: "Projects",
  skills: "Skills",
  resume: "Resume",
  contact: "Contact",
  more: "More",
  music: "Music",
  sports: "Sports",
  games: "Games",
  photos: "Off the desk",
  camera: "Camera roll",
};

export type Panel = keyof typeof panelTitles;

export const pitwallProject = {
  title: "Pitwall",
  summary: "A real-time race-strategy simulator where three AI pit crews make calls, adapt to conditions, and leave a replayable decision trail.",
  contribution: "I built the race engine, crew orchestration, replay journal and live telemetry dashboard.",
  stack: ["Python", "FastAPI", "React", "TypeScript", "DeepSeek", "SQLite"],
  href: "/projects/pitwall",
  art: "pitwall-red",
  code: "https://github.com/Andewdoo/PITWALL",
} as const;

export const elaraProject = {
  title: "Elara.ai",
  featured: true,
  art: "evidence",
  summary: "A claim verification workspace that turns retrieved evidence into a report with traceable citations.",
  contribution: "I designed the verification pipeline to preserve sources, flag insufficient evidence, and audit citations.",
  stack: ["Next.js", "FastAPI", "pgvector", "Celery", "Redis", "AWS EC2", "AWS S3"],
  image: "/images/elara-report-ui-cropped.png",
  alt: "Elara.ai report showing an evidence-based assessment and source citations",
  href: "/projects/elara-ai",
  demo: "https://elara-ai-web.vercel.app/",
  code: "https://github.com/Andewdoo/Elara.ai",
} as const;

export const devlifyProject = {
  title: "Devlify",
  art: "tutor-blue",
  summary: "An AI learning workspace with subject-specific tutors, file analysis, and saved conversations.",
  contribution: "I built the tutoring interface and a FastAPI backend that saves each learner’s chat history.",
  stack: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL"],
  image: "/images/devlify-workspace-preview.png",
  alt: "Devlify learning workspace with subject navigation and a chat composer",
  href: "/projects/devlify",
  demo: "https://devlify-eight.vercel.app/",
  code: "https://github.com/Andewdoo/Devlify",
} as const;

export const projects = [
  pitwallProject,
  elaraProject,
  devlifyProject,
  {
    title: "Bullion",
    summary: "Coming Soon",
    image: "/scene/desktop/bullion-stocks.webp",
    alt: "Illustrated stock-market candlestick chart",
  },
  {
    title: "Roblox Game (TBD)",
    summary: "Coming Soon",
    image: "/scene/games/roblox.webp",
    alt: "",
  },
] as const;

export const skillGroups = [
  { title: "Languages", items: ["TypeScript", "JavaScript", "Python", "SQL", "C/C++", "HTML/CSS", "MATLAB", "Lua"] },
  { title: "Frontend & backend", items: ["React", "Next.js", "Node.js", "FastAPI", "SQLAlchemy", "Celery", "REST APIs", "WebSockets"] },
  { title: "Data & infrastructure", items: ["PostgreSQL", "MongoDB", "AWS (EC2, S3)", "Docker", "pgvector", "Redis"] },
  { title: "AI & tooling", items: ["Git", "GitHub CI/CD", "pytest", "LangGraph", "LangChain"] },
] as const;

export const engineeringFocus = [
  {
    title: "Full-stack development",
    description: "Built React and Next.js interfaces with FastAPI endpoints and PostgreSQL persistence. Used WebSockets and server-sent events (SSE) for live updates.",
  },
  {
    title: "Agentic orchestration",
    description: "Coordinated multi-agent workflows with LangGraph, DeepSeek, Celery, and Redis. Built a racing simulator that validates agent decisions against live race state.",
  },
  {
    title: "Retrieval-augmented generation (RAG)",
    description: "Built an evidence pipeline that stores source embeddings in pgvector, retrieves relevant passages for each claim, and cites those passages in generated reports.",
  },
] as const;

export const skiPhoto = {
  title: "Sunset on the slopes",
  caption: "The last light of the day on a ski slope.",
  alt: "Skiers and snowboarders on a snowy slope at sunset",
  image: "/images/offline-01-02.webp",
};

// Put personal photos in public/scene/sports/ and list their URL and alt text here.
export const sportPhotos: Record<
  "Badminton" | "Skating" | "Swimming" | "Snowboarding" | "Calisthenics & Weight Lifting",
  { src: string; alt: string }[]
> = {
  Badminton: [],
  Skating: [],
  Swimming: [],
  Snowboarding: [],
  "Calisthenics & Weight Lifting": [],
};

export const photos = [
  {
    title: "Toronto, from the water",
    caption: "A view of the city skyline from a canoe.",
    alt: "Toronto skyline across the water from a canoe",
    image: "/images/offline-toronto-canoe.webp",
  },
  skiPhoto,
  {
    title: "A night in Chongqing",
    caption: "The city’s skyline lit up after dark.",
    alt: "Chongqing skyline glowing at night",
    image: "/images/offline-02-13.webp",
  },
];
