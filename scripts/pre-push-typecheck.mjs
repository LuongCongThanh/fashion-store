import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { readFileSync } from 'node:fs';
import { changeGroup } from './git-policy.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));

export function resolveNxCli(packageRoot = resolve(root, 'node_modules/nx')) {
  const manifest = JSON.parse(readFileSync(resolve(packageRoot, 'package.json'), 'utf8'));
  return resolve(packageRoot, manifest.bin.nx);
}

export function prePushTypecheck({ run = execFileSync, cwd = root, log = console.log, nxCli } = {}) {
  // A missing base must not silently disable the local check in a new clone.
  run('git', ['rev-parse', '--verify', 'origin/dev'], { cwd, stdio: 'pipe' });
  const files = run('git', ['diff', '--name-only', '-z', 'origin/dev...HEAD'], {
    cwd,
    encoding: 'utf8',
  })
    .split('\0')
    .filter(Boolean);
  const group = changeGroup(files);
  if (group === 'docs' || group === 'ci') {
    log(`pre-push: changes only ${group} files, typecheck skipped`);
    return;
  }
  log('pre-push: typecheck affected projects (Nx dependency graph)');
  const nx = nxCli ?? resolveNxCli();
  const options = {
    cwd,
    stdio: 'inherit',
    env: { ...process.env, NX_DAEMON: 'false', NX_NO_CLOUD: 'true' },
  };
  const comparison = ['--base=origin/dev', '--head=HEAD'];
  const projects = JSON.parse(
    run(process.execPath, [nx, 'show', 'projects', '--affected', '--with-target=typecheck', ...comparison, '--json'], {
      ...options,
      stdio: 'pipe',
      encoding: 'utf8',
    }),
  );
  // E2E's ^build would build all three apps. Local typechecks need only generated types.
  if (projects.some((project) => project === 'cms' || project === 'storefront')) {
    run(process.execPath, [nx, 'run', 'api-contract:build', '--outputStyle=static'], options);
  }
  if (projects.includes('backend')) {
    run(process.execPath, [nx, 'run', 'backend:prisma:generate', '--outputStyle=static'], options);
  }
  run(
    process.execPath,
    [nx, 'affected', '--target=typecheck', ...comparison, '--excludeTaskDependencies', '--outputStyle=static'],
    options,
  );
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    prePushTypecheck();
  } catch (error) {
    if (error.stderr) console.error(error.stderr.toString());
    console.error('pre-push: typecheck failed. If origin/dev is missing, run git fetch origin dev.');
    process.exitCode = error.status || 1;
  }
}
