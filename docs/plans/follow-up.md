---
title: "Follow-up work"
description: "The scoped next steps after the initial package, by repository."
doc_status: active
updated: 2026-12-28T00:00:00Z
kind: Planning
authors:
  - process:claude-code
---

# Follow-up work

Each item names its repository and the issue it belongs to. None of it is a
universal gate.

## This repository

1. **Publish to GitHub Packages**: done for 0.1.0 and 0.1.1. Pushing the tag
   `v<version>` on `main` runs `.github/workflows/publish.yml`; the Operator
   pushes the tag. 0.2.0 waits on Doc Kitty 0.11.0 (see the changelog).
2. **Pages**: `.github/workflows/pages.yml` deploys the branded site after
   `ci` succeeds on `main`. It needs Pages enabled with GitHub Actions as its
   source.
3. **A social-card image** (1200×630 PNG) for documentation sites, made from
   the shield and DINish. It must not reuse the all-rights-reserved
   illustrations if it ships in the package.
4. **Code blocks** (#6): Doc Kitty's code frames (Expressive Code) keep their
   own blue-grey palette. Their syntax colours meet AA (measured 26 December
   2026: 5.5:1 or more in both modes), so this is a look issue, not an
   accessibility one. It waits on a Doc Kitty hook (below).
5. **Body size and measure**: done. DINish's x-height matches the system
   face's closely, so the scale stays and inline code is 0.875em. The overlay
   now sets a 36rem column on every site that uses the theme (Operator, 28 December
   2026): about 85 characters a line, measured. The earlier 40rem gave 96, not
   the 68–84 first noted. The metadata band fills the narrower column.
6. **Ask before adding**: a Fira Code alternative, more DINish weights, or the
   organisation card. Each needs a consumer first. This repository's own
   README banner is displayed from `.github/assets/` and is not packaged.
7. **Social preview**: set by hand in the repository settings, from
   `open-kitty/.github` `assets/repositories/open-kitty-design/open-kitty-design-social-preview.png`
   (1280×640, 814,819 bytes, sha256 `43a3a5dd…a16d99`).
8. **Application tokens** (Pack Composer's findings, 26 December 2026,
   confirmed by measurement): `border` is 1.33:1 (light) and 1.47:1 (dark) on
   the page, `border-strong` 1.78:1 and 2.13:1, so neither can be a form
   control's only edge (WCAG 1.4.11 needs 3:1). Added
   `--ok-color-border-control`, 3:1 or more on every surface (lowest:
   3.14:1 light and 3.20:1 dark, on `surface-inset`).
   The focus ring at shadcn's 50% opacity is 2.79:1 on the light page; the
   guides now say to draw it opaque, and the shadcn example maps `--input`.
9. Open issues stay as filed: slide decks (#9), Sonar (#8), site footer (#7),
   diagrams (#5), Javadoc stylesheet (#4), Persona pages (#3).

## Doc Kitty (doc-kitty#533)

1. and 2. **Done** (doc-kitty#534, released in 0.10.0): Doc Kitty exports
   `DocKittyTheme` and resolves a theme favicon from the consumer's project.
   The overlay uses both; its derived type and favicon workaround are gone.
3. An ADR that records composition with an external brand package, amending
   ADR-0011 for brand themes.
4. Move Doc Kitty's own sites to the Open Kitty theme, by depending on this
   package in `site/` and `example/` only, never in the toolkit package.
5. Retire the Spec Kitty theme, or keep it opt-in with Swansea removed and the
   licence comments corrected, as #533 proposes.
6. **A supported way for a theme to style code frames** (this repository's
   #6): today only Expressive Code's internal `--ec-*` variables reach them.
7. **Page-format and machine links** (`.dk-page-formats`, `.dk-machine-links`)
   set no link colour, so they show the browser's default blue under every
   theme, neutral included. They should take `--dk-color-text-accent` or
   `--dk-color-text-muted`. The Open Kitty overlay now colours both (Operation
   Open Door, #15).
8. **OKF export image links**: the bundle rewrites a relative image to an
   absolute site URL (`…/assets/shield/open-kitty-shield.svg`,
   `…/.github/assets/readme-banner.png`) that the site does not serve, so the
   images 404 from the bundle. Link to the served copy instead.
9. **Opener and table hooks for themes** (Operation Open Door, #15): the
   overlay restates Doc Kitty's 30rem opener switch in a container query and
   sets the body's end padding to keep text on its panel; a panel-width token
   or a state hook would let it stop. The stacked-table label's colour and
   weight are set by copying Doc Kitty's generated selector (provisional), until
   Doc Kitty exposes `--dk-table-stack-label-color` and
   `--dk-table-stack-label-weight` or wraps them in `:where()`.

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
2. State the original kitty logo's basis in the neutral form only: "used with permission of Spec Kitty, Inc.; the basis is held in restricted records".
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
