import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const frontendDir = path.join(rootDir, 'frontend');

export function resolveViteBin() {
  const candidates = [
    path.join(frontendDir, 'node_modules', 'vite', 'bin', 'vite.js'),
    path.join(rootDir, 'node_modules', 'vite', 'bin', 'vite.js')
  ];
  const found = candidates.find((candidate) => fs.existsSync(candidate));
  if (!found) {
    throw new Error('Could not locate vite binary. Run "npm install" at the repository root.');
  }
  return found;
}

const isDirectRun = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectRun) {
  const args = process.argv.slice(2);
  const child = spawn(process.execPath, [resolveViteBin(), ...args], {
    cwd: frontendDir,
    stdio: 'inherit',
    env: process.env
  });
  child.on('exit', (code) => process.exit(code ?? 0));
}
