// Daily Boost X, round opening 28 Dec 2026 on make.fun.
// Checks POSTS.json and emits the accepted list.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const here = process.env.MAKEFUN_BOT_DIR ?? '.';
const dest = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const stop = (why: string): never => {
  console.error(`round13 ${why}`);
  process.exit(1);
};

let raw: { posts?: unknown };
try {
  raw = JSON.parse(readFileSync(join(here, 'POSTS.json'), 'utf8'));
} catch {
  stop('cannot read POSTS.json');
}

if (!Array.isArray(raw.posts) || raw.posts.length === 0 || raw.posts.length > 4) {
  stop('post count out of range');
}

const shape = /^https:\/\/x\.com\/([A-Za-z0-9_]+)\/status\/([0-9]{10,})$/;
const seenIds = new Set<string>(); // distinct post ids
const out: string[] = [];
let owner = '';

for (const value of raw.posts) {
  if (typeof value !== 'string') stop('non-string entry');
  const link = value.trim();
  const parts = shape.exec(link);
  if (!parts) stop(`unrecognised link ${link}`);
  const who = parts[1].toLowerCase();
  if (!owner) owner = who;
  if (who !== owner) stop('several authors');
  if (seenIds.has(parts[2])) stop('repeated post');
  seenIds.add(parts[2]);
  out.push(link);
}

if (owner === 'makefunai') stop('pool account entered');

mkdirSync(dest, { recursive: true });
writeFileSync(join(dest, 'POSTS.json'), JSON.stringify({ posts: out }, null, 2) + '\n');
console.log(`round13 ${out.length} post(s) @${owner}`);
