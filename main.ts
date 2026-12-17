// Save the Burnt Rice — three-step rescue entry writer.
// Gate: /output/entry.txt, UTF-8, 1-280 characters, not only whitespace.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "1. Take the pot off the heat and do not stir. " +
  "2. Spoon the top rice into a clean bowl, leaving the burnt bottom behind. " +
  "3. Cover with a damp towel for ten minutes, then fluff and serve.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > 280 || !ENTRY.trim()) {
  throw new Error(`gate failed: ${chars} chars, must be 1-280 and non-blank`);
}
const steps = ENTRY.match(/(^|\s)[123]\.\s/g)?.length ?? 0;
if (steps !== 3) throw new Error(`gate failed: ${steps} numbered steps, must be 3`);

const out = process.env.OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
const file = join(out, "entry.txt");
writeFileSync(file, ENTRY, "utf8");
if (readFileSync(file, "utf8") !== ENTRY) {
  throw new Error("gate failed: read-back does not match entry byte-for-byte");
}
console.log(`wrote and verified ${chars} chars, 3 steps`);
