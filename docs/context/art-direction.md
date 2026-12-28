---
title: "Art direction"
description: "Purple Paws, Open Kitty's illustration direction: what the art pictures, how it differs from the interface, and where the shield and the coat of arms belong."
doc_status: active
updated: 2026-12-26T00:00:00Z
kind: Explanation
authors:
  - process:claude-code
related:
  - context/identity
  - guides/marks
  - guides/colour
---

# Art direction

![Open Kitty Design: two cat artisans select purple and gold colour swatches and work at a brass printing press, with the Open Kitty shield.](../../.github/assets/readme-banner.png)

<div class="site-credit">

Illustration by Stijn Dejongh, generated with OpenAI image tools. © the Open
Kitty contributors, all rights reserved. Shown here for display only: it is not covered by this site's CC BY
4.0 licence and is not part of the `@open-kitty/design` package.

</div>

Open Kitty's illustrations follow one direction, **Purple Paws**. This page
says what it is and where it stops. The interface rules are in the
[guidelines](../guides/README.md).

## Purple Paws

The art pictures Open Kitty as **a makers' guild, an expedition crew, an
exuberant workshop**: endearing cats doing meaningful work.

- **Setting**: warm steampunk meets science fiction. Brass instruments,
  lamplight and workbenches under dark, starry skies.
- **Palette**: plum and heritage gold, the shield's colours, with brass and
  lamplight.
- **Cast**: bespectacled cats, absorbed in the work and glad of the company.
- **Each repository tells its own story.** Open Kitty Design has artisans with
  swatches and a letterpress; Doc Kitty, an illuminated book in a tall library;
  Pack Composer, luminous modular knowledge tiles; the organisation website,
  guild members welcoming a newcomer.
- **Art follows a repository's lifecycle.** Preserved research, such as Model
  Atlas and GapDB, is pictured as the work it was. Its art does not suggest
  adoption, maintenance, releases or support.

The aim is an ecosystem that is coherent, recognisable and joyful, not a
uniform every repository must wear.

## Three kinds of visual

| Kind | What it is | Its rules |
|---|---|---|
| **Functional** | The interface: pages, navigation, controls, code, diagrams | Flat surfaces, semantic `--ok-*` tokens, readable text, WCAG 2.2 AA in both modes ([Identity](./identity.md), [Accessibility](../guides/accessibility.md)) |
| **Illustrative** | Repository banners, social previews, scene art | Painterly: light, shading, texture and gradients belong here. Placed beside the interface, never behind text that has to be read. Always with alt text |
| **Ceremonial** | The full coat of arms | Open Kitty as a whole, on occasions that call for it |

Keep them apart. The flat-colour rules are for the interface and do not apply
to illustrations; an illustration's glow and texture do not move into the
interface.

## The shield and the coat of arms

<div class="site-figure-row">

![The Open Kitty shield](../../assets/shield/open-kitty-shield.svg)

<div>

**The shield is the everyday mark.** It shows affiliation: in a site header, a
favicon, the corner of a banner. It sits beside a project's own name and art
and does not replace them. A repository's art carries the shield; it is not
redrawn in the shield's image. How to use it: [Marks](../guides/marks.md).

**The coat of arms is ceremonial.** The full crest, with the motto, is on the
[organisation card](https://github.com/open-kitty/.github/tree/main/assets).
Keep it for Open Kitty as a whole, not for a repository or an interface.

</div>
</div>

The motto: **CUM GAUDIO FACTA · AD GAUDIUM FACTA**, *made with joy, made for
joy*.

## Using the art

- **Each repository keeps its own copy** of its banner at
  `.github/assets/readme-banner.png`, shown at the top of its README with alt
  text. The social preview is set by hand in the repository's settings. The
  reference set is the
  [artwork catalogue](https://github.com/open-kitty/.github/blob/main/assets/README.md)
  in open-kitty/.github.
- **Use the images as supplied.** Do not redraw, regenerate, recolour or
  stretch them. Resize or recompress only to meet a size limit; a site may
  serve a compressed copy for page weight, keeping the supplied file as the
  master.
- **Licence.** The illustrations are © the Open Kitty contributors, all rights
  reserved, and displayed only in Open Kitty repositories and sites. Do not put them under
  CC BY or into a package or release asset. The shield is different: it is
  CC BY 4.0 (see [Marks](../guides/marks.md)).
- **Alt text** names the repository and describes the scene in a sentence.
