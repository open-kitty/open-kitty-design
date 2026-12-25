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
 * The type import is erased at build time; `@open-kitty/doc-toolkit` is an
 * optional peer dependency, needed only by sites that use this entry point.
 */
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { DocKittyOptions } from '@open-kitty/doc-toolkit/config';

// Doc Kitty 0.9 does not export `DocKittyTheme` by name; this is the same type,
// read from the published options (follow-up: export it from /config).
type DocKittyTheme = NonNullable<DocKittyOptions['theme']>;

const SHIELD = fileURLToPath(new URL('../assets/shield/open-kitty-shield.svg', import.meta.url));

/**
 * The favicon as Doc Kitty 0.9 can find it. Doc Kitty resolves a theme favicon
 * from its own module (lib/favicon.ts): a package specifier must be visible from
 * the toolkit, and a path is read relative to the toolkit's lib folder; an
 * absolute path is taken as a public URL. So give it the shield's path relative
 * to that folder. Follow-up for Doc Kitty: resolve from the consumer instead.
 */
function faviconForDocKitty(): string | undefined {
  try {
    const toolkitLib = path.dirname(fileURLToPath(import.meta.resolve('@open-kitty/doc-toolkit/config')));
    return path.relative(toolkitLib, SHIELD);
  } catch {
    return undefined;
  }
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
