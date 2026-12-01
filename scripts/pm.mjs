#!/usr/bin/env node
// Runs a dependency task with the package manager the current repository uses (its lockfile decides).
// Called by mani from inside each repository:
//   mise exec -- node ../scripts/pm.mjs install   clean install from the lockfile
//   mise exec -- node ../scripts/pm.mjs audit     report known vulnerabilities
// Written in Node so the same task works under sh and under Windows PowerShell 5.1.

import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';

const usesPnpm = existsSync('pnpm-lock.yaml');
const tasks = {
  // confirmModulesPurge=false: mani gives pnpm no TTY, so it cannot ask before replacing node_modules.
  install: usesPnpm
    ? ['pnpm', ['install', '--frozen-lockfile', '--config.confirmModulesPurge=false']]
    : ['npm', ['ci', '--no-fund']],
  audit: usesPnpm ? ['pnpm', ['audit']] : ['npm', ['audit']],
};

const task = tasks[process.argv[2]];
if (!task) {
  console.error(`usage: node scripts/pm.mjs <${Object.keys(tasks).join('|')}>`);
  process.exit(2);
}

const [command, args] = task;
const result = spawnSync(command, args, { stdio: 'inherit', shell: process.platform === 'win32' });
process.exit(result.status ?? 1);
