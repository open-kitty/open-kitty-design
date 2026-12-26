#!/usr/bin/env node
// Checks the two builds of the guidance site (pnpm build:site and
// pnpm build:site:neutral):
//  - site/dist (branded) carries the Open Kitty tokens, fonts, logo and favicon;
//  - site/dist-neutral carries none of them, so Doc Kitty's neutral default works
//    with this package's theme left out.
// Page content is not checked: the guidance pages mention DINish by name and
// show the shield and the banner as images in both builds. The logo check looks
// only at the site title in the header.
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
  return {
    okTokens: /--ok-color-bg:/.test(css),
    dkMapped: /--dk-color-bg:\s*var\(--ok-color-bg\)/.test(css),
    fontFaces: /font-family:\s*["']?DINish/.test(css),
    fontFiles: assets.filter((f) => /^(DINish|JetBrainsMono)-.*\.woff2$/.test(f)).length,
    shieldLogo: /class="site-title[^"]*"[^>]*>\s*<img[^>]+open-kitty-shield[^>]*>/.test(index),
    favicon: existsSync(join(dir, 'dk-theme-favicon.svg')),
  };
}

const branded = inspect('dist');
const neutral = inspect('dist-neutral');

if (branded) {
  if (!branded.okTokens) problems.push('dist: --ok-* tokens missing from the CSS');
  if (!branded.dkMapped) problems.push('dist: --dk-* tokens are not mapped onto --ok-*');
  if (!branded.fontFaces) problems.push('dist: no DINish @font-face');
  if (branded.fontFiles !== 8) problems.push(`dist: expected 8 font files, found ${branded.fontFiles}`);
  if (!branded.shieldLogo) problems.push('dist: the shield is not the logo');
  if (!branded.favicon) problems.push('dist: no theme favicon emitted');
}
if (neutral) {
  for (const [key, value] of Object.entries(neutral)) {
    if (value) problems.push(`dist-neutral: has ${key}, so the Open Kitty theme leaked into the neutral build`);
  }
}

console.log(JSON.stringify({ branded, neutral }, null, 2));
if (problems.length) {
  for (const p of problems) console.error(`FAIL ${p}`);
  process.exit(1);
}
console.log('branded build is branded; neutral build has no trace of the Open Kitty theme');
