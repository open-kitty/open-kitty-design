#!/usr/bin/env node
// Generates tokens/tokens.css from tokens/tokens.json, the single source.
//   node scripts/build-tokens.mjs          write tokens/tokens.css
//   node scripts/build-tokens.mjs --check  fail if tokens/tokens.css is stale
//
// The output is framework-neutral CSS custom properties (--ok-*). Light values
// sit on :root; dark values apply under [data-theme='dark'] and, for pages that
// set no data-theme, under prefers-color-scheme: dark.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const source = JSON.parse(readFileSync(new URL('tokens/tokens.json', root), 'utf8'));
const outPath = fileURLToPath(new URL('tokens/tokens.css', root));

const decl = (prefix, map, indent = '  ') =>
  Object.entries(map)
    .filter(([k]) => !k.startsWith('$'))
    .map(([k, v]) => `${indent}--ok-${prefix}${k}: ${v};`)
    .join('\n');

const invariant = [
  decl('brand-', source.brand),
  decl('font-', source.font),
  decl('weight-', source.weight),
  decl('leading-', source.leading),
  decl('tracking-', source.tracking),
  decl('space-', source.space),
  decl('radius-', source.radius),
  decl('motion-', source.motion),
].join('\n');

const light = [decl('color-', source.color.light), decl('shadow-', source.shadow.light)].join('\n');
const dark = (indent) =>
  [decl('color-', source.color.dark, indent), decl('shadow-', source.shadow.dark, indent)].join('\n');

const css = `/*
 * Open Kitty design tokens, version ${source.version}.
 * GENERATED from tokens/tokens.json by scripts/build-tokens.mjs. Do not edit.
 *
 * Framework-neutral: any page can load this file and read --ok-* properties.
 * Light is the default. Dark applies with data-theme="dark" on an ancestor, or
 * with prefers-color-scheme: dark when no data-theme is set.
 */

:root {
${invariant}
${light}
  color-scheme: light dark;
}

[data-theme='dark'] {
${dark('  ')}
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme]) {
${dark('    ')}
  }
}
`;

if (process.argv.includes('--check')) {
  const current = readFileSync(outPath, 'utf8');
  if (current !== css) {
    console.error('tokens/tokens.css is stale: run pnpm build:tokens');
    process.exit(1);
  }
  console.log('tokens/tokens.css is up to date');
} else {
  writeFileSync(outPath, css);
  console.log(`wrote ${outPath}`);
}
