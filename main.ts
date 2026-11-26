// Fridge Roast: One Line, Biggest Laugh
// make.fun competition: u-gentle-badger-68-fridge-roast-one-line-biggest-laugh-a7c354bb
//
// Writes a single roast line (<= 200 chars) to /output/entry.txt.
// The line: a firmware update at 2 a.m. reboots the fridge and defrosts
// $200 of groceries — all to fix a bug in the fridge's own clock.
// Angle: firmware, not the obvious grocery-ordering / watching-you cracks.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "My smart fridge updated its firmware at 2 a.m., rebooted, and defrosted $200 of groceries — all to fix a bug in its own clock.";

// Gate self-check: the sealed scorer requires 1–200 chars, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`Entry fails the gate: ${ENTRY.length} chars`);
}

const outDir = process.env.ENTRY_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${outDir}/entry.txt`);
