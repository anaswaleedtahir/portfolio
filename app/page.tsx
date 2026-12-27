import type { Metadata } from "next";
import Link from "next/link";
import type { ComponentType } from "react";
import {
  costPerQuestion,
  improvedCount,
  notCoveredCount,
  questions,
  runDate,
  trialsPerQuestion,
} from "./benchmark/benchmark";
import { Scoreboard } from "./benchmark/scoreboard";
import { education, jobs, links, projects, solvedProblems, type SolvedProblem } from "./content";
import { LoginFigure } from "./figures/login-figure";
import { PermissionsFigure } from "./figures/permissions-figure";
import { PoolingFigure } from "./figures/pooling-figure";
import { identity } from "./identity/identity";
import { numberWord } from "./number-word";
import { Timeline } from "./timeline";
import { article } from "./writing/does-my-search-tool-help/article";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const figures: Record<SolvedProblem["figure"], ComponentType> = {
  login: LoginFigure,
  permissions: PermissionsFigure,
  pooling: PoolingFigure,
};

const capitalize = (word: string) => word[0].toUpperCase() + word.slice(1);

export default function Home() {
  return (
    <>
      <Benchmark />
      <div className="shell">
        <Work />
        <Projects />
        <Experience />
      </div>
    </>
  );
}

function Benchmark() {
  return (
    <section
      aria-label="Benchmark"
      className="border-b border-line pb-[clamp(28px,4vw,48px)]"
    >
      <div className="shell">
        <div className="grid gap-x-12 gap-y-3.5 pt-[clamp(18px,3.4vw,44px)] pb-[clamp(26px,4vw,46px)] lg:grid-cols-[7fr_5fr] lg:items-end">
          <h1 className="text-display">{identity.headline}</h1>
          <p className="max-w-[44ch] text-lead">
            I&apos;m {identity.name}, an {identity.role}. I work mostly in Python, TypeScript
            and PostgreSQL, and I&apos;m now at {jobs[0].company}. Below is one of my checks: the
            same {questions.length} questions, asked {numberWord(trialsPerQuestion)} times each, with
            and without my search tool for the Supabase Edge Functions docs.
          </p>
        </div>
        <Scoreboard />
        <p className="mt-[22px] max-w-[78ch] text-note text-muted">
          The gain comes from {improvedCount} of the {questions.length} questions. Cost per question
          doubled, from {costPerQuestion.alone} to {costPerQuestion.withTool}, and search has changed
          since this run on {runDate}.{" "}
          <Link className="text-link" href={article.path}>
            Read how I tested it
          </Link>
        </p>
        <details className="mt-3.5 max-w-[78ch]">
          <summary className="min-h-11 cursor-pointer py-[9px] font-medium">
            How I scored the answers
          </summary>
          <p>
            An AI judge checked each answer against facts from the docs, and every required fact had
            to be there. {capitalize(numberWord(notCoveredCount))} questions have no answer in the
            docs. For those, Claude had to say so and make nothing up. The judge&apos;s verdicts match a
            hand reading of 30 trials, which also shaped the grading rules.
          </p>
        </details>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section className="pt-section" id="work">
      <h2 className="text-section">Problems I solved at Devsinc</h2>
      <div>
        {solvedProblems.map(({ figure, title, body }) => {
          const Figure = figures[figure];

          return (
            <div
              className="group grid gap-x-14 gap-y-[18px] border-b border-line py-[clamp(26px,3.4vw,44px)] md:grid-cols-[5fr_6fr] md:items-center md:even:grid-cols-[6fr_5fr]"
              key={figure}
            >
              <div className="md:group-even:order-2">
                <h3 className="text-subject">{title}</h3>
                <p className="mt-2.5 max-w-[50ch] text-muted">{body}</p>
              </div>
              <div className="text-note">
                <Figure />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="pt-section">
      <h2 className="text-section">Projects</h2>
      <ul className="mt-[22px]">
        {projects.map(({ name, body, link }) => (
          <li
            className="grid gap-x-10 gap-y-1 border-t border-line py-[18px] md:grid-cols-[200px_1fr_auto] md:items-baseline"
            key={name}
          >
            <h3 className="text-item">{name}</h3>
            <p className="max-w-[62ch] text-muted">{body}</p>
            <a className="-my-2.5 justify-self-start py-2.5 text-link" href={link.href}>
              {link.label}
              <span className="sr-only"> for {name}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Experience() {
  return (
    <section className="pt-section" id="experience">
      <h2 className="text-section">Experience</h2>
      <Timeline />
      <p className="mt-7 text-muted">{education}</p>
      <a className="mt-2 inline-flex min-h-11 items-center text-link" href={links.resume}>
        Download my résumé (PDF)
      </a>
    </section>
  );
}
