// The Open Kitty brand-guidance site. It composes the published Doc Kitty
// toolkit with this repository's Open Kitty overlay; neither knows the other's
// internals.
//
// OK_THEME=off builds the same docs with Doc Kitty's neutral default theme and
// never imports the overlay: the demonstration that Doc Kitty works without
// the branding package (pnpm build:site:neutral).
import { defineConfig } from 'astro/config';
import { defineDocKittyIntegrations } from '@open-kitty/doc-toolkit/config';

const OWNER = 'open-kitty';
const REPO = 'open-kitty-design';
const SITE = `https://${OWNER}.github.io`;
const BASE = `/${REPO}`;
const OUT_DIR = process.env.DK_OUTDIR ? `./${process.env.DK_OUTDIR}` : undefined;
const BRANDED = process.env.OK_THEME !== 'off';

// The branded build layers this site's own page layout (src/site.css: the
// homepage and Art direction blocks) over the Open Kitty theme, as any consumer
// site would. It is not part of the package.
const theme = BRANDED
  ? {
      name: 'open-kitty-design-site',
      extends: (await import('@open-kitty/design/doc-kitty')).openKittyTheme,
      customCss: ['./src/site.css'],
    }
  : undefined;

export default defineConfig({
  site: SITE,
  base: BASE,
  ...(OUT_DIR ? { outDir: OUT_DIR } : {}),
  integrations: defineDocKittyIntegrations({
    title: 'Open Kitty Design',
    description: "Open Kitty's visual identity: tokens, type, colour, marks and their provenance.",
    base: BASE,
    docsDir: '../docs',
    social: [{ icon: 'github', label: 'GitHub', href: `https://github.com/${OWNER}/${REPO}` }],
    ...(theme ? { theme } : {}),
    repository: { provider: 'github', repo: `${OWNER}/${REPO}`, branch: 'main', siteDir: 'site' },
    diagrams: false,
    indexBasename: ['README', 'index'],
  }),
});
