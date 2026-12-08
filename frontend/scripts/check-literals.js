// This script scans app/ and components/ for hardcoded English text written straight in UI code.
// Plain Node only (fs + path): checks JSX text, key UI props, and Alert.alert string arguments.
// Run "npm run check-literals" in frontend/ to keep every screen 100% translatable via t().

const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const ALLOW_LIST = ['Dastak'];
const ALLOW_FILES = ['app/textlab.jsx']; // TEMPORARY developer diagnostic screen; remove with app/textlab.jsx.
const PROP_RE =
  /\b(placeholder|label|title|accessibilityLabel|accessibilityHint)\s*=\s*(?:\{\s*(['"])((?:\\.|(?!\2).)*)\2\s*\}|(['"])((?:\\.|(?!\4).)*)\4)/g;
const ALERT_RE = /Alert\.alert\s*\(([^;]*)/g;
const STR_RE = /(['"])((?:\\.|(?!\1).)*)\1/g;

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (/\.(js|jsx)$/.test(entry.name)) out.push(full);
  }
  return out;
}

// Strip allow-listed proper nouns; anything left with >=2 ASCII letters is flagged.
function isViolation(text) {
  let clean = String(text || '').trim();
  for (const word of ALLOW_LIST) clean = clean.replaceAll(word, '');
  return /[A-Za-z]{2,}/.test(clean);
}

// Match JSX text only after tag close '>' (never '=>' or '>='), skipping JS code glue.
function scanJsxText(src, rel, hits) {
  const clean = src
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/^\s*\/\/.*$/gm, '');
  const re =
    /(?<![-=])>([^<>{}]+)<|(?<![-=])>\s*\{\s*(['"])((?:\\.|(?!\2).)*)\2\s*\}\s*</g;
  let m;
  while ((m = re.exec(clean)) !== null) {
    const raw = (m[1] !== undefined ? m[1] : m[3]).trim();
    if (!raw || (m[1] !== undefined && /^[):?;&|]/.test(raw))) continue;
    if (m[1] !== undefined && (raw.includes(';') || /\breturn\s*\($/.test(raw)))
      continue;
    if (isViolation(raw)) {
      hits.push(
        `${rel}:${clean.slice(0, m.index).split('\n').length}: JSX text "${raw}"`
      );
    }
  }
}

function scanFile(file, hits) {
  const rel = path.relative(ROOT, file).replace(/\\/g, '/');
  if (ALLOW_FILES.includes(rel)) {
    console.log(`Temporarily skipped (developer screen): ${rel}`);
    return;
  }
  const src = fs.readFileSync(file, 'utf8');
  src.split('\n').forEach((line, idx) => {
    const noComment = line.replace(/\/\/.*$/, '');
    let m;
    PROP_RE.lastIndex = 0;
    while ((m = PROP_RE.exec(noComment)) !== null) {
      const val = m[3] !== undefined ? m[3] : m[5];
      if (isViolation(val))
        hits.push(`${rel}:${idx + 1}: prop ${m[1]} "${val}"`);
    }
    ALERT_RE.lastIndex = 0;
    while ((m = ALERT_RE.exec(noComment)) !== null) {
      // Remove t('...') calls first so string keys inside Alert.alert are never flagged.
      const body = m[1].replace(/\bt\(\s*(['"`]).*?\1\s*\)/g, '');
      let sm;
      STR_RE.lastIndex = 0;
      while ((sm = STR_RE.exec(body)) !== null) {
        if (isViolation(sm[2]))
          hits.push(`${rel}:${idx + 1}: Alert.alert "${sm[2]}"`);
      }
    }
  });
  scanJsxText(src, rel, hits);
}

const files = [
  ...walk(path.join(ROOT, 'app')),
  ...walk(path.join(ROOT, 'components')),
];
const hits = [];
files.forEach((f) => scanFile(f, hits));
console.log(`Allow-list (plus symbols and digits): ${ALLOW_LIST.join(', ')}`);
if (hits.length > 0) {
  hits.forEach((h) => console.error(h));
  process.exit(1);
}
console.log(
  `Checked ${files.length} files (app/, components/). Literals check passed.`
);
