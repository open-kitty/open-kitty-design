#!/usr/bin/env node
// Checks the two builds of the guidance site (pnpm build:site and
// pnpm build:site:neutral):
//  - site/dist (branded) carries the Open Kitty tokens, fonts, logo and favicon;
//  - site/dist-neutral carries none of them, so Doc Kitty's neutral default works
//    with this package's theme left out.
// Page content is not checked: the guidance pages mention DINish by name and
// show the shield and the banner as images in both builds. The logo check looks
// only at the site title in the header.
//
// The branded build also carries the Doc Kitty 0.11 surfaces the overlay styles
// (table regions, a stacked table, the machine-data footer) and the overlay's
// rules for them, including the 30rem stack breakpoint the theme sets through
// its tokens. The neutral build keeps Doc Kitty's own 40rem default.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const site = fileURLToPath(new URL('../site/', import.meta.url));
const problems = [];

function inspect(dist) {
  const dir = join(site, dist);
  if (!existsSync(dir)) {
    problems.push(`${dist} does not exist: build it first`);
    return null;
  }
  const assets = readdirSync(join(dir, '_astro'));
  const css = assets.filter((f) => f.endsWith('.css')).map((f) => readFileSync(join(dir, '_astro', f), 'utf8')).join('\n');
  const index = readFileSync(join(dir, 'index.html'), 'utf8');
  const colour = readFileSync(join(dir, 'guides', 'colour', 'index.html'), 'utf8');
  return {
    surfaces: {
      tableRegion: /<div class="dk-table-scroll"[^>]*role="region"/.test(colour),
      stackedTable: /<table class="dk-table--stack"/.test(colour),
      machineData: /<section class="dk-machine-data"/.test(index),
      neutralStackBelow: /@container dk-table \(width<40rem\)/.test(css),
    },
    okTokens: /--ok-color-bg:/.test(css),
    dkMapped: /--dk-color-bg:\s*var\(--ok-color-bg\)/.test(css),
    fontFaces: /font-family:\s*["']?DINish/.test(css),
    fontFiles: assets.filter((f) => /^(DINish|JetBrainsMono)-.*\.woff2$/.test(f)).length,
    shieldLogo: /class="site-title[^"]*"[^>]*>\s*<img[^>]+open-kitty-shield[^>]*>/.test(index),
    favicon: existsSync(join(dir, 'dk-theme-favicon.svg')),
    openerRules: /\.dk-title--backdrop/.test(css) && /--ok-color-opener-scrim/.test(css),
    pillRules: /--ok-color-pill-bg/.test(css),
    readingColumn: /--dk-width-content:\s*48rem/.test(css) && /--ok-prose-size:\s*1\.125rem/.test(css),
    stackBelow30: /@container dk-table \(width<30rem\)/.test(css),
    stackLabelTokens: /--dk-table-stack-label-color:\s*var\(--dk-color-text-muted\)/.test(css),
  };
}

const branded = inspect('dist');
const neutral = inspect('dist-neutral');

if (branded) {
  if (!branded.okTokens) problems.push('dist: --ok-* tokens missing from the CSS');
  if (!branded.readingColumn) problems.push('dist: the 48rem reading column or the 18px prose size is missing');
  if (!branded.dkMapped) problems.push('dist: --dk-* tokens are not mapped onto --ok-*');
  if (!branded.fontFaces) problems.push('dist: no DINish @font-face');
  if (branded.fontFiles !== 8) problems.push(`dist: expected 8 font files, found ${branded.fontFiles}`);
  if (!branded.shieldLogo) problems.push('dist: the shield is not the logo');
  if (!branded.favicon) problems.push('dist: no theme favicon emitted');
  if (!branded.openerRules) problems.push('dist: the chapter-opener rules or tokens are missing');
  if (!branded.pillRules) problems.push('dist: the pill tokens are missing');
  if (!branded.stackBelow30) problems.push('dist: the stacked-table breakpoint is not the theme\'s 30rem');
  if (!branded.stackLabelTokens) problems.push('dist: the stacked-label tokens are not set');
}
for (const [name, build] of [['dist', branded], ['dist-neutral', neutral]]) {
  if (!build) continue;
  const { tableRegion, stackedTable, machineData } = build.surfaces;
  if (!tableRegion) problems.push(`${name}: no labelled table region (Doc Kitty 0.11)`);
  if (!stackedTable) problems.push(`${name}: the marked colour table is not stacked (Doc Kitty 0.11)`);
  if (!machineData) problems.push(`${name}: no machine-data footer section (Doc Kitty 0.11)`);
}
if (neutral && !neutral.surfaces.neutralStackBelow) problems.push('dist-neutral: Doc Kitty\'s default 40rem stack breakpoint is missing');
if (neutral) {
  for (const [key, value] of Object.entries(neutral)) {
    if (key === 'surfaces') continue;
    if (value) problems.push(`dist-neutral: has ${key}, so the Open Kitty theme leaked into the neutral build`);
  }
}

console.log(JSON.stringify({ branded, neutral }, null, 2));
if (problems.length) {
  for (const p of problems) console.error(`FAIL ${p}`);
  process.exit(1);
}
console.log('branded build is branded; neutral build has no trace of the Open Kitty theme');
