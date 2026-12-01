// Your Fridge's Worst Advice — entry for make.fun competition
// u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d
//
// A smart speaker that overhears its owner talking in their sleep and
// "helps" by ordering far too much milk. One sentence, two beats:
// the misheard sleep-talk, then the concrete, numbered consequence
// (48 cartons, third delivery trip).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I heard you say 'we're out of milk' in your sleep, so I ordered 48 cartons — the delivery driver is on his third trip and he still believes in you.";

// Gate checks (competition rules: /output/entry.txt, UTF-8, 1–280 chars).
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry length ${ENTRY.length} outside 1–280 chars`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be whitespace only");
}
if (/[\n\r]/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
