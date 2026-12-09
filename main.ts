import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

// Funniest "I'm Not a Robot" Proof Wins
// slug: u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8
// Gate: /output/entry.txt is UTF-8 text of 1-250 characters, not only
// whitespace; the entry itself must be one sentence of at most 25 words.

const MAX_CHARS = 250;
const MAX_WORDS = 25;

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function countSentences(text: string): number {
  // A sentence ends with ., ! or ? followed by end-of-text (or whitespace).
  const trimmed = text.trim();
  const terminators = trimmed.match(/[.!?]+(?=\s|$)/g);
  return terminators ? terminators.length : 0;
}

function validateGate(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`gate: entry must be 1-${MAX_CHARS} characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate: entry must not be only whitespace");
  }
  if (countSentences(text) !== 1) {
    throw new Error(`gate: entry must be exactly 1 sentence, got ${countSentences(text)}`);
  }
  const words = countWords(text);
  if (words > MAX_WORDS) {
    throw new Error(`gate: entry must be at most ${MAX_WORDS} words, got ${words}`);
  }
}

function main(): void {
  const here = dirname(fileURLToPath(import.meta.url));
  const text = readFileSync(join(here, "entry.txt"), "utf8");
  validateGate(text);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
  // Self-verify: the written output must be byte-identical to the source.
  const written = readFileSync("/output/entry.txt", "utf8");
  if (written !== text) {
    throw new Error("verify: /output/entry.txt differs from entry.txt");
  }
  console.log(`wrote /output/entry.txt (${text.length} chars, ${countWords(text)} words)`);
}

main();
