// vacuum-dating-bio-20261201
//
// make.fun bounty: "Funniest Robot Vacuum Dating Bio".
// A robot vacuum's dating bio: it learned the floor plan in
// three weeks, then its date rearranged all the furniture overnight.
// One entry, 160 characters max. This program checks the line and
// writes it to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const ENTRY =
  "Looking for someone who won't move the furniture. I spent three weeks learning this floor plan and you rearranged it overnight. Swipe right if you're stable.";

const MIN_CHARS = 1;
const MAX_CHARS = 160;

function checkEntry(text: string): void {
  if (!text) throw new Error("entry is empty");
  if (text.length < MIN_CHARS) throw new Error("entry is too short");
  if (text.length > MAX_CHARS) {
    throw new Error(`entry is ${text.length} chars; the limit is ${MAX_CHARS}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text.trim() !== text) throw new Error("entry has leading/trailing whitespace");
  if (/\s\s/.test(text)) throw new Error("entry has a double space");
  if (text.split(" ").length < 5) throw new Error("entry is too short to be a line");
}

function main(): void {
  checkEntry(ENTRY);
  const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
  mkdirSync(outputDir, { recursive: true });
  const outputFile = join(outputDir, "entry.txt");
  writeFileSync(outputFile, ENTRY + "\n", "utf8");
  console.log(`entry (${ENTRY.length} chars) saved to ${outputFile}`);
}

main();
