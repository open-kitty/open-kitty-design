---
title: "Accessibility"
description: "The contrast guarantees the tokens make, how they are checked, and what remains the consumer's job."
doc_status: active
updated: 2026-12-25T00:00:00Z
kind: Reference
authors:
  - process:claude-code
related:
  - guides/colour
---

# Accessibility

The target is WCAG 2.2 level AA.

## What the tokens guarantee

`pnpm check:contrast` checks every pair listed in `tokens/tokens.json`
(`contrast.pairs`), in light and dark, and fails below the minimum:

- **4.5:1** for text on the surfaces it is used on (WCAG 1.4.3): body, muted
  and link text on the page, sidebar and card surfaces; each state colour on its
  own tint; text on an accent or gold fill.
- **3:1** for things that are not text (WCAG 1.4.11): the accent, the focus
  ring, gold as a rule, diagram edges and node borders.

Some measured ratios:

| Pair | Light | Dark |
|---|---|---|
| Body text on page | 14.8 | 14.0 |
| Muted text on page | 6.5 | 7.9 |
| Link text on page | 9.3 | 11.0 |
| Text on accent fill | 9.7 | 11.4 |
| Focus ring on page | 9.3 | 11.0 |

## What the consumer still owns

- **Pair tokens as documented.** A text token on a surface that is not in the
  list is unchecked: add the pair to `contrast.pairs` if you need it.
- **Do not signal with colour alone.** Links in prose are underlined; state
  callouts carry an icon or a word.
- **Keep the focus ring.** The Doc Kitty overlay draws a 2px ring in
  `--ok-color-focus` with a 2px offset; do not remove it without a replacement.
- **Respect reduced motion.**
- **Give the shield alt text** where it is not decorative (see
  [Marks](./marks.md)).
