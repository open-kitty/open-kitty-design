---
okf_version: "0.2"
title: "Open Kitty Design"
description: "The visual identity of the Open Kitty community: design tokens, typefaces, marks, and a Doc Kitty theme overlay."
doc_status: active
updated: 2026-12-26T00:00:00Z
kind: Hub
authors:
  - process:claude-code
---

# Open Kitty Design

![Open Kitty Design: two cat artisans select purple and gold colour swatches and work at a brass printing press, with the Open Kitty shield.](../.github/assets/readme-banner.png)

<div class="site-credit">

Illustration by Stijn Dejongh, generated with OpenAI image tools. © the Open
Kitty contributors, all rights reserved; shown here for display only. See [Art direction](./context/art-direction.md).

</div>

Open Kitty's visual identity, as a small package that anything can consume:

- **Design tokens** for colour, type, space, shape and motion, as plain CSS
  custom properties (`--ok-*`) in light and dark.
- **Two typefaces**, self-hosted under the SIL Open Font License: DINish for
  text and headings, JetBrains Mono for code.
- **The Open Kitty shield**, under CC BY 4.0.
- **A Doc Kitty theme overlay**, so an Open Kitty documentation site looks like
  Open Kitty. This site is built with it.

Doc Kitty does not depend on this package. A site composes the two.

## The mark and the motto

<div class="site-figure-row">

![The Open Kitty shield](../assets/shield/open-kitty-shield.svg)

<div>
<p class="site-motto" lang="la">Cum gaudio facta <span aria-hidden="true">·</span> ad gaudium facta</p>
<p class="site-motto-gloss">Made with joy. Made for joy.</p>
<p class="site-creed">Make good things.<br>Enjoy making them.<br>Help others find joy.<br>Inspire them to make it real.</p>
<p class="site-credit">The <a href="https://github.com/open-kitty/.github/blob/main/foundation/CREED.md">Open Kitty creed</a>.</p>
</div>
</div>

## The palette

<ul class="site-swatches">
<li><span class="site-swatch" style="--swatch: var(--ok-brand-purple)"></span><span>Purple</span> <code>--ok-brand-purple</code></li>
<li><span class="site-swatch" style="--swatch: var(--ok-brand-purple-deep)"></span><span>Deep purple</span> <code>--ok-brand-purple-deep</code></li>
<li><span class="site-swatch" style="--swatch: var(--ok-brand-gold)"></span><span>Gold</span> <code>--ok-brand-gold</code></li>
<li><span class="site-swatch" style="--swatch: var(--ok-brand-cream)"></span><span>Cream</span> <code>--ok-brand-cream</code></li>
<li><span class="site-swatch" style="--swatch: var(--ok-brand-ink)"></span><span>Ink</span> <code>--ok-brand-ink</code></li>
</ul>

Brand colours are accents. An interface uses the semantic tokens built from
them: see [Colour](./guides/colour.md).

## Start here

- [What the identity is for](./context/identity.md) and its
  [art direction](./context/art-direction.md)
- [Colour](./guides/colour.md), [typography](./guides/typography.md),
  [spacing and shape](./guides/spacing-and-shape.md),
  [accessibility](./guides/accessibility.md), [marks](./guides/marks.md)
- [Use it in a Doc Kitty site](./guides/use-with-doc-kitty.md)
- [Use the tokens in an application](./guides/use-the-tokens.md)
- [How the package is distributed](./architecture/distribution.md) and
  [where every asset came from](./architecture/asset-provenance.md)
- [Follow-up work](./plans/follow-up.md)
