import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  costPerQuestion,
  exampleIndex,
  improvedCount,
  notCoveredCount,
  passedInRun,
  questions,
  runDate,
  trialsPerQuestion,
  trialsPerRun,
} from "../../benchmark/benchmark";
import { RunResult } from "../../benchmark/run-result";
import { links } from "../../content";
import { identity, shareImage } from "../../identity/identity";
import { numberWord } from "../../number-word";
import { article } from "./article";
import { DescriptionFigure } from "./description-figure";

const { title, description, path, published } = article;

export const metadata: Metadata = {
  title: `${title} | ${identity.name}`,
  description,
  alternates: { canonical: path },
  openGraph: {
    title,
    description,
    type: "article",
    url: path,
    publishedTime: published,
    authors: identity.name,
    images: shareImage(`${path}/share.png`, title),
  },
  twitter: { card: "summary_large_image", title, description },
};

const example = questions[exampleIndex];
const publishedLabel = new Date(published).toLocaleDateString("en-GB", {
  dateStyle: "long",
  timeZone: "UTC",
});
const passedAlone = passedInRun("alone");
const passedWithTool = passedInRun("withTool");

export default function Article() {
  return (
    <article className="shell">
      <header className="pt-[clamp(18px,3.4vw,44px)] pb-[clamp(26px,4vw,46px)]">
        <h1 className="max-w-[16ch] text-display">{title}</h1>
        <p className="mt-5 text-muted">
          By{" "}
          <Link className="text-link" href="/">
            {identity.name}
          </Link>
          , <time dateTime={published}>{publishedLabel}</time>
        </p>
        <p className="mt-5 max-w-[60ch] text-lead">
          Yes, but only on {numberWord(improvedCount)} of {questions.length} questions, and it doubled
          the average cost per question.
        </p>
        <p className="mt-2.5 max-w-[60ch] text-muted">
          Claude passed {passedAlone} of {trialsPerRun} attempts alone and {passedWithTool} with the
          tool. The cost went from {costPerQuestion.alone} to {costPerQuestion.withTool} a question.
        </p>
      </header>

      <Section title="What I tested">
        <p>
          Supabase Edge Functions is a service that runs small pieces of server code. I built a tool
          that lets an AI model search its documentation. The tool uses MCP, the Model Context
          Protocol, which is a standard way to connect AI models to tools.
        </p>
        <p>
          The benchmark has {questions.length} questions. Some ask for one fact, some describe a
          problem, and some need more than one page. Each answer key is a list of facts with exact
          quotes from the docs, and a script checks that the quotes are really there. The docs do not
          cover {numberWord(notCoveredCount)} of the questions, so for those the right answer is to
          say so.
        </p>
        <p>
          On {runDate}, Claude Sonnet 5.6 answered each question {numberWord(trialsPerQuestion)}{" "}
          times alone and {numberWord(trialsPerQuestion)} times with the tool. I call each attempt a
          trial. Alone, Claude was told to answer from what it knows. With the tool, it was told to
          search the docs first and cite them. It ran at low effort, a setting that makes the model
          think less before it answers. All {2 * trialsPerRun} trials cost $2.32, without the
          grading.
        </p>
        <p>
          A second AI call, the judge, compares each answer with its list of facts. A trial passes
          only when every fact is there. If the docs do not cover the question, the answer has to say
          so and make nothing up.
        </p>
      </Section>

      <Section title="One question, two answers">
        <p>
          Claude failed {numberWord(improvedCount)} questions in every trial alone and passed them in
          every trial with the tool. This is one of them. An .npmrc is a settings file for npm, the
          JavaScript package manager.
        </p>
        <blockquote className="font-head text-question font-medium wrap-break-word">
          {example.text}
        </blockquote>
        <dl className="grid gap-2.5">
          <RunResult question={example} run="alone" />
          <RunResult question={example} run="withTool" />
        </dl>
        <p>
          I shortened both quotes. The docs say the folder must also contain one of those two files,
          or the .npmrc is ignored. Claude alone was confident and wrong.
        </p>
        <p>
          Not every failure was that clear. On a question about processing large zip files, Claude
          alone gave workable advice, but it was not the approach in the docs, so it failed.
        </p>
      </Section>

      <Section title="Who checks the judge?">
        <p>
          My first judge was wrong. It was Claude Haiku with loose grading rules, and it scored Claude
          alone at 81.9% instead of 87.5%. Reading every failure by hand showed the mistakes. It had
          failed two answers that did say the docs had no answer, and two that were nearly identical
          to answers it passed.
        </p>
        <p>
          I moved the judging to Sonnet, a stronger model, and wrote down what counts as stating a
          fact. For questions the docs do not cover, the judge now decides two things separately: does
          the answer say so, and does it make anything up?
        </p>
        <p>
          The new verdicts match a hand reading of 30 trials. Those trials also shaped the rules, so
          they are not an independent test. A second pass over them gave the same verdict on every
          fact. The judge also rejected all 8 answers that were made up on purpose. The judge now
          runs on the same model that wrote the answers.
        </p>
      </Section>

      <Section title="A change that looked better and was worse">
        <p>
          The tool splits each docs page into passages. At the time, it returned the ones closest in
          meaning to the search. Each passage starts with a one-line description of its page. I tried
          moving that line to the end.
        </p>
        <p>
          When I searched with the benchmark questions, word for word, the change found more of the
          facts. But Claude rewords a question before it searches. So I replayed the 133 different
          searches it had sent in two benchmark runs, and there the change found fewer.
        </p>
        <DescriptionFigure />
        <p>
          The full benchmark also dropped, from {passedWithTool} to 70 of {trialsPerRun}. One trial is
          a small difference, but the two misses were on the same question, and the passage that
          answers it had dropped out of the search results. I kept the description at the front.
        </p>
        <p>
          The replayed searches favor the version of search that was live when they were recorded, so
          when the two checks disagree I trust the benchmark. The replay needs no AI model, so it now
          runs on every pull request for free.
        </p>
      </Section>

      <Section title="What the result does not show">
        <ul className="grid list-disc gap-3 pl-5 marker:text-muted">
          <li>
            The size of the gain is a rough estimate. All of it comes from{" "}
            {numberWord(improvedCount)} questions, on one model.
          </li>
          <li>
            I saw no effect on made-up answers in the {numberWord(notCoveredCount)} questions the docs
            do not cover. With and without the tool, Claude said so every time.
          </li>
          <li>
            There was one new miss. Claude alone always passed a question about serving HTML. With
            the tool it failed one trial. It said its searches had not returned the exception for
            custom domains.
          </li>
          <li>
            The numbers are for an older version of search. It matched by meaning only, and now it
            also matches keywords. The new version finds 213 of the 252 facts in the replayed
            searches, up from 203, but I have not run the full benchmark on it.
          </li>
        </ul>
      </Section>

      <Section title="Code and method">
        <p>
          The <TextLink href={links.searchTool}>source code</TextLink> includes the questions, the
          answer keys and the judge. The <TextLink href={links.method}>full method</TextLink> has all
          the results, and more changes that did not work.
        </p>
      </Section>
    </article>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-x-14 gap-y-3.5 border-t border-line py-[clamp(26px,3.4vw,44px)] lg:grid-cols-[4fr_7fr]">
      <h2 className="text-subject">{title}</h2>
      <div className="grid max-w-[66ch] gap-4">{children}</div>
    </section>
  );
}

function TextLink({ href, children }: { href: string; children: string }) {
  return (
    <a className="text-link" href={href}>
      {children}
    </a>
  );
}
