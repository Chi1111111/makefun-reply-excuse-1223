// The reply I sent in my head — original one-line entry.
// Writes the entry text to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback: cwd).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Sorry, I read your message, composed a perfect reply in my head, and my brain filed it under Sent, so I have been waiting for you to answer me.";

// Hard checks: one standalone sentence, within the 200-character cap.
if (entry.length > 200) {
  throw new Error(`entry too long: ${entry.length} > 200 characters`);
}
const sentenceEnders = entry.match(/[.!?]+(?=\s|$)/g) ?? [];
if (sentenceEnders.length !== 1 || !entry.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.cwd();
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");
// Read-back verification: what landed on disk must match the entry exactly.
const readBack = readFileSync(outPath, "utf8");
if (readBack !== entry) {
  throw new Error("read-back mismatch: entry.txt differs from entry text");
}
console.log(`wrote ${outPath} (read-back verified)`);
console.log(`characters: ${entry.length}`);
