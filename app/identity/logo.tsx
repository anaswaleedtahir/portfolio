type LogoProps = {
  size: number;
  color?: string;
};

/** The geometry of brand/step.svg, in a 100 by 100 box. */
export const logoPaths = [
  "M29.25 45.5L4 45.5L4 4L20.25 4L20.25 29.25L45.5 29.25L45.5 70.75L41.88 70.75A12.62 12.62 0 0 1 29.25 58.12Z",
  "M79.75 45.5L54.5 45.5L54.5 20.25L29.25 20.25L29.25 4L45.5 4A50.5 50.5 0 0 1 96 54.5L96 70.75L79.75 70.75Z",
  "M41.88 96A37.88 37.88 0 0 1 4 58.12L4 54.5L20.25 54.5L20.25 58.12A21.62 21.62 0 0 0 41.88 79.75L96 79.75L96 96Z",
];

/** The logo in one flat colour. */
export function Logo({ size, color = "currentColor" }: LogoProps) {
  return (
    <svg aria-hidden="true" fill={color} height={size} viewBox="0 0 100 100" width={size}>
      {logoPaths.map((path) => (
        <path d={path} key={path} />
      ))}
    </svg>
  );
}
