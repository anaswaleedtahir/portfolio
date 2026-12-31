import { jobs, type Job, type Month } from "./content";

const monthNames = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const monthIndex = ({ year, month }: Month) => year * 12 + month - 1;
const monthLabel = ({ year, month }: Month) => `${monthNames[month - 1]} ${year}`;

export function periodLabel({ start, end }: Job) {
  if (!end) return `${monthLabel(start)} to now`;
  const from = start.year === end.year ? monthNames[start.month - 1] : monthLabel(start);
  return `${from} to ${monthLabel(end)}`;
}

const sameMonth = (a?: Month, b?: Month) => a && b && monthIndex(a) === monthIndex(b);

/** The track draws at one speed, from the oldest month to now. */
const drawMs = 800;
const drawTime = (percent: number) => `${(percent / 100) * drawMs}ms`;

/**
 * Work history on one track, oldest first. "Now" is the month the site was built.
 * Two jobs that share a month get half of it each.
 */
export function Timeline() {
  const today = new Date();
  const now: Month = { year: today.getUTCFullYear(), month: today.getUTCMonth() + 1 };
  const oldestFirst = jobs.toReversed();
  const first = oldestFirst[0].start;
  const span = monthIndex(now) + 1 - monthIndex(first);
  const percentAt = (month: number) => ((month - monthIndex(first)) / span) * 100;

  const segments = oldestFirst.map(({ company, start, end }, index) => {
    const sharesStart = sameMonth(oldestFirst[index - 1]?.end, start);
    const sharesEnd = sameMonth(end, oldestFirst[index + 1]?.start);
    const left = percentAt(monthIndex(start) + (sharesStart ? 0.5 : 0));
    const right = percentAt(monthIndex(end ?? now) + (sharesEnd ? 0.5 : 1));
    return { company, left, width: right - left, finished: end !== undefined };
  });

  // Leave out a January that would run into the labels at either end.
  const yearStarts = Array.from({ length: now.year - first.year }, (_, index) => ({
    year: first.year + index + 1,
    month: 1,
  }))
    .map((month) => ({ label: monthLabel(month), left: percentAt(monthIndex(month)) }))
    .filter(({ left }) => left > 25 && left < 75);

  return (
    <div aria-hidden="true" className="mt-[22px] text-label text-muted" data-reveal="figure">
      <div className="relative h-3.5 bg-surface lg:mt-[46px]">
        {segments.map(({ company, left, width, finished }) => (
          <div
            className="absolute inset-y-0"
            key={company}
            style={{ left: `${left}%`, width: `${width}%` }}
          >
            <span className="absolute bottom-full pb-1 text-ink max-lg:hidden">{company}</span>
            <div
              className={`draw-time h-full bg-mark ${finished ? "mr-[3px] rounded-tr-cell" : ""}`}
              style={{ animationDelay: drawTime(left), animationDuration: drawTime(width) }}
            />
          </div>
        ))}
      </div>
      <div className="relative mt-1 h-[26px]">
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
