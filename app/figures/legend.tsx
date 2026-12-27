type LegendProps = {
  items: readonly { swatch: string; label: string }[];
};

/** Names the shades of a figure. `swatch` holds the classes the figure uses. */
export function Legend({ items }: LegendProps) {
  return (
    <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5">
      {items.map(({ swatch, label }) => (
        <li className="flex items-center gap-2" key={label}>
          <span className={`size-3.5 ${swatch}`} />
          {label}
        </li>
      ))}
    </ul>
  );
}
