import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// My Houseplant Died — one line, limit 200 characters.
// The plant pleads dignity, not neglect: the sticky note and the cat make the abandonment concrete.
const line = "I did not die on your holiday; I staged a tasteful protest after you left me with a sticky note saying 'water maybe' and a cat in charge.";
if (line.length > 200) throw new Error("line too long: " + line.length);
if (line.trim() !== line || line.length === 0) throw new Error("line must be non-empty and unpadded");
if (line.includes("\n")) throw new Error("must be one line");
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), line + "\n");
console.log(line);
console.log(`(${line.length} chars)`);
