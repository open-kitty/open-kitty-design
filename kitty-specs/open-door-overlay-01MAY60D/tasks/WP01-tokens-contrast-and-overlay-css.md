---
work_package_id: WP01
title: Tokens, contrast check and overlay CSS
dependencies: []
requirement_refs:
- FR-001
- FR-002
- FR-003
- FR-004
- FR-005
- FR-006
- FR-007
- NFR-001
- NFR-002
- NFR-003
- NFR-004
- NFR-005
- C-001
- C-002
- SC-002
- SC-003
planning_base_branch: issue-15-open-door
merge_target_branch: issue-15-open-door
branch_strategy: Planning artifacts for this mission were generated on issue-15-open-door. During /spec-kitty.implement this WP may branch from a dependency-specific base, but completed changes must merge back into issue-15-open-door unless the human explicitly redirects the landing branch.
subtasks:
- T001
- T002
- T003
- T004
- T005
- T006
- T007
phase: Phase 1 - Overlay
history:
- at: '2026-12-28T11:35:00Z'
  actor: claude
  action: Prompt generated via /spec-kitty.tasks
agent_profile: designer-dagmar
authoritative_surface: doc-kitty/
create_intent: []
execution_mode: code_change
owned_files:
- tokens/tokens.json
- tokens/tokens.css
- scripts/check-contrast.mjs
- doc-kitty/tokens.css
- doc-kitty/brand.css
- site/src/site.css
role: designer
tags: []
tracker_refs: []
---

# Work Package Prompt: WP01 - Tokens, contrast check and overlay CSS

## Do This First: Load Agent Profile

Load the `designer-dagmar` profile with the `/spk-charter-profile-load` skill
before reading anything else.

## Objective

Give the Doc Kitty overlay the Open Door treatments (FR-001 to FR-007): a
chapter opener for `title_backdrop` pages, a reading treatment, tables and the
machine-data footer, each from tokens whose contrast is checked.

## Context

- Spec: `../spec.md`; plan decisions 1-7: `../plan.md`; grounding:
  `../research/grounding.md`.
- Markup contract: grounding §2.10 (open-kitty.github.io,
  `op/open-door-grounding`, `.open-door/grounding-and-approach.md`).
- Operator rulings: measure 36rem at 16px (revised from 33rem); relative units where possible.

## Branch Strategy

Planning branch and final merge target: `issue-15-open-door` (single_branch
topology; no lanes). Implement with
`spec-kitty agent action implement WP01 --agent claude --mission open-door-overlay-01MAY60D`.

## Subtasks

### T001 Tokens

Add to `color.light` and `color.dark` in `tokens/tokens.json` (same values in
both for the `opener-*` keys: the opener is a plum plate in both themes):

- `opener-plate` `#2A1022`, `opener-scrim` `#2A1022CC`, `opener-text`
  `#FCF8ED`, `opener-text-muted` `#DCCFD3`, `opener-rule` `#F6C12B`,
  `opener-focus` `#F6C12B`, `opener-success` `#93CF9D`, `opener-warning`
  `#F0C46E`, `opener-info` `#8DC3E8`, `opener-neutral` `#C3B7BF`.
- `pill-bg`, `pill-text`, `pill-border`, `pill-hover-bg`, `pill-hover-text`,
  `pill-visited-text`, `pill-visited-border`: light `#F3EDE0`, `#74127F`,
  `#74127F`, `#74127F`, `#FFFDF8`, `#5B5059`, `#C9BBA3`; dark `#3B2142`,
  `#F6C12B`, `#F6C12B`, `#F6C12B`, `#170E10`, `#E4C6E7`, `#5A4655`.

Run `pnpm build:tokens`. Validation: `pnpm check` reports tokens up to date.

### T002 Contrast check

`scripts/check-contrast.mjs`: a colour with 8 hex digits is composited (sRGB,
as browsers blend) over `#FFFFFF` and over `#000000`; the pair's ratio is the
lower of the two. Add pairs: every `opener-*` text colour on `opener-scrim`
and on `opener-plate` (4.5), `opener-rule` and `opener-focus` on both (3);
`pill-text`, `pill-visited-text` on `pill-bg` (4.5), `pill-hover-text` on
`pill-hover-bg` (4.5), `pill-border` on `bg` (3), `focus` on `pill-bg` (3);
`text-strong` on `surface-2` (table header, 4.5); `gold` on `bg` (blockquote
rule, 3). Validation: a temporary alpha of `66` on the scrim must fail.

### T003 Measure and backdrop properties

`doc-kitty/tokens.css` `:root`: `--dk-width-content: 36rem`. Colour block:
`--dk-title-backdrop-scrim`, `--dk-title-backdrop-fg` from the opener tokens;
`--dk-title-backdrop-min-height`, `--dk-title-backdrop-radius` in `:root`.
Remove the 40rem block in `site/src/site.css`.

### T004 Opener

`header.dk-title--backdrop`: plate background, radius, overflow hidden, grid
with art and body in one cell; image `object-fit: cover`; body a flat scrim
plaque, inset; H1 in DINish display, cream; a short gold rule under the H1;
the band's text and status pill in opener colours (`.dk-band__status--*`
tones remapped); focus ring gold inside. Container query: below 30rem the
art becomes a 3:1 strip above the body, which sits on the plate.

### T005 Reading

Heading rhythm (space above greater than below), blockquote with a gold
inline-start rule, prose links underlined in every state (thicker on hover),
focus ring on the scroll region and footer, 1.5rem minimum targets in the
footer (2.75rem under `pointer: coarse`).

### T006 Tables

Header cells on `surface-2`, `text-strong`, semibold, start-aligned; hairline
row rules; `.dk-table-scroll` focus ring and themed scrollbar; stacked rows as
bordered cards with `data-label` labels in small caps, inside Doc Kitty's
container query (do not set the breakpoint).

### T007 Footer

`.dk-machine-data`: top rule and spacing; `.dk-machine-data__heading` in DINish
caps, `text-muted`; `a.dk-pill` in pill tokens with distinct hover, visited
and focus-visible.

## Definition of Done

- `pnpm check`, `build:site`, `build:site:neutral`, `check:sites` pass.
- No literal colour in `brand.css`; new sizes in rem or em except hairlines.
- No component override; no new packaged file.

## Reviewer guidance

Check each pair the CSS uses is in `contrast.pairs`; check the opener text never
sits on art without the scrim; check visited differs from rest by more than a
shade.
