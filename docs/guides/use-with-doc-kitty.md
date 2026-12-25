---
title: "Use it in a Doc Kitty site"
description: "Give a Doc Kitty documentation site the Open Kitty look by installing this package and passing its theme."
doc_status: active
updated: 2026-12-25T00:00:00Z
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
pnpm add @open-kitty/design @open-kitty/doc-toolkit@0.9.0
```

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
`src/site.css`.

## What this site does

This site is built both ways from the same docs:

- `pnpm build:site` builds it with the Open Kitty theme.
- `pnpm build:site:neutral` builds it with Doc Kitty's default theme, and never
  imports this package's theme.

`pnpm check:sites` checks that the branded build carries the Open Kitty tokens,
fonts and shield, and that the neutral build carries none of them.
