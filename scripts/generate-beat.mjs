#!/usr/bin/env node
// Generate a single beat illustration anchored on a chosen style reference.
//
// Endpoint: POST /v1/images/edits with model=gpt-image-2 and image[]=<refs>.
// The reference image isn't identity (there's no character to preserve) — it's
// pure style anchor. The model treats it as "render the new subject in this
// same hand." Same pattern as the faceplate generator.
//
// Run:
//   node scripts/generate-beat.mjs \
//     --reference public/explorations/sengai-seal.png \
//     --subject "an old farmer, stooped" \
//     --out public/beats/01-farmer.png
//
// Multiple --reference flags allowed.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const OPENAI_URL = "https://api.openai.com/v1/images/edits";

function parseArgs(argv) {
  const out = { references: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--reference") out.references.push(argv[++i]);
    else if (a === "--subject") out.subject = argv[++i];
    else if (a === "--out") out.out = argv[++i];
    else if (a === "--quality") out.quality = argv[++i];
    else if (a === "--size") out.size = argv[++i];
  }
  return out;
}

const ARGS = parseArgs(process.argv.slice(2));
if (!process.env.OPENAI_API_KEY) {
  console.error("ERROR: OPENAI_API_KEY missing.");
  process.exit(1);
}
if (ARGS.references.length === 0) {
  console.error("ERROR: at least one --reference is required.");
  process.exit(1);
}
if (!ARGS.subject) {
  console.error("ERROR: --subject is required.");
  process.exit(1);
}
if (!ARGS.out) {
  console.error("ERROR: --out is required.");
  process.exit(1);
}

const SIZE = ARGS.size || "1024x1024";
const QUALITY = ARGS.quality || "low";
const OUT = path.resolve(ROOT, ARGS.out);

const STYLE_CLAUSE = [
  "Render the new subject in the exact same hand, palette, and composition logic as the reference image:",
  "Zen sumi-e ink-wash painting on warm off-white paper (#f3eee2 tonality).",
  "Two or three confident calligraphic brushstrokes carry the whole subject — mass and motion, not anatomy.",
  "Vast negative space (at least 70% empty paper). Asymmetric, off-center composition.",
  "Pure monochrome sumi black ink for the painting. No painter's chop. No red seal. No stamp. No signature.",
  "Visible brush texture, ink-bleed, wabi-sabi imperfection.",
  "Tonal range only — no outlines, no flat color fills, no double-line drawing.",
  "Absolutely no Western illustration style, no anime, no manga, no woodblock print, no cartoon, no realism.",
  "Square aspect; parchment color extends to all edges (no white border, no frame).",
].join(" ");

const PROMPT = `${ARGS.subject}. ${STYLE_CLAUSE}`;

fs.mkdirSync(path.dirname(OUT), { recursive: true });

console.log(`generate-beat`);
console.log(`  subject:    ${ARGS.subject}`);
console.log(`  references: ${ARGS.references.join(", ")}`);
console.log(`  out:        ${path.relative(ROOT, OUT)}`);
console.log(`  size:       ${SIZE}`);
console.log(`  quality:    ${QUALITY}`);
console.log("");

const form = new FormData();
form.append("model", "gpt-image-2");
form.append("prompt", PROMPT);
form.append("size", SIZE);
form.append("quality", QUALITY);
form.append("n", "1");
form.append("output_format", "png");

for (const ref of ARGS.references) {
  const abs = path.resolve(ROOT, ref);
  if (!fs.existsSync(abs)) {
    console.error(`ERROR: reference not found: ${ref}`);
    process.exit(1);
  }
  const buf = fs.readFileSync(abs);
  form.append(
    "image[]",
    new Blob([buf], { type: "image/png" }),
    path.basename(abs),
  );
}

const t0 = Date.now();
const res = await fetch(OPENAI_URL, {
  method: "POST",
  headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
  body: form,
});

if (!res.ok) {
  const text = await res.text();
  console.error(`HTTP ${res.status}: ${text.slice(0, 600)}`);
  process.exit(1);
}
const json = await res.json();
const b64 = json?.data?.[0]?.b64_json;
if (!b64) {
  console.error(`unexpected response: ${JSON.stringify(json).slice(0, 400)}`);
  process.exit(1);
}
fs.writeFileSync(OUT, Buffer.from(b64, "base64"));
const dt = ((Date.now() - t0) / 1000).toFixed(1);
console.log(`done in ${dt}s — wrote ${path.relative(ROOT, OUT)}`);
