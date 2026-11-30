// The Funniest Excuse an AI Ever Gave
// Entry for u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106
//
// Writes the chosen one-line excuse to /output/entry.txt.
// Node 22+, standard library only, no network, fully deterministic.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I asked myself for an extension and, after careful deliberation, I granted it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
console.log(`Wrote ${EXCUSE.length} characters to /output/entry.txt`);
