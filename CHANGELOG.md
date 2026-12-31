# Changelog

All notable changes to `@open-kitty/design` and its guidance site. The format
follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

## [0.3.0] - 2026-12-31

### Changed

- **A wider reading column with larger text, on every site that uses the Open
  Kitty theme.** The column is 48rem (was 36rem), and prose is 18px on a screen of
  40rem or wider (was 16px). Phones and print keep 16px. A line holds about 97
  characters (median, measured; was 85). To keep the earlier look, set
  `--dk-width-content: 36rem` in your theme's `tokens`, and `--ok-prose-size: 1rem`
  on `:root` in your `customCss`.
- **Doc Kitty 0.12 is supported.** The supported range is `>=0.11.0 <0.13.0` (was
  `>=0.11.0 <0.12.0`), stated in the
  [Doc Kitty guide](docs/guides/use-with-doc-kitty.md). Version 0.2.0 already works
  with Doc Kitty 0.12, so no update of this package is needed. The guidance site
  builds on 0.12.0.
- The Purple Paws illustration is credited to Stijn Dejongh, generated with OpenAI
  image tools (Operator ruling, 28 December 2026). Its licence is unchanged: © the
  Open Kitty contributors, all rights reserved.

## [0.2.0] - 2026-12-28

Needs Doc Kitty 0.11 (`>=0.11.0 <0.12.0`).
Closes [#15](https://github.com/open-kitty/open-kitty-design/issues/15).

### Breaking

- **Doc Kitty 0.11 is required.** The supported range is `>=0.11.0 <0.12.0`
  (was `>=0.9.0 <0.10.0`), stated in the
  [Doc Kitty guide](docs/guides/use-with-doc-kitty.md). The overlay now imports
  Doc Kitty's `DocKittyTheme` type and gives the favicon as a package path,
  which Doc Kitty resolves only since 0.10. To migrate, upgrade Doc Kitty to
  0.11 together with this package.

### Added

- **Chapter openers: a page title over Purple Paws art reads in both themes
  (#15).** Doc Kitty 0.11's `title_backdrop` puts a page's title, status and
  description over art. The overlay sets them on a hard-edged plum panel over
  the start side of the art, in light and dark, with a DINish title, a gold
  rule and an outlined status pill. The panel keeps the
  text at 4.5:1 over any image, and follows the writing direction; print and
  narrow columns keep Doc Kitty's own layout. New `--ok-color-opener-*`
  tokens. The package ships no art: the site supplies it.
- **Tables and the footer get the Open Kitty look (#15).** Header cells on a
  recessed surface and hairline rows, in Doc Kitty 0.11's scroll region. A
  table marked for stacking stacks its rows below 30rem, set through the theme's `tokens`, so on a
  phone but not in the desktop column; its labels are set in DINish caps. In
  the footer: DINish group headings, and pills for both the site
  resources (before: links in the browser's default blue) and the page formats,
  purple on parchment in light
  and gold on subdued plum in dark, with distinct hover, visited and focus
  states, and 44px targets under a coarse pointer. New `--ok-color-pill-*`
  tokens.
- `check:contrast` checks a translucent colour (`#RRGGBBAA`) at its worst case,
  composited over white and over black, and scores 1:1 an opaque text colour
  whose luminance lies between the two. 21 new pairs, 116 checks in all.

### Changed

- **Lines of prose are shorter on every site that uses the Open Kitty theme
  (#15).** The overlay
  sets a 36rem reading column, about 85 characters a line of DINish at 16px
  (median, measured). Before, this site's own 40rem gave 96, and Doc Kitty's
  60rem an estimated 120 or more. The column is set in the theme's `tokens`,
  so a site can set its own `--dk-width-content` there or in its `customCss`. Headings get more room above than below, blockquotes a
  gold rule, and the focus ring and link underline use relative units.
- The overlay uses Doc Kitty's exported `DocKittyTheme` type and sets the
  shield favicon as a package path, which Doc Kitty resolves from the site
  since 0.10.0 (doc-kitty#534). The lookup that guessed where Doc Kitty was
  installed, and its warning, are gone.
- The brand-guidance site builds on Doc Kitty 0.11.0 (was 0.9.0 in 0.1.1).

## [0.1.1]

### Fixed

- Installing the package no longer pulls in Doc Kitty and its Astro toolchain
  (about 700 packages). 0.1.0 declared `@open-kitty/doc-toolkit` as an optional
  peer, but GitHub Packages drops `peerDependenciesMeta` from its registry
  metadata, so npm and pnpm installed the peer as required. The package now
  declares no dependency on Doc Kitty; the supported range (0.9.x,
  `>=0.9.0 <0.10.0`) is in the Doc Kitty guide. To place the favicon, the
  overlay looks the toolkit up from the build's working directory, then its own
  location, and warns if neither finds it.

## [0.1.0] - 2026-12-26

### Added

- **Art direction** page (`docs/context/art-direction.md`): Purple Paws, the
  functional, illustrative and ceremonial kinds of visual, and the shield as
  everyday mark beside the coat of arms as ceremonial emblem. Linked from
  Identity and the homepage.
- A visual introduction on the guidance site's homepage: the repository
  illustration, the shield, the motto, the creed, the brand palette and the
  entry points to the guides.
- The repository's Purple Paws README banner (`.github/assets/readme-banner.png`),
  all rights reserved and outside the package (`LicenseRef-OpenKitty-AllRightsReserved`).
- `--ok-color-border-control` (light `#8A7B84`, dark `#86737F`): a form-control
  boundary that meets 3:1 (WCAG 1.4.11) on the page and both surfaces, checked
  by `check:contrast`. Guidance: draw the focus ring with the opaque
  `--ok-color-focus`, never at partial alpha. Additive: no token is renamed.
- A `publish` workflow: pushing the tag `v<version>` on `main` packs the
  tarball before any install, allows only the package's known files (the
  shield is the only image), runs the CI checks and publishes to GitHub
  Packages. The Operator pushes the tag.

### Changed

- The guidance site (not the overlay) narrows its content column to 40rem
  (`--dk-width-content`): long paragraphs measure 68–84 characters a line,
  down from 95–100 at 1440px wide.
- The guidance site serves the banner as a WebP copy for page weight; the PNG
  is the master.
- Doc Kitty overlay: inline code is 0.875em instead of 0.75rem, to match DINish's x-height.
- `check:sites` looks for the shield logo in the header only, so content
  images of the shield do not count as theme leakage.
