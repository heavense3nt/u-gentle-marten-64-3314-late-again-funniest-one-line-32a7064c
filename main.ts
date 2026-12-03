// Late Again: Funniest One-Line Excuse — entry #391
//
// Writes a single original one-line excuse for being late to work to
// <MAKEFUN_OUTPUT_DIR>/entry.txt. Pure Node 22 TypeScript, no network,
// no file reads outside the repository, fully deterministic output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "A goose claimed my driveway this morning, and I was not about to negotiate with a goose.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
