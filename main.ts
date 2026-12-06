// One Line, 2027 — u-coral-puffin-64-5894-one-line-2027-20187d89
// The entry is a single sentence. This program writes it verbatim to
// /output/entry.txt, where the house judge compares it two at a time
// on boldness first, then wit, then punchiness.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "In 2027, gold closes above $5,000 — and the experts who called Bitcoin a bubble will call gold cheap with a straight face.";

// The gate only accepts UTF-8 text of 1 to 200 characters, not only
// whitespace. Fail loudly here rather than shipping an invalid entry.
const length = [...ENTRY].length;
if (length < 1 || length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry must be 1-200 characters, got ${length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
