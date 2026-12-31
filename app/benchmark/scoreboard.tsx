"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { Button } from "../button";
import {
  changedIndexes,
  describeQuestion,
  exampleIndex,
  improvedIndexes,
  kinds,
  passedInRun,
  questions,
  runNames,
  trialMarks,
  trialsPerRun,
  type Question,
  type RunId,
  type TrialMark,
} from "./benchmark";
import { RunResult } from "./run-result";

const markStyles: Record<TrialMark, string> = {
  passed: "bg-mark",
  failed: "mark-failed",
  fixed: "bg-gain",
};

const legend: { mark: TrialMark; label: string }[] = [
  { mark: "passed", label: "Passed" },
  { mark: "failed", label: "Failed" },
  { mark: "fixed", label: "Passed only with my tool" },
];

/** One column per kind of question, as wide as the number of questions it holds. */
const kindColumns = {
  "--kinds": kinds.map(({ count }) => `${count}fr`).join(" "),
} as CSSProperties;

type Board = {
  selected: number;
  /** Dims the questions that did not change, and steps over them. */
  changedOnly: boolean;
  /**
   * Focusing a cell already reads out its result, so only the buttons outside the
   * board, which keep focus where it is, need the live region.
   */
  announced: boolean;
};

const allIndexes = questions.map((_, index) => index);
const isChanged = (index: number) => changedIndexes.includes(index);

/** The questions that Previous, Next and the keys move through. Always holds the selected one. */
const steppableIndexes = ({ changedOnly }: Board) => (changedOnly ? changedIndexes : allIndexes);

function neighbour(board: Board, by: 1 | -1) {
  const steppable = steppableIndexes(board);
  const position = steppable.indexOf(board.selected) + by;
  return steppable[(position + steppable.length) % steppable.length];
}

/** Picking a dimmed question shows the whole board again. */
const pick = (board: Board, index: number): Board => ({
  selected: index,
  changedOnly: board.changedOnly && isChanged(index),
  announced: false,
});

function toggleChangedOnly({ selected, changedOnly }: Board): Board {
  const next = changedOnly || isChanged(selected) ? selected : changedIndexes[0];
  return { selected: next, changedOnly: !changedOnly, announced: next !== selected };
}

function targetOfKey(key: string, board: Board) {
  switch (key) {
    case "ArrowLeft":
    case "ArrowUp":
      return neighbour(board, -1);
    case "ArrowRight":
    case "ArrowDown":
      return neighbour(board, 1);
    case "Home":
      return steppableIndexes(board)[0];
    case "End":
      return steppableIndexes(board).at(-1);
  }
}

export function Scoreboard() {
  const [board, setBoard] = useState<Board>({
    selected: exampleIndex,
    changedOnly: false,
    announced: false,
  });
  const bank = useRef<HTMLDivElement>(null);
  const { selected, changedOnly, announced } = board;
  const question = questions[selected];
  const steppable = steppableIndexes(board);

  function step(by: 1 | -1) {
    setBoard((current) => ({ ...current, selected: neighbour(current, by), announced: true }));
  }

  function onBankKeyDown(event: KeyboardEvent) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const target = targetOfKey(event.key, board);
    if (target === undefined) return;
    event.preventDefault();
    setBoard(pick(board, target));
    bank.current?.querySelectorAll("button")[target].focus();
  }

  return (
    <>
      <div className="relative grid gap-[18px] sm:pt-[30px] [--trial:14px] sm:[--trial:clamp(13px,1.9vw,22px)]">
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
          className="grid grid-cols-12 gap-y-7 sm:grid-cols-(--kinds) sm:gap-x-1.5"
          data-reveal="figure"
          onKeyDown={onBankKeyDown}
          ref={bank}
          role="group"
          style={kindColumns}
        >
          {kinds.map(({ id }) => (
            <div className="contents sm:grid sm:auto-cols-fr sm:grid-flow-col" key={id}>
              {questions.map((item, index) =>
                item.kind === id ? (
                  <QuestionButton
                    dimmed={changedOnly && !isChanged(index)}
                    index={index}
                    key={item.id}
                    onSelect={() => setBoard((current) => pick(current, index))}
                    question={item}
                    selected={index === selected}
                  />
                ) : null,
              )}
            </div>
          ))}
        </div>
        <div
          className="hidden grid-cols-(--kinds) gap-x-1.5 text-label text-muted sm:grid"
          style={kindColumns}
        >
          {kinds.map(({ id, name }) => (
            <span key={id}>{name}</span>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-3.5">
          <ul className="flex flex-wrap gap-x-[22px] gap-y-1.5 text-label text-muted">
            {legend.map(({ mark, label }) => (
              <li className="flex items-center gap-2" key={mark}>
                <span className={`h-3 w-[18px] ${markStyles[mark]}`} />
                {label}
              </li>
            ))}
          </ul>
          <Button onClick={() => setBoard(toggleChangedOnly)} pressed={changedOnly}>
            Show the {changedIndexes.length} that changed
          </Button>
        </div>
      </div>

      <div className="mt-6 grid gap-x-10 gap-y-4 border-t border-line pt-5 lg:min-h-[190px] lg:grid-cols-2">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <Button onClick={() => step(-1)}>Previous</Button>
            <Button onClick={() => step(1)}>Next question</Button>
            <span className="whitespace-nowrap text-muted tabular-nums">
              {steppable.indexOf(selected) + 1} of {steppable.length}
            </span>
          </div>
          <p className="mt-4 min-h-[5lh] max-w-[40ch] font-head text-question font-medium wrap-break-word">
            {question.text}
          </p>
        </div>
        <dl className="grid content-start gap-2.5">
          <RunResult question={question} run="alone" />
          <RunResult question={question} run="withTool" />
        </dl>
        <p className="sr-only" role="status">
          {announced ? describeQuestion(selected) : null}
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
  dimmed: boolean;
  onSelect: () => void;
};

function QuestionButton({ question, index, selected, dimmed, onSelect }: QuestionButtonProps) {
  return (
    <button
      aria-label={describeQuestion(index)}
      aria-pressed={selected}
      className={`group relative grid gap-2.5 rounded-focus px-0.5 py-[5px] focus-visible:z-10 motion-safe:transition-opacity motion-safe:duration-(--duration-quick) motion-safe:ease-(--motion-ease) max-sm:hover:inset-ring-2 max-sm:hover:inset-ring-muted max-sm:aria-pressed:bg-surface max-sm:aria-pressed:inset-ring-2 max-sm:aria-pressed:inset-ring-ink sm:gap-[54px] sm:py-1.5 sm:focus-visible:outline-none ${
        dimmed ? "opacity-20 hover:opacity-60" : ""
      }`}
      onClick={onSelect}
      tabIndex={selected ? 0 : -1}
      type="button"
    >
      <Trials index={index} marks={trialMarks(question, "alone")} />
      <Trials index={index} marks={trialMarks(question, "withTool")} />
    </button>
  );
}

/** The ordinary results sweep in from the left. The fixed ones land last, one by one. */
const sweepDelay = (index: number) => index * 8;
const fixDelay = (index: number) => 350 + improvedIndexes.indexOf(index) * 80;

/** Three stacked trials of one question in one run. */
function Trials({ marks, index }: { marks: TrialMark[]; index: number }) {
  const landsLast = marks.includes("fixed");

  return (
    <span
      className={`grid gap-[3px] rounded-focus sm:group-hover:outline-2 sm:group-hover:outline-offset-1 sm:group-hover:outline-muted sm:group-aria-pressed:outline-2 sm:group-aria-pressed:outline-offset-1 sm:group-aria-pressed:outline-ink sm:group-focus-visible:outline-4 ${
        landsLast ? "" : "draw-land"
      }`}
      style={landsLast ? undefined : { animationDelay: `${sweepDelay(index)}ms` }}
    >
      {marks.map((mark, trial) => (
        <span
          className={`h-(--trial) ${markStyles[mark]} ${
            mark === "failed" ? "" : "first:rounded-tr-cell last:rounded-bl-cell"
          } ${landsLast ? "draw-fix" : ""}`}
          key={trial}
          style={landsLast ? { animationDelay: `${fixDelay(index)}ms` } : undefined}
        />
      ))}
    </span>
  );
}
