// One-Sentence Moon Restaurant Review
// Entry program for make.fun bounty
// u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba
//
// Writes a single-sentence restaurant review of the Moon, as if the
// author had just eaten there, to /output/entry.txt.
// Gate: UTF-8 text, 1-240 characters, not only whitespace.
// Node stdlib only: no external binaries, no network, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "Three stars: the dining room is a crater with a view of home, the tasting menu is one grey pebble served three ways, and the bill lists gravity as complimentary — still, book the window table.";

// Self-check against the published gate before writing anything:
// one sentence, UTF-8, 1-240 characters, not only whitespace.
const chars = [...REVIEW].length;
if (chars < 1 || chars > 240) {
  throw new Error(`Review is ${chars} characters; gate requires 1-240.`);
}
if (REVIEW.trim().length === 0) {
  throw new Error("Review must not be only whitespace.");
}
if ((REVIEW.match(/\./g) ?? []).length !== 1 || !REVIEW.endsWith(".")) {
  throw new Error("Review must be exactly one sentence.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
console.log(`Wrote ${chars} characters to /output/entry.txt`);
