import { readFile } from "node:fs/promises";
import { join } from "node:path";

const file = join(
  process.cwd(),
  "node_modules/@fontsource/oxanium/files/oxanium-latin-600-normal.woff",
);

/** Oxanium 600 in the shape ImageResponse expects. */
export async function loadOxanium() {
  return { name: "Oxanium", data: await readFile(file), style: "normal", weight: 600 } as const;
}
