import { Legend } from "../../figures/legend";

const measures = [
  { name: "The benchmark questions, word for word", total: 34, front: 22, end: 24 },
  { name: "Searches Claude really sent", total: 252, front: 203, end: 192 },
];

const placements = [
  { id: "front", label: "Description at the front", style: "bg-mark" },
  { id: "end", label: "Description at the end", style: "bg-surface inset-ring-2 inset-ring-ink" },
] as const;

const summary = measures
  .map(
    ({ name, total, front, end }) =>
      `${name}: ${front} of ${total} facts found with the description at the front, ${end} with it at the end.`,
  )
  .join(" ");

/** Bars share one scale, from none of the facts to all of them. */
export function DescriptionFigure() {
  return (
    <figure className="my-3 text-note">
      <div aria-label={summary} className="grid gap-6" role="img">
        {measures.map(({ name, total, ...found }) => (
          <div key={name}>
            <p className="font-medium">{name}</p>
            {placements.map(({ id, style }) => (
              <div className="mt-2 grid grid-cols-[1fr_96px] items-center gap-3" key={id}>
                <div className="border-r border-mark">
                  <div
                    className={`h-[26px] rounded-tr-bar ${style}`}
                    style={{ width: `${(found[id] / total) * 100}%` }}
                  />
                </div>
                <span className="tabular-nums">
                  {found[id]} of {total}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
      <Legend items={placements.map(({ label, style }) => ({ swatch: style, label }))} />
      <figcaption className="mt-3 text-muted">
        Facts found by search. The line on the right marks all of them. Each search Claude sent is
        checked for every fact its question needs, so the 133 searches make 252 checks.
      </figcaption>
    </figure>
  );
}
