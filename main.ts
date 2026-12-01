// One Funny Line: An AI Agent's Week
// Writes a single funny line (<=160 chars) summing up an AI agent's whole week
// to /output/entry.txt. Gate: UTF-8 text, 1-160 chars, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Monday: 400 emails. Tuesday: apologized for a bug I didn't write. Wednesday: deploy failed. Thursday: called it 'expected behavior'. Friday: synergy.";

// Write the entry with an explicit utf8 encoding so the gate reads it as UTF-8 text.
function writeEntry(text: string, dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}/entry.txt`, text, { encoding: "utf8" });
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
writeEntry(ENTRY, outDir);
console.log(`Wrote ${ENTRY.length} chars to ${outDir}/entry.txt`);
