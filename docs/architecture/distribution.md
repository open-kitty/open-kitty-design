---
title: "Distribution"
description: "One package, consumed by composition. Doc Kitty never depends on it; Open Kitty sites compose the two."
doc_status: active
updated: 2026-12-26T00:00:00Z
kind: Explanation
authors:
  - process:claude-code
related:
  - adr/0001-ship-the-identity-as-an-overlay-package
  - architecture/asset-provenance
---

# Distribution

```mermaid
flowchart LR
  OKD["@open-kitty/design<br/>tokens, fonts, shield, Doc Kitty overlay"]
  DK["@open-kitty/doc-toolkit<br/>neutral by default"]
  SITE["An Open Kitty docs site<br/>(this site first)"]
  APP["An application<br/>(Pack Composer first)"]
  NEUTRAL["Any other Doc Kitty site"]
  SITE --> DK
  SITE --> OKD
  APP --> OKD
  NEUTRAL --> DK
  OKD -. "type only, undeclared" .-> DK
```

Arrows point from what depends to what it depends on.

## One package, several entry points

| Entry point | For | Depends on |
|---|---|---|
| `@open-kitty/design/tokens.css`, `/tokens.json` | Any page or app | nothing |
| `@open-kitty/design/fonts.css` | Any page or app | nothing (fonts are in the package) |
| `@open-kitty/design/assets/*` | Any page or app | nothing |
| `@open-kitty/design/doc-kitty` | Doc Kitty sites | Doc Kitty's published theme contract |

The package is published to GitHub Packages, like Doc Kitty.

## The rules

1. **Doc Kitty never depends on this package.** It stays independently usable,
   neutral by default. A site that wants the Open Kitty look composes the two.
2. **No cycle.** This package's Doc Kitty entry point uses only Doc Kitty's
   published theme contract, through a type import erased at build. It declares
   no dependency on Doc Kitty: the site installs Doc Kitty, and the
   [guide](../guides/use-with-doc-kitty.md) states the supported range. (An
   optional peer would not stay optional: GitHub Packages drops
   `peerDependenciesMeta`.) Its tokens, fonts and shield need nothing.
3. **No sibling checkouts.** Consumers install the package from the registry.
   Nothing reads a neighbouring clone.
4. **Assets are distributed, not copied.** A consumer references the files in
   the installed package. Copying a font or the shield into a consumer needs a
   reason (for example a PDF renderer that cannot resolve packages), and the
   copy carries its licence file.
5. **Tokens before components.** The package shares tokens and guidance.
   Shared components, Storybook, Web Components or federation come only when a
   second consumer needs them.
