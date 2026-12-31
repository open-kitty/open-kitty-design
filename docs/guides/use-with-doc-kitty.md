---
title: "Use it in a Doc Kitty site"
description: "Give a Doc Kitty documentation site the Open Kitty look by installing this package and passing its theme."
doc_status: active
updated: 2026-12-31T00:00:00Z
kind: How-To
authors:
  - process:claude-code
related:
  - architecture/distribution
---

# Use it in a Doc Kitty site

Doc Kitty works without this package and looks neutral. To give a site the Open
Kitty look, add the package and pass its theme. Nothing else changes: your docs,
sections and frontmatter stay as they are.

## 1. Install

Both packages are on GitHub Packages. With the registry set up as in Doc Kitty's
[consumer setup guide](https://open-kitty.github.io/doc-kitty/guides/consumer-setup/):

```sh
pnpm add @open-kitty/design @open-kitty/doc-toolkit@0.12.1
```

This package works with Doc Kitty **0.11.x and 0.12.x** (`>=0.11.0 <0.13.0`; tested
with 0.11.0, 0.12.0 and 0.12.1). It does not declare Doc Kitty as a dependency, not even an optional peer, so installing it never
pulls in Doc Kitty or Astro: GitHub Packages drops `peerDependenciesMeta`, and an
optional peer would be installed into every consumer. Your site installs Doc
Kitty itself; this page states the range, and the changelog says when it
changes.

## 2. Pass the theme

```js
// astro.config.mjs
import { defineDocKittyIntegrations } from '@open-kitty/doc-toolkit/config';
import { openKittyTheme } from '@open-kitty/design/doc-kitty';

export default defineConfig({
  integrations: defineDocKittyIntegrations({
    // ...your existing options
    theme: openKittyTheme,
  }),
});
```

That is all. The theme sets Doc Kitty's `--dk-*` tokens from the Open Kitty
`--ok-*` tokens, loads the self-hosted fonts, and uses the shield as logo and
favicon.

## What the theme styles

Beyond the tokens, the overlay styles classes Doc Kitty emits, and nothing
else: no component or slot is replaced.

- **Chapter openers.** A page that sets `title_backdrop` opens
  on its art, in both modes, with the title, status and description on a plum
  panel over the start side and a gold rule under the title. In a narrow column
  Doc Kitty puts the art above the title. This package ships no art: the site
  supplies it, through the page's `title_backdrop.src` or a default in its
  theme layer's `assets.titleBackdrop`. The panel keeps the text at 4.5:1 over
  any image (see [Accessibility](./accessibility.md)).
- **Reading.** A 48rem column with 18px prose on wide screens (about 97 characters
  a line, see [Typography](./typography.md)), heading rhythm, gold-ruled blockquotes and
  underlined links.
- **Tables.** Header cells on a recessed surface and hairline rows, in a
  labelled scroll region. A table marked `<!-- dk-table: stack -->` stacks its
  rows below
  30rem, so on a phone but not in the desktop column; the theme sets that
  breakpoint through its `tokens` and styles the row labels.
- **Footer.** The machine-data group headings, and pills for both groups: the
  site resources and the page formats.

## Adjust it for one site

Doc Kitty's theme layers stack, so a site can refine the Open Kitty theme
without forking it:

```js
const myTheme = {
  extends: openKittyTheme,
  customCss: ['./src/site.css'],
};
```

Put site-specific overrides of `--dk-*` (or `--ok-*`) on `:root` in
`src/site.css`. For example, a site with many wide tables can widen its column:

```css
:root { --dk-width-content: 40rem; }
```

## What this site does

This site is built both ways from the same docs:

- `pnpm build:site` builds it with the Open Kitty theme.
- `pnpm build:site:neutral` builds it with Doc Kitty's default theme, and never
  imports this package's theme.

`pnpm check:sites` checks that the branded build carries the Open Kitty tokens,
fonts and shield, and that the neutral build carries none of them. It also
checks that both builds have Doc Kitty's table regions, a stacked table (the
first table in [Colour](./colour.md) is marked) and the machine-data footer,
and that only the branded build sets the 30rem stack breakpoint and the
overlay's opener, pill and label tokens.
