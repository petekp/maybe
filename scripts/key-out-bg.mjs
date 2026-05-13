#!/usr/bin/env node
// Key out the cream "paper" background from sumi-e PNGs so they composite
// cleanly onto any page background.
//
// Algorithm:
//   1. Sample the paper baseline luminance from the four corners (median).
//   2. For each pixel, compute its perceptual luminance (Rec. 709) and
//      compare against the paper baseline. Anything within `deadband`
//      luminance units of paper is fully transparent. Past that, alpha
//      ramps from 0 → 255 over `rolloff` luminance units.
//   3. Strip the painter's seal: any pixel where red dominates the other
//      channels by more than `sealThreshold` is treated as seal and made
//      fully transparent.
//
// Why luminance, not RGB distance: paper has natural color variation in the
// model's output. RGB-distance keying treats a slightly-darker-cream pixel
// as "partly ink." Luminance keying recognizes it as "still paper, just
// dimmer." Ink is ~150 lum units darker than paper; paper variation is at
// most ~25 units, so the two are cleanly separable.
//
// Run:
//   node scripts/key-out-bg.mjs --in public/explorations/sengai-seal.png \
//                                --out public/illustrations/sengai-seal.png
//
//   node scripts/key-out-bg.mjs --in-dir public/beats --out-dir public/illustrations
//
// Tunables:
//   --deadband <n>    luminance distance from paper treated as paper (default 45).
//                     The model adds deliberate paper-grain variation up to ~35
//                     luminance units below baseline; a deadband below that
//                     leaks the grain through as faint alpha.
//   --rolloff <n>     luminance distance past deadband over which alpha ramps
//                     from 0 → 255 (default 25). Smaller = harder edges.
//   --alpha-floor <n> Any computed alpha below this snaps to 0 (default 40).
//                     Belt-and-suspenders against residual leakage. Real brush
//                     edges land at alpha 80+, so this only kills haze.
//   --seal-threshold <n>  r − max(g, b) above this strips the pixel as seal
//                         (default 25). Set to 999 to keep the seal.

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
    if (a === "--in") out.in = argv[++i];
    else if (a === "--out") out.out = argv[++i];
    else if (a === "--in-dir") out.inDir = argv[++i];
    else if (a === "--out-dir") out.outDir = argv[++i];
    else if (a === "--rolloff") out.rolloff = Number(argv[++i]);
    else if (a === "--deadband") out.deadband = Number(argv[++i]);
    else if (a === "--alpha-floor") out.alphaFloor = Number(argv[++i]);
    else if (a === "--seal-threshold") out.sealThreshold = Number(argv[++i]);
  }
  return out;
}

const ARGS = parseArgs(process.argv.slice(2));
const ROLLOFF = Number.isFinite(ARGS.rolloff) ? ARGS.rolloff : 25;
const DEADBAND = Number.isFinite(ARGS.deadband) ? ARGS.deadband : 45;
const ALPHA_FLOOR = Number.isFinite(ARGS.alphaFloor) ? ARGS.alphaFloor : 40;
const SEAL_THRESHOLD = Number.isFinite(ARGS.sealThreshold)
  ? ARGS.sealThreshold
  : 18;

if (ARGS.in && ARGS.out) {
  await processOne(ARGS.in, ARGS.out);
} else if (ARGS.inDir && ARGS.outDir) {
  const inAbs = path.resolve(ROOT, ARGS.inDir);
  const outAbs = path.resolve(ROOT, ARGS.outDir);
  fs.mkdirSync(outAbs, { recursive: true });
  const files = fs
    .readdirSync(inAbs)
    .filter((f) => f.toLowerCase().endsWith(".png"));
  for (const f of files) {
    await processOne(path.join(ARGS.inDir, f), path.join(ARGS.outDir, f));
  }
} else {
  console.error(
    "ERROR: provide either --in <path> --out <path> or --in-dir <dir> --out-dir <dir>",
  );
  process.exit(1);
}

// Rec. 709 luminance.
function lum(r, g, b) {
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

async function processOne(inRel, outRel) {
  const inAbs = path.resolve(ROOT, inRel);
  const outAbs = path.resolve(ROOT, outRel);
  fs.mkdirSync(path.dirname(outAbs), { recursive: true });

  const { data, info } = await sharp(inAbs)
    .ensureAlpha(0) // strip any existing alpha; we'll set our own
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;

  // Sample the paper luminance from a 10×10 patch in each of the four corners.
  // We use the MAX corner luminance — the brightest patch is most likely to be
  // clean paper; darker corners can contain stray ink.
  const cornerLums = [];
  for (const [cx, cy] of [
    [5, 5],
    [width - 16, 5],
    [5, height - 16],
    [width - 16, height - 16],
  ]) {
    for (let dy = 0; dy < 10; dy++) {
      for (let dx = 0; dx < 10; dx++) {
        const i = ((cy + dy) * width + (cx + dx)) * channels;
        cornerLums.push(lum(data[i], data[i + 1], data[i + 2]));
      }
    }
  }
  cornerLums.sort((a, b) => a - b);
  // 90th-percentile of corner samples — robust against a stray dark patch
  // in one corner, but biased toward the brightest "clean paper" value.
  const paperLum = cornerLums[Math.floor(cornerLums.length * 0.9)];

  // Build the RGBA output.
  const out = Buffer.alloc(width * height * 4);
  let nSeal = 0;
  for (let i = 0, o = 0; i < data.length; i += channels, o += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];

    // Seal stripper: red-dominant pixels (the chop body AND its darker outline
    // edge) go fully transparent. We use a looser threshold than before so the
    // edge antialiasing where red blends into dark grey is also caught.
    if (r - Math.max(g, b) > SEAL_THRESHOLD && r > g && r > b) {
      out[o] = r;
      out[o + 1] = g;
      out[o + 2] = b;
      out[o + 3] = 0;
      nSeal++;
      continue;
    }

    const l = lum(r, g, b);
    const darkness = paperLum - l; // positive = darker than paper
    const past = darkness - DEADBAND;
    let alpha =
      past <= 0 ? 0 : Math.min(255, Math.round((past * 255) / ROLLOFF));
    // Alpha floor: kill any sub-threshold leakage that survived the deadband.
    if (alpha > 0 && alpha < ALPHA_FLOOR) alpha = 0;

    out[o] = r;
    out[o + 1] = g;
    out[o + 2] = b;
    out[o + 3] = alpha;
  }

  await sharp(out, { raw: { width, height, channels: 4 } })
    .png()
    .toFile(outAbs);

  console.log(
    `  ${path.relative(ROOT, inAbs)} → ${path.relative(ROOT, outAbs)}  ` +
      `(paper lum ${paperLum.toFixed(1)}, deadband ${DEADBAND}, rolloff ${ROLLOFF}, floor ${ALPHA_FLOOR}, seal stripped ${nSeal} px)`,
  );
}
