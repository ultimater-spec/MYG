import { spawn } from 'node:child_process';
import { resolve } from 'node:path';

const isWin = process.platform === 'win32';
const nodeBin = process.execPath;

const targets = [
  {
    name: 'CLIENT',
    color: '\x1b[38;5;208m',
    cwd: resolve('client'),
    args: [resolve('client/node_modules/vite/bin/vite.js')],
  },
  {
    name: 'SERVER',
    color: '\x1b[36m',
    cwd: resolve('server'),
    args: [resolve('server/node_modules/tsx/dist/cli.mjs'), 'watch', 'src/index.ts'],
  },
];

const reset = '\x1b[0m';
const children = [];

function prefixStream(stream, label, color) {
  let buffer = '';
  stream.on('data', (chunk) => {
    buffer += chunk.toString();
    const lines = buffer.split(/\r?\n/);
    buffer = lines.pop() ?? '';
    for (const line of lines) {
      if (line.length > 0) {
        process.stdout.write(`${color}[${label}]${reset} ${line}\n`);
      }
    }
  });
}

let shuttingDown = false;
function shutdown(code = 0) {
  if (shuttingDown) return;
  shuttingDown = true;
  for (const child of children) {
    if (!child.killed) {
      if (isWin && child.pid) {
        spawn('taskkill', ['/pid', String(child.pid), '/f', '/t'], { stdio: 'ignore' });
      } else {
        child.kill('SIGTERM');
      }
    }
  }
  setTimeout(() => process.exit(code), 300);
}

console.log('\nStarting MYG Platform (Frontend + Backend)...');
console.log('  Frontend : http://localhost:5173');
console.log('  Backend  : http://localhost:5000/api/v1\n');

for (const target of targets) {
  const child = spawn(nodeBin, target.args, {
    cwd: target.cwd,
    stdio: ['ignore', 'pipe', 'pipe'],
  });

  prefixStream(child.stdout, target.name, target.color);
  prefixStream(child.stderr, target.name, target.color);

  child.on('error', (err) => {
    console.error(`[${target.name}] Failed to start:`, err.message);
  });

  child.on('exit', (code) => {
    if (!shuttingDown && code && code !== 0) {
      console.error(`[${target.name}] Exited with code ${code}`);
    }
  });

  children.push(child);
}

process.on('SIGINT', () => shutdown(0));
process.on('SIGTERM', () => shutdown(0));
