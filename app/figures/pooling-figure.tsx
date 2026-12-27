const instances = Array.from({ length: 8 }, (_, index) => ({
  y: 12 + index * 22,
  poolY: 74 + index * 5.5,
}));
const pooledConnections = [80, 95, 110];

export function PoolingFigure() {
  return (
    // The drawing shrinks with the screen, so its text is larger below lg to stay readable.
    <svg
      aria-label="Many Cloud Run instances connect to PgBouncer, which keeps a few connections to PostgreSQL."
      className="block h-auto w-full fill-none text-[22px] lg:text-[18px]"
      role="img"
      viewBox="0 0 460 190"
    >
      {instances.map(({ y, poolY }) => (
        <g key={y}>
          <rect className="fill-mark" height="14" width="26" y={y - 7} />
          <path
            className="stroke-mark"
            d={`M26 ${y}H78Q98 ${y} 108 ${poolY}H132`}
            strokeWidth="2"
          />
        </g>
      ))}
      <path className="fill-gain" d="M132 56h102a16 16 0 0 1 16 16v62H132z" />
      <text className="fill-ground" textAnchor="middle" x="191" y="101">
        PgBouncer
      </text>
      {pooledConnections.map((y) => (
        <path className="stroke-mark" d={`M250 ${y}h72`} key={y} strokeWidth="3" />
      ))}
      <path className="stroke-mark" d="M322 56h120a16 16 0 0 1 16 16v62H322z" strokeWidth="3" />
      <text className="fill-ink" textAnchor="middle" x="390" y="101">
        PostgreSQL
      </text>
    </svg>
  );
}
