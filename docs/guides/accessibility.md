---
title: "Accessibility"
description: "The contrast guarantees the tokens make, how they are checked, and what remains the consumer's job."
doc_status: active
updated: 2026-12-28T00:00:00Z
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
- **Translucent colours at their worst case.** The chapter opener's panel is
  80% opaque, so what shows through depends on the art. The check composites it
  over pure white and over pure black and keeps the lower ratio, so a pass holds
  over any image. The opener's text clears 4.5:1 that way (lowest: 4.9:1 for
  the neutral status word).
- **3:1** for things that are not text (WCAG 1.4.11): the accent, the focus
  ring, gold as a rule, diagram edges and node borders, and the boundary of a
  form control (`--ok-color-border-control`) on the page and on both surfaces.
  `--ok-color-border` and `--ok-color-border-strong` are decorative hairlines
  (1.3–2.1:1): do not use them as the only edge of an input.

Some measured ratios:

| Pair | Light | Dark |
|---|---|---|
| Body text on page | 14.8 | 14.0 |
| Muted text on page | 6.5 | 7.9 |
| Link text on page | 9.3 | 11.0 |
| Text on accent fill | 9.7 | 11.4 |
| Focus ring on page | 9.3 | 11.0 |

On real art, measured in a rendered build (28 December 2026, against the
upcoming Doc Kitty 0.11's markup) at 1440, 1024 and 390px in both modes, the lowest single
pixel behind any opener text gave 5.8:1. The theme pads the text so it never
leaves the panel, also in a right-to-left page.

## What the overlay adds

- **Underlined links.** Prose links are underlined in every state; hover
  thickens the line. The footer's site links are underlined too.
- **Focus.** One ring everywhere, in `--ok-color-focus`. With Doc Kitty 0.11, a
  table's scroll region takes focus with the keyboard and shows the ring.
- **Targets.** Footer links and pills are at least 24px tall (WCAG 2.5.8), and
  44px under a coarse pointer.
- **Pill states** differ in shape or hue, not only in shade: hover fills,
  visited changes hue, focus draws the ring.

## What the consumer still owns

- **Pair tokens as documented.** A text token on a surface that is not in the
  list is unchecked: add the pair to `contrast.pairs` if you need it.
- **Do not signal with colour alone.** Links in prose are underlined; state
  callouts carry an icon or a word.
- **Keep the focus ring, at full strength.** The Doc Kitty overlay draws a
  2px (0.125rem) ring in `--ok-color-focus` with a 2px offset; do not remove it without a
  replacement. Use the token opaque: a component library that draws its ring at
  50% alpha (for example `ring/50`) drops it to 2.8:1 on the light page, below
  the 3:1 minimum. Override that ring with the opaque token.
- **Respect reduced motion.**
- **Give the shield alt text** where it is not decorative (see
  [Marks](./marks.md)).
