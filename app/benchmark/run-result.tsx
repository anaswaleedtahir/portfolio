import { resultSentence, runNames, type Question, type RunId } from "./benchmark";

export function RunResult({ question, run }: { question: Question; run: RunId }) {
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
