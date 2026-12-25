#!/usr/bin/env node
// Checks the WCAG 2.2 contrast ratio of every pair listed in
// tokens/tokens.json (contrast.pairs), in both modes. Exits 1 on any failure.
import { readFileSync } from 'node:fs';

const source = JSON.parse(readFileSync(new URL('../tokens/tokens.json', import.meta.url), 'utf8'));

const channel = (c) => {
  const s = c / 255;
  return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
};
const luminance = (hex) => {
  const n = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16));
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
};
export const ratio = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

let failures = 0;
const rows = [];
for (const mode of ['light', 'dark']) {
  const palette = source.color[mode];
  for (const [fg, bg, min] of source.contrast.pairs) {
    const a = palette[fg];
    const b = palette[bg];
    if (!a || !b) {
      console.error(`${mode}: unknown token in pair ${fg} on ${bg}`);
      failures++;
      continue;
    }
    const r = ratio(a, b);
    const ok = r >= min;
    if (!ok) failures++;
    rows.push(`${ok ? 'ok  ' : 'FAIL'} ${mode.padEnd(5)} ${fg.padEnd(24)} on ${bg.padEnd(22)} ${r.toFixed(2).padStart(5)} (min ${min})`);
  }
}
const verbose = process.argv.includes('--verbose');
for (const row of rows) if (verbose || row.startsWith('FAIL')) console.log(row);
console.log(`${rows.length - failures} of ${rows.length} pairs meet their minimum`);
process.exit(failures ? 1 : 0);
