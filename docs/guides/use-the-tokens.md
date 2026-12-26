---
title: "Use the tokens in an application"
description: "Use the neutral --ok-* tokens in any web application, such as Pack Composer, without Doc Kitty."
doc_status: active
updated: 2026-12-26T00:00:00Z
kind: How-To
authors:
  - process:claude-code
related:
  - guides/colour
  - architecture/distribution
---

# Use the tokens in an application

The tokens are plain CSS custom properties. They need no framework, no build
step and no Doc Kitty.

## Load them

```css
@import '@open-kitty/design/tokens.css';
@import '@open-kitty/design/fonts.css'; /* optional: the typefaces */
```

or read the values from `@open-kitty/design/tokens.json` in a build step.

## Use them

```css
.panel {
  background: var(--ok-color-surface-1);
  color: var(--ok-color-text);
  border: 1px solid var(--ok-color-border);
  border-radius: var(--ok-radius-lg);
  padding: var(--ok-space-md);
}
.button-primary {
  background: var(--ok-color-accent);
  color: var(--ok-color-accent-text);
}
```

## Light and dark

Light is the default. Dark applies when an ancestor has `data-theme="dark"`,
or when the system prefers dark and no `data-theme` is set. Set
`data-theme="light"` to force light.

## In an Atomic Design component library

The tokens are the bottom layer: atoms reference tokens, never literal values.
A shadcn-style theme that defines its own custom properties (`--background`,
`--primary` and so on) can map each one to an `--ok-*` token in one file:

```css
:root {
  --background: var(--ok-color-bg);
  --foreground: var(--ok-color-text);
  --primary: var(--ok-color-accent);
  --primary-foreground: var(--ok-color-accent-text);
  --border: var(--ok-color-border);
  --input: var(--ok-color-border-control);
  --ring: var(--ok-color-focus);
  --radius: var(--ok-radius-md);
}
```

Draw the ring opaque. shadcn's default `ring-ring/50` halves its opacity,
which gives 2.79:1 on the light page, below the 3:1 minimum: use
`ring-ring` (100%). `--border` is a decorative hairline; form controls take
their edge from `--input`, which meets 3:1 ([Accessibility](./accessibility.md)).

This package ships tokens and guidance only. Shared components (atoms,
molecules) are not here yet: they come when a second application needs the
same ones ([follow-up](../plans/follow-up.md)).
