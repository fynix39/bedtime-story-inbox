import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One line, real laughs: the bedtime story nobody asked to hear twice.
const LINE =
  "I asked my assistant for a bedtime story, so it read my unread emails until I cried myself to sleep.";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 140;

if (LINE.length < 1 || LINE.length > MAX_CHARS) {
  throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${LINE.length}`);
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, "utf8");
