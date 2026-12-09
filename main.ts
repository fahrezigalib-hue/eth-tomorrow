// ETH Tomorrow: Sharpest Price Call Wins — one-line entry for make.fun.
// Writes the call to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Entry: 189 characters, within the 240-character cap in RULES.txt.
// Verified locally: entry.txt content matches the approved draft exactly.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const LINE =
  "ETH grinds toward $1,470 tomorrow as BTC's bounce off the $43k shelf drags the market up and year-end risk inflows keep buyers defending every dip. Invalidation: a daily close below $1,400.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
}

main();
