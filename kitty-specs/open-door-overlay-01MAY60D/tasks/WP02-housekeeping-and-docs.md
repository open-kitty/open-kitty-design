---
work_package_id: WP02
title: Housekeeping, documentation and release notes
dependencies:
- WP01
requirement_refs:
- FR-008
- FR-009
- C-003
- SC-001
planning_base_branch: issue-15-open-door
merge_target_branch: issue-15-open-door
branch_strategy: Planning artifacts for this mission were generated on issue-15-open-door. During /spec-kitty.implement this WP may branch from a dependency-specific base, but completed changes must merge back into issue-15-open-door unless the human explicitly redirects the landing branch.
subtasks:
- T008
- T009
- T010
phase: Phase 2 - Housekeeping and docs
history:
- at: '2026-12-28T11:35:00Z'
  actor: claude
  action: Prompt generated via /spec-kitty.tasks
agent_profile: designer-dagmar
authoritative_surface: doc-kitty/index.ts
create_intent: []
execution_mode: code_change
owned_files:
- doc-kitty/index.ts
- docs/guides/use-with-doc-kitty.md
- docs/guides/colour.md
- docs/guides/typography.md
- docs/guides/accessibility.md
- docs/plans/follow-up.md
- CHANGELOG.md
- package.json
- site/package.json
- pnpm-workspace.yaml
- pnpm-lock.yaml
role: designer
tags: []
tracker_refs: []
---

# Work Package Prompt: WP02 - Housekeeping, documentation and release notes

## Do This First: Load Agent Profile

Load the `designer-dagmar` profile with the `/spk-charter-profile-load` skill
before reading anything else.

## Objective

FR-008 and FR-009: remove the stale Doc Kitty 0.9 workarounds and claims, and
document the Open Door treatment.

## Branch Strategy

Planning branch and final merge target: `issue-15-open-door` (single_branch).
Implement with
`spec-kitty agent action implement WP02 --agent claude --mission open-door-overlay-01MAY60D`.

## Subtasks

### T008 Theme object

`doc-kitty/index.ts`: `import type { DocKittyTheme } from
'@open-kitty/doc-toolkit/config'` (exported since Doc Kitty 0.10.0, #534);
`assets.favicon` as the package specifier of the shield; remove
`faviconForDocKitty()` and the node imports. Validation: the branded build's
`dk-theme-favicon.svg` is byte-identical to the shield.

### T009 Guides and plan

- `use-with-doc-kitty.md`: the supported range. On this branch 0.10.x is
  tested; it becomes `>=0.11.0 <0.12.0` once Doc Kitty 0.11.0 is published
  (the PR stays draft until then). Drop the "run from the site folder"
  favicon caveat (no longer true). Add a section on the Open Door treatment:
  `title_backdrop`, the measure, tables, footer.
- `colour.md`: the opener and pill tokens and their contrast.
- `typography.md`: the 36rem measure and its measurement.
- `index.ts`: `tokens: { '--dk-table-stack-below': '30rem' }` (coordinator-approved, Doc Kitty-confirmed).
- `accessibility.md`: worst-case scrim check, targets, visited/focus.
- `follow-up.md`: item 5 resolved; Doc Kitty items 1-2 released in 0.10.0;
  item 7 (pill colours) handled by the overlay.

### T010 Release notes

`CHANGELOG.md` section `[0.2.0]` (unreleased); `package.json` 0.2.0;
`site/package.json` pin and `pnpm-workspace.yaml` age-gate entry for the Doc
Kitty release in use.

## Definition of Done

- `pnpm check`, `reuse lint`, `build:site`, `build:site:neutral`,
  `check:sites` pass.
- No document claims "#534 not yet released" or `>=0.9.0 <0.10.0`.
