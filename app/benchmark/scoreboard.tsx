"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import {
  describeQuestion,
  kinds,
  passedInRun,
  questions,
  resultSentence,
  runNames,
  trialMarks,
  trialsPerRun,
  type Question,
  type RunId,
  type TrialMark,
} from "./benchmark";

const firstQuestion = questions.findIndex(({ id }) => id === "npmrc-ignored");

const markStyles: Record<TrialMark, string> = {
  passed: "bg-mark",
  failed: "mark-failed",
  fixed: "bg-gain",
};

const legend: { mark: TrialMark; label: string }[] = [
  { mark: "passed", label: "Passed" },
  { mark: "failed", label: "Failed" },
  { mark: "fixed", label: "Fixed by my tool" },
];

const wrap = (index: number) => (index + questions.length) % questions.length;

function targetOfKey(key: string, current: number) {
  switch (key) {
    case "ArrowLeft":
    case "ArrowUp":
      return wrap(current - 1);
    case "ArrowRight":
    case "ArrowDown":
      return wrap(current + 1);
    case "Home":
      return 0;
    case "End":
      return questions.length - 1;
  }
}

export function Scoreboard() {
  const [selected, setSelected] = useState(firstQuestion);
  // Focusing a cell already reads out its result, so only Previous and Next,
  // which keep focus where it is, need the live region.
  const [stepped, setStepped] = useState(false);
  const bank = useRef<HTMLDivElement>(null);
  const question = questions[selected];

  function select(index: number) {
    setSelected(index);
    setStepped(false);
  }

  function step(by: 1 | -1) {
    setSelected((current) => wrap(current + by));
    setStepped(true);
  }

  function onBankKeyDown(event: KeyboardEvent) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const target = targetOfKey(event.key, selected);
    if (target === undefined) return;
    event.preventDefault();
    select(target);
    bank.current?.querySelectorAll("button")[target].focus();
  }

  return (
    <>
      <div className="relative grid gap-[18px] pt-[30px] [--trial:14px] sm:[--trial:clamp(13px,1.9vw,22px)]">
        <div className="grid gap-1 sm:contents">
          <RunTotal className="sm:top-0" phoneName="Top: Claude alone" run="alone" />
          <RunTotal
            className="sm:top-[calc(3*var(--trial)+55px)]"
            phoneName="Bottom: with my tool"
            run="withTool"
          />
        </div>
        <div
          aria-label={`${questions.length} benchmark questions`}
          className="grid grid-cols-12 gap-y-4 sm:grid-cols-24"
          onKeyDown={onBankKeyDown}
          ref={bank}
          role="group"
        >
          {questions.map((item, index) => (
            <QuestionButton
              index={index}
              key={item.id}
              onSelect={() => select(index)}
              question={item}
              selected={index === selected}
            />
          ))}
        </div>
        <div className="hidden grid-cols-24 text-label text-muted sm:grid">
          {kinds.map(({ id, name, count }) => (
            <span className="not-first:pl-2" key={id} style={{ gridColumn: `span ${count}` }}>
              {name}
            </span>
          ))}
        </div>
        <ul className="flex flex-wrap gap-x-[22px] gap-y-1.5 text-label text-muted">
          {legend.map(({ mark, label }) => (
            <li className="flex items-center gap-2" key={mark}>
              <span className={`h-3 w-[18px] ${markStyles[mark]}`} />
              {label}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 grid gap-x-10 gap-y-4 border-t border-line pt-5 lg:min-h-[190px] lg:grid-cols-2">
        <div>
          <h2 className="min-h-[5lh] max-w-[30ch] text-question font-medium wrap-break-word">
            {question.text}
          </h2>
          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <StepButton label="Previous" onClick={() => step(-1)} />
            <StepButton label="Next question" onClick={() => step(1)} />
            <span className="whitespace-nowrap text-muted tabular-nums">
              {selected + 1} of {questions.length}
            </span>
          </div>
        </div>
        <dl className="grid gap-2.5">
          <RunResult question={question} run="alone" />
          <RunResult question={question} run="withTool" />
        </dl>
        <p className="sr-only" role="status">
          {stepped ? describeQuestion(selected) : null}
        </p>
      </div>
    </>
  );
}

type RunTotalProps = { run: RunId; phoneName: string; className: string };

/** Above the board on phones. On wider screens it sits over its own row of cells. */
function RunTotal({ run, phoneName, className }: RunTotalProps) {
  return (
    <p
      className={`pointer-events-none flex items-baseline justify-between gap-3 sm:absolute sm:inset-x-0 sm:z-20 ${className}`}
    >
      <span className="sm:hidden">{phoneName}</span>
      <span className="hidden sm:inline">{runNames[run]}</span>
      <strong className="font-head text-question leading-none font-semibold tabular-nums">
        {passedInRun(run)} of {trialsPerRun}
        <span className="hidden sm:inline"> passed</span>
      </strong>
    </p>
  );
}

type QuestionButtonProps = {
  question: Question;
  index: number;
  selected: boolean;
  onSelect: () => void;
};

function QuestionButton({ question, index, selected, onSelect }: QuestionButtonProps) {
  const startsKind = index > 0 && questions[index - 1].kind !== question.kind;

  return (
    <button
      aria-label={describeQuestion(index)}
      aria-pressed={selected}
      className={`relative grid gap-6 rounded-focus px-0.5 py-[5px] focus-visible:z-10 sm:gap-[54px] sm:py-1.5 ${
        startsKind ? "sm:ml-1.5" : ""
      } ${selected ? "bg-surface inset-ring-2 inset-ring-ink" : ""}`}
      onClick={onSelect}
      tabIndex={selected ? 0 : -1}
      type="button"
    >
      <Trials delay={index} marks={trialMarks(question, "alone")} />
      <Trials delay={index + questions.length} marks={trialMarks(question, "withTool")} />
    </button>
  );
}

/** Three stacked trials. `delay` is the cell's place in the opening sweep. */
function Trials({ marks, delay }: { marks: TrialMark[]; delay: number }) {
  return (
    <span
      className="grid gap-[3px] motion-safe:animate-land"
      style={{ animationDelay: `${delay * 5}ms` }}
    >
      {marks.map((mark, trial) => (
        <span
          className={`h-(--trial) ${markStyles[mark]} ${
            mark === "failed" ? "" : "first:rounded-tr-cell last:rounded-bl-cell"
          }`}
          key={trial}
        />
      ))}
    </span>
  );
}

function StepButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      className="min-h-11 rounded-tr-bar rounded-bl-bar border-[1.5px] border-ink px-4 whitespace-nowrap hover:bg-ink hover:text-ground"
      onClick={onClick}
      type="button"
    >
      {label}
    </button>
  );
}

function RunResult({ question, run }: { question: Question; run: RunId }) {
  const quote = question.quotes?.[run];

  return (
    <div>
      <dt className="text-label text-muted">{runNames[run]}</dt>
      <dd>
        {resultSentence(question, run)}
        {quote ? ` "${quote}"` : null}
      </dd>
    </div>
  );
}
