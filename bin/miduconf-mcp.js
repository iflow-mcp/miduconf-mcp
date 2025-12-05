#!/usr/bin/env node

import { spawn } from 'child_process';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const srcPath = join(__dirname, '..', 'src', 'index.ts');

const child = spawn('npx', ['tsx', srcPath], {
  stdio: 'inherit',
  cwd: dirname(__dirname)
});

child.on('exit', (code) => {
  process.exit(code || 0);
});