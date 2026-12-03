// Late Line, Big Laugh — writes a one-liner to entry.txt.

import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const punchline = "My alarm clock filed for early retirement and didn't tell me.";

function resolveOutDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  return "/output";
}

function guardLine(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(
      `punchline must be 1-140 characters, got ${text.length}`
    );
  }
  if (text.trim().length === 0) {
    throw new Error("punchline must not be only whitespace");
  }
}

function confirmWritten(target: string, expected: string): void {
  const roundTrip = readFileSync(target, "utf8");
  if (roundTrip !== expected) {
    throw new Error(
      `read-back mismatch in ${target}: expected ${expected.length} chars, got ${roundTrip.length}`
    );
  }
}

function main(): void {
  guardLine(punchline);
  const dir = resolveOutDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, punchline, "utf8");
  confirmWritten(target, punchline);
  console.log(`Wrote ${punchline.length} characters to ${target}`);
}

main();
