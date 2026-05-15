#!/usr/bin/env node
// Trim transparent padding from keyed illustrations, then repad to a uniform
// square canvas so every beat occupies the same visual footprint.
//
// Why this exists:
//   The sumi-e illustrations come out of the generator with the subject
//   placed somewhere in a 1024×1024 cream canvas. After keying, only the
//   subject remains and everything else is transparent. But the subject's
//   bounding box varies wildly — fill ratios across illustrations range
//   from 46% to 92% of canvas — and the subject's center is often shifted
//   off-axis. Rendered through the same CSS box, that variation reads as
//   inconsistent visual weight from beat to beat, breaking the rhythm of
//   the parable.
//
//   This pass normalizes them: tight-crop to bbox, then repad to a SQUARE
//   canvas where the longest visible dimension occupies `1 - 2 × PAD` of
//   the canvas (default 8% padding = 84% fill on the longest axis). The
//   subject sits dead-center, and every beat lands with the same presence.
//
// Run:
//   node scripts/trim-illustrations.mjs --in-dir public/illustrations
//   node scripts/trim-illustrations.mjs --in-dir public/illustrations --pad 0.08

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--in-dir") out.inDir = argv[++i];
    else if (a === "--pad") out.pad = Number(argv[++i]);
    else if (a === "--alpha-threshold") out.alpha = Number(argv[++i]);
  }
  return out;
}

const ARGS = parseArgs(process.argv.slice(2));
const IN_DIR = ARGS.inDir || "public/illustrations";
const PAD = Number.isFinite(ARGS.pad) ? ARGS.pad : 0.08;
const ALPHA = Number.isFinite(ARGS.alpha) ? ARGS.alpha : 10;

const dirAbs = path.resolve(ROOT, IN_DIR);
const files = fs
  .readdirSync(dirAbs)
  .filter((f) => /^0\d-.*\.png$/.test(f))
  .sort();

if (files.length === 0) {
  console.error(`No 0N-*.png files found in ${IN_DIR}`);
  process.exit(1);
}

for (const f of files) {
  const abs = path.join(dirAbs, f);
  const { data, info } = await sharp(abs)
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;
  if (channels !== 4) {
    console.error(`${f}: expected RGBA, got ${channels} channels — skipping`);
    continue;
  }

  // Bounding box of visible (alpha > threshold) pixels.
  let minX = width,
    minY = height,
    maxX = -1,
    maxY = -1;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const a = data[(y * width + x) * 4 + 3];
      if (a > ALPHA) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (maxX < 0) {
    console.error(`${f}: no visible pixels — skipping`);
    continue;
  }
  const cropW = maxX - minX + 1;
  const cropH = maxY - minY + 1;
  const longest = Math.max(cropW, cropH);
  // Target canvas size: longest visible dimension at (1 - 2·PAD) of canvas.
  // Result: subject longest axis is exactly 1 - 2·PAD of total canvas; the
  // shorter axis fills proportionally less, leaving more whitespace on the
  // sides — preserving the panoramic / vertical character of each subject.
  const target = Math.round(longest / (1 - 2 * PAD));
  const padLeft = Math.floor((target - cropW) / 2);
  const padTop = Math.floor((target - cropH) / 2);
  const padRight = target - cropW - padLeft;
  const padBottom = target - cropH - padTop;

  await sharp(abs)
    .extract({ left: minX, top: minY, width: cropW, height: cropH })
    .extend({
      top: padTop,
      bottom: padBottom,
      left: padLeft,
      right: padRight,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toFile(abs + ".tmp");

  fs.renameSync(abs + ".tmp", abs);

  const fillLong = ((longest / target) * 100).toFixed(1);
  const fillShort = (
    (Math.min(cropW, cropH) / target) *
    100
  ).toFixed(1);
  console.log(
    `${f}  crop ${cropW}×${cropH} → canvas ${target}×${target}  ` +
      `fill: long ${fillLong}% short ${fillShort}%`,
  );
}
