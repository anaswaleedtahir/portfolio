"use client";

import { useEffect, useState } from "react";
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

type Setup = { instances: number; pooled: boolean };

/** The part between the two PgBouncer edges is hidden behind its box. */
function requestRoute({ instances, pooled }: Setup, turn: number) {
  const instance = turn % instances;
  const slot = slots[instance];
  if (!pooled) return toDatabase(slot, slot.databaseYs[0]);
  return `${toPool(slot)}L250 ${pooledConnections[instance % pooledConnections.length]}H322`;
}

const connectionCount = ({ instances, pooled }: Setup) =>
  pooled ? pooledConnections.length : instances * connectionsPerInstance;

const instanceLabel = ({ instances }: Setup) =>
  `${instances} ${instances === 1 ? "instance" : "instances"}`;

function describe(setup: Setup) {
  const opener = setup.pooled ? "PgBouncer keeps" : "Without PgBouncer they open";
  return `Cloud Run instances: ${setup.instances}. ${opener} ${connectionCount(setup)} connections to PostgreSQL.`;
}

const layer = (shown: boolean) =>
  `motion-safe:transition-opacity motion-safe:duration-250 ${shown ? "" : "opacity-0"}`;

/** Longer than the dash travels. With reduced motion the route stays lit for this long instead. */
const requestShownMs = 900;

export function PoolingFigure() {
  const [setup, setSetup] = useState<Setup>({ instances: 4, pooled: true });
  const [request, setRequest] = useState({ turn: 0, travelling: false });
  const { instances, pooled } = setup;

  useEffect(() => {
    if (!request.travelling) return;
    const timer = setTimeout(
      () => setRequest((current) => ({ ...current, travelling: false })),
      requestShownMs,
    );
    return () => clearTimeout(timer);
  }, [request]);

  function change(next: (current: Setup) => Setup) {
    setSetup(next);
    setRequest((current) => ({ ...current, travelling: false }));
  }

  const resize = (by: 1 | -1) =>
    change((current) => ({
      ...current,
      instances: Math.min(maxInstances, Math.max(1, current.instances + by)),
    }));

  return (
    <>
      {/* The drawing shrinks with the screen, so its text is larger below lg to stay readable. */}
      <svg
        aria-label={describe(setup)}
        className="block h-auto w-full fill-none text-[22px] lg:text-[18px]"
        role="img"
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
        {request.travelling ? (
          <path
            className="stroke-ink motion-safe:animate-request motion-safe:[stroke-dasharray:7_107]"
            d={requestRoute(setup, request.turn)}
            key={request.turn}
            pathLength="100"
            strokeWidth="4"
          />
        ) : null}
        <g className={layer(pooled)}>
          <path className="fill-gain" d="M132 56h102a16 16 0 0 1 16 16v62H132z" />
          <text className="fill-ground" textAnchor="middle" x="191" y="101">
            PgBouncer
          </text>
        </g>
        <path
          className={`fill-ground ${pooled ? "stroke-mark" : "stroke-ink"}`}
          d="M322 56h120a16 16 0 0 1 16 16v62H322z"
          strokeWidth="3"
        />
        <text className="fill-ink" textAnchor="middle" x="390" y="101">
          PostgreSQL
        </text>
      </svg>
      <div className="mt-4 flex flex-wrap items-center gap-2.5">
        <div aria-label="Instances" className="flex items-center gap-2.5" role="group">
          <Button className="w-11" onClick={() => resize(-1)} quiet unavailable={instances === 1}>
            <span className="sr-only">Remove an instance</span>
            <span aria-hidden="true">−</span>
          </Button>
          <span aria-hidden="true">Instances</span>
          <Button
            className="w-11"
            onClick={() => resize(1)}
            quiet
            unavailable={instances === maxInstances}
          >
            <span className="sr-only">Add an instance</span>
            <span aria-hidden="true">+</span>
          </Button>
        </div>
        <Button
          onClick={() => change((current) => ({ ...current, pooled: !current.pooled }))}
          pressed={pooled}
          quiet
        >
          PgBouncer
        </Button>
        <Button
          onClick={() => setRequest(({ turn }) => ({ turn: turn + 1, travelling: true }))}
          quiet
        >
          Send a request
        </Button>
      </div>
      <p className="mt-3 tabular-nums" role="status">
        {instanceLabel(setup)}, {connectionCount(setup)} connections to PostgreSQL
      </p>
      <p className="text-muted">The counts are illustrative.</p>
      <p className="sr-only" role="status">
        {request.travelling
          ? `Request ${request.turn} went ${pooled ? "through PgBouncer" : "straight"} to PostgreSQL.`
          : null}
      </p>
    </>
  );
}
