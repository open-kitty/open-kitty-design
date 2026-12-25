---
title: "Spacing and shape"
description: "The spacing ramp, corner radii, elevation and motion."
doc_status: active
updated: 2026-12-25T00:00:00Z
kind: Reference
authors:
  - process:claude-code
---

# Spacing and shape

## Spacing

A 4px-based ramp, the same steps as Doc Kitty's default:

| Token | Value |
|---|---|
| `--ok-space-3xs` | 0.25rem (4px) |
| `--ok-space-2xs` | 0.5rem (8px) |
| `--ok-space-xs` | 0.75rem (12px) |
| `--ok-space-sm` | 1rem (16px) |
| `--ok-space-md` | 1.5rem (24px) |
| `--ok-space-lg` | 2rem (32px) |
| `--ok-space-xl` | 3rem (48px) |
| `--ok-space-2xl` | 4rem (64px) |

## Shape

Corners are softly rounded, never pill-shaped except for chips and badges.

| Token | Value | Use |
|---|---|---|
| `--ok-radius-sm` | 4px | Inline code, focus rings, small controls |
| `--ok-radius-md` | 8px | Buttons, inputs, callouts |
| `--ok-radius-lg` | 12px | Cards and panels |
| `--ok-radius-pill` | 999px | Chips and badges |

## Elevation

Shadows are short and soft: `--ok-shadow-sm`, `-md`, `-lg`. In dark mode they
are darker and do less work; prefer a surface step (`surface-1`, `surface-2`)
to show depth there.

## Motion

Quick and quiet: `--ok-motion-duration-fast` (120ms) for hover and focus,
`--ok-motion-duration-normal` (200ms) for panels, with
`--ok-motion-easing`. Wrap motion in `prefers-reduced-motion: no-preference`.
