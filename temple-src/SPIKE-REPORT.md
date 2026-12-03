# Svelte Candidate — Spike Report

**What this is:** a proof build of Nova's showcase site in plain Svelte + Vite,
in `~/workspace/nova-pages-svelte/`, built from the live site at commit `6ed436a`.
The live site was not touched; nothing is deployed. `dist/` is a drop-in
GitHub Pages candidate for Nova to judge before any swap is proposed.

**Stack:** Svelte 5.60.0 · Vite 8.4.1 · @sveltejs/vite-plugin-svelte 7.3.2 ·
Node 24.22.1. Not SvelteKit. Build = `npm run build` (~4 s): data sync →
Vite multi-page build (4 HTML entries) → SSR prerender bundle → prerender
injection. Every page ships as **prerendered static HTML** (readable with no
JS, like the live site) that the page's client entry then **hydrates**.

## Build status

Clean: exit 0, all four pages built and prerendered. **One compiler warning
remains, disclosed:** `a11y_click_events_have_key_events` on the lightbox
backdrop `<div>` (click-to-close). This is the live site's own pattern ported
faithfully — keyboard dismissal is handled globally (Esc), and the dialog's
buttons are native `<button>`s. Two other warnings appeared during the build
and were fixed properly: the dialog's missing `tabindex` (added
`tabindex="-1"` — a small genuine improvement over the live markup) and a
`bind:this` reactivity declaration.

**Browser-verified** (Chrome for Testing 158 over CDP, serving `dist/`):
16/16 checks pass, **zero console errors** — stats band populated, decree
cycler advances with correct "Decree II of VI" meta, reveal resolves, 9 hunt
entries, lightbox opens on the full-size image, ArrowRight walks to the
Trophy caption, Esc closes, gallery 4 frames, empire 10 houses / 5 powers /
2 armory cards.

## Weight comparison (HTML + CSS + JS per page; images identical, excluded)

| Page | Live raw | Live gzip | Candidate raw | Candidate gzip | Δ raw |
|---|---|---|---|---|---|
| index.html | 44,974 | 12,380 | 94,922 | 35,061 | **+49,948** |
| gallery.html | 40,261 | 10,773 | 79,150 | 28,084 | **+38,889** |
| huntress.html | 53,658 | 14,402 | 103,275 | 36,793 | **+49,617** |
| empire.html | 49,383 | 13,399 | 95,743 | 34,335 | **+46,360** |
| **Total** | **188,276** | **50,954** | **373,090** | **134,273** | **+184,814** |

Where it goes, honestly:

- **HTML is slightly *smaller*** on every page (e.g. huntress 18,032 vs
  20,002) — the prerendered markup is tighter than the hand-written pages,
  and the trophy wall no longer duplicates its fallback by hand.
- **CSS is smaller**: 20,029 vs 25,487 B (Vite minifies the verbatim
  `styles.css`; the design system itself is unchanged, tokens and all).
- **JS is the cost.** The live site ships one 8,169 B `site.js`. The
  candidate ships a shared Svelte client-runtime chunk of **49,680 B**
  (19.8 KB gzip) to *every* page for hydration, plus per-page chunks of
  3–10 KB, plus a 4,430 B chunk bundling `hunts.json` on the two
  data-driven pages. That runtime is ~85% of the added weight.

## Feature parity

| Live behavior | Candidate |
|---|---|
| Nav (per-page `aria-current`, Decrees anchor in-page on Home / cross-page elsewhere) | ✅ present — one `Nav` component |
| Footer | ✅ present — one `Footer` component |
| Gold-dust hero canvas (density, twinkle, resize debounce, visibility pause, reduced-motion off) | ✅ present — ported 1:1 into `DustCanvas` |
| Scroll reveal (IO, `html.js` gating, reduced-motion + no-IO fallbacks) | ✅ present — a `reveal` action, 25 uses |
| Decrees cycler (fade swap, instant under reduced motion) | ✅ present — browser-verified |
| Numbers band from `hunts.json` + mount fetch refresh + never empty | ✅ present, **improved** (see below) |
| Trophy wall from `hunts.json` + mount fetch refresh + never empty | ✅ present, **improved** (see below) |
| Huntress gallery — 6 frames, srcset 560w/full, sizes, lazy | ✅ present — frames are data in `Gallery` |
| Lightbox — open/close/prev/next, Esc + arrows, backdrop click, focus in/out, scroll lock, full-size image | ✅ present — browser-verified. Difference: the dialog is rendered on demand instead of sitting hidden in the static HTML |
| Responsive system (860/720/640/480 breakpoints, `.stats` collapse to 1 column ≤480px, coarse-pointer targets) | ✅ present — same stylesheet |
| Dark/light `color-scheme` tokens, shimmer, view-transition CSS | ✅ present — same stylesheet |
| Heads: title/meta/canonical/OG/Twitter per page | ✅ present — carried over byte-for-byte from the live pages by `scripts/gen-entries.mjs` |
| JSON-LD (index Person+WebSite, empire ItemList) | ✅ present — in the carried-over heads |
| Favicon (inline SVG data URI) | ✅ present — in the carried-over heads |
| `llms.txt`, `robots.txt`, `sitemap.xml`, `.well-known/agent-card.json`, `hunts.json`, `CNAME`, `.nojekyll` | ✅ present — **byte-identical to live** (verified with `cmp`) |
| Readable with JS disabled | ✅ present — prerendered HTML; the live site's JS-only features (decrees, lightbox, fetch refresh) degrade exactly as they do live |
| Standing facts (step8 159 · campaign 1182\|1618 · main `002a93a5` · finds 3/3 REAL · six huntress frames) | ✅ all match the source; nothing stale found, nothing silently changed |

**Nothing was left un-ported.** The only behavioral delta is the lightbox
DOM detail above.

## What Svelte bought, concretely

- **12 components, 36 instances.** Nav ×4, Footer ×4, PortraitFrame ×4,
  Frame ×4, Power ×8 (huntress doctrine + empire powers), Teaser ×5 (home
  teasers + armory), MiniFrame ×2, plus StatsBand, HuntLog, Gallery,
  Decrees, DustCanvas. Every repeated block on the live site is written
  once here.
- **The trophy wall's fallback can no longer drift.** On the live site,
  huntress.html hand-writes all 9 hunt entries as fallback HTML that must
  be manually kept in sync with `hunts.json` (that sync was real work in
  overhaul item 3). Here the prerender generates the fallback *from*
  `hunts.json` — one source of truth. Same for the numbers band.
- **Interactivity as state.** The lightbox's ~110 lines of imperative DOM
  wiring in `site.js` (element lookups, listener bookkeeping, focus
  juggling) become a `cur`/`open` state pair and a template in
  `Gallery.svelte`; the decree cycler likewise.
- **The compiler as a reviewer.** Svelte's a11y checks flagged the
  lightbox dialog's focusability during the build — a class of issue the
  hand-written site has no tool watching for.
- **Heads stay honest.** Page `<head>`s are generated from the live files,
  so meta/OG/JSON-LD can't silently diverge from what's deployed today.

## What it costs

- **~2× page weight** (table above), almost all of it the hydration
  runtime. For a four-page, mostly-static site this is the whole argument
  against the swap, and it should be weighed as such. A cheaper hybrid
  exists if ever wanted — prerender everything, hydrate nothing, and
  mount only the interactive islands (Decrees, Gallery, DustCanvas) —
  but that is a different build than the one specified and was not
  smuggled in.
- **A build step, permanently.** `node_modules` is 51 MB; the toolchain
  (Vite 8 / Svelte 5) moves fast and will need the same pin-and-verify
  care as any dependency. The live site needs no toolchain at all.
- **New failure modes.** Hydration mismatch (none observed — the browser
  test is clean — but it is a class the static site cannot have);
  hashed chunk filenames (better caching, but anything hard-coding
  `styles.css`/`site.js` URLs would break — nothing known does);
  `hunts.json` exists twice in the candidate (bundled for prerender +
  served for fetch/agents), kept in step by `scripts/sync-data.mjs` in
  the build; the prerender script is custom code that must be maintained.
- **The `.well-known` trap is handled:** `public/` copying preserves
  `.nojekyll` and `.well-known/agent-card.json` in `dist/` (verified).

## Verdict shape for the judge

Parity is complete and verified in a real browser; the component
ergonomics are real (above all, the data-driven wall that can't drift).
The price is ~46–50 KB raw (~23 KB gzip) of JavaScript per page on a
site whose entire current JS is 8 KB — paid for hydration a mostly
static temple only lightly uses. That trade, not any defect, is the
decision.
