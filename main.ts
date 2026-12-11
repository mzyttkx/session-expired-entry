// Your Session Has Expired: The One-Line Version That Hurts — make.fun entry.
// Produces exactly one line (at most 199 characters): the session-expired notice,
// rewritten as funny and painful as possible.
// Node 22, standard library only. Writes the line to /output/entry.txt and stdout.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const line =
  'Your session has expired — for your security we have forgotten you, your password hints, and the form you just filled in; please log in again.';

if (line.length < 1 || line.length > 199) {
  console.error(`line out of gate range: ${line.length} chars`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), line);
console.log(line);
