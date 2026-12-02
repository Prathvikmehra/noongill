// This script checks README and docs markdown files for broken paths and personal paths.
// It uses built-in Node fs and path modules with no external dependencies.
// Run via "npm run check-docs" in frontend/ before committing documentation changes.

const fs = require('fs');
const path = require('path');

const ROOT = process.env.DOCS_ROOT
  ? path.resolve(process.env.DOCS_ROOT)
  : path.resolve(__dirname, '..', '..');

// Forbidden strings and regexes that could leak local machine paths or usernames.
const FORBIDDEN = ['file:///', 'C:\\', 'C:/Users', 'OneDrive', 'PRATHVIK'];
const FORBIDDEN_RE = [/c:[/\\]users/i];

function collectDocs() {
  const list = [
    'README.md',
    'AGENTS.md',
    'frontend/README.md',
    'backend/README.md',
  ];
  const docsDir = path.join(ROOT, 'docs');
  if (fs.existsSync(docsDir)) {
    for (const name of fs.readdirSync(docsDir)) {
      if (name.endsWith('.md')) list.push(path.join('docs', name));
    }
  }
  return list.filter((rel) => fs.existsSync(path.join(ROOT, rel)));
}

function checkTargetExists(fullPath, errors, label, raw) {
  if (!fs.existsSync(fullPath)) {
    errors.push(`${label}: missing path "${raw}"`);
  }
}

function main() {
  const docs = collectDocs();
  const errors = [];
  let backtickCount = 0;
  let linkCount = 0;

  for (const relDoc of docs) {
    const absDoc = path.join(ROOT, relDoc);
    const lines = fs.readFileSync(absDoc, 'utf8').split(/\r?\n/);

    lines.forEach((line, idx) => {
      const loc = `${relDoc}:${idx + 1}`;
      for (const word of FORBIDDEN) {
        if (line.includes(word))
          errors.push(`${loc}: forbidden text "${word}"`);
      }
      for (const re of FORBIDDEN_RE) {
        if (re.test(line)) errors.push(`${loc}: forbidden path pattern ${re}`);
      }
      for (const m of line.matchAll(/`([^`]+)`/g)) {
        const span = m[1].trim();
        if (!(span.startsWith('frontend/') || span.startsWith('backend/')))
          continue;
        if (span.includes('*') || span.includes('://')) continue;
        backtickCount += 1;
        checkTargetExists(
          path.join(ROOT, span.replace(/\/+$/, '')),
          errors,
          loc,
          span
        );
      }
      for (const m of line.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)) {
        const target = m[1].trim();
        if (/^(https?:\/\/|mailto:)/i.test(target) || target.startsWith('#'))
          continue;
        if (target.includes('*')) continue;
        const clean = target.split('#')[0];
        if (!clean) continue;
        linkCount += 1;
        checkTargetExists(
          path.resolve(path.dirname(absDoc), clean),
          errors,
          loc,
          target
        );
      }
    });
  }

  console.log(
    `Checked ${docs.length} markdown files (${backtickCount} repo paths, ${linkCount} local links).`
  );
  if (errors.length > 0) {
    for (const err of errors) console.error(err);
    process.exit(1);
  }
  console.log('Docs check passed.');
}

main();
