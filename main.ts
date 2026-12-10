// T-57 — Famous Last Words Before Prod Breaks
// Node, no dependencies, no network.
// Writes exactly one line (84 characters) to /output/entry.txt.
// Deterministic: same output on every run.

import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "It's just a one-line change — I'm skipping the tests. Prod will tell us if it works.";

const OUT = "/output/entry.txt";

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${OUT}`);
