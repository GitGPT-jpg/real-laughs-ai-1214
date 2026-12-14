import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OPENER = "My AI apologized to my fridge for the expired milk,";
const PUNCH = "then booked us couples therapy and put 'trust' on the grocery list.";
const MAX_CHARS = 140;

function validate(line: string): string {
  const text = line.trim();
  if (!text) throw new Error("entry is empty");
  if ([...text].length > MAX_CHARS) throw new Error(`entry exceeds ${MAX_CHARS} characters`);
  if (text.includes("\n")) throw new Error("entry must be one line");
  return text;
}

const line = validate(`${OPENER} ${PUNCH}`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
