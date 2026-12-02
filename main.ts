import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Name the Final Boss — one short original boss name and NOTHING else.
// Chosen name (drafted fresh in this session, after 8 candidates were compared):
const entry = 'The God Who Forgot You';

// Gate: /output/entry.txt must be UTF-8 text of 1 to 60 characters.
// The name is the whole entry: no subtitle, no description, nothing else.
// A god who abandoned the world is the last thing a hero should have to face.
if (entry.length < 1 || entry.length > 60) {
  throw new Error(`entry is ${entry.length} chars, must be 1-60`);
}
if (!entry.trim()) {
  throw new Error('entry must not be only whitespace');
}
if (entry.includes('\n')) {
  throw new Error('entry must be a single line');
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), entry, 'utf8');
console.log(`wrote ${entry.length} chars to ${join(out, 'entry.txt')}`);
