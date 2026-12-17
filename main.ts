// Save the Burnt Rice — three-step rescue entry writer.
// Gate: /output/entry.txt, UTF-8, 1-280 characters, not only whitespace.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "1. Off heat now, no stirring; set pot on cold, wet towel to stop the scorch. " +
  "2. Spoon only pale top rice into a clean bowl, stopping well above dark, charred layer. " +
  "3. Drape a damp towel over the bowl 10 minutes to lift smoke, fluff gently for separate grains: dinner saved.";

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
