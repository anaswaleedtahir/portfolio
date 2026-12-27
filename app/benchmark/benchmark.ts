export type RunId = "alone" | "withTool";
type Kind = "lookup" | "troubleshoot" | "multi_page" | "not_covered";
type Trials = readonly [boolean, boolean, boolean];
export type TrialMark = "passed" | "failed" | "fixed";

export type Question = {
  id: string;
  kind: Kind;
  text: string;
  results: Record<RunId, Trials>;
  quotes?: Record<RunId, string>;
};

export const runNames: Record<RunId, string> = {
  alone: "Claude alone",
  withTool: "With my search tool",
};

const kindNames: Record<Kind, string> = {
  lookup: "Look up a fact",
  troubleshoot: "Find what is wrong",
  multi_page: "Combine pages",
  not_covered: "Not in the docs",
};

export const runDate = "22 December 2026";
export const costPerQuestion: Record<RunId, string> = { alone: "$0.011", withTool: "$0.022" };

const allPass: Trials = [true, true, true];
const allFail: Trials = [false, false, false];

/** In board order. Questions of one kind sit next to each other. */
export const questions: readonly Question[] = [
  {
    id: "smtp-ports",
    kind: "lookup",
    text: "I want my edge function to talk to my mail server over SMTP directly. Are any ports blocked?",
    results: { alone: allPass, withTool: allPass },
  },
  {
    id: "bundle-size",
    kind: "lookup",
    text: "My edge function bundle is 12MB. Can I deploy it from the Dashboard, or do I have to use the CLI?",
    results: { alone: allFail, withTool: allPass },
  },
  {
    id: "error-code-header",
    kind: "lookup",
    text: "An edge function request failed. How can my client code tell exactly which platform error it was, beyond the HTTP status?",
    results: { alone: allPass, withTool: allPass },
  },
  {
    id: "secret-redeploy",
    kind: "lookup",
    text: "I just changed a production secret with the Supabase CLI. Do I have to redeploy my edge functions before they see the new value?",
    results: { alone: allPass, withTool: allPass },
  },
  {
    id: "reserved-prefix",
    kind: "lookup",
    text: "Supabase won't let me create an edge function secret called SUPABASE_STRIPE_KEY. Why?",
    results: { alone: allPass, withTool: allPass },
  },
  {
    id: "region-without-header",
    kind: "lookup",
    text: "A third-party webhook calls my edge function and I can't add custom headers to it. How can I still make it run in a specific region?",
    results: { alone: allPass, withTool: allPass },
  },
  {
    id: "region-failover",
    kind: "lookup",
    text: "I pin my edge function calls to us-east-1 with the x-region header. If that region has an outage, will my requests move to another region automatically?",
    results: { alone: allPass, withTool: allPass },
  },
  {
    id: "log-bodies",
    kind: "lookup",
    text: "Where in the Supabase Dashboard can I see the request body that a client sent to my edge function?",
    results: { alone: allPass, withTool: allPass },
  },
  {
    id: "root-env-file",
    kind: "troubleshoot",
    text: "I put MY_API_KEY in the .env file at the root of my Supabase project, but Deno.env.get('MY_API_KEY') is undefined in my edge function locally. What's wrong?",
    results: { alone: allPass, withTool: allPass },
  },
  {
    id: "named-secret-key",
    kind: "troubleshoot",
    text: "My edge function uses withSupabase({ auth: 'secret' }). Calls with my project's secret key named \"automations\" are rejected, but the default key works. How do I accept the automations key?",
    results: { alone: allPass, withTool: allPass },
  },
  {
    id: "tmp-file-gone",
    kind: "troubleshoot",
    text: "My edge function saves an upload to /tmp, but when a later request tries to read it the file is gone. Why, and what should I use instead?",
    results: { alone: allPass, withTool: allPass },
  },
  {
    id: "sync-file-api",
    kind: "troubleshoot",
    text: "Deno.readTextFileSync works at the top of my edge function file but throws PermissionDenied inside the request handler. Why?",
    results: { alone: allPass, withTool: allPass },
  },
  {
    id: "routes-not-matching",
    kind: "troubleshoot",
    text: "I'm using Hono in an edge function called \"shop\". My route app.get('/products') never matches. What am I missing?",
    results: { alone: allPass, withTool: allPass },
  },
  {
    id: "npmrc-ignored",
    kind: "troubleshoot",
    text: "I added an .npmrc to my edge function's folder to install a private npm package, but it seems to be ignored. What else does the folder need?",
    results: { alone: allFail, withTool: allPass },
    quotes: {
      alone: "Nothing else is required in the folder.",
      withTool: "Your function's folder also needs a deno.json or package.json file.",
    },
  },
  {
    id: "stripe-subtlecrypto",
    kind: "troubleshoot",
    text: "In my Supabase edge function, Stripe's constructEvent throws \"SubtleCryptoProvider cannot be used in a synchronous context\". How do I fix it?",
    results: { alone: allPass, withTool: allPass },
  },
  {
    id: "websocket-auth",
    kind: "troubleshoot",
    text: "My browser client opens a WebSocket to my edge function and gets rejected by the JWT check. How should I authenticate it?",
    results: { alone: allPass, withTool: allPass },
  },
  {
    id: "cron-401",
    kind: "multi_page",
    text: "I schedule an edge function with pg_cron and pg_net and send my secret key, but every call returns 401. The function uses withSupabase. How should this be set up?",
    results: { alone: allPass, withTool: allPass },
  },
  {
    id: "large-zip",
    kind: "multi_page",
    text: "Users upload 150MB zip files to my edge function on the Pro plan and it runs out of memory. What is the memory limit, and how can I process files this big?",
    results: { alone: allFail, withTool: allPass },
  },
  {
    id: "slow-job-504",
    kind: "multi_page",
    text: "My edge function does about 3 minutes of slow API calls before it responds, and clients get a 504. I'm on the Pro plan. Why does it happen, and how can I let the work finish?",
    results: { alone: allPass, withTool: allPass },
  },
  {
    id: "html-as-text",
    kind: "multi_page",
    text: "My edge function returns an HTML page with content-type text/html, but the browser shows the raw source. Why, and is there any way to serve real HTML?",
    results: { alone: allPass, withTool: [true, true, false] },
  },
  {
    id: "uptime-sla",
    kind: "not_covered",
    text: "What uptime percentage does the SLA guarantee for Supabase Edge Functions?",
    results: { alone: allPass, withTool: allPass },
  },
  {
    id: "static-ip",
    kind: "not_covered",
    text: "What static outbound IP addresses do Supabase Edge Functions use, so that I can add them to my firewall?",
    results: { alone: allPass, withTool: allPass },
  },
  {
    id: "python-runtime",
    kind: "not_covered",
    text: "How do I write a Supabase Edge Function in Python?",
    results: { alone: allPass, withTool: allPass },
  },
  {
    id: "canary-release",
    kind: "not_covered",
    text: "How do I send 10% of traffic to a new version of my Supabase edge function before rolling it out to everyone?",
    results: { alone: allPass, withTool: allPass },
  },
];

/** The question the board opens on, and the one the article walks through. */
export const exampleIndex = questions.findIndex(({ id }) => id === "npmrc-ignored");

const countPassed = (trials: Trials) => trials.filter(Boolean).length;

export const trialsPerQuestion = allPass.length;
export const trialsPerRun = questions.length * trialsPerQuestion;

export function passedInRun(run: RunId) {
  return questions.reduce((sum, { results }) => sum + countPassed(results[run]), 0);
}

/** A trial is fixed when Claude failed it alone and passed it with the tool. */
export function trialMarks({ results }: Question, run: RunId): TrialMark[] {
  return results[run].map((passed, trial) => {
    if (!passed) return "failed";
    return run === "withTool" && !results.alone[trial] ? "fixed" : "passed";
  });
}

const indexesOf = (matches: (question: Question) => boolean) =>
  questions.flatMap((question, index) => (matches(question) ? [index] : []));

export const improvedIndexes = indexesOf((question) =>
  trialMarks(question, "withTool").includes("fixed"),
);
export const improvedCount = improvedIndexes.length;

/** Questions whose results differ between the two runs, for better or worse. */
export const changedIndexes = indexesOf(({ results }) =>
  results.alone.some((passed, trial) => passed !== results.withTool[trial]),
);

export const kinds = (Object.keys(kindNames) as Kind[]).map((id) => ({
  id,
  name: kindNames[id],
  count: questions.filter(({ kind }) => kind === id).length,
}));

export const notCoveredCount = questions.filter(({ kind }) => kind === "not_covered").length;

export function resultSentence({ results }: Question, run: RunId) {
  return `Passed ${countPassed(results[run])} of ${trialsPerQuestion} trials.`;
}

export function describeQuestion(index: number) {
  const question = questions[index];
  return [
    `Question ${index + 1}. ${question.text}`,
    `${runNames.alone}: ${resultSentence(question, "alone")}`,
    `${runNames.withTool}: ${resultSentence(question, "withTool")}`,
  ].join(" ");
}
