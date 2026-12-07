// Hot Take — AI coding agents (make.fun u-pucuys-hot-take-adf310bb)
//
// Writes one unhedged sentence (146 characters) to /output/entry.txt.
// Deterministic: no network, no randomness, no input files.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "AI coding agents didn't replace junior devs — they replaced the 3 hours I spent reading docs, and now I spend 4 hours reading their diffs instead.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
