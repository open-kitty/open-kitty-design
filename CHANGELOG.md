# Changelog

All notable changes to `@open-kitty/design` and its guidance site. The format
follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Changed

- The brand-guidance site builds on Doc Kitty 0.9.1 (was 0.9.0), and the
  [Doc Kitty guide](docs/guides/use-with-doc-kitty.md) installs 0.9.1 and says the
  package is tested with 0.9.0 and 0.9.1. The package itself is unchanged.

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
