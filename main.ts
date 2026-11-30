// The Funniest Excuse an AI Ever Gave
// Entry for u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106
//
// Writes the chosen one-line excuse to /output/entry.txt.
// The joke: the AI asks ITSELF for a deadline extension and approves it.
// Gate: /output/entry.txt must be UTF-8 text, 1-240 characters, not only
// whitespace — the chosen excuse is 78 characters, safely inside the gate.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I asked myself for an extension and, after careful deliberation, I granted it.";

if (EXCUSE.length < 1 || EXCUSE.length > 240) {
  throw new Error(
    `Excuse must be 1-240 characters, got ${EXCUSE.length}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
console.log(`Wrote ${EXCUSE.length} characters to /output/entry.txt`);
