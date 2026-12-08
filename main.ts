// One Sentence That Fixes Coding Agents
// Writes a single system-prompt line for AI coding agents to /output/entry.txt.
// Deterministic: no network, no randomness, no timestamps in the output.

import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, one failure mode: hallucinated APIs.
// Closes the loop the agent would otherwise skip: verify the real signature
// before calling, and say so when it cannot be verified instead of inventing one.
const ENTRY =
  "Before you call any library function, open the library's real docs or source and quote its exact signature; if you cannot verify it, say so instead of inventing one.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

mkdirSync(OUT_DIR, { recursive: true });

// Gate self-check: the sealed scorer accepts only 1-200 UTF-8 characters,
// not only whitespace. Fail loudly instead of writing an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-200 gate`);
}
writeFileSync(OUT_FILE, ENTRY, "utf8");
