// Late-for-work excuse entry: writes the single funniest excuse line
// to /output/entry.txt (the kit's exact output contract).
// Node 22+, no dependencies. Runs from any cwd with zero relative paths.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sorry I'm late — I was on time, but reception mistook me for the new intern and put me through onboarding.";

// The gate requires 1-120 UTF-8 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 120 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-120 gate`);
}

// Never remove /output itself (grader mount is root-owned); only ensure it
// exists and write the file inside it.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
