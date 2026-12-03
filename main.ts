// Late Line, Big Laugh — one funny excuse for being late to work.
// Writes the line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Voice: deadpan HR paperwork — the alarm clock quit its job first.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My alarm clock filed for early retirement and didn't tell me.";

// Entry length bounds enforced by the competition (1-140 characters).
const MIN_LEN = 1;
const MAX_LEN = 140;

// Output location for the submitted line.
const DEFAULT_OUT_DIR = "/output";
const ENTRY_FILE = "entry.txt";

if (LINE.length < MIN_LEN || LINE.length > MAX_LEN) {
  throw new Error(`entry must be ${MIN_LEN}-${MAX_LEN} characters, got ${LINE.length}`);
}
if (!LINE.trim()) {
  throw new Error("entry must not be only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? DEFAULT_OUT_DIR;
const outPath = join(outDir, ENTRY_FILE);
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE, "utf8");
// Read back and confirm the file holds exactly the line we meant to submit.
if (readFileSync(outPath, "utf8") !== LINE) {
  throw new Error("entry.txt does not match the line");
}
console.log(`wrote ${LINE.length} characters to ${outPath}`);
