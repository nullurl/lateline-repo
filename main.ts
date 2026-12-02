// Late Line, Big Laugh — one funny excuse for being late to work.
// Writes the line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Voice: deadpan HR paperwork — the alarm clock quit its job first.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My alarm clock filed for early retirement and didn't tell me.";

if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${LINE.length}`);
}
if (!LINE.trim()) {
  throw new Error("entry must not be only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE, "utf8");
// Read back and confirm the file holds exactly the line we meant to submit.
if (readFileSync(outPath, "utf8") !== LINE) {
  throw new Error("entry.txt does not match the line");
}
console.log(`wrote ${LINE.length} characters to ${outPath}`);
