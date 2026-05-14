@AGENTS.md

# maybe.pub — a Taoist parable

A single-page presentation of the classic "maybe yes, maybe no" Taoist parable.
Lives at https://maybe.pub. Maintained by Pete Petrash as a personal
reference link.

## Aesthetic — non-negotiable

- Sumi ink (`#1f1b16`) on warm parchment (`#f3eee2`). No pure black, no pure white.
- Faded vermillion (`#a33d2a`) is the ONLY accent color. Used for the
  hero title "Maybe" (`.hero-title`), the word "Maybe" inside the parable
  (`.maybe`), and the closing 未必 (`.closing-mark`) — the title and 未必
  are bookends framing every "Maybe" between. Do not introduce it
  elsewhere.
- No seals on illustrations. The post-processor strips them — keep it that way.
- Restraint is the design: ample negative space, no chrome, no decoration.
- 5 illustrations on narrative beats; dialogue beats stay text-only.
- Color tokens in `app/globals.css :root`. Three text tiers: `--ink`,
  `--ink-muted`, `--ink-faint`.
- Type scale tokens `--type-*` in `:root`. Don't introduce ad-hoc font sizes.
- Body face: Spectral italic. CJK face: Noto Serif TC. Both via `next/font/google`.

## Illustration pipeline

```
generate-beat.mjs  →  public/beats/NN-name.png  (raw, cream bg, has seal)
        ↓
key-out-bg.mjs     →  public/illustrations/NN-name.png  (transparent, no seal)
        ↓
<Illustration src="/illustrations/NN-name.png" /> in app/page.tsx
```

1. `node scripts/generate-beat.mjs --reference public/explorations/sengai-seal.png --subject "..." --out public/beats/NN-name.png`
   Uses gpt-image-2 via `/v1/images/edits`, anchored on `sengai-seal.png` as
   the style reference. The reference is the original (with seal) — that's
   how the model "sees" the hand. The keyer strips the seal afterward.
2. `node scripts/key-out-bg.mjs --in public/beats/NN-name.png --out public/illustrations/NN-name.png`

`OPENAI_API_KEY` lives in shell env; no `.env.local` needed.

## Background blending — read before touching illustrations

The model paints on ~`#e5d6bc` cream, NOT our `#f3eee2` parchment. Plain
`mix-blend-mode: multiply` leaves a visibly darker square because multiplying
two non-white colors darkens. We use transparent PNGs via **luminance-based
alpha keying** — see `scripts/key-out-bg.mjs` for the math:

- deadband 45 (luminance units below paper baseline = still paper, α=0)
- rolloff 25 (ramp 0→255 over this many lum units past deadband)
- alpha-floor 40 (anything below snaps to 0 — kills haze)
- seal-threshold 18 (red-dominant pixels → α=0, strips the vermillion chop)

Raise deadband to kill more paper texture. Lower seal-threshold to catch
fainter red anti-aliased edges.

## Internal pages

- `/review` — illustration QA: keyed vs raw comparison + original 6-cell
  style exploration grid. Not linked from `/`; disallowed in robots.txt.

## Deployment

- Vercel scope: **team-pete**. Check with `vercel teams ls` (look for ✔
  next to `team-pete`); switch with `vercel switch team-pete` if needed.
- `vercel --prod --yes` from project root.
- Deployment Protection is "Preview Deployments only" — production at
  `maybe.pub` is public; preview deploys require Vercel login.
- `maybe.pub` apex 307-redirects to `www.maybe.pub` (Vercel default).

## SEO surface

- Full metadata + JSON-LD `ShortStory` schema in `app/layout.tsx`.
  `alternateName` lists every name the parable is known by — keep this
  current if you learn of more.
- Dynamic OG image at `app/opengraph-image.tsx` — fetches Spectral
  Italic TTF from `google/fonts` GitHub at build time. If that URL
  ever 404s, bundle a local font file instead.
- Favicon at `app/icon.tsx`.
- `app/sitemap.ts` and `app/robots.ts` (auto-routed by Next.js).
- `public/llms.txt` — markdown brief for LLM crawlers, includes the full
  parable text and all known alternate names. Update this if the story
  text or attribution changes.
- Hidden `<aside className="sr-only">` at top of `app/page.tsx` provides
  keyword-rich context (Sai Weng shi ma, Huainanzi, etc.) to crawlers
  without disrupting the visible design.

## Gotchas (we've already hit these)

- Dev server picks the first free port (3000, 3001…). Check stdout.
- Turbopack HMR can stale on CSS rewrites. If changes don't appear after
  a save, kill the dev server, `rm -rf .next`, and restart.
- Next 16 `<Image>` requires `localPatterns` config to allow query
  strings on local images. `/review` uses plain `<img>` instead so its
  cache-bust `?v=mtime` queries work without configuring Next.
- `vercel project rm` needs an interactive y/N confirmation — pipe
  `echo "y" |` to script it. The `--yes`/`-y` flag doesn't exist.

## Common ops cheat-sheet

| Task | Path |
|------|------|
| Add an illustration | Generate + key (pipeline above), then add `<section className="beat beat--illustrated">` in `app/page.tsx` |
| Tune typography | Edit `--type-*` tokens in `app/globals.css :root` |
| Change paper color | Edit `--parchment` in `app/globals.css`. Illustrations are transparent — they'll inherit. |
| Regenerate single beat | Edit prompt in a fresh `generate-beat.mjs` invocation, re-key, verify on `/review` |
| Re-process all keyings | `node scripts/key-out-bg.mjs --in-dir public/beats --out-dir public/illustrations` |
