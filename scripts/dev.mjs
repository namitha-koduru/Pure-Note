import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { resolveViteBin } from './vite.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const frontendDir = path.join(rootDir, 'frontend');
const backendDir = path.join(rootDir, 'backend');

const frontendPort = process.env.PORT || '3000';
const backendPort = process.env.BACKEND_PORT || '5000';
const viteBin = resolveViteBin();

const children = [];
let shuttingDown = false;

function shutdown(exitCode = 0) {
  if (shuttingDown) return;
  shuttingDown = true;
  for (const child of children) {
    if (!child.killed) {
      child.kill('SIGTERM');
    }
  }
  setTimeout(() => process.exit(exitCode), 150);
}

const backend = spawn(process.execPath, ['server.js'], {
  cwd: backendDir,
  stdio: 'inherit',
  env: {
    ...process.env,
    PORT: backendPort
  }
});
children.push(backend);

const frontend = spawn(
  process.execPath,
  [viteBin, '--host', '0.0.0.0', '--port', frontendPort],
  {
    cwd: frontendDir,
    stdio: 'inherit',
    env: {
      ...process.env,
      PORT: frontendPort
    }
  }
);
children.push(frontend);

backend.on('exit', (code) => {
  if (!shuttingDown && code !== 0 && code !== null) {
    console.error(`Backend server exited with code ${code}`);
    shutdown(code);
  }
});

frontend.on('exit', (code) => {
  if (!shuttingDown) {
    shutdown(code ?? 0);
  }
});

process.on('SIGINT', () => shutdown(0));
process.on('SIGTERM', () => shutdown(0));
