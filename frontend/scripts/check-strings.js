// This script checks t('...') calls in code, translation parity across en/hi/gu, and English copy rules.
// It uses Node fs, path, url modules plus check-strings-i18n.js for translation validation.
// Run "npm run check-strings" before commits to catch missing keys, broken placeholders, or unsafe words.

const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const { checkTranslations } = require('./check-strings-i18n');

const ROOT = path.resolve(__dirname, '..');
const FOLDERS = ['app', 'components', 'utils'];
const ALLOW_FILES = ['app/textlab.jsx']; // TEMPORARY developer diagnostic screen; remove with app/textlab.jsx.
const BANNED = /\b(cheaper|alternative|replace|switch to|substitute)\b/i;

function collectFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  let list = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) list = list.concat(collectFiles(full));
    else if (entry.name.endsWith('.js') || entry.name.endsWith('.jsx'))
      list.push(full);
  }
  return list;
}

function resolveKey(strings, keyPath) {
  let current = strings;
  for (const part of keyPath.split('.')) {
    if (current && typeof current === 'object' && part in current) {
      current = current[part];
    } else return undefined;
  }
  return current;
}

function scanObject(obj, file, prefix, hits) {
  for (const [key, val] of Object.entries(obj || {})) {
    const keyPath = prefix ? `${prefix}.${key}` : key;
    if (typeof val === 'string') {
      const m = BANNED.exec(val);
      if (m) hits.push({ file, key: keyPath, word: m[0] });
    } else if (val && typeof val === 'object') {
      scanObject(val, file, keyPath, hits);
    }
  }
}

async function checkBannedWords() {
  const dir = path.join(ROOT, 'data', 'strings', 'en');
  const files = collectFiles(dir);
  const hits = [];
  for (const full of files) {
    const mod = await import(pathToFileURL(full).href);
    scanObject(mod.default, path.basename(full), '', hits);
  }
  return hits;
}

async function main() {
  const stringsUrl = pathToFileURL(path.join(ROOT, 'data/strings.js')).href;
  const { default: strings, bundles } = await import(stringsUrl);
  const files = FOLDERS.flatMap((f) => collectFiles(path.join(ROOT, f)));
  const callRegex = /\bt\(\s*(['"`])([\s\S]*?)\1\s*\)/g;
  const missing = [];
  const dynamic = [];
  let checked = 0;

  for (const file of files) {
    const rel = path.relative(ROOT, file).replace(/\\/g, '/');
    if (ALLOW_FILES.includes(rel)) {
      console.log(`Temporarily skipped (developer screen): ${rel}`);
      continue;
    }
    const text = fs.readFileSync(file, 'utf8');
    let match;
    while ((match = callRegex.exec(text)) !== null) {
      const expr = match[2].trim();
      const line = text.slice(0, match.index).split('\n').length;
      if (match[1] === '`' && expr.includes('${')) {
        dynamic.push({ rel, line, expr });
      } else {
        checked += 1;
        if (typeof resolveKey(strings, expr) !== 'string') {
          missing.push({ rel, line, expr });
        }
      }
    }
  }

  for (const d of dynamic) {
    console.log(`dynamic, not checked: ${d.rel}:${d.line} -> t(\`${d.expr}\`)`);
  }
  for (const m of missing) {
    console.error(`Missing string: ${m.rel}:${m.line} -> ${m.expr}`);
  }
  const i18nErrors = checkTranslations(bundles);
  for (const e of i18nErrors) console.error(e);
  const bannedHits = await checkBannedWords();
  for (const b of bannedHits) {
    console.error(`Forbidden word "${b.word}" in ${b.file} -> ${b.key}`);
  }
  console.log(
    `Checked ${checked} string paths (${dynamic.length} dynamic, not checked).`
  );
  if (missing.length > 0 || i18nErrors.length > 0 || bannedHits.length > 0) {
    process.exit(1);
  }
}

main();
