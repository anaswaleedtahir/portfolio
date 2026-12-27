"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Button } from "../button";

const maxInstances = 8;
const connectionsPerInstance = 5;
const pooledConnections = [80, 95, 110];

/** Where each instance sits, and where its lines arrive. */
const slots = Array.from({ length: maxInstances }, (_, index) => ({
  y: 12 + index * 22,
  poolY: 74 + index * 5.5,
  databaseYs: Array.from(
    { length: connectionsPerInstance },
    (_, connection) => 59 + index * 9.4 + connection * 1.6,
  ),
}));
type Slot = (typeof slots)[number];

const toPool = ({ y, poolY }: Slot) => `M26 ${y}H78Q98 ${y} 108 ${poolY}H132`;
const toDatabase = ({ y }: Slot, databaseY: number) =>
  `M26 ${y}H78C160 ${y} 210 ${databaseY} 322 ${databaseY}`;

/** Instances running at each step of the loop. It opens at the peak, the clearest still picture. */
const loop = [8, 8, 8, 6, 4, 2, 1, 2, 3, 4, 5, 6, 7];
const peak = 0;
/** A request takes 1100ms, and the last of eight leaves 350ms after the first. */
const stepMs = 1500;
const requestGapMs = 50;

/** The part between the two PgBouncer edges is hidden behind its box. */
function requestRoute(index: number, pooled: boolean) {
  const slot = slots[index];
  if (!pooled) return toDatabase(slot, slot.databaseYs[0]);
  return `${toPool(slot)}L250 ${pooledConnections[index % pooledConnections.length]}H322`;
}

const connectionCount = (instances: number, pooled: boolean) =>
  pooled ? pooledConnections.length : instances * connectionsPerInstance;

const instanceLabel = (instances: number) =>
  `${instances} ${instances === 1 ? "instance" : "instances"}`;

const describe = (pooled: boolean) =>
  pooled
    ? `With PgBouncer, ${maxInstances} Cloud Run instances share ${connectionCount(maxInstances, true)} connections to PostgreSQL.`
    : `Without PgBouncer, ${maxInstances} Cloud Run instances open ${connectionCount(maxInstances, false)} connections to PostgreSQL.`;

const layer = (shown: boolean) =>
  `motion-safe:transition-opacity motion-safe:duration-(--duration-fast) motion-safe:ease-(--motion-ease) ${shown ? "" : "opacity-0"}`;

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const media = window.matchMedia(reducedMotionQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

const getReducedMotion = () => window.matchMedia(reducedMotionQuery).matches;
const getServerReducedMotion = () => false;

/** Instances start and stop in a loop while the drawing is on screen. */
export function PoolingFigure() {
  const [pooled, setPooled] = useState(true);
  const [paused, setPaused] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [step, setStep] = useState(peak);
  const drawing = useRef<HTMLDivElement>(null);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    getServerReducedMotion,
  );
  const playing = onScreen && !paused && !reducedMotion;
  const instances = loop[reducedMotion ? peak : step];

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting));
    if (drawing.current) observer.observe(drawing.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      if (document.hidden) return;
      setStep((current) => (current + 1) % loop.length);
    }, stepMs);
    return () => clearInterval(timer);
  }, [playing, pooled]);

  return (
    <>
      <div className="relative" ref={drawing}>
        {/* The drawing shrinks with the screen, so its text is larger below lg to stay readable. */}
        <svg
          aria-hidden="true"
          className="block h-auto w-full fill-none text-[22px] lg:text-[18px]"
          viewBox="0 -26 460 202"
        >
          <text className="fill-ink" x="0" y="-9">
            Cloud Run
          </text>
          {slots.map((slot, index) => (
            <g key={slot.y}>
              <rect
                className="stroke-line"
                height="13"
                strokeWidth="1"
                width="25"
                x="0.5"
                y={slot.y - 6.5}
              />
              <g className={layer(index < instances)}>
                <rect className="fill-mark" height="14" width="26" y={slot.y - 7} />
                <path
                  className={`stroke-mark ${layer(pooled)}`}
                  d={toPool(slot)}
                  strokeWidth="2"
                />
                <g className={`stroke-ink ${layer(!pooled)}`} strokeOpacity="0.75">
                  {slot.databaseYs.map((databaseY) => (
                    <path d={toDatabase(slot, databaseY)} key={databaseY} />
                  ))}
                </g>
              </g>
            </g>
          ))}
          <g className={layer(pooled)}>
            {pooledConnections.map((y) => (
              <path className="stroke-mark" d={`M250 ${y}h72`} key={y} strokeWidth="3" />
            ))}
          </g>
          {playing ? (
            <g key={`${step}-${pooled}`}>
              {slots.slice(0, instances).map((slot, index) => (
                <path
                  className="animate-request stroke-ink [stroke-dasharray:7_107]"
                  d={requestRoute(index, pooled)}
                  key={slot.y}
                  pathLength="100"
                  strokeWidth="4"
                  style={{ animationDelay: `${index * requestGapMs}ms` }}
                />
              ))}
            </g>
          ) : null}
          <g className={layer(pooled)}>
            <path className="fill-gain" d="M132 56h102a16 16 0 0 1 16 16v62H132z" />
            <text className="fill-ground" textAnchor="middle" x="191" y="101">
              PgBouncer
            </text>
          </g>
          <path
            className={`fill-ground motion-safe:transition-[stroke] motion-safe:duration-(--duration-fast) motion-safe:ease-(--motion-ease) ${pooled ? "stroke-mark" : "stroke-ink"}`}
            d="M322 56h120a16 16 0 0 1 16 16v62H322z"
            strokeWidth="3"
          />
          <text className="fill-ink" textAnchor="middle" x="390" y="101">
            PostgreSQL
          </text>
        </svg>
        <button
          aria-label={paused ? "Play the drawing" : "Pause the drawing"}
          className="absolute inset-0 rounded-focus motion-reduce:hidden"
          onClick={() => setPaused(!paused)}
          type="button"
        />
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2.5">
        <Button className="min-w-36" onClick={() => setPooled(!pooled)} pressed={pooled} quiet>
          PgBouncer <span aria-hidden="true">{pooled ? "on" : "off"}</span>
        </Button>
        <p aria-hidden="true" className="tabular-nums">
          {instanceLabel(instances)}, {connectionCount(instances, pooled)} connections
        </p>
      </div>
      {/* The drawing in words. Read out when the switch changes, unlike the looping count. */}
      <p className="sr-only" role="status">
        {describe(pooled)}
      </p>
      <p className="mt-3 text-muted">
        The counts are illustrative.{" "}
        <span className="motion-reduce:hidden">
          Select the drawing to {paused ? "play" : "pause"} it.
        </span>
      </p>
    </>
  );
}
