---
title: "ADR-0001: Ship the identity as one overlay package that sites compose with Doc Kitty"
description: "Open Kitty's identity is one package of neutral tokens, fonts, marks and a Doc Kitty overlay. Doc Kitty never depends on it."
doc_status: active
updated: 2026-12-25T00:00:00Z
kind: ADR
authors:
  - process:claude-code
related:
  - architecture/distribution
---

# ADR-0001: Ship the identity as one overlay package that sites compose with Doc Kitty

## Status

Proposed (2026-12-25).

## Context

Open Kitty's sites and tools carried the former company's look: the Spec Kitty
theme inside Doc Kitty, and a debrief renderer in Open Packs that loads fonts
and a logo from a sibling `spec-kitty-design` checkout. Two of those fonts have
licence problems: Falling Sky is OFL but ships without its licence, and
Swansea is All Rights Reserved (doc-kitty#533, open-packs#509).

Open Kitty needs its own identity, with clean provenance, usable by Doc Kitty
sites and by Pack Composer, without making Doc Kitty depend on Open Kitty's
branding. Doc Kitty already has a published theme contract (`DocKittyTheme`,
Doc Kitty ADR-0008 and ADR-0011) through which a theme overlays its neutral
default.

## Decision

1. Open Kitty's identity lives in one package, `@open-kitty/design`, in its own
   repository: neutral design tokens (`--ok-*`), self-hosted OFL typefaces, the
   shield, guidance, and a Doc Kitty theme overlay.
2. The tokens are framework-neutral CSS custom properties, generated from one
   JSON source, with light and dark values and a contrast check.
3. The Doc Kitty overlay uses only Doc Kitty's published theme contract. This
   package declares no dependency on Doc Kitty, not even an optional peer (amended
   26 December 2026, for 0.1.1: GitHub Packages drops `peerDependenciesMeta`, so
   the optional peer was installed into every consumer). The supported Doc Kitty
   range is documented in the guide. Doc Kitty itself never depends on this
   package.
4. Consumers install the package from GitHub Packages. No consumer reads a
   sibling checkout, and assets are not copied into consumers without a reason.
5. Shared components come later, when a second consumer needs them.

This reverses, for the Open Kitty theme, Doc Kitty ADR-0011's choice to derive
brand values into Doc Kitty rather than import them. Doc Kitty needs its own ADR
to record that and to retire the Spec Kitty theme.

## Consequences

- Doc Kitty stays neutral and independently usable; its own sites can adopt the
  Open Kitty look by composition.
- One place to change the identity; consumers update by version.
- The overlay depends on Doc Kitty's theme contract staying stable. That
  contract already requires an ADR to break.
- A consumer that cannot resolve packages (a Python PDF renderer) needs a
  documented way to get the files. That is follow-up work for Open Packs.
