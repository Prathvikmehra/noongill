// This script copies public content JSON files from backend/content into frontend/data/content.
// It uses node fs and path modules to synchronize verified content files.
// It is executed via "npm run sync-content" to bundle offline data into the app.

const fs = require('fs');
const path = require('path');

const sourceDir = path.resolve(__dirname, '../../backend/content');
const targetDir = path.resolve(__dirname, '../data/content');

if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

const files = fs.readdirSync(sourceDir).filter((f) => f.endsWith('.json'));

for (const file of files) {
  const src = path.join(sourceDir, file);
  const dest = path.join(targetDir, file);
  fs.copyFileSync(src, dest);
  console.log(`Synced ${file}`);
}
