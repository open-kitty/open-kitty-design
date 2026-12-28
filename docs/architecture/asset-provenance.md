---
title: "Asset provenance"
description: "Every font and image this package distributes, and the illustration it shows but does not: source, version, licence, checksum, and why it is here."
doc_status: active
updated: 2026-12-26T00:00:00Z
kind: Reference
authors:
  - process:claude-code
related:
  - guides/marks
  - guides/typography
---

# Asset provenance

[`assets/INVENTORY.yaml`](https://github.com/open-kitty/open-kitty-design/blob/main/assets/INVENTORY.yaml)
is the record. `pnpm check:assets` fails if a file under `fonts/` or `assets/` is
missing from it, if a file's sha256 differs from it, or if a licence file is
absent. This page summarises it.

| Asset | Files | Source and version | Licence | Basis |
|---|---|---|---|---|
| DINish | 5 woff2 (400, 400i, 500, 700, 700i) | `playbeing/dinish` v4.007 (commit `56416a5`), `fonts/woff2/DINish/` | OFL-1.1, `fonts/dinish/OFL.txt` | Name ID 13 in each file; `OFL.txt` at the tag |
| JetBrains Mono | 3 woff2 (400, 400i, 700) + `AUTHORS.txt` | `JetBrains/JetBrainsMono` v2.304 release archive (sha256 `6f6376c6…`) | OFL-1.1, `fonts/jetbrains-mono/OFL.txt` | `OFL.txt` in the release archive |
| Open Kitty shield | 1 SVG | `open-kitty/.github` `assets/shield/open-kitty-shield.svg` at `a2ba79b` | CC BY 4.0 | Declared by the Operator, 25 December 2026 (open-kitty/.github#7) |

## Notes

- **DINish naming.** DINish derives from Altinn-DIN, which derives from Datto's
  D-DIN. Its ancestors reserve "D-DIN" and "Altinn-DIN". The files are
  unmodified; if they are ever subset or modified, they must keep the name
  DINish. The upstream repository also holds a `CC-BY-SA-4.0.txt`. The fonts
  themselves name only the OFL, so that file is taken to cover other material,
  none of which is copied here.
- **The shield** is Open Kitty's own reconstruction of its crest. It descends
  from the original kitty logo, used with permission of Spec Kitty, Inc.; the basis is held in restricted records. The licence
  declaration should also be recorded in that repository. The shield vector
  supplied with the Purple Paws II artwork (`open-kitty/.github` `d12abc4`,
  `staging/purple-paws-ii/official-shield.svg`) is this file plus one extra
  trailing newline and otherwise byte-identical. The copy here, identical
  to `assets/shield/open-kitty-shield.svg` in `open-kitty/.github`, stays the
  vector master.
- **Shown, not distributed.** `.github/assets/readme-banner.png` is this
  repository's Purple Paws banner by Stijn Dejongh, generated with OpenAI
  image tools: © the Open Kitty contributors, all rights reserved (Operator ruling, 26 December 2026). It is
  the approved file, unmodified: `open-kitty/.github` `d12abc4`,
  `assets/repositories/open-kitty-design/open-kitty-design-readme-banner.png`,
  1600×400, sha256 `6aac2733…139de11`. It is outside `assets/` and the
  package, so `INVENTORY.yaml` does not list it; `REUSE.toml` records its
  licence. For page weight, the guidance site serves a WebP copy that Astro
  derives at build, at the same 1600×400 size (Operator, 26 December 2026);
  the PNG stays the master.
- **What is not here, on purpose.** No material from the former company's design
  system (`spec-kitty-design`): no tokens, typefaces, logos or images. Falling
  Sky and Swansea are not used. Swansea is All Rights Reserved and must not be
  distributed.

## Adding an asset

1. Take it from its upstream source, at a tagged version.
2. Put its licence file beside it.
3. Add a group to `INVENTORY.yaml`: source, version, commit or archive checksum,
   licence, evidence, purpose, and each file with its sha256.
4. Run `pnpm check:assets`.
