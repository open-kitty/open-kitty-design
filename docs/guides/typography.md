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

Body text stays at 16px. Measured in Chromium with canvas `measureText`,
DINish's x-height is 0.51 em against 0.53 for Arial, while its average
character is about a tenth narrower (0.41 em against 0.46), so a line holds
more characters. The overlay sets inline code at 0.875em, so it matches
DINish's x-height.

Headings take a slight negative tracking (`--ok-tracking-display`); all-caps
labels take positive tracking (`--ok-tracking-caps`, 0.08em).

## Measure

The overlay sets the reading column to **36rem** (`--dk-width-content`), on
every site that uses the Open Kitty theme. At 16px that holds about 85 characters a line of DINish:
measured on this site's own prose in Chromium (28 December 2026), lines run 77
to 94 characters, median 85. For comparison, 33rem gave a median of 78 and
40rem 96; Doc Kitty's default 60rem would hold an estimated 120 or more.

Doc Kitty keeps one column for everything (its ADR-0053), so tables, code and
diagrams share the 36rem, and a wide table or code block scrolls sideways. With
Doc Kitty 0.11, a table scrolls in its own labelled region, and a descriptive
table can stack its rows on a phone (below 30rem). The metadata band's own
50rem cap no longer bites: it fills the column. A site that needs more room
sets its own `--dk-width-content` on `:root` in its `customCss`.

## Chapter openers

A page title over art (Doc Kitty's `title_backdrop`) is set in DINish bold at
30px (`--dk-text-3xl`), cream on the opener's panel, with a short gold rule
under it. Doc Kitty 0.11 adds `title_backdrop`; on 0.10 this does not apply.
