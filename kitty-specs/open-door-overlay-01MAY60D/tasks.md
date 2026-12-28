# Tasks: Open Door overlay treatment

Mission `open-door-overlay-01MAY60D`, branch `issue-15-open-door`
(single_branch). Spec: [spec.md](spec.md). Plan: [plan.md](plan.md).

## Subtask Index

| ID | Description | WP | Parallel |
|----|-------------|----|----------|
| T001 | Opener and pill tokens in tokens.json, regenerate tokens.css | WP01 | |
| T002 | Translucent worst-case support in check-contrast.mjs, new pairs | WP01 | |
| T003 | Measure and title-backdrop properties in doc-kitty/tokens.css; drop site override | WP01 | |
| T004 | Chapter opener CSS | WP01 | |
| T005 | Reading CSS: headings, blockquote, links, focus, targets | WP01 | |
| T006 | Tables CSS: header, rows, scroll region, stacked rows | WP01 | |
| T007 | Footer CSS: machine-data headings and pills | WP01 | |
| T008 | Theme object: exported type and favicon specifier | WP02 | [P] |
| T009 | Doc Kitty guide, follow-up plan, colour/typography/accessibility guides | WP02 | |
| T010 | Changelog, version 0.2.0, site pin and age-gate entry | WP02 | |

## Phase 1: Overlay

### WP01 - Tokens, contrast check and overlay CSS

Prompt: [tasks/WP01-tokens-contrast-and-overlay-css.md](tasks/WP01-tokens-contrast-and-overlay-css.md)

- Goal: the four treatments (opener, reading, tables, footer) and the colours
  they read, every pair checked. Priority P1.
- Independent test: `pnpm check` passes with the new pairs listed in
  `check:contrast --verbose`; the fixture pages render as the spec says.
- Subtasks:

T001 Opener and pill tokens in tokens.json, regenerate tokens.css (WP01)
T002 Translucent worst-case support in check-contrast.mjs, new pairs (WP01)
T003 Measure and title-backdrop properties in doc-kitty/tokens.css; drop site override (WP01)
T004 Chapter opener CSS (WP01)
T005 Reading CSS: headings, blockquote, links, focus, targets (WP01)
T006 Tables CSS: header, rows, scroll region, stacked rows (WP01)
T007 Footer CSS: machine-data headings and pills (WP01)

- Dependencies: none.
- Risks: Doc Kitty's final markup may differ from §2.10; Starlight's heading and
  table selector specificity.

## Phase 2: Housekeeping and docs

### WP02 - Housekeeping, documentation and release notes

Prompt: [tasks/WP02-housekeeping-and-docs.md](tasks/WP02-housekeeping-and-docs.md)

- Goal: no stale claim about Doc Kitty; the guides and the changelog describe
  the treatment. Priority P2.
- Independent test: `faviconForDocKitty` is gone, the branded build's favicon
  is byte-identical to the shield, `check:sites` passes.
- Subtasks:

T008 Theme object: exported type and favicon specifier (WP02)
T009 Doc Kitty guide, follow-up plan, colour/typography/accessibility guides (WP02)
T010 Changelog, version 0.2.0, site pin and age-gate entry (WP02)

- Dependencies: WP01 (the docs describe its tokens and CSS).
- Risks: the 0.11.0 pin waits on a Doc Kitty release; the PR stays draft.
