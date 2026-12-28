# Implementation Plan: Open Door overlay treatment

**Branch**: `issue-15-open-door` | **Date**: 2026-12-28 | **Spec**: [spec.md](spec.md)
**Input**: Mission specification and `research/grounding.md`

## Summary

Extend the Doc Kitty overlay (`doc-kitty/brand.css`, `doc-kitty/tokens.css`)
and the tokens (`tokens/tokens.json`) with four treatments: chapter opener,
reading, tables and footer. Extend the contrast check to translucent colours.
Then remove the stale Doc Kitty 0.9 workarounds and document the result. CSS and
tokens only. The new Doc Kitty markup is verified on fixtures that rewrite this
site's built HTML into the §2.10 shapes, with the real chapter masters loaded
from a scratch folder.

## Technical Context

**Language/Version**: CSS (custom properties, `:where()`, `:has()`, container
queries), TypeScript type import, Node 22 ESM scripts
**Primary Dependencies**: Doc Kitty `@open-kitty/doc-toolkit` 0.10.0 now,
0.11.0 once released; Astro 7 and Starlight 0.42 through it
**Storage**: n/a
**Testing**: `pnpm check` (tokens, contrast, assets), `reuse lint`,
`build:site`, `build:site:neutral`, `check:sites`; a scratch Playwright check
(not committed) for the rendered evidence and the scrim-pixel contrast
**Target Platform**: Doc Kitty documentation sites, evergreen browsers
**Project Type**: single package plus its guidance site
**Performance Goals**: no new font files or images; CSS only
**Constraints**: no illustration in the package; no component overrides;
relative units (the Operator, 28 Dec); Doc Kitty owns layout
**Scale/Scope**: 4 source files, about 300 lines of CSS, 30 tokens

## Charter Check

No charter exists (`.kittify/charter/charter.yaml` absent). Gates applied
instead: the brief's non-goals, this repository's ADR-0001 (overlay through
the published theme contract only), and the invariants in the grounding note.
None is violated by this plan.

## Design decisions

Revised 28 December after Doc Kitty published its markup and neutral CSS
(doc-kitty#569; `contracts/open-door-surfaces.md`): Doc Kitty owns layout, the
theme supplies tokens and cosmetics.

1. **The opener's text sits on a plum panel.** Doc Kitty overlays the full-width
   body on the art from 30rem and paints `--dk-title-backdrop-scrim` as the
   body's background. The theme makes that a hard-edged panel over the start
   62% (`#2A1022CC`, flat, never fading) and pads the body's end side so the
   text stays on it; the panel follows the writing direction. The art's
   fallback is the plum plate `#2A1022`. Wide-layout cosmetics (title size,
   gold rule, outlined status pill) are screen-only, so Doc
   Kitty's print reset holds.
2. **The scrim's contrast is a guaranteed bound.** `check-contrast.mjs`
   composites a translucent colour over pure white and over pure black and
   checks the worse ratio. At alpha 0.8 every opener text colour clears 4.5:1
   over white, so over any image. The rendered check measures the real pixels as
   a second witness.
3. **Opener tokens are mode-invariant.** Same values in `color.light` and
   `color.dark`; status tones are the dark-theme values.
4. **Narrow columns follow Doc Kitty**: below 30rem the art is a 3:1 crop above
   the text, in the page's colours.
5. **Measure 36rem** (Operator ruling, revised from 33rem). `--dk-width-band`
   keeps 50rem and the band fills the narrower column. The site's 40rem
   override goes.
6. **Footer pills** take `--ok-color-pill-*` tokens: light purple `#74127F` on
   parchment `#F3EDE0`, dark gold `#F6C12B` on subdued plum `#3B2142`. Hover
   fills, visited changes hue (light `#5B5059`, dark `#E4C6E7`) and quiets the
   edge, focus draws the ring. `[href]` lifts the rules over Doc Kitty's scoped
   component styles. Doc Kitty styles the group headings; the theme sets their
   face.
7. **Tables**: header on `surface-2` in `text-strong`; hairline rows (Starlight's
   tint kept inside asides); the region's thumb in `border-control`. Doc Kitty
   emits the stacked state; the theme sets `--dk-table-stack-below: 30rem`
   through its `tokens` and styles the label (Doc Kitty's label selector).
8. **Housekeeping**: `import type { DocKittyTheme }` from the toolkit; the
   favicon as a package specifier. The guide states `>=0.11.0 <0.12.0` once
   0.11.0 is published; until then 0.10.x, and the PR stays draft.

## Project Structure

### Documentation (this mission)

```
kitty-specs/open-door-overlay-01MAY60D/
├── spec.md
├── plan.md
├── research/grounding.md
└── tasks/
```

### Source Code (repository root)

```
doc-kitty/
├── index.ts        # theme object: type import, favicon specifier
├── tokens.css      # --dk-* mapping: + width, title-backdrop properties
└── brand.css       # + opener, reading, tables, footer
tokens/tokens.json  # + opener-*, pill-* colours and their pairs
tokens/tokens.css   # regenerated
scripts/check-contrast.mjs  # + translucent worst case
site/src/site.css   # − 40rem override
docs/guides/{typography,colour,accessibility,use-with-doc-kitty}.md
docs/plans/follow-up.md, CHANGELOG.md, package.json (0.2.0)
```

**Structure Decision**: the existing single package. No new packaged file,
so the publish allowlist is unchanged.

## Complexity Tracking

No violations.

## Implementation Concern Map

### IC-01: Tokens and the contrast check

- **Purpose**: the colours every treatment reads, checked in both modes, with
  a worst-case bound for the translucent scrim.
- **Relevant requirements**: FR-002, FR-003, NFR-003, NFR-004
- **Affected surfaces**: `tokens/tokens.json`, `tokens/tokens.css`, `scripts/check-contrast.mjs`
- **Sequencing/depends-on**: none
- **Risks**: an 8-digit hex in `tokens.css` needs evergreen browsers (it
  has them all since 2017).

### IC-02: Overlay CSS

- **Purpose**: opener, reading, tables and footer on Doc Kitty's classes.
- **Relevant requirements**: FR-001, FR-004, FR-005, FR-006, FR-007, NFR-001, NFR-002
- **Affected surfaces**: `doc-kitty/brand.css`, `doc-kitty/tokens.css`, `site/src/site.css`
- **Sequencing/depends-on**: IC-01
- **Risks**: the final Doc Kitty markup may differ from §2.10 (coordinator
  asked 28 Dec); Starlight selector specificity for headings and tables.

### IC-03: Housekeeping and documentation

- **Purpose**: no stale claim about Doc Kitty; the guides describe the treatment.
- **Relevant requirements**: FR-008, FR-009
- **Affected surfaces**: `doc-kitty/index.ts`, `docs/**`, `CHANGELOG.md`, `package.json`, `site/package.json`, `pnpm-workspace.yaml`
- **Sequencing/depends-on**: IC-02 for the docs; the range bump waits on Doc Kitty 0.11.0
- **Risks**: the final pin needs a published release (draft until then).

### IC-04: Rendered verification (scratch, not committed)

- **Purpose**: evidence in light and dark at 1440, 1024 and 390 px; scrim
  contrast on real pixels.
- **Relevant requirements**: SC-002, SC-003, NFR-004
- **Affected surfaces**: scratch fixtures and a Playwright script outside the repository
- **Sequencing/depends-on**: IC-02
- **Risks**: fixtures approximate Doc Kitty's final markup; re-run on its
  published build before the PR is marked ready.
