// Boost X entry (Node 22, stdlib only): copy POSTS.json to the output dir.
// The entry itself is the four X posts named in POSTS.json; this program
// just hands the list to the house and exits 0.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const posts = JSON.parse(readFileSync(join(botDir, 'POSTS.json'), 'utf8')).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  console.error('POSTS.json must list 1 to 4 posts');
  process.exit(1);
}
mkdirSync(outputDir, { recursive: true });
try {
  copyFileSync(join(botDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json copy failed: ${(err as Error).message}`);
  process.exit(1);
}
