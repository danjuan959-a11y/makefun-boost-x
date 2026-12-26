// Boost X entry (Node 22, stdlib only): copy POSTS.json to the output dir.
// The entry itself is the four X posts named in POSTS.json; this program
// just hands the list to the house and exits 0.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
try {
  copyFileSync(join(botDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json copy failed: ${(err as Error).message}`);
  process.exit(1);
}
