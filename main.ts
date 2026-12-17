// One-line umbrella excuse for make.fun. Node 22, stdlib only, no network.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const line =
  "I didn't vanish — the wind flipped me inside-out at the bus stop, so I retired to your taxi floor: even a puddle gets to lie down in the rain, and nobody asks it to hold its ribs open.";

if (line.length < 1 || line.length > 280 || line.includes('\n')) process.exit(1);
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n', 'utf8');
