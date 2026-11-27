// WCAG 2.2 AA contrast for every text-on-background token pair, in both themes.
// CONTRAST_CSS can point at another stylesheet (used to prove the test fails on a bad token).
import test from 'node:test'; import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const css = readFileSync(process.env.CONTRAST_CSS || new URL('../assets/css/site.css', import.meta.url), 'utf8');

function tokens(block) {
  const out = {};
  for (const m of block.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})\b/gi)) out[m[1]] = m[2];
  return out;
}
const light = tokens(css.match(/:root\s*\{([^}]*)\}/)[1]);
const dark = { ...light, ...tokens(css.match(/:root\[data-theme="dark"\]\s*\{([^}]*)\}/)[1]) };

function lum(hex) {
  const c = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map(v => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

// [foreground, background, minimum]
const PAIRS = [['text', 'bg', 4.5], ['text', 'surface', 4.5], ['text', 'surface-2', 4.5], ['muted', 'bg', 4.5],
  ['muted', 'surface', 4.5], ['muted', 'surface-2', 4.5], ['accent', 'bg', 4.5], ['accent', 'surface', 4.5],
  ['accent-ink', 'accent', 4.5], ['line-strong', 'surface', 3]];

for (const [name, t] of [['light', light], ['dark', dark]]) {
  for (const [fg, bg, min] of PAIRS) {
    test(`${name}: ${fg} on ${bg} >= ${min}:1`, () => {
      assert.ok(t[fg] && t[bg], `missing token --${fg} or --${bg}`);
      const r = ratio(t[fg], t[bg]);
      assert.ok(r >= min, `${t[fg]} on ${t[bg]} is ${r.toFixed(2)}:1`);
    });
  }
}
