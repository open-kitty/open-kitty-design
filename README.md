<img src=".github/assets/readme-banner.png" alt="Open Kitty Design: two cat artisans select purple and gold colour swatches and work at a brass printing press, with the Open Kitty shield." width="100%">

# Open Kitty Design

Open Kitty's visual identity, as one small package:

- **Design tokens**: colour, type, space, shape and motion, as framework-neutral
  CSS custom properties (`--ok-*`), light and dark, generated from
  [`tokens/tokens.json`](./tokens/tokens.json).
- **Typefaces**: DINish and JetBrains Mono, self-hosted, SIL OFL-1.1.
- **The Open Kitty shield**, CC BY 4.0.
- **A Doc Kitty theme overlay** through Doc Kitty's published theme contract.
- **Brand guidance**, in [`docs/`](./docs/README.md), published as a Doc Kitty
  site built with the overlay at
  [open-kitty.github.io/open-kitty-design](https://open-kitty.github.io/open-kitty-design/),
  including the [art direction](./docs/context/art-direction.md) for Open
  Kitty's illustrations.

Doc Kitty does not depend on this package. Open Kitty documentation sites
compose the two. See [Distribution](./docs/architecture/distribution.md).

> Incubating. Published on GitHub Packages: 0.1.0 and 0.1.1.

## Use it

```sh
pnpm add @open-kitty/design            # from GitHub Packages
```

- Doc Kitty site: `theme: openKittyTheme` from `@open-kitty/design/doc-kitty`
  ([guide](./docs/guides/use-with-doc-kitty.md)).
- Any app: `@import '@open-kitty/design/tokens.css'`
  ([guide](./docs/guides/use-the-tokens.md)).

## Work on it

```sh
corepack enable && pnpm install
pnpm build:tokens        # regenerate tokens/tokens.css from tokens.json
pnpm check               # tokens up to date, contrast (WCAG 2.2 AA), asset inventory
pnpm build:site          # the guidance site, with the Open Kitty theme
pnpm build:site:neutral  # the same site with Doc Kitty's neutral default
pnpm check:sites         # branded build is branded; neutral build has no trace of it
```

Installing `@open-kitty/doc-toolkit` needs a GitHub token with `read:packages`
in `~/.npmrc` (see Doc Kitty's consumer setup guide).

## Release

Pushing a tag `v<version>` (the `version` in `package.json`, on a commit on
`main`) runs [`publish`](./.github/workflows/publish.yml). It packs the
tarball before installing anything, refuses any file not on its allowlist (the
shield is the only image), repeats the CI checks, and publishes that tarball to
GitHub Packages only. The Operator pushes the tag.

## Licensing

Code and tokens: MIT. Docs: CC BY 4.0. Fonts: OFL-1.1. Shield: CC BY 4.0.
The banner above is all rights reserved and is not in the package.
REUSE-compliant (`reuse lint`). See [LICENSING.md](./LICENSING.md) and the [asset inventory](./assets/INVENTORY.yaml).
