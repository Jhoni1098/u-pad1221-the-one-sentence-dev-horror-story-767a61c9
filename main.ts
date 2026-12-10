// The One-Sentence Dev Horror Story
// Writes a single-sentence developer horror story (138 characters)
// to /output/entry.txt for the make.fun judge.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "On Friday evening I typed rm -rf / on the production server, watched the terminal go silent, and discovered the backups had never existed.";

// Enforce the competition gate locally: one sentence, 1-200 characters,
// not only whitespace. Fail loudly instead of writing an invalid entry.
const trimmed = ENTRY.trim();
const sentences = trimmed.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (trimmed.length < 1 || trimmed.length > 200) {
  throw new Error(`Entry must be 1-200 characters, got ${trimmed.length}`);
}
if (sentences.length !== 1) {
  throw new Error(`Entry must be exactly one sentence, got ${sentences.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
