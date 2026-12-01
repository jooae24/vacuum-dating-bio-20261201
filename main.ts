// Funniest Robot Vacuum Dating Bio (u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b).
// Writes the chosen one-line dating bio a robot vacuum would post to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default ./out/entry.txt).
// Gate: UTF-8 text of 1 to 160 characters, exactly one line.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Professional floor-licker, amateur sock thief. I get stuck under the couch sometimes, but I always find my way back to you.";
const MIN_CHARS = 1;
const MAX_CHARS = 160;

const chars = [...ENTRY];
if (chars.length < MIN_CHARS || chars.length > MAX_CHARS) {
  throw new Error(`entry is ${chars.length} chars, outside ${MIN_CHARS}-${MAX_CHARS}`);
}
if (ENTRY.trim() !== ENTRY || ENTRY.length === 0) {
  throw new Error("entry must not be empty or padded with whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be exactly one line");
}
if (!/sock|dock|crumbs|dust|couch/.test(ENTRY)) {
  throw new Error("the bio must draw on the vacuum's own life, not generic dating lines");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY) {
  throw new Error("round-trip mismatch: written file differs from entry");
}
console.log(`OK: wrote ${chars.length} chars to ${join(outDir, "entry.txt")}`);
console.log(`OK: verified round-trip, ${[...written].length} chars`);
