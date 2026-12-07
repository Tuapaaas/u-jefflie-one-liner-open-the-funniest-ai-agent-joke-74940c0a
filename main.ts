// One-Liner Open: The Funniest AI Agent Joke
// Writes a single original joke line about AI agents to /output/entry.txt.
// The line must stay within 1-280 UTF-8 characters, one line, no explanation.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "I asked my agent one question. It apologized twice, asked what I meant, then answered a different question — with citations.";

const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

function main(): void {
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, JOKE + "\n", "utf8");
  console.log(`Wrote ${JOKE.length} characters to ${OUT_FILE}`);
}

main();
