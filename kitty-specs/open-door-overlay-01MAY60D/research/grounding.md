# Grounding: Open Door overlay treatment (#15)

Read-only pass, 28 December 2026, before the spec. Revisions:
open-kitty-design `7255cce` (v0.1.1) plus the init commit; doc-kitty `349610b`
(v0.10.0); open-kitty.github.io `op/open-door-grounding` (§2.10, including the
28 December clarification on `--dk-table-stack-below`) and
`open-door-chapter-art` `af23829` (the three chapter masters).

## Target files and what they own

| File | Lines | Owns |
| --- | --- | --- |
| `doc-kitty/index.ts` | 82 | The `DocKittyTheme` object: CSS order, logo, favicon |
| `doc-kitty/tokens.css` | 74 | `--dk-*` → `--ok-*` mapping, per mode |
| `doc-kitty/brand.css` | 57 | Chrome beyond tokens: heading face, header rule, link underline, inline code, focus |
| `tokens/tokens.json` | 339 | The single source of `--ok-*` values and the contrast pairs |
| `scripts/check-contrast.mjs` | 43 | WCAG check of `contrast.pairs`, both modes (74 pairs) |
| `scripts/assert-sites.mjs` | 58 | Branded vs neutral build |
| `site/src/site.css` | 106 | Site-only layer; holds the 40rem measure today |
| `docs/guides/use-with-doc-kitty.md` | 84 | Supported Doc Kitty range (`>=0.9.0 <0.10.0`, stale) |
| `docs/plans/follow-up.md` | 113 | Items 5 (measure) and Doc Kitty 1–2 (#534, stale) |

## Invariants to keep

- **No illustration in the package.** Purple Paws art is all rights reserved
  (`LICENSING.md`, `REUSE.toml` `.github/assets/**`). The publish allowlist
  (`publish.yml`) only admits `doc-kitty/[a-z-]+.(css|ts)`, tokens, fonts, the
  shield. New overlay files must match those patterns. The masters are used
  only from a scratch folder for verification.
- **The overlay uses Doc Kitty's published contract only** (`index.ts`
  header; ADR-0001). It sets `--dk-*`, never `--sl-*`. Brand chrome goes in
  `brand.css` on classes Doc Kitty or Starlight emit. No component overrides
  (brief §3).
- **Every colour value lives in `tokens.json`** and is checked by
  `check-contrast.mjs`; `brand.css` uses only `--dk-*`/`--ok-*`.
- **Flat colour, no gradients, no glows** (`brand.css` header). A scrim over art
  is functional, so this mission states how it keeps or departs from the rule.
- **Neutral build carries no trace** of the theme (`assert-sites.mjs`).
- **ADR-0053**: one column for all content; `--dk-width-band` (50rem) is a
  `max-width` on the band and hero. A column narrower than 50rem makes the
  band simply fill the column (it never overflows), so the "clamp" means the
  band and hero lose their own narrower measure.
- **Doc Kitty owns table semantics and the stack breakpoint**: §2.10
  clarification. `--dk-table-stack-below` is read at build time from a theme's
  `tokens` object; the stacked layout is a container query on
  `.dk-table-scroll`. Setting it in `customCss` does not move it.

## Gates and how to keep them green honestly

- `pnpm check`: tokens up to date, contrast pairs, asset inventory. New colour
  tokens go through `tokens.json` → `pnpm build:tokens`; new pairs into
  `contrast.pairs`. Scrim text pairs need a token for the scrim's effective
  colour. The real pixels are checked separately in a rendered build (a token
  pair alone does not prove text over art).
- `reuse lint` (CI): the `**` MIT catch-all covers `.kittify/` and
  `kitty-specs/`. Compliant after init (77/77).
- `build:site`, `build:site:neutral`, `check:sites`: green on 0.9.1 and on
  0.10.0 (baseline run 28 December).
- No unit tests exist; no screenshot or line-count ratchets are to be added.

## Doc Kitty surface the overlay styles (0.10.0, plus §2.10)

- Band: `.dk-band`, `.dk-band__status--{success|warning|neutral|info}`,
  `.dk-band__updated`, `.dk-band__desc`; scoped Astro styles set pill shape.
- Footer: `nav.dk-machine-links` (plain links, min 24px targets, ring
  `currentColor`), `nav.dk-page-formats` with `a.dk-pill.dk-pill--neutral`. The
  `.dk-pill` look comes from the theme. Under the Open Kitty overlay
  **`.dk-pill` is unstyled today** (only the Spec Kitty theme defines it), so
  page-format pills render as plain links. `:where()` fallback ring is designed
  to lose to a theme's `a.dk-pill:focus-visible`.
- Tables: Starlight only (`display:block; overflow:auto`). §2.10 adds
  `.dk-table-scroll[role=region][tabindex=0]` and `.dk-table--stack` with
  `td[data-label]`.
- Title: §2.10 `header.dk-title.dk-title--backdrop[data-dk-title-backdrop]`,
  `.dk-title__art > img.dk-title__img`, `.dk-title__body`; properties
  `--dk-title-backdrop-{scrim,fg,min-height,radius}`.

## The art (verification only)

Three 2172×724 masters. Each keeps the left ~40–45% dark plum and nearly empty
(where text sits), with the subject on the right (council table, workbench,
compass rose). Text placed left over a flat plum scrim reads; text across the
right half would cross bright lantern and window highlights.

## Doc Kitty 0.10.0 facts relevant to housekeeping

- `DocKittyTheme` is exported from `@open-kitty/doc-toolkit/config`, and a theme
  favicon package specifier resolves from the consumer (#534, released in
  0.10.0, CHANGELOG). Verified: with the specifier, the branded build emits
  `dk-theme-favicon.svg` byte-identical to the shield. So the derived type and
  `faviconForDocKitty()` go.

## Discovery: similar surfaces

| Surface | Disposition |
| --- | --- |
| `.dk-page-formats` pills, `.dk-machine-links` (default blue under every theme: follow-up.md Doc Kitty 7) | In scope now (footer treatment) |
| `.dk-band__status` pill in the plain title band | In scope: shares the pill look with the opener pill |
| `.dk-hero` figure (hero_image) | No change: unaffected by the backdrop; already bordered |
| Expressive Code frames (#6) | Out of scope; stays issue #6 |
| `dk:site-footer` band (#7) | Out of scope; stays issue #7. The machine-data footer is not that slot |
| Persona pages (#3), decks (#9), diagrams (#5) | Out of scope; unchanged |
| `site/src/site.css` measure (40rem) | In scope: moves into the overlay once set deliberately |

## Discovery: tracked issues

- Closes: open-kitty-design#15.
- Refs: doc-kitty#562, #563, #564 (markup this styles); site #2 (axe in CI,
  pairs with this work); grounding §2.4.
- Related, not folded: #6, #7, #3, #5, #9 (above). No duplicates found among
  this repository's 15 issues.
- Supersedes: follow-up.md item 5 (measure) and Doc Kitty items 1–2 (#534).

## 90-day churn

The repository is three days old: every target file was written 26 December
2026 (v0.1.0, v0.1.1, the 0.9.1 move). No sibling run touches these files; the
Doc Kitty performer works in doc-kitty only.

## Governance context

No charter (`.kittify/charter/charter.yaml` absent; `spec-kitty charter context`
returns nothing). The Operator ruled on 28 December to initialize Spec Kitty and
run this as a Mission. Guidance comes from the brief, the grounding document,
this repository's docs, and the Spec Kitty internal procedures
(semi-auto-delivery, mission-wrap-up-sequence).
