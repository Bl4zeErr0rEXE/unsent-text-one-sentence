// One Sentence: The Text Message You Wish You Had Sent
// Writes the single entry sentence to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I saw your mom at the grocery store today and hid in the cereal aisle because I don't know if I'm allowed to ask how you are anymore.";

// Gate: UTF-8 text of 1 to 240 characters, not only white space.
if (entry.trim().length === 0 || [...entry].length > 240) {
  throw new Error("entry outside the 1-240 character gate");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
