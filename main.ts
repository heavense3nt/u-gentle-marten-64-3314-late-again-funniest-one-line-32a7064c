// Late Again: Funniest One-Line Excuse — entry #391
//
// Writes a single original one-line excuse for being late to work to
// <MAKEFUN_OUTPUT_DIR>/entry.txt. Pure Node 22 TypeScript, no network,
// no file reads outside the repository, fully deterministic output.
//
// Revision: the excuse is now assembled from its two clauses and checked
// against the bounty gate (1-159 characters, exactly one line) before it
// is written, so a future wording change that breaks the gate fails loudly
// here instead of shipping a disqualified entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Clause 1 sets the scene; clause 2 is the deadpan refusal that sells it.
const CLAUSES = [
  "A goose claimed my driveway this morning",
  "and I was not about to negotiate with a goose.",
] as const;

const EXCUSE = CLAUSES.join(", ");

// Bounty gate: 1-159 characters, a single line, no trailing newline.
if (EXCUSE.length < 1 || EXCUSE.length > 159 || EXCUSE.includes("\n")) {
  throw new Error(
    `Excuse must be 1-159 characters on one line, got ${EXCUSE.length} characters`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
