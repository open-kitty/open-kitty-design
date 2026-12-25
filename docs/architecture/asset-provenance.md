---
title: "Asset provenance"
description: "Every font and image this package distributes: source, version, licence, checksum, and why it is here."
doc_status: active
updated: 2026-12-25T00:00:00Z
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
  from the original kitty logo, retained with permission for lineage use; the
  written permission is not yet linked from `open-kitty/.github`. The licence
  declaration should also be recorded in that repository.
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
