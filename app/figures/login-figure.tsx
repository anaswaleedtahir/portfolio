import { loginLatencyDrop } from "../content";

const shortest = 100 - loginLatencyDrop.max;
const longest = 100 - loginLatencyDrop.min;

/** Bar length is time, so both bars draw at one speed and the faster login finishes first. */
const drawTime = (percent: number) => ({ animationDuration: `${percent * 10}ms` });

export function LoginFigure() {
  return (
    <div
      aria-label={`Login time after the change is ${shortest} to ${longest} percent of the time before.`}
      className="grid gap-3.5"
      data-reveal="figure"
      role="img"
    >
      <div>
        <BarLabel name="Before" value="100%" />
        <div className="rounded-tr-bar bg-surface">
          <div className="draw-time h-[38px] rounded-tr-bar bg-mark" style={drawTime(100)} />
        </div>
      </div>
      <div style={{ width: `${longest}%` }}>
        <BarLabel name="After" value={`${shortest} to ${longest}% of before`} />
        <div className="rounded-tr-bar bg-surface">
          <div className="draw-time flex h-[38px]" style={drawTime(longest)}>
            <div className="bg-gain" style={{ width: `${(shortest / longest) * 100}%` }} />
            <div className="flex-1 rounded-tr-bar bg-gain-range" />
          </div>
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
