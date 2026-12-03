// This script verifies WCAG AA contrast (>= 4.5:1) for text-on-background pairs in both palettes.
// It converts hex colours to relative luminance per WCAG 2.1 and checks lightColors and darkColors.
// Run via "npm run check-contrast" in frontend/ to catch unreadable colour pairs before shipping.

const path = require('path');
const { pathToFileURL } = require('url');

const MIN_RATIO = 4.5;
const PAIRS = [
  ['ink', 'background'],
  ['ink', 'surface'],
  ['muted', 'background'],
  ['muted', 'surface'],
  ['onAction', 'action'],
  ['primary', 'surface'],
  ['primary', 'background'],
  ['success', 'surface'],
  ['danger', 'surface'],
  ['danger', 'dangerSurface'],
  ['ink', 'dangerSurface'],
  ['surface', 'danger'],
];

// Convert one sRGB channel (0..255) into linearized luminance component
function channel(c) {
  const s = c / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}

function luminance(hex) {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

function contrastRatio(fg, bg) {
  const l1 = luminance(fg);
  const l2 = luminance(bg);
  const bright = Math.max(l1, l2);
  const dark = Math.min(l1, l2);
  return (bright + 0.05) / (dark + 0.05);
}

async function main() {
  const colorsUrl = pathToFileURL(
    path.resolve(__dirname, '../data/colors.js')
  ).href;
  const { lightColors, darkColors } = await import(colorsUrl);
  let failed = 0;

  for (const [name, palette] of [
    ['lightColors', lightColors],
    ['darkColors', darkColors],
  ]) {
    console.log(`\n=== ${name} ===`);
    for (const [fg, bg] of PAIRS) {
      const ratio = contrastRatio(palette[fg], palette[bg]);
      const ok = ratio >= MIN_RATIO;
      if (!ok) failed += 1;
      console.log(
        `${ok ? 'PASS' : 'FAIL'} ${fg}/${bg}: ${ratio.toFixed(2)}:1 (${palette[fg]} on ${palette[bg]})`
      );
    }
  }

  if (failed > 0) {
    console.error(`\n${failed} colour pair(s) below ${MIN_RATIO}:1`);
    process.exit(1);
  }
}

main();
