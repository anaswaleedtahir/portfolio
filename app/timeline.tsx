import { jobs, type Job, type Month } from "./content";

const monthNames = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const monthIndex = ({ year, month }: Month) => year * 12 + month - 1;
const monthLabel = ({ year, month }: Month) => `${monthNames[month - 1]} ${year}`;

function periodLabel({ start, end }: Job) {
  if (!end) return `${monthLabel(start)} to now`;
  const from = start.year === end.year ? monthNames[start.month - 1] : monthLabel(start);
  return `${from} to ${monthLabel(end)}`;
}

/** Work history on one shared time axis. "Now" is the month the site was built. */
export function Timeline() {
  const today = new Date();
  const now: Month = { year: today.getUTCFullYear(), month: today.getUTCMonth() + 1 };
  const first = jobs.map(({ start }) => start).reduce((a, b) => (monthIndex(a) < monthIndex(b) ? a : b));
  const span = monthIndex(now) + 1 - monthIndex(first);
  const percentAt = (month: number) => ((month - monthIndex(first)) / span) * 100;

  // Leave out a January that would run into the labels at either end.
  const yearStarts = Array.from({ length: now.year - first.year }, (_, index) => ({
    year: first.year + index + 1,
    month: 1,
  }))
    .map((month) => ({ label: monthLabel(month), left: percentAt(monthIndex(month)) }))
    .filter(({ left }) => left > 25 && left < 75);

  return (
    <div className="mt-[26px] grid gap-[22px]">
      <ol className="grid gap-[22px]">
        {jobs.map((job) => {
          const left = percentAt(monthIndex(job.start));
          const right = percentAt(monthIndex(job.end ?? now) + 1);

          return (
            <li key={job.company}>
              <h3 className="text-item">{job.company}</h3>
              <p className="text-muted">
                {job.title}, {periodLabel(job)}
              </p>
              <p className="mt-0.5 mb-2.5 max-w-[64ch]">{job.body}</p>
              <div aria-hidden="true" className="relative h-[30px] bg-surface">
                <div
                  className={`absolute inset-y-0 bg-mark ${job.end ? "rounded-tr-bar" : ""}`}
                  style={{ left: `${left}%`, width: `${right - left}%` }}
                />
              </div>
            </li>
          );
        })}
      </ol>
      <div aria-hidden="true" className="relative h-[26px] text-label text-muted">
        <span className="absolute left-0">{monthLabel(first)}</span>
        {yearStarts.map(({ label, left }) => (
          <span className="absolute" key={label} style={{ left: `${left}%` }}>
            {label}
          </span>
        ))}
        <span className="absolute right-0">Now</span>
      </div>
    </div>
  );
}
