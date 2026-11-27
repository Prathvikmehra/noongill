// This script checks that bundled frontend content exactly matches backend content.
// It uses node fs and path modules to read and compare corresponding files.
// It is run via "npm run check-content" to catch desynchronized content before builds.

const fs = require('fs');
const path = require('path');

const sourceDir = path.resolve(__dirname, '../../backend/content');
const targetDir = path.resolve(__dirname, '../data/content');

const files = fs.readdirSync(sourceDir).filter((f) => f.endsWith('.json'));
let mismatch = false;

for (const file of files) {
  const src = path.join(sourceDir, file);
  const dest = path.join(targetDir, file);

  if (!fs.existsSync(dest)) {
    console.error(`Missing bundled file: ${file}`);
    mismatch = true;
    continue;
  }

  const srcText = fs.readFileSync(src, 'utf8').trim();
  const destText = fs.readFileSync(dest, 'utf8').trim();

  if (srcText !== destText) {
    console.error(`Content difference found in: ${file}`);
    mismatch = true;
  }
}

if (mismatch) {
  console.error('Check failed: content mismatch detected.');
  process.exit(1);
} else {
  console.log('Content check passed: all bundled content matches backend.');
}
