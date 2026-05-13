#!/usr/bin/env node
// Style exploration for the parable illustrations.
//
// Generates a 3 × 2 grid via OpenAI gpt-image-2:
//   abstraction:  sengai (1-2 strokes) | muqi (suggestion) | tohaku (atmospheric wash)
//   color:        mono (sumi only)     | seal (one vermillion chop)
//
// We use a single shared subject — one horse — so the only variables are the
// hand and the palette. After picking a winner, the chosen image will be passed
// as `image[]` reference on subsequent beat generations so the hand stays
// coherent across the five illustrations on the site.
//
// Endpoint: POST /v1/images/generations (no reference image yet; that comes
// after we pick a style). gpt-image-2 returns base64-encoded PNG.
//
// Run:
//   OPENAI_API_KEY=... node scripts/explore-illustrations.mjs
//
// Output: public/explorations/<abstraction>-<color>.png

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const OUT_DIR = path.resolve(ROOT, "public/explorations");
const OPENAI_URL = "https://api.openai.com/v1/images/generations";
const SIZE = "1024x1024";
const QUALITY = "low"; // exploration only — fast + cheap

if (!process.env.OPENAI_API_KEY) {
  console.error("ERROR: OPENAI_API_KEY missing from environment.");
  process.exit(1);
}

fs.mkdirSync(OUT_DIR, { recursive: true });

const SUBJECT =
  "A single horse — body and motion only — off-center on the canvas.";

const ABSTRACTION = {
  sengai: [
    "Style: Zen sumi-e in the spirit of Sengai Gibon.",
    "Reduce the horse to two or three confident gestural brushstrokes.",
    "Almost calligraphic abstraction — mass and motion, not anatomy.",
    "The horse should occupy no more than one quarter of the canvas.",
  ].join(" "),
  muqi: [
    "Style: Song-dynasty ink painting in the spirit of Mu Qi.",
    "The horse is recognizable but rendered with great restraint — a soft tonal ink wash for the body, a few decisive strokes for legs and mane.",
    "Subject feels emergent from the paper rather than drawn on top of it.",
  ].join(" "),
  tohaku: [
    "Style: atmospheric ink wash in the spirit of Hasegawa Tōhaku's Pine Trees screen.",
    "Layered washes from pale silvery grey to deep sumi black; the horse partially dissolves into negative space and mist.",
    "Mist and emptiness are the painting; the horse is what they reveal.",
  ].join(" "),
};

const COLOR = {
  mono:
    "Pure monochrome sumi black ink only. No other color whatsoever. No red.",
  seal:
    "Pure monochrome sumi black ink for the painting itself, plus a single small vermillion-red Chinese painter's chop (a square red seal with stylized seal-script characters inside) stamped near one corner — that is the only color allowed.",
};

const COMMON = [
  "Traditional East Asian sumi-e ink-wash painting on warm off-white paper (#f3eee2 tonality), with visible paper warmth and grain.",
  "Vast negative space — at least seventy percent of the canvas is empty paper. The empty space is part of the composition, not background.",
  "Asymmetric composition. Wabi-sabi imperfection. Visible brush texture, ink-bleed at edges, occasional dry-brush striations.",
  "Tonal range only — pale wash to dense black. NO outlines. NO flat color fills. NO double-line ink drawing.",
  "Absolutely no Western illustration style, no anime, no manga, no woodblock print, no cartoon, no comic, no realism, no photographic detail, no painterly oil texture.",
  "Square aspect, centered margins, parchment color extends to all edges (no white border, no frame).",
].join(" ");

const CELLS = [];
for (const [absKey, absLine] of Object.entries(ABSTRACTION)) {
  for (const [colKey, colLine] of Object.entries(COLOR)) {
    CELLS.push({
      id: `${absKey}-${colKey}`,
      prompt: [SUBJECT, absLine, colLine, COMMON].join(" "),
    });
  }
}

console.log(`gpt-image-2 style exploration`);
console.log(`  cells:    ${CELLS.length}`);
console.log(`  size:     ${SIZE}`);
console.log(`  quality:  ${QUALITY}`);
console.log(`  out:      ${path.relative(ROOT, OUT_DIR)}`);
console.log("");

const t0 = Date.now();
const results = await Promise.allSettled(
  CELLS.map((cell, i) => generateCell(cell, i, CELLS.length)),
);

let ok = 0;
let fail = 0;
for (const r of results) {
  if (r.status === "fulfilled") ok++;
  else {
    fail++;
    console.error(`  FAILED: ${r.reason?.message ?? r.reason}`);
  }
}

const dt = ((Date.now() - t0) / 1000).toFixed(1);
console.log("");
console.log(`done in ${dt}s — ${ok} written, ${fail} failed.`);
if (fail > 0) process.exit(1);

async function generateCell(cell, i, n) {
  const outPath = path.join(OUT_DIR, `${cell.id}.png`);
  console.log(`[${i + 1}/${n}] ${cell.id} → ${path.relative(ROOT, outPath)}`);

  const body = {
    model: "gpt-image-2",
    prompt: cell.prompt,
    size: SIZE,
    quality: QUALITY,
    n: 1,
    output_format: "png",
  };

  const res = await fetch(OPENAI_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`${cell.id}: HTTP ${res.status}: ${text.slice(0, 400)}`);
  }
  const json = await res.json();
  const b64 = json?.data?.[0]?.b64_json;
  if (!b64) throw new Error(`${cell.id}: missing b64_json in response`);
  fs.writeFileSync(outPath, Buffer.from(b64, "base64"));
  console.log(`        ${cell.id} done`);
}
