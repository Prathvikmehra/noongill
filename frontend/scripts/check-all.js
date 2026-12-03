// This script runs every lint, format, data, test, and backend check in one command.
// It uses Node's child_process.spawnSync to execute each tool sequentially in frontend/.
// It stops at the first failing step, names it clearly, and is run via npm run check-all.

const { spawnSync } = require('node:child_process');
const path = require('node:path');

const frontendDir = path.resolve(__dirname, '..');
const isWin = process.platform === 'win32';

const STEPS = [
  ['lint', 'npm', ['run', 'lint']],
  ['prettier --check', 'npx', ['prettier', '--check', '.']],
  ['check-content', 'npm', ['run', 'check-content']],
  ['check-strings', 'npm', ['run', 'check-strings']],
  ['check-literals', 'npm', ['run', 'check-literals']],
  ['check-roles', 'npm', ['run', 'check-roles']],
  ['check-contrast', 'npm', ['run', 'check-contrast']],
  ['check-docs', 'npm', ['run', 'check-docs']],
  ['frontend tests', 'npm', ['test']],
  ['backend tests', 'npm', ['--prefix', '../backend', 'test']],
];

for (const [label, cmd, args] of STEPS) {
  console.log(`\n==> Running ${label}...`);
  const exe = isWin ? 'cmd.exe' : cmd;
  const exeArgs = isWin ? ['/d', '/c', cmd, ...args] : args;
  const res = spawnSync(exe, exeArgs, { cwd: frontendDir, stdio: 'inherit' });
  if (res.status !== 0) {
    console.error(`\nFAILED at step: ${label} (exit ${res.status ?? 1})`);
    process.exit(res.status ?? 1);
  }
}

console.log('\nAll check-all steps passed.');
