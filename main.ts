// T-57 — Famous Last Words Before Prod Breaks
// Node 22, zero dependencies, no network calls.
// Prints one line — the last words of an AI coding agent
// just before it breaks production — to /output/entry.txt.

import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

// The line itself — 84 characters, kept exactly as written.
const ENTRY =
  "It's just a one-line change — I'm skipping the tests. Prod will tell us if it works.";

const OUT = "/output/entry.txt";

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${OUT}`);
