---
title: "Follow-up work"
description: "The scoped next steps after the initial package, by repository."
doc_status: active
updated: 2026-12-26T00:00:00Z
kind: Planning
authors:
  - process:claude-code
---

# Follow-up work

Each item names its repository and the issue it belongs to. None of it is a
universal gate.

## This repository

1. **Publish 0.1.0 to GitHub Packages**, once the repository exists and the
   Operator approves a release.
2. **Pages**: `.github/workflows/pages.yml` deploys the branded site after
   `ci` succeeds on `main`. It needs Pages enabled with GitHub Actions as its
   source.
3. **A social-card image** (1200×630 PNG) for documentation sites, made from
   the shield and DINish.
4. **Code blocks**: Doc Kitty's code frames (Expressive Code) keep their own
   blue-grey palette; map them to the Open Kitty surfaces.
5. **Body size**: DINish sets slightly smaller than the system face at the same
   size. Check reading comfort with readers before adjusting the scale.
6. **Ask before adding**: a Fira Code alternative, more DINish weights, or the
   organisation card and banners. Each needs a consumer first.

## Doc Kitty (doc-kitty#533)

1. and 2. **In review as doc-kitty#534**: export `DocKittyTheme` from
   `@open-kitty/doc-toolkit/config`, and resolve a theme's `assets.favicon`
   from the consumer's project as well as the toolkit. Once a release carries
   it, drop this package's derived type and `faviconForDocKitty()` workaround
   and raise the peer floor.
3. An ADR that records composition with an external brand package, amending
   ADR-0011 for brand themes.
4. Move Doc Kitty's own sites to the Open Kitty theme, by depending on this
   package in `site/` and `example/` only, never in the toolkit package.
5. Retire the Spec Kitty theme, or keep it opt-in with Swansea removed and the
   licence comments corrected, as #533 proposes.

## Open Packs (open-packs#509)

1. Remove the `--design-repo` sibling-checkout dependency from
   `spec-kitty-branded-pdf.py`, so Swansea can never be loaded.
2. Rebrand the debrief tooling to DINish and JetBrains Mono and the shield,
   taking the files from an installed `@open-kitty/design` package (or a copy
   with its licence file and a recorded reason).
3. Add `OFL.txt` beside the Falling Sky files now, or retire them with step 2.

## Spec Kitty (spec-kitty#8575)

Point the debrief styleguide at this package's typography once Open Packs has
switched, so both describe the same faces.

## open-kitty/.github (.github#7)

1. Record the shield's CC BY 4.0 licence there too, with the trademark note.
2. Link or summarise the logo permission.
3. Decide whether the card and banners move here.

## Charter (spec-kitty-charter#887)

1. Drop `"Swansea"` from `--dk-font-sans` in the Javadoc docsite stylesheet
   (`service/charter-reports/src/javadoc/charter-docsite.css`), or use the
   Open Kitty stack (`"DINish", ui-sans-serif, system-ui, sans-serif`). The
   page then needs no font files: without DINish installed it falls back to the
   system face.
2. If Charter ever serves pack binary assets, surface each asset's licence,
   together with the sidecar licence field proposed in open-packs#509.

## Pack Composer

Share the tokens first (see [Use the tokens](../guides/use-the-tokens.md)).
Pack Composer maps its own theme properties to `--ok-*` in one file. Shared
atoms and molecules move here only when a second application needs the same
ones.
