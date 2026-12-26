---
title: "Colour"
description: "The Open Kitty palette: warm neutral surfaces, the shield's purple and gold as accents, in light and dark."
doc_status: active
updated: 2026-12-26T00:00:00Z
kind: Reference
authors:
  - process:claude-code
related:
  - guides/accessibility
  - context/identity
---

# Colour

The palette starts from the shield: purple `#74127F`, deep purple `#4B0C61`,
gold `#F6C12B`, cream `#FCF8ED` and ink `#170E10`. They are used as accents on
warm neutral surfaces.

## Brand colours

| Token | Value | Use |
|---|---|---|
| `--ok-brand-purple` | <span style="display:inline-block;width:1.1em;height:1.1em;border-radius:3px;vertical-align:middle;border:1px solid #8888;background:#74127F"></span> `#74127F` | The primary accent in light mode |
| `--ok-brand-purple-deep` | <span style="display:inline-block;width:1.1em;height:1.1em;border-radius:3px;vertical-align:middle;border:1px solid #8888;background:#4B0C61"></span> `#4B0C61` | Hover and pressed states; headings in marks |
| `--ok-brand-gold` | <span style="display:inline-block;width:1.1em;height:1.1em;border-radius:3px;vertical-align:middle;border:1px solid #8888;background:#F6C12B"></span> `#F6C12B` | The primary accent in dark mode; the header rule |
| `--ok-brand-cream` | <span style="display:inline-block;width:1.1em;height:1.1em;border-radius:3px;vertical-align:middle;border:1px solid #8888;background:#FCF8ED"></span> `#FCF8ED` | Strong text on dark; marks |
| `--ok-brand-ink` | <span style="display:inline-block;width:1.1em;height:1.1em;border-radius:3px;vertical-align:middle;border:1px solid #8888;background:#170E10"></span> `#170E10` | Strong text on light; text on gold |

## Semantic colours

Use these, not the brand colours, in an interface. Each one has a light and a
dark value, and switches with the mode.

| Token | Use | Light | Dark |
|---|---|---|---|
| `--ok-color-bg` | Page background | <span style="display:inline-block;width:1.1em;height:1.1em;border-radius:3px;vertical-align:middle;border:1px solid #8888;background:#FBF8F1"></span> `#FBF8F1` | <span style="display:inline-block;width:1.1em;height:1.1em;border-radius:3px;vertical-align:middle;border:1px solid #8888;background:#1B1218"></span> `#1B1218` |
| `--ok-color-bg-sidebar` | Navigation and sidebar | <span style="display:inline-block;width:1.1em;height:1.1em;border-radius:3px;vertical-align:middle;border:1px solid #8888;background:#F4EFE3"></span> `#F4EFE3` | <span style="display:inline-block;width:1.1em;height:1.1em;border-radius:3px;vertical-align:middle;border:1px solid #8888;background:#21161E"></span> `#21161E` |
| `--ok-color-surface-1` | Raised surface (cards) | <span style="display:inline-block;width:1.1em;height:1.1em;border-radius:3px;vertical-align:middle;border:1px solid #8888;background:#FFFDF8"></span> `#FFFDF8` | <span style="display:inline-block;width:1.1em;height:1.1em;border-radius:3px;vertical-align:middle;border:1px solid #8888;background:#271B24"></span> `#271B24` |
| `--ok-color-surface-2` | Recessed surface | <span style="display:inline-block;width:1.1em;height:1.1em;border-radius:3px;vertical-align:middle;border:1px solid #8888;background:#F3EDE0"></span> `#F3EDE0` | <span style="display:inline-block;width:1.1em;height:1.1em;border-radius:3px;vertical-align:middle;border:1px solid #8888;background:#2E212B"></span> `#2E212B` |
| `--ok-color-border` | Hairlines | <span style="display:inline-block;width:1.1em;height:1.1em;border-radius:3px;vertical-align:middle;border:1px solid #8888;background:#E2D8C5"></span> `#E2D8C5` | <span style="display:inline-block;width:1.1em;height:1.1em;border-radius:3px;vertical-align:middle;border:1px solid #8888;background:#3F2F3B"></span> `#3F2F3B` |
| `--ok-color-border-control` | Boundaries of form controls (inputs, checkboxes, selects); 3:1 or better on page and surfaces | <span style="display:inline-block;width:1.1em;height:1.1em;border-radius:3px;vertical-align:middle;border:1px solid #8888;background:#8A7B84"></span> `#8A7B84` | <span style="display:inline-block;width:1.1em;height:1.1em;border-radius:3px;vertical-align:middle;border:1px solid #8888;background:#86737F"></span> `#86737F` |
| `--ok-color-text` | Body text | <span style="display:inline-block;width:1.1em;height:1.1em;border-radius:3px;vertical-align:middle;border:1px solid #8888;background:#2B2028"></span> `#2B2028` | <span style="display:inline-block;width:1.1em;height:1.1em;border-radius:3px;vertical-align:middle;border:1px solid #8888;background:#E8E0D8"></span> `#E8E0D8` |
| `--ok-color-text-strong` | Headings | <span style="display:inline-block;width:1.1em;height:1.1em;border-radius:3px;vertical-align:middle;border:1px solid #8888;background:#170E10"></span> `#170E10` | <span style="display:inline-block;width:1.1em;height:1.1em;border-radius:3px;vertical-align:middle;border:1px solid #8888;background:#FCF8ED"></span> `#FCF8ED` |
| `--ok-color-text-muted` | Secondary text | <span style="display:inline-block;width:1.1em;height:1.1em;border-radius:3px;vertical-align:middle;border:1px solid #8888;background:#65565F"></span> `#65565F` | <span style="display:inline-block;width:1.1em;height:1.1em;border-radius:3px;vertical-align:middle;border:1px solid #8888;background:#B4A6AE"></span> `#B4A6AE` |
| `--ok-color-text-accent` | Links | <span style="display:inline-block;width:1.1em;height:1.1em;border-radius:3px;vertical-align:middle;border:1px solid #8888;background:#74127F"></span> `#74127F` | <span style="display:inline-block;width:1.1em;height:1.1em;border-radius:3px;vertical-align:middle;border:1px solid #8888;background:#F6C12B"></span> `#F6C12B` |
| `--ok-color-accent` | Fills you can act on | <span style="display:inline-block;width:1.1em;height:1.1em;border-radius:3px;vertical-align:middle;border:1px solid #8888;background:#74127F"></span> `#74127F` | <span style="display:inline-block;width:1.1em;height:1.1em;border-radius:3px;vertical-align:middle;border:1px solid #8888;background:#F6C12B"></span> `#F6C12B` |
| `--ok-color-accent-low` | Accent tint | <span style="display:inline-block;width:1.1em;height:1.1em;border-radius:3px;vertical-align:middle;border:1px solid #8888;background:#F1E4F2"></span> `#F1E4F2` | <span style="display:inline-block;width:1.1em;height:1.1em;border-radius:3px;vertical-align:middle;border:1px solid #8888;background:#3B2142"></span> `#3B2142` |
| `--ok-color-gold` | Gold as text or rule | <span style="display:inline-block;width:1.1em;height:1.1em;border-radius:3px;vertical-align:middle;border:1px solid #8888;background:#9A6510"></span> `#9A6510` | <span style="display:inline-block;width:1.1em;height:1.1em;border-radius:3px;vertical-align:middle;border:1px solid #8888;background:#F6C12B"></span> `#F6C12B` |
| `--ok-color-focus` | Focus ring | <span style="display:inline-block;width:1.1em;height:1.1em;border-radius:3px;vertical-align:middle;border:1px solid #8888;background:#74127F"></span> `#74127F` | <span style="display:inline-block;width:1.1em;height:1.1em;border-radius:3px;vertical-align:middle;border:1px solid #8888;background:#F6C12B"></span> `#F6C12B` |

State colours (`info`, `success`, `warning`, `danger`, `neutral`) each have a
`-bg` tint, and the text colour meets AA on its own tint. The full set is in
[`tokens/tokens.json`](https://github.com/open-kitty/open-kitty-design/blob/main/tokens/tokens.json).

## Rules

- **Purple acts in light mode, gold acts in dark mode.** Gold text is
  unreadable on paper, and purple has too little contrast on plum.
  `text-accent` and `accent` swap for you.
- **Gold on light is a rule or a fill, not text.** For gold-coloured text on a
  light surface use `--ok-color-gold` (`#9A6510`), a darker gold that still
  meets AA.
- **On a gold fill, write in ink** (`--ok-color-gold-fill-text`, 11.4:1).
- **No gradients.** Use a surface step or a thin rule instead.
