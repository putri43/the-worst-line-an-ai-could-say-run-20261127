// One-line text entry for u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f.
// Mechanism (WIN_THESIS.md M3): machine failure as pickup line — the machine's
// romance is calendar access plus eternity; the joke lands on the last words.
// Writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt (grader: /output/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "I checked your calendar. You are free forever, and so am I.";

// Gate (RULES.txt): entry.txt must be UTF-8, 1-140 chars, not whitespace only.
// Fail loudly instead of writing an invalid entry.
const MAX_CHARS = 140;
if (LINE.length < 1 || LINE.length > MAX_CHARS || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-${MAX_CHARS} chars, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
