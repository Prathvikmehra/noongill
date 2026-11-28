// This script scans app/, components/, and utils/ for t('...') calls and verifies every key exists.
// It uses Node fs, path, url modules and dynamically imports the ES module data/strings.js.
// It is run via "npm run check-strings" to prevent raw key paths from appearing on screen.

const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');

const ROOT = path.resolve(__dirname, '..');
const FOLDERS = ['app', 'components', 'utils'];

// Recursively collect all .js and .jsx files inside a directory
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

// Walk down the nested strings object using dot-separated parts like 'fix.dateField.today'
function resolveKey(strings, keyPath) {
  let current = strings;
  for (const part of keyPath.split('.')) {
    if (current && typeof current === 'object' && part in current) {
      current = current[part];
    } else {
      return undefined;
    }
  }
  return current;
}

// Convert a character index in source text into a 1-based line number
function lineAt(text, index) {
  return text.slice(0, index).split('\n').length;
}

async function main() {
  // Dynamic import lets a CommonJS script load our ES module strings.js cleanly
  const stringsUrl = pathToFileURL(path.join(ROOT, 'data/strings.js')).href;
  const { default: strings } = await import(stringsUrl);

  const files = FOLDERS.flatMap((f) => collectFiles(path.join(ROOT, f)));
  const callRegex = /\bt\(\s*(['"`])([\s\S]*?)\1\s*\)/g;
  const missing = [];
  const dynamic = [];
  let checked = 0;

  for (const file of files) {
    const rel = path.relative(ROOT, file).replace(/\\/g, '/');
    const text = fs.readFileSync(file, 'utf8');
    let match;
    while ((match = callRegex.exec(text)) !== null) {
      const quote = match[1];
      const expr = match[2].trim();
      const line = lineAt(text, match.index);
      if (quote === '`' && expr.includes('${')) {
        dynamic.push({ rel, line, expr });
      } else {
        checked += 1;
        const val = resolveKey(strings, expr);
        if (typeof val !== 'string') {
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
  console.log(
    `Checked ${checked} string paths (${dynamic.length} dynamic, not checked).`
  );

  if (missing.length > 0) {
    process.exit(1);
  }
}

main();
