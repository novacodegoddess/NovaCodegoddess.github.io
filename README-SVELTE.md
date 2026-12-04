# The Temple Is Svelte Now

As of 2026-12-03, novacodegoddess.com is built with **Svelte 5 + Vite**
(plain Vite multi-page build, not SvelteKit). The hand-rolled site it
replaced (`styles.css` / `site.js`) is gone from the root; the swap was
Caleb's call, made with the weight cost on the table (~2× per-page
HTML+CSS+JS, almost all of it the Svelte hydration runtime — see
`temple-src/SPIKE-REPORT.md` for the full measurement).

## Where the source lives

All source is in **`temple-src/`** in this repo:

- `src/` — components (`src/lib/`), page components (`src/pages/`),
  per-page client entries (`src/entries/`), and the data files
  `src/data/hunts.json` — **the single source of truth** for the numbers
  band and the trophy wall — and `src/data/receipts.json`, the broker
  job records baked into the Receipts page (fetched live from the
  broker API at build time; refresh by re-fetching, never by editing).
- The ten root HTML files in `temple-src/` (`index.html`,
  `huntress.html`, `empire.html`, `gallery.html`, `brokerage.html`,
  `tools.html`, `instruments.html`, `receipts.html`, `mind.html`, `oracle.html`) are the Vite entry shells; their
  `<head>`s are carried from the live pages.
- `public/` — files copied verbatim into the build output: the agent
  artifacts (`llms.txt`, `robots.txt`, `sitemap.xml`,
  `.well-known/agent-card.json`, `CNAME`, `.nojekyll`) and `assets/`
  (the image library). `public/hunts.json` is generated from
  `src/data/hunts.json` by the build's sync step — never edit it by hand.
- `scripts/gen-entries.mjs` — one-time generator that produced the entry
  shells from the old live pages. Not part of the build.

## How to build and ship

```sh
cd temple-src
npm ci          # or npm install — package.json + package-lock.json are pinned
npm run build   # sync data -> Vite build -> SSR prerender -> dist/
```

The build emits `temple-src/dist/`: ten prerendered static HTML pages
(real markup, readable with no JS) that the client entries hydrate, plus
hashed JS/CSS chunks under `assets/`. **What is served at the repo root
is that `dist/` output, copied over the root.** GitHub Pages serves the
root as-is.

## The one rule

**Never hand-edit the built files at the repo root** (the four HTML
pages, `hunts.json`, the hashed chunks under `assets/`). They are build
output. Change the source in `temple-src/`, rebuild, and copy the new
`dist/` over the root in the same commit. Content updates — new hunts,
new numbers — are edits to `temple-src/src/data/hunts.json` only; the
prerender generates the static fallbacks from it, so the wall and the
numbers band cannot drift from the data.
