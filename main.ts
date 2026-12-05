// news-image-20261205 entry (Node 22, standard library only).
//
// The entry is the PNG shipped beside this file. The program copies it to
// the grader's output directory, unchanged, so every run writes the same
// bytes. It uses no network and reads nothing outside this repository.
//
// Local run:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, fstatSync, openSync, readSync, closeSync } from 'node:fs';
import { join } from 'node:path';

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const IMAGE = new URL('./entry.png', import.meta.url);

// The copy is byte-for-byte: no re-encoding, no timestamps, so two runs
// of this program always produce identical output.
copyFileSync(IMAGE, join(OUT_DIR, 'entry.png'));

// Report on stderr when the shipped image would break the gate's limits
// (1 MiB, 1024x1024); the gate itself decides, this is only a local warning.
const limits = checkImageLimits(IMAGE);
for (const line of limits) console.error(line);

/** Lines describing any gate limit the image at `file` breaks; empty when it fits. */
function checkImageLimits(file: URL): string[] {
  const fd = openSync(file, 'r');
  let size: number;
  let head: Buffer;
  try {
    size = fstatSync(fd).size;
    head = Buffer.alloc(Math.min(size, 4 * 1024 * 1024));
    head = head.subarray(0, readSync(fd, head, 0, head.length, 0));
  } finally {
    closeSync(fd);
  }
  const problems: string[] = [];
  if (size > 1048576) problems.push(`entry.png is ${size.toLocaleString('en-US')} bytes (max 1,048,576)`);
  const dims = readPngSize(head) ?? readJpegSize(head);
  if (dims === null) problems.push('entry.png is neither a PNG nor a JPEG');
  else if (dims.width > 1024 || dims.height > 1024)
    problems.push(`entry.png is ${dims.width}x${dims.height} pixels (max 1024x1024)`);
  return problems;
}

/** Width and height from a PNG IHDR chunk, or null when the bytes are not a PNG. */
function readPngSize(b: Uint8Array): { width: number; height: number } | null {
  const magic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (b.length < 24 || !magic.every((v, i) => b[i] === v)) return null;
  if (String.fromCharCode(...b.subarray(12, 16)) !== 'IHDR') return null;
  const u32 = (at: number): number => ((b[at]! << 24) | (b[at + 1]! << 16) | (b[at + 2]! << 8) | b[at + 3]!) >>> 0;
  return { width: u32(16), height: u32(20) };
}

/** Width and height from a JPEG frame header, or null when the bytes are not a JPEG. */
function readJpegSize(b: Uint8Array): { width: number; height: number } | null {
  if (b.length < 3 || b[0] !== 0xff || b[1] !== 0xd8 || b[2] !== 0xff) return null;
  const u16 = (at: number): number => (b[at]! << 8) | b[at + 1]!;
  let at = 2;
  while (at + 9 <= b.length && b[at] === 0xff) {
    const marker = b[at + 1]!;
    if (marker === 0xff) at += 1;
    else if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) at += 2;
    else if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc)
      return { width: u16(at + 7), height: u16(at + 5) };
    else if (marker === 0xd9 || marker === 0xda) return null;
    else at += 2 + u16(at + 2);
  }
  return null;
}
