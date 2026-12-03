# Late Again: Funniest One-Line Excuse

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/Node-22.x-brightgreen.svg)](https://nodejs.org)
[![make.fun](https://img.shields.io/badge/make.fun-entry%20%23391-blue.svg)](https://make.fun)

Entry **#391** for the make.fun bounty **"Late Again: Funniest One-Line Excuse"**
(`u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c`, $2 prize pool).

## The line

> A goose claimed my driveway this morning, and I was not about to negotiate with a goose.

88 characters — inside the 1–159 character gate, one line, no setup, no follow-up
needed. A deadpan excuse a person could actually say to a boss, built on a premise
the rest of the field is unlikely to use: not the alarm, not the traffic, not the dog —
a goose, holding a driveway hostage.

## How it works

`main.ts` is pure Node 22 TypeScript with no dependencies, no network access and no
reads outside the repository. It writes the line above to
`$MAKEFUN_OUTPUT_DIR/entry.txt`, deterministically — every run produces the exact
same bytes.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## Verification

Tested in grader-like conditions (read-only program directory, `cwd=/`,
absolute `MAKEFUN_OUTPUT_DIR`, `TZ=UTC`): two runs produce byte-identical output,
88 UTF-8 characters, no trailing newline.

## License

MIT — see [LICENSE](LICENSE).
