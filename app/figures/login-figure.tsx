import { loginLatencyDrop } from "../content";

const shortest = 100 - loginLatencyDrop.max;
const longest = 100 - loginLatencyDrop.min;

export function LoginFigure() {
  return (
    <div
      aria-label={`Login time after the change is ${shortest} to ${longest} percent of the time before.`}
      className="grid gap-3.5"
      role="img"
    >
      <div>
        <BarLabel name="Before" value="100%" />
        <div className="h-[38px] rounded-tr-bar bg-mark" />
      </div>
      <div style={{ width: `${longest}%` }}>
        <BarLabel name="After" value={`${shortest} to ${longest}% of before`} />
        <div className="flex h-[38px]">
          <div className="bg-gain" style={{ width: `${(shortest / longest) * 100}%` }} />
          <div className="flex-1 rounded-tr-bar bg-gain-range" />
        </div>
      </div>
    </div>
  );
}

/** Sits on its bar, so the value ends where the bar ends. */
function BarLabel({ name, value }: { name: string; value: string }) {
  return (
    <p className="mb-1 flex justify-between gap-2 whitespace-nowrap">
      <span>{name}</span>
      <span className="tabular-nums">{value}</span>
    </p>
  );
}
