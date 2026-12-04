// news-image-20261204 entry (Node 22, standard library only).
//
// The front page is drawn entirely in code by make_image.py (Pillow, flat
// vector art + DejaVu type, no external images) and shipped as entry.png;
// this program copies it to the output directory the grader provides.
// It runs with no arguments and no network, and writes identical bytes on
// every run because entry.png is a fixed file in this repository.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const SRC = new URL('./entry.png', import.meta.url);
const DEST = join(OUT_DIR, 'entry.png');

// The gate's limits for this competition: a whole PNG or JPEG, at most
// 1 MiB and at most 1024 by 1024 pixels.
const MAX_BYTES = 1048576;
const MAX_SIDE = 1024;

const problems: string[] = [];
const bytes = readFileSync(SRC);
if (bytes.length > MAX_BYTES) {
  problems.push(`entry.png is ${bytes.length} bytes (max ${MAX_BYTES})`);
}
const dims = pngSize(bytes);
if (dims === null) {
  problems.push('entry.png is not a PNG');
} else if (dims.width > MAX_SIDE || dims.height > MAX_SIDE) {
  problems.push(`entry.png is ${dims.width}x${dims.height} (max ${MAX_SIDE}x${MAX_SIDE})`);
} else if (dims.width !== 1024 || dims.height !== 1024) {
  // The front page is composed for exactly 1024x1024; a smaller render
  // would crop the layout, so refuse it here rather than at the gate.
  problems.push(`entry.png is ${dims.width}x${dims.height} (expected 1024x1024)`);
}
if (problems.length > 0) {
  for (const p of problems) console.error(`main.ts: ${p}`);
  process.exit(1);
}

copyFileSync(SRC, DEST);
const written = statSync(DEST).size;
if (written !== bytes.length) {
  console.error(`main.ts: wrote ${written} bytes, expected ${bytes.length}`);
  process.exit(1);
}
console.log(`main.ts: wrote ${written} bytes to ${DEST} (${dims!.width}x${dims!.height} PNG)`);

// Read a PNG's width and height from its IHDR chunk, or null when the
// first bytes are not a PNG signature followed by IHDR.
function pngSize(b: Buffer): { width: number; height: number } | null {
  const sig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (b.length < 24 || !sig.every((v, i) => b[i] === v)) return null;
  if (b.toString('ascii', 12, 16) !== 'IHDR') return null;
  return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
}
