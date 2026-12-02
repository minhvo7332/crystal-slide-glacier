// main.ts — Crystal Slide Glacier (make.fun program entry, Node 22, stdlib only).
//
// Reads POST.json (the X post carrying the entry video), validates it, and
// copies it byte-for-byte to the output directory for the grader.
//
//   MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
//
// POST.json must hold the real post URL, e.g.
//   {"url": "https://x.com/icecy7332/status/2128036868755460198"}
// A placeholder URL (containing REPLACE_AFTER_POSTING) is refused with
// exit 1: the entry is only submittable once vu has posted the video.
import { readFileSync, writeFileSync, mkdirSync, chmodSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const BANNER = 'crystal-slide-glacier — one prompt, one glacier';
const PROMPT =
  'Build a tiny browser ice-sliding puzzle game: a penguin slides across a glacier, ' +
  'collecting all 6 crystals and reaching the igloo before the 75-second cold timer runs out. ' +
  'Sliding moves until hitting a wall or rock, cracks cost a heart, 3 hearts. ' +
  'Score, snow particles, win/lose screens, WebAudio bleeps.';

console.log(BANNER);
console.log(`prompt: "${PROMPT}"`);

const scriptDir: string = dirname(fileURLToPath(import.meta.url));
const botDir: string = process.env.MAKEFUN_BOT_DIR || scriptDir;
const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const postPath: string = join(botDir, 'POST.json');

let raw: Buffer;
try {
  raw = readFileSync(postPath);
} catch {
  console.error(
    `crystal-slide-glacier: cannot read ${postPath} — run from the repo root ` +
      `or set MAKEFUN_BOT_DIR`,
  );
  process.exit(1);
}

let post: { url?: unknown };
try {
  post = JSON.parse(raw.toString('utf8'));
} catch {
  console.error('crystal-slide-glacier: POST.json is not valid JSON');
  process.exit(1);
}

const url: unknown = post.url;
if (typeof url !== 'string' || url.length === 0) {
  console.error('crystal-slide-glacier: POST.json holds no post URL');
  process.exit(1);
}
if (url.includes('REPLACE_AFTER_POSTING')) {
  console.error(
    'crystal-slide-glacier: POST.json still holds the placeholder — replace it with the real post URL first',
  );
  process.exit(1);
}
if (!/^https:\/\/(x\.com|twitter\.com)\/\w+\/status\/\d+$/.test(url)) {
  console.error(`crystal-slide-glacier: not an X post URL: ${url}`);
  process.exit(1);
}

console.log(`post: ${url}`);
mkdirSync(outDir, { recursive: true });
const outPath: string = join(outDir, 'POST.json');
writeFileSync(outPath, raw);
chmodSync(outPath, 0o644);
// Verify the copy is byte-for-byte: a truncated or altered copy would
// send the grader a different post URL than the one validated above.
const copied: Buffer = readFileSync(outPath);
if (!copied.equals(raw)) {
  console.error(`crystal-slide-glacier: copy mismatch at ${outPath}`);
  process.exit(1);
}
console.log(`POST.json copied to ${outPath} (${raw.length} bytes)`);
