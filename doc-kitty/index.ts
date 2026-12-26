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
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { DocKittyOptions } from '@open-kitty/doc-toolkit/config';

// Doc Kitty 0.9 does not export `DocKittyTheme` by name; this is the same type,
// read from the published options. doc-kitty#534 exports it (merged, not yet
// released); switch to it once a Doc Kitty release carries #534.
type DocKittyTheme = NonNullable<DocKittyOptions['theme']>;

const SHIELD = fileURLToPath(new URL('../assets/shield/open-kitty-shield.svg', import.meta.url));

/**
 * The favicon as Doc Kitty 0.9 can find it. Doc Kitty resolves a theme favicon
 * from its own module (lib/favicon.ts): a package specifier must be visible from
 * the toolkit, and a path is read relative to the toolkit's lib folder; an
 * absolute path is taken as a public URL. So give it the shield's path relative
 * to that folder.
 *
 * This package does not depend on the toolkit, so it is looked up first from the
 * build's working directory (the site's folder when `astro build` runs there),
 * then from this package's own location. A theme object cannot see Astro's
 * `--root`, so a build started from another folder may find neither: the site
 * then gets Doc Kitty's default favicon, and this warns rather than failing.
 *
 * The workaround can go once a Doc Kitty release carries doc-kitty#534 (merged,
 * not yet released), which resolves a theme favicon from the consumer's project.
 */
function faviconForDocKitty(): string | undefined {
  const lookups = [path.join(process.cwd(), 'package.json'), fileURLToPath(import.meta.url)];
  for (const from of lookups) {
    try {
      const toolkitConfig = createRequire(from).resolve('@open-kitty/doc-toolkit/config');
      return path.relative(path.dirname(toolkitConfig), SHIELD);
    } catch {
      // Not visible from here; try the next place.
    }
  }
  console.warn(
    '[@open-kitty/design] could not find @open-kitty/doc-toolkit from the working directory ' +
      `(${process.cwd()}) or from this package, so the Open Kitty favicon is not set. ` +
      "Run the build from the site's folder, where Doc Kitty is installed.",
  );
  return undefined;
}

export const openKittyTheme: DocKittyTheme = {
  name: 'open-kitty',
  // Every value lives in the CSS below, which maps --dk-* onto the neutral
  // --ok-* tokens. Order matters: neutral tokens, fonts, the mapping, chrome.
  customCss: [
    '@open-kitty/design/tokens.css',
    '@open-kitty/design/fonts.css',
    '@open-kitty/design/doc-kitty/tokens.css',
    '@open-kitty/design/doc-kitty/brand.css',
  ],
  assets: {
    logo: '@open-kitty/design/assets/shield/open-kitty-shield.svg',
    favicon: faviconForDocKitty(),
    // Fonts are self-hosted through fonts.css; no remote font URL is loaded.
    fonts: [],
  },
};

export default openKittyTheme;
