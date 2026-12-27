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
import { Logo } from "./identity/logo";
import { numberWord } from "./number-word";
import { Timeline } from "./timeline";

const figures: Record<SolvedProblem["figure"], ComponentType> = {
  login: LoginFigure,
  permissions: PermissionsFigure,
  pooling: PoolingFigure,
};

const capitalize = (word: string) => word[0].toUpperCase() + word.slice(1);

export default function Home() {
  return (
    <>
      <a
        className="sr-only focus:not-sr-only focus:absolute focus:z-30 focus:m-2 focus:bg-ink focus:px-4 focus:py-2.5 focus:text-ground"
        href="#main"
      >
        Skip to main content
      </a>
      <Header />
      <main className="outline-none" id="main" tabIndex={-1}>
        <Benchmark />
        <div className="shell">
          <Work />
          <Projects />
          <Experience />
        </div>
      </main>
      <Footer />
    </>
  );
}

function Header() {
  return (
    <header className="shell flex items-center gap-3 py-5">
      <Logo size={32} />
      <p className="font-semibold max-xs:sr-only">{identity.name}</p>
      <nav aria-label="Page sections" className="ml-auto flex gap-[clamp(14px,2.4vw,28px)]">
        <NavLink href="#work">Work</NavLink>
        <NavLink href="#experience">Experience</NavLink>
        <NavLink href="#contact">Contact</NavLink>
      </nav>
    </header>
  );
}

function NavLink({ href, children }: { href: string; children: string }) {
  return (
    <a
      className="flex min-h-11 items-center decoration-1 underline-offset-4 hover:underline"
      href={href}
    >
      {children}
    </a>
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
            and without a search tool I built.
          </p>
        </div>
        <Scoreboard />
        <p className="mt-[22px] max-w-[78ch] text-note text-muted">
          The gain comes from {improvedCount} of the {questions.length} questions. Cost per question
          doubled, from {costPerQuestion.alone} to {costPerQuestion.withTool}, and search has changed
          since this run on {runDate}.{" "}
          <a className="text-link" href={links.method}>
            Read the full method
          </a>
        </p>
        <details className="mt-3.5 max-w-[78ch]">
          <summary className="min-h-11 cursor-pointer py-[9px] font-medium">
            How I scored the answers
          </summary>
          <p>
            An AI judge checked each answer against facts from the docs, and every required fact had
            to be there. {capitalize(numberWord(notCoveredCount))} questions have no answer in the
            docs. For those, Claude had to say so and make nothing up. I also read 30 trials by hand,
            and the judge agreed with me.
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
    </section>
  );
}

function Footer() {
  return (
    <footer className="mt-section border-t border-line" id="contact">
      <div className="shell grid gap-[18px] py-[clamp(34px,5vw,60px)] md:grid-cols-[1fr_auto] md:items-end">
        <h2 className="text-closing">Have a system that needs checking?</h2>
        <div className="flex flex-wrap gap-x-7 gap-y-2 text-lead">
          <FooterLink href={links.email}>Email me</FooterLink>
          <FooterLink href={links.linkedin}>LinkedIn</FooterLink>
          <FooterLink href={links.github}>GitHub</FooterLink>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ href, children }: { href: string; children: string }) {
  return (
    <a className="inline-flex min-h-11 items-center text-link" href={href}>
      {children}
    </a>
  );
}
