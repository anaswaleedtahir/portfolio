import { loginLatencyDrop } from "../content";
import { Legend } from "./legend";

const shortest = 100 - loginLatencyDrop.max;
const longest = 100 - loginLatencyDrop.min;

export function LoginFigure() {
  return (
    <>
      <div
        aria-label={`Login time after the change is ${shortest} to ${longest} percent of the time before.`}
        className="grid grid-cols-[62px_1fr] items-center gap-3"
        role="img"
      >
        <span>Before</span>
        <div className="h-[38px] rounded-tr-bar bg-mark" />
        <span>After</span>
        <div className="flex h-[38px]">
          <div className="bg-gain" style={{ width: `${shortest}%` }} />
          <div
            className="rounded-tr-bar bg-gain-range"
            style={{ width: `${longest - shortest}%` }}
          />
        </div>
      </div>
      <Legend
        items={[
          { swatch: "bg-gain", label: "Login time now" },
          { swatch: "bg-gain-range", label: `Range: ${shortest} to ${longest}% of before` },
        ]}
      />
    </>
  );
}
