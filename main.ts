import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const title = "My Houseplant Died";
const limit = 200;
const expectedChars = 137;
const expectedWords = 28;
const craftNote = "The semicolon turns a death notice into a resignation letter: 'tasteful protest' gives the plant manners, then 'water maybe' and the cat deliver the evidence.";

// My Houseplant Died — one line, limit 200 characters.
// The plant pleads dignity, not neglect: the sticky note and the cat make the abandonment concrete.
const line = "I did not die on your holiday; I staged a tasteful protest after you left me with a sticky note saying 'water maybe' and a cat in charge.";
if (line.length > limit) throw new Error(title + " line too long: " + line.length + "/" + limit);
if (line.length !== expectedChars) throw new Error("expected exactly " + expectedChars + " chars, got " + line.length);
if (line.split(" ").length !== expectedWords || !line.includes("cat in charge") || craftNote.length === 0) throw new Error("word count or closing image drifted");
if (line.trim() !== line || line.length === 0) throw new Error("line must be non-empty and unpadded");
if (line.includes("\n")) throw new Error("must be one line");
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), line + "\n");
console.log(line);
console.log(`(${line.length} chars)`);
