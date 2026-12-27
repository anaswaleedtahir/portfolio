import { numberWord } from "./number-word";
import { article } from "./writing/does-my-search-tool-help/article";

export const emailAddress = "anaswaleedtahir@gmail.com";

export const links = {
  email: `mailto:${emailAddress}?subject=Portfolio%20inquiry`,
  linkedin: "https://www.linkedin.com/in/anas-waleed-tahir-9a5b78214/",
  github: "https://github.com/anaswaleedtahir",
  resume: "/anas-waleed-tahir-resume.pdf",
  searchTool: "https://github.com/anaswaleedtahir/supabase-docs-mcp",
  method: "https://github.com/anaswaleedtahir/supabase-docs-mcp/blob/main/docs/evals.md",
} as const;

/** How far login latency fell, in percent of the time before. */
export const loginLatencyDrop = { min: 30, max: 40 } as const;

export type SolvedProblem = {
  figure: "login" | "permissions" | "pooling";
  title: string;
  body: string;
};

export const solvedProblems: readonly SolvedProblem[] = [
  {
    figure: "login",
    title: "Login waited for analytics",
    body: `I moved analytics logging into background Celery tasks. Login API latency fell by ${loginLatencyDrop.min} to ${loginLatencyDrop.max}%.`,
  },
  {
    figure: "permissions",
    title: "AI answers had to respect permissions",
    body: "LifeHub Education has 1,500+ users in 10+ organizations. I combined vector search with database queries so an answer uses only what your role and organization can see.",
  },
  {
    figure: "pooling",
    title: "Scaling up flooded the database",
    body: "Each new Cloud Run instance opened its own PostgreSQL connections. I put PgBouncer in between, so instances share a small pool.",
  },
];

type ProjectLink = { label: string; href: string };

/** The tool that the benchmark scores. Its score comes from the benchmark data. */
export const leadProject: { name: string; body: string; links: readonly ProjectLink[] } = {
  name: "Supabase Docs MCP",
  body: "The search tool in the benchmark above. A second tool, for signed-in users, reads only their own deploy records. Built with TypeScript, PostgreSQL and pgvector.",
  links: [
    { label: "Read how I tested it", href: article.path },
    { label: "Source code", href: links.searchTool },
    { label: "Full method", href: links.method },
  ],
};

export type Project = { name: string; body: string; link: ProjectLink };

export const projects: readonly Project[] = [
  {
    name: "Kosmos",
    body: "A shop backend I'm using to learn microservices. Four FastAPI services, a database each, and events over Pub/Sub.",
    link: { label: "Source code", href: "https://github.com/anaswaleedtahir/kosmos" },
  },
  {
    name: "Clip Insights",
    body: "A Chrome extension and web app that answers questions about YouTube videos. Built by a team of five. I built the chatbot.",
    link: { label: "Visit site", href: "https://clipinsights.org" },
  },
  {
    name: "Strata",
    body: "A property marketplace in Django, with live messaging between users.",
    link: { label: "Source code", href: "https://github.com/anaswaleedtahir/strata" },
  },
];

/** A calendar month. `month` runs from 1 to 12. */
export type Month = { year: number; month: number };

export type Job = {
  company: string;
  title: string;
  start: Month;
  /** The last month worked. Left out for the current job. */
  end?: Month;
  body: string;
};

/** Newest first. */
export const jobs: readonly Job[] = [
  {
    company: "Joblogic",
    title: "Software Automation Engineer",
    start: { year: 2026, month: 11 },
    body: "I joined the automations and integrations team at a UK field service platform. The stack is FastAPI and Vue.js on Azure, with PostgreSQL and Cosmos DB.",
  },
  {
    company: "Devsinc",
    title: "Full Stack AI Software Engineer",
    start: { year: 2025, month: 4 },
    end: { year: 2026, month: 10 },
    body: `I built AI features and backend services for US and EU clients, from design to deployment. For LifeHub Education I delivered the Django backend and Next.js frontend, and the ${numberWord(solvedProblems.length)} fixes above.`,
  },
  {
    company: "Techtics.AI",
    title: "Software Engineer Intern",
    start: { year: 2025, month: 2 },
    end: { year: 2025, month: 4 },
    body: "I built an internal tool that compared Whisper, Gemini and AssemblyAI on cost and accuracy. It was used to choose the production model.",
  },
];

export const education =
  "BS in Data Science, University of the Punjab, 2021 to 2025. ICPC regional finalist, 2025.";
