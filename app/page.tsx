import type { Metadata } from "next";
import Link from "next/link";
import type { ComponentType } from "react";
import {
  costPerQuestion,
  improvedCount,
  notCoveredCount,
  passedInRun,
  questions,
  runDate,
  trialsPerQuestion,
  trialsPerRun,
} from "./benchmark/benchmark";
import { Scoreboard } from "./benchmark/scoreboard";
import {
  education,
  emailAddress,
  jobs,
  leadProject,
  links,
  projects,
  solvedProblems,
  type SolvedProblem,
} from "./content";
import { LoginFigure } from "./figures/login-figure";
import { PermissionsFigure } from "./figures/permissions-figure";
import { PoolingFigure } from "./figures/pooling-figure";
import { identity, identityDescription, identityTitle, siteUrl } from "./identity/identity";
import { numberWord } from "./number-word";
import { ScrollReveal } from "./scroll-reveal";
import { periodLabel, Timeline } from "./timeline";
import { article } from "./writing/does-my-search-tool-help/article";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const figures: Record<SolvedProblem["figure"], ComponentType> = {
  login: LoginFigure,
  permissions: PermissionsFigure,
  pooling: PoolingFigure,
};

const capitalize = (word: string) => word[0].toUpperCase() + word.slice(1);

const [currentJob] = jobs;

/** The same facts as the page, for search engines and agents. */
const profile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: siteUrl,
  name: identityTitle,
  mainEntity: {
    "@type": "Person",
    name: identity.name,
    description: identityDescription,
    url: siteUrl,
    email: emailAddress,
    jobTitle: currentJob.title,
    worksFor: { "@type": "Organization", name: currentJob.company },
    hasOccupation: { "@type": "Occupation", name: identity.role },
    homeLocation: { "@type": "Place", name: identity.location },
    sameAs: [links.github, links.linkedin],
  },
};

export default function Home() {
  return (
    <>
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profile).replace(/</g, "\\u003c") }}
        type="application/ld+json"
      />
      <div className="shell">
        <Introduction />
        <Work />
        <Projects />
        <Experience />
      </div>
      <ScrollReveal />
    </>
  );
}

function Introduction() {
  return (
    <div className="grid gap-x-12 gap-y-7 pt-[clamp(18px,3.4vw,44px)] lg:grid-cols-[7fr_4fr] lg:items-end">
      <div>
        <h1 className="intro-lead text-display">
          {identity.name}
          <span className="mt-1.5 block font-body text-item/[1.35] font-medium text-muted">
            {identity.role}
          </span>
        </h1>
        <p className="intro-support mt-5 max-w-[51ch] text-lead">
          I build APIs and AI search tools with Python, TypeScript and PostgreSQL. At LifeHub
          Education, I built a search system that only uses records each person can access.
        </p>
      </div>
      <div className="intro-aside grid gap-y-3 lg:justify-items-end lg:text-right">
        <p className="text-balance">
          {currentJob.title} at {currentJob.company}
          <span className="block text-muted">{identity.location}</span>
        </p>
        <div className="flex flex-wrap gap-x-5 text-lead font-medium lg:justify-end">
          <IntroductionLink href={links.resume}>Résumé</IntroductionLink>
          <IntroductionLink href={links.email}>Email</IntroductionLink>
          <IntroductionLink href={links.github}>GitHub</IntroductionLink>
        </div>
      </div>
    </div>
  );
}

function IntroductionLink({ href, children }: { href: string; children: string }) {
  return (
    <a className="inline-flex min-h-11 items-center text-link" href={href}>
      {children}
    </a>
  );
}

function Benchmark() {
  return (
    <section aria-labelledby="result" className="pt-[clamp(18px,2vw,26px)] pb-[clamp(28px,4vw,48px)]">
      <div
        className="grid gap-x-12 gap-y-3 pb-[clamp(18px,2vw,26px)] lg:grid-cols-[7fr_5fr]"
        data-reveal="text"
      >
        <h4
          className="font-head text-question font-medium tracking-[-0.012em] text-balance text-heading"
          id="result"
        >
          My search tool raised Claude&apos;s score from {passedInRun("alone")} to{" "}
          {passedInRun("withTool")} out of&nbsp;{trialsPerRun}. It also doubled the cost.
        </h4>
        <div className="text-note">
          <p className="max-w-[56ch] text-muted">
            I asked the same {questions.length} questions about the Supabase Edge Functions docs{" "}
            {numberWord(trialsPerQuestion)} times each, with and without the tool. Pick a column to
            compare.
          </p>
          <Link className="inline-flex min-h-11 items-center text-link" href={article.path}>
            Read how I tested it
          </Link>
        </div>
      </div>
      <Scoreboard />
      <div data-reveal="text">
        <p className="mt-[22px] max-w-[78ch] text-note text-muted">
          The gain comes from {improvedCount} of the {questions.length} questions. The cost per
          question went from {costPerQuestion.alone} to {costPerQuestion.withTool}. Search has changed
          since this run on {runDate}.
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
      <div data-reveal="text">
        <h2 className="text-section">Selected work</h2>
        <p className="mt-2.5 text-lead text-muted">
          {capitalize(numberWord(solvedProblems.length))} problems I solved for LifeHub Education at
          Devsinc.
        </p>
      </div>
      <div>
        {solvedProblems.map(({ figure, title, body }) => {
          const Figure = figures[figure];

          return (
            <div
              className="group grid gap-x-14 gap-y-[18px] border-b border-line py-[clamp(26px,3.4vw,44px)] last:border-b-0 md:grid-cols-[5fr_6fr] md:items-center md:even:grid-cols-[6fr_5fr]"
              key={figure}
            >
              <div className="md:group-even:order-2" data-reveal="text">
                <h3 className="text-item">{title}</h3>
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
    <section className="pt-section" id="projects">
      <div data-reveal="text">
        <h2 className="text-section">Projects</h2>
      </div>
      <LeadProject />
      <ul>
        {projects.map(({ name, body, link }) => (
          <li
            className="grid gap-x-10 gap-y-1 border-t border-line py-[18px] md:grid-cols-[200px_1fr_auto] md:items-baseline"
            data-reveal="text"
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

function LeadProject() {
  return (
    <div className="mt-[22px] border-t border-line pt-[clamp(26px,3.4vw,44px)]">
      <div data-reveal="text">
        <h3 className="text-item">{leadProject.name}</h3>
        <p className="mt-2.5 max-w-[56ch] text-lead">{leadProject.body}</p>
        <div className="mt-2 flex flex-wrap gap-x-7">
          {leadProject.links.map(({ label, href }) => (
            <a className="inline-flex min-h-11 items-center text-link" href={href} key={label}>
              {label}
            </a>
          ))}
        </div>
      </div>
      <Benchmark />
    </div>
  );
}

function Experience() {
  return (
    <section className="pt-section" id="experience">
      <div data-reveal="text">
        <h2 className="text-section">Experience</h2>
      </div>
      <Timeline />
      <ol className="mt-3.5">
        {jobs.map((job) => (
          <li
            className="grid gap-x-10 gap-y-1 border-t border-line py-[18px] md:grid-cols-[200px_1fr] md:items-baseline lg:grid-cols-[200px_250px_1fr]"
            data-reveal="text"
            key={job.company}
          >
            <h3 className="text-item">{job.company}</h3>
            <p>
              {job.title}
              <span className="block text-muted">{periodLabel(job)}</span>
            </p>
            <p className="max-w-[70ch] text-muted md:max-lg:col-start-2">{job.body}</p>
          </li>
        ))}
      </ol>
      <div
        className="flex flex-wrap items-baseline justify-between gap-x-10 border-t border-line pt-2"
        data-reveal="text"
      >
        <p className="py-2 text-muted">{education}</p>
        <a className="inline-flex min-h-11 items-center text-link" href={links.resume}>
          Download my résumé (PDF)
        </a>
      </div>
    </section>
  );
}
