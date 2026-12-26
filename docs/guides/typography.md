---
title: "Typography"
description: "DINish for text and headings, JetBrains Mono for code, and the type scale."
doc_status: active
updated: 2026-12-26T00:00:00Z
kind: Reference
authors:
  - process:claude-code
related:
  - architecture/asset-provenance
---

# Typography

| Role | Face | Token |
|---|---|---|
| Body text | DINish | `--ok-font-sans` |
| Headings, site title | DINish | `--ok-font-display` |
| Code | JetBrains Mono | `--ok-font-mono` |

Both faces are self-hosted from this package (`fonts.css`), so no page asks a
third-party font service for them. Each stack falls back to the system UI face,
so text is readable before the font loads.

**DINish** is an open DIN-style grotesque: clean and modern, with the slightly
technical air of signage. Call it DINish, never "D-DIN": that name is reserved
by its ancestor's licence.

**JetBrains Mono** is a coding face with tall lowercase letters and clear
distinctions between `0`/`O` and `1`/`l`/`I`.

## Weights

The package ships the weights it uses, and no more: DINish 400, 400 italic,
500, 700 and 700 italic; JetBrains Mono 400, 400 italic and 700.

| Token | Value | Use |
|---|---|---|
| `--ok-weight-normal` | 400 | Body |
| `--ok-weight-medium` | 500 | Navigation, labels, emphasis in UI |
| `--ok-weight-bold` | 700 | Headings, the site title, strong |

## Scale and rhythm

Doc Kitty's default type scale (12 to 30px) and 4px spacing ramp are kept.
Line height is 1.55 for body text (`--ok-leading-normal`) and 1.2 for headings.

Body text stays at 16px. Measured in Chromium with canvas `measureText`,
DINish's x-height is 0.51 em against 0.53 for Arial, while its average
character is about a tenth narrower (0.41 em against 0.46), so a line holds
more characters. On this site a 1440px-wide window gave an 816px column and
95–100 characters a line; the site narrows its column to 40rem, where long
paragraphs measure 68–84. The overlay sets inline code at 0.875em, so it
matches DINish's x-height.
Headings take a slight negative tracking (`--ok-tracking-display`); all-caps
labels take positive tracking (`--ok-tracking-caps`, 0.08em).
