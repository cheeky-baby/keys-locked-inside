import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), "We didn't lock ourselves in, we just followed your coat pocket inside, and now the cat is charging us rent.");
