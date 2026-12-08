// One sentence that makes a stranger smile — the make.fun entry point (Node 22, stdlib only).
//
// The whole entry is a single original sentence, written by a program. This
// program writes it, byte for byte, to entry.txt in the output directory:
// the grader runs it with /output, locally MAKEFUN_OUTPUT_DIR points
// wherever you like.
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//
// No network, no randomness: the same sentence comes out every run.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Warmth first, then a small surprise: the stranger is cast as the kind of
// person who turns a lucky find into generosity for someone else, so the
// compliment lands as a fact about them, not flattery from nowhere.
const SENTENCE =
  'You look like the kind of person who finds money in an old coat pocket and immediately buys a stranger coffee, so if nobody told you today: you are doing better than you think, and the day is already rooting for you.';

// The gate is the brief itself: one sentence, at most 280 characters, no
// line breaks. Fail loudly here rather than shipping a bad entry.txt.
if (!SENTENCE || SENTENCE.length > 280 || SENTENCE.includes('\n')) {
  throw new Error(`entry sentence violates the brief (${SENTENCE.length} chars)`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), SENTENCE, 'utf8');

console.log(`wrote entry.txt (${SENTENCE.length} characters)`);
