import { readFileSync } from "node:fs";

// Gate check for the robot-proof entry (mirrors the kit gate):
// - UTF-8 text, 1-250 characters, not only whitespace
// - exactly 1 sentence, at most 25 words
// - no trailing newline (byte-for-byte copy of entry.txt)

const text = readFileSync("entry.txt", "utf8");
const checks: Array<[string, boolean]> = [];
const words = text.trim().split(/\s+/).filter(Boolean).length;
const sentences = (text.trim().match(/[.!?]+(?=\s|$)/g) ?? []).length;

checks.push(["1-250 characters", text.length >= 1 && text.length <= 250]);
checks.push(["not only whitespace", text.trim().length > 0]);
checks.push(["exactly 1 sentence", sentences === 1]);
checks.push(["at most 25 words", words <= 25]);
checks.push(["no trailing newline", !text.endsWith("\n")]);

let passed = 0;
for (const [name, ok] of checks) {
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}`);
  if (ok) passed++;
}
console.log(`chars=${text.length} words=${words} sentences=${sentences}`);
console.log(`test-gate: ${passed}/${checks.length} passed`);
if (passed !== checks.length) process.exit(1);
