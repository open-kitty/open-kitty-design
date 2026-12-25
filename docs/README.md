---
okf_version: "0.2"
title: "Open Kitty Design"
description: "The visual identity of the Open Kitty community: design tokens, typefaces, marks, and a Doc Kitty theme overlay."
doc_status: active
updated: 2026-12-25T00:00:00Z
kind: Hub
authors:
  - process:claude-code
---

# Open Kitty Design

Open Kitty's visual identity, as a small package that anything can consume:

- **Design tokens** for colour, type, space, shape and motion, as plain CSS
  custom properties (`--ok-*`) in light and dark.
- **Two typefaces**, self-hosted under the SIL Open Font License: DINish for
  text and headings, JetBrains Mono for code.
- **The Open Kitty shield**, under CC BY 4.0.
- **A Doc Kitty theme overlay**, so an Open Kitty documentation site looks like
  Open Kitty. This site is built with it.

Doc Kitty does not depend on this package. A site composes the two.

## Start here

- [What the identity is for](./context/identity.md)
- [Colour](./guides/colour.md), [typography](./guides/typography.md),
  [spacing and shape](./guides/spacing-and-shape.md),
  [accessibility](./guides/accessibility.md), [marks](./guides/marks.md)
- [Use it in a Doc Kitty site](./guides/use-with-doc-kitty.md)
- [Use the tokens in an application](./guides/use-the-tokens.md)
- [How the package is distributed](./architecture/distribution.md) and
  [where every asset came from](./architecture/asset-provenance.md)
- [Follow-up work](./plans/follow-up.md)
