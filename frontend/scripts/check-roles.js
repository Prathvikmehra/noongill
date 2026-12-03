// This script checks that every tappable component in app/ and components/ declares accessibilityRole.
// Plain Node only (fs + path): walks files and parses balanced JSX opening tags so "=>" never tricks it.
// Run "npm run check-roles" in frontend/ to catch silent screen-reader accessibility regressions.

const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const TAPPABLE_RE =
  /<(Pressable|TouchableOpacity|TouchableHighlight|TouchableWithoutFeedback)\b/g;

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (/\.(js|jsx)$/.test(entry.name)) out.push(full);
  }
  return out;
}

// Read until the true closing '>' of a JSX opening tag, tracking quotes and { ... } braces.
function readOpeningTag(src, start) {
  let depth = 0;
  let quote = null;
  for (let i = start; i < src.length; i += 1) {
    const ch = src[i];
    if (quote) {
      if (ch === '\\') i += 1;
      else if (ch === quote) quote = null;
      continue;
    }
    if (ch === "'" || ch === '"' || ch === '`') {
      quote = ch;
    } else if (ch === '{') {
      depth += 1;
    } else if (ch === '}' && depth > 0) {
      depth -= 1;
    } else if (ch === '>' && depth === 0) {
      return src.slice(start, i + 1);
    }
  }
  return src.slice(start);
}

function scanFile(file, stats) {
  const rel = path.relative(ROOT, file).replace(/\\/g, '/');
  const src = fs.readFileSync(file, 'utf8');
  TAPPABLE_RE.lastIndex = 0;
  let match;
  while ((match = TAPPABLE_RE.exec(src)) !== null) {
    stats.checked += 1;
    const line = src.slice(0, match.index).split('\n').length;
    const tag = readOpeningTag(src, match.index);
    if (/\{\.\.\.[A-Za-z_$][\w$]*\}/.test(tag)) {
      stats.skipped.push(`${rel}:${line} (${match[1]} spreads props)`);
      continue;
    }
    if (!/\baccessibilityRole\s*=/.test(tag)) {
      stats.violations.push(
        `${rel}:${line}: ${match[1]} missing accessibilityRole`
      );
    }
  }
}

const files = [
  ...walk(path.join(ROOT, 'app')),
  ...walk(path.join(ROOT, 'components')),
];
const stats = { checked: 0, skipped: [], violations: [] };
files.forEach((f) => scanFile(f, stats));

stats.skipped.forEach((s) => console.log(`Skipped spread: ${s}`));
if (stats.violations.length > 0) {
  stats.violations.forEach((v) => console.error(v));
  console.error(
    `Checked ${stats.checked} tappable elements. Found ${stats.violations.length} violation(s).`
  );
  process.exit(1);
}
console.log(
  `Checked ${stats.checked} tappable elements (app/, components/). Roles check passed.`
);
