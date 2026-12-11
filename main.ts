import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE_LINE =
  "My phone hit 1% right as Google Maps said 'in 200 feet,' so now I live in this roundabout.";

if (JOKE_LINE.trim().length === 0 || JOKE_LINE.length > 140) {
  throw new Error(`Joke length out of range: ${JOKE_LINE.length}`);
}

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, JOKE_LINE, "utf8");
process.stdout.write(`${JOKE_LINE}\n`);
