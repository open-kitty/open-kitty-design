#!/usr/bin/env node
// Checks the WCAG 2.2 contrast ratio of every pair listed in
// tokens/tokens.json (contrast.pairs), in both modes. Exits 1 on any failure.
//
// A translucent colour (#RRGGBBAA) has no single contrast: it depends on what
// shows through. It is checked at its worst case, composited (in sRGB, as
// browsers blend) over pure white and over pure black; the lower ratio counts.
// Composite luminance rises steadily from the over-black to the over-white
// result, so an opaque text colour whose luminance lies between the two can
// meet a backdrop that matches it exactly: such a pair scores 1:1. A pass then
// holds over any backdrop, such as the art behind a scrim.
import { readFileSync } from 'node:fs';

const source = JSON.parse(readFileSync(new URL('../tokens/tokens.json', import.meta.url), 'utf8'));

const channel = (c) => {
  const s = c / 255;
  return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
};
const parse = (hex) => {
  const n = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16));
  const a = n.length === 8 ? parseInt(n.slice(6, 8), 16) / 255 : 1;
  return { rgb: [r, g, b], a };
};
const over = ({ rgb, a }, backdrop) => rgb.map((c, i) => a * c + (1 - a) * backdrop[i]);
const luminance = ([r, g, b]) => 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
const opaqueRatio = (x, y) => {
  const [hi, lo] = [luminance(x), luminance(y)].sort((p, q) => q - p);
  return (hi + 0.05) / (lo + 0.05);
};
// The backdrops a translucent colour is tried on: white and black.
const BACKDROPS = [
  [255, 255, 255],
  [0, 0, 0],
];
const solids = (hex) => {
  const c = parse(hex);
  return c.a === 1 ? [c.rgb] : BACKDROPS.map((b) => over(c, b));
};
export const ratio = (a, b) => {
  // A translucent background is composited over each backdrop; a translucent
  // foreground is composited over the background it sits on.
  let worst = Infinity;
  const fgOpaque = parse(a);
  const bgc = parse(b);
  if (fgOpaque.a === 1 && bgc.a < 1) {
    const [l1, l2] = BACKDROPS.map((d) => luminance(over(bgc, d)));
    const lf = luminance(fgOpaque.rgb);
    if (lf >= Math.min(l1, l2) && lf <= Math.max(l1, l2)) return 1;
  }
  for (const bg of solids(b)) {
    const fgc = parse(a);
    const fg = fgc.a === 1 ? fgc.rgb : over(fgc, bg);
    worst = Math.min(worst, opaqueRatio(fg, bg));
  }
  return worst;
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
    const note = parse(b).a < 1 ? ' worst case' : '';
    rows.push(`${ok ? 'ok  ' : 'FAIL'} ${mode.padEnd(5)} ${fg.padEnd(24)} on ${bg.padEnd(22)} ${r.toFixed(2).padStart(5)} (min ${min})${note}`);
  }
}
const verbose = process.argv.includes('--verbose');
for (const row of rows) if (verbose || row.startsWith('FAIL')) console.log(row);
console.log(`${rows.length - failures} of ${rows.length} pairs meet their minimum`);
process.exit(failures ? 1 : 0);
