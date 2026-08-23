/**
 * ─────────────────────────────────────────────────────────────
 *  EDIT THIS FILE TO MAKE THE PORTFOLIO YOURS
 *  Everything the site renders comes from the objects below.
 * ─────────────────────────────────────────────────────────────
 */

export const profile = {
  name: 'Tasha Rodriguez',
  firstName: 'Tasha',
  role: 'Full Stack Developer',
  roles: ['Full Stack Developer', 'Frontend Engineer', 'React + TypeScript Dev', 'CS Student'],
  school: 'Bronx Community College',
  program: 'A.S. Computer Science',
  location: 'Bronx, New York City',
  email: 'tasharodriguez56@gmail.com',
  github: 'https://github.com/DevAlchemy67',
  githubUser: 'DevAlchemy67',
  linkedin: 'https://www.linkedin.com/in/',
  resumeUrl: '#',
  available: true,
  tagline: 'I build accessible, fast web apps — front to back.',
  summary:
    'Computer science student at Bronx Community College training to be a full stack developer. I spend my time turning coursework into shipped projects: React and TypeScript on the front, Node, Express and Postgres on the back, and a lot of curiosity in between.',
  longAbout: [
    "I got into programming because I wanted to understand how the sites I used every day actually worked. One HTML page turned into a JavaScript course, which turned into a data structures class, which turned into building real projects on weekends.",
    'Right now I focus on the front end — React, TypeScript and Tailwind — but I like owning the whole feature: designing the interface, writing the API, modeling the data, and deploying it. My goal is a junior full stack or frontend role where I can learn from people who care about craft.',
    'Outside of class you will find me in the open source issue queue, rebuilding UI components from scratch to understand them, or helping classmates debug their first fetch request.',
  ],
  stats: [
    { label: 'Projects shipped', value: 12, suffix: '' },
    { label: 'Months coding', value: 20, suffix: '+' },
    { label: 'CS credits earned', value: 42, suffix: '' },
    { label: 'GPA', value: 3.8, suffix: '/4.0', decimals: 1 },
  ],
};

export type SkillGroup = {
  id: string;
  label: string;
  blurb: string;
  skills: { name: string; level: number; note: string }[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    label: 'Frontend',
    blurb: 'Where I am strongest — interfaces that stay fast and accessible.',
    skills: [
      { name: 'React', level: 88, note: 'Hooks, context, custom hooks, component patterns' },
      { name: 'TypeScript', level: 82, note: 'Generics, discriminated unions, strict mode' },
      { name: 'Tailwind CSS', level: 90, note: 'Design tokens, dark mode, responsive systems' },
      { name: 'HTML & CSS', level: 92, note: 'Semantics, grid, container queries, a11y' },
      { name: 'JavaScript (ES2023)', level: 86, note: 'Async, modules, DOM, fetch' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    blurb: 'APIs, auth and data — the half that makes an app real.',
    skills: [
      { name: 'Node.js + Express', level: 74, note: 'REST APIs, middleware, JWT auth' },
      { name: 'PostgreSQL', level: 68, note: 'Schema design, joins, indexes' },
      { name: 'MongoDB', level: 65, note: 'Mongoose models, aggregation basics' },
      { name: 'Python', level: 72, note: 'Flask, scripting, automation' },
      { name: 'REST & API design', level: 76, note: 'Versioning, status codes, pagination' },
    ],
  },
  {
    id: 'tools',
    label: 'Tools & CS',
    blurb: 'Fundamentals and the workflow around the code.',
    skills: [
      { name: 'Git & GitHub', level: 85, note: 'Branching, PR reviews, actions basics' },
      { name: 'Data structures', level: 78, note: 'Trees, graphs, hash maps, Big-O' },
      { name: 'Java', level: 70, note: 'OOP coursework, JUnit testing' },
      { name: 'Vite & Vitest', level: 72, note: 'Bundling, unit tests, CI' },
      { name: 'Figma', level: 66, note: 'Wireframes, design handoff' },
    ],
  },
];

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  year: string;
  category: 'Full Stack' | 'Frontend' | 'API' | 'Open Source';
  featured?: boolean;
  stack: string[];
  problem: string;
  build: string;
  outcome: string;
  highlights: string[];
  repo: string;
  demo?: string;
  gradient: string;
  emoji: string;
};

export const projects: Project[] = [
  {
    slug: 'studysync',
    title: 'StudySync',
    tagline: 'Study group scheduler for commuter students.',
    year: '2026',
    category: 'Full Stack',
    featured: true,
    stack: ['React', 'TypeScript', 'Node', 'Express', 'PostgreSQL', 'Tailwind'],
    problem:
      'Most of my classmates commute, so finding a shared free hour for group study meant twenty messages in a group chat.',
    build:
      'A full stack app where students import their class schedule, join a course group, and instantly see the overlapping free blocks. Express API with JWT auth, Postgres for schedules, and a React front end with an interactive weekly grid.',
    outcome:
      'Used by three study groups in my data structures course. Scheduling a session went from a day of messages to about a minute.',
    highlights: [
      'Overlap algorithm that intersects up to 20 weekly schedules in O(n) per slot',
      'Optimistic UI updates with rollback on API failure',
      'Keyboard-navigable time grid tested with a screen reader',
    ],
    repo: 'https://github.com/DevAlchemy67',
    demo: '#',
    gradient: 'from-violet-500 via-fuchsia-500 to-cyan-400',
    emoji: '🗓️',
  },
  {
    slug: 'pantry-pilot',
    title: 'Pantry Pilot',
    tagline: 'Recipe finder built around what you already have.',
    year: '2026',
    category: 'Full Stack',
    featured: true,
    stack: ['React', 'TypeScript', 'Node', 'MongoDB', 'Spoonacular API'],
    problem:
      'Cooking on a student budget means using what is in the cabinet, not shopping for a recipe.',
    build:
      'Type in your ingredients and the app ranks recipes by how few extra items you need. Node service caches third-party API responses in MongoDB to stay inside the free tier.',
    outcome:
      'Cut third-party API calls by roughly 70% with a caching layer, and the saved-recipe list keeps a personal cookbook.',
    highlights: [
      'Debounced ingredient search with fuzzy matching',
      'Server-side caching layer with TTL invalidation',
      'Offline-friendly saved recipes with graceful empty states',
    ],
    repo: 'https://github.com/DevAlchemy67',
    demo: '#',
    gradient: 'from-emerald-400 via-teal-400 to-sky-500',
    emoji: '🥕',
  },
  {
    slug: 'transit-now',
    title: 'Transit Now',
    tagline: 'Real-time MTA bus arrivals for one stop you care about.',
    year: '2025',
    category: 'Frontend',
    featured: true,
    stack: ['React', 'TypeScript', 'Tailwind', 'MTA GTFS API'],
    problem:
      'Official transit apps are heavy. I wanted one screen that answers: when is my bus coming?',
    build:
      'A focused React app that pins a single stop, polls live arrival data, and shows countdowns with a skeleton loader while data streams in. Installable as a PWA.',
    outcome: 'Loads in under a second on a 4G phone and is now my actual morning screen.',
    highlights: [
      'Polling with exponential backoff and stale-data indicator',
      'Full error, empty and loading states — no blank screens',
      'Lighthouse 98 performance / 100 accessibility',
    ],
    repo: 'https://github.com/DevAlchemy67',
    demo: '#',
    gradient: 'from-amber-400 via-orange-500 to-rose-500',
    emoji: '🚌',
  },
  {
    slug: 'devnotes-api',
    title: 'DevNotes API',
    tagline: 'A documented REST API for code snippets, built from scratch.',
    year: '2025',
    category: 'API',
    stack: ['Node', 'Express', 'PostgreSQL', 'Jest', 'Swagger'],
    problem: 'I wanted to learn API design by writing one I would actually consume.',
    build:
      'CRUD endpoints for snippets with tags, cursor pagination, rate limiting, JWT auth and OpenAPI docs. 48 Jest tests run in CI on every push.',
    outcome: 'Became the backend for two of my own front-end projects.',
    highlights: [
      'Cursor-based pagination instead of offset for stable ordering',
      'Role-based access control middleware',
      'GitHub Actions pipeline: lint, test, migrate',
    ],
    repo: 'https://github.com/DevAlchemy67',
    gradient: 'from-indigo-500 via-blue-500 to-cyan-400',
    emoji: '🧩',
  },
  {
    slug: 'a11y-audit',
    title: 'A11y Audit Kit',
    tagline: 'Open source checklist tool for accessibility reviews.',
    year: '2025',
    category: 'Open Source',
    stack: ['React', 'TypeScript', 'Vite', 'axe-core'],
    problem:
      'Accessibility feedback in class critiques was vague. A shared checklist made it concrete.',
    build:
      'A browser tool that runs axe-core against a page, groups violations by severity, and exports a markdown report you can paste into a pull request.',
    outcome: 'Merged contributions from two classmates, 30+ GitHub stars.',
    highlights: [
      'Markdown report export with copy-to-clipboard',
      'Contribution guide and issue templates for first-time contributors',
      'Zero-dependency report renderer',
    ],
    repo: 'https://github.com/DevAlchemy67',
    gradient: 'from-fuchsia-500 via-purple-500 to-indigo-500',
    emoji: '♿',
  },
  {
    slug: 'bcc-course-planner',
    title: 'BCC Course Planner',
    tagline: 'Degree progress tracker for my CS program.',
    year: '2025',
    category: 'Frontend',
    stack: ['React', 'TypeScript', 'Tailwind', 'Recharts'],
    problem: 'Tracking prerequisites across four semesters in a spreadsheet was error-prone.',
    build:
      'Drag courses onto semesters and the planner validates prerequisites, flags credit overloads, and charts progress toward the degree.',
    outcome: 'Shared with my advising office and a dozen classmates.',
    highlights: [
      'Prerequisite graph with cycle detection',
      'Accessible drag and drop with keyboard alternative',
      'Progress chart with animated counters',
    ],
    repo: 'https://github.com/DevAlchemy67',
    gradient: 'from-sky-400 via-indigo-500 to-violet-500',
    emoji: '🎓',
  },
];

export const timeline = [
  {
    period: '2026 — present',
    title: 'Frontend Developer Intern',
    org: 'Community tech nonprofit · Bronx, NY',
    kind: 'work' as const,
    points: [
      'Shipped React + TypeScript components used across three internal tools',
      'Migrated legacy CSS to Tailwind with a shared token system',
      'Fixed 20+ accessibility issues found in an axe audit',
    ],
  },
  {
    period: '2025 — present',
    title: 'Peer Tutor, Intro to Programming',
    org: 'Bronx Community College · Learning Center',
    kind: 'work' as const,
    points: [
      'Tutor 15+ students weekly in JavaScript, Java and Git',
      'Wrote debugging walkthroughs now used by the tutoring center',
    ],
  },
  {
    period: '2024 — 2026',
    title: 'A.S. Computer Science',
    org: 'Bronx Community College · GPA 3.8',
    kind: 'school' as const,
    points: [
      'Coursework: Data Structures, Discrete Math, OOP in Java, Databases, Web Programming',
      "Dean's List, three semesters",
      'Member, Computer Science Club',
    ],
  },
  {
    period: '2024',
    title: 'Started coding',
    org: 'Self-taught · freeCodeCamp, The Odin Project',
    kind: 'milestone' as const,
    points: [
      'Completed Responsive Web Design and JavaScript Algorithms certifications',
      'Built and deployed my first ten static projects',
    ],
  },
];

export const certifications = [
  { name: 'Meta Front-End Developer', issuer: 'Coursera', year: '2026', url: '#' },
  { name: 'JavaScript Algorithms & Data Structures', issuer: 'freeCodeCamp', year: '2025', url: '#' },
  { name: 'Responsive Web Design', issuer: 'freeCodeCamp', year: '2024', url: '#' },
  { name: 'Git & GitHub Fundamentals', issuer: 'GitHub Skills', year: '2025', url: '#' },
];

export const learningNow = [
  { item: 'Next.js App Router', why: 'Server components and data fetching patterns' },
  { item: 'Testing with Vitest + Playwright', why: 'Confidence to refactor without fear' },
  { item: 'Docker basics', why: 'Reproducible dev environments' },
  { item: 'System design fundamentals', why: 'Thinking past a single server' },
];

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];
