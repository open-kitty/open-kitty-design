---
title: "Typography"
description: "DINish for text and headings, JetBrains Mono for code, and the type scale."
doc_status: active
updated: 2026-12-28T00:00:00Z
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

Prose is 18px on a screen of 40rem or wider, and 16px on a phone and in print
(`--ok-prose-size`). Headings, navigation and labels keep Doc Kitty's scale.
Measured in Chromium with canvas `measureText`,
DINish's x-height is 0.51 em against 0.53 for Arial, while its average
character is about a tenth narrower (0.41 em against 0.46), so a line holds
more characters. The overlay sets inline code at 0.875em, so it matches
DINish's x-height.

Headings take a slight negative tracking (`--ok-tracking-display`); all-caps
labels take positive tracking (`--ok-tracking-caps`, 0.08em).

## Measure

The overlay sets the reading column to **48rem** (`--dk-width-content`), on
every site that uses the Open Kitty theme. With 18px prose that holds about 97
characters a line of DINish: measured on this site's own prose in Chromium
(31 December 2026, windows of 1440 and 1920px), most lines run 88 to 105
characters, median 97. Until 0.3.0 the column was 36rem with 16px prose, a
median of 85. That was closer to the usual advice on line length, but it used
less than half of a wide screen and cramped tables (Operator, 31 December 2026).

Doc Kitty keeps one column for everything (its ADR-0053), so tables, code and
diagrams share the 48rem, and a wide table or code block scrolls sideways: a
table in its own labelled region. A descriptive table can stack its rows on a
phone (below 30rem). The metadata band's own
50rem cap no longer bites: it fills the column. A site that needs more room
sets its own `--dk-width-content`, in its theme `tokens` or on `:root` in its
`customCss`. It can set `--ok-prose-size` on `:root` in the same way.

## Chapter openers

A page title over art (Doc Kitty's `title_backdrop`) is set in DINish bold at
30px (`--dk-text-3xl`), cream on the opener's panel, with a short gold rule
under it.
