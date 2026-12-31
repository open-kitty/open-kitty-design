/**
 * The Open Kitty theme overlay for Doc Kitty.
 *
 * It uses Doc Kitty's published `DocKittyTheme` contract (Doc Kitty ADR-0008 and
 * ADR-0011) and nothing else: no Doc Kitty internals, no Starlight overrides.
 * Doc Kitty does not depend on this package. A site that wants the Open Kitty
 * look installs both and passes `openKittyTheme` as `theme`:
 *
 *   import { openKittyTheme } from '@open-kitty/design/doc-kitty';
 *   defineDocKittyIntegrations({ ..., theme: openKittyTheme });
 *
 * The type import is erased at build time. This package declares no dependency
 * on `@open-kitty/doc-toolkit`, not even an optional peer: GitHub Packages drops
 * `peerDependenciesMeta`, so a peer would be installed into every consumer. A
 * site that uses this entry point installs Doc Kitty itself; the supported range
 * is in docs/guides/use-with-doc-kitty.md.
 */
import type { DocKittyTheme } from '@open-kitty/doc-toolkit/config';

export const openKittyTheme: DocKittyTheme = {
  name: 'open-kitty',
  // Stacked tables (Doc Kitty 0.11). A table marked `<!-- dk-table: stack -->`
  // stacks its rows below `--dk-table-stack-below` (read at build time): 30rem
  // lets the 48rem reading column keep the table on a desktop and stacks it on a
  // phone. Its row labels take the muted colour, in bold.
  // The reading column (48rem, for the 18px prose brand.css sets on wide screens) and the chapter opener's size are set here too,
  // not in the CSS, so a site's own theme `tokens` still override them.
  tokens: {
    '--dk-width-content': '48rem',
    '--dk-title-backdrop-min-height': '14rem',
    '--dk-title-backdrop-radius': 'var(--ok-radius-lg)',
    '--dk-table-stack-below': '30rem',
    '--dk-table-stack-label-color': 'var(--dk-color-text-muted)',
    '--dk-table-stack-label-weight': 'var(--dk-weight-bold)',
  },
  // Every other value lives in the CSS below, which maps --dk-* onto the neutral
  // --ok-* tokens. Order matters: neutral tokens, fonts, the mapping, chrome.
  customCss: [
    '@open-kitty/design/tokens.css',
    '@open-kitty/design/fonts.css',
    '@open-kitty/design/doc-kitty/tokens.css',
    '@open-kitty/design/doc-kitty/brand.css',
  ],
  assets: {
    logo: '@open-kitty/design/assets/shield/open-kitty-shield.svg',
    // Doc Kitty resolves a package specifier from the site's project
    // (doc-kitty#534, released in 0.10.0).
    favicon: '@open-kitty/design/assets/shield/open-kitty-shield.svg',
    // Fonts are self-hosted through fonts.css; no remote font URL is loaded.
    fonts: [],
  },
};

export default openKittyTheme;
