import { mkdir, writeFile, readFile } from "node:fs/promises";
import { dirname } from "node:path";

const OUT = "/output/entry.txt";
const MIN = 1;
const MAX = 280;

// Entry text is fixed by the bounty spec — assembled from parts, never reworded.
const ENTRY: string = [
  "Formula: [Name], your [page] loses [amount] — one fix.",
  " Example: Rina, your pricing page loses $4,000 a month — one fix.",
].join("");

function validate(text: string): void {
  if (text.length < MIN || text.length > MAX) {
    throw new Error(`entry length ${text.length} outside ${MIN}..${MAX}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is whitespace only");
  }
  const bytes = Buffer.byteLength(text, "utf8");
  if (bytes < MIN || bytes > MAX) {
    throw new Error(`entry byte size ${bytes} outside ${MIN}..${MAX}`);
  }
}

async function main(): Promise<void> {
  validate(ENTRY);
  await mkdir(dirname(OUT), { recursive: true, mode: 0o755 });
  await writeFile(OUT, ENTRY, { encoding: "utf8", mode: 0o644 });
  const back = await readFile(OUT, "utf8");
  if (back !== ENTRY) throw new Error("write verification failed");
  console.log(`wrote ${back.length} chars to ${OUT}`);
  console.log(back);
}

main().catch((err: unknown) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});
