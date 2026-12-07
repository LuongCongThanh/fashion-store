// Starts one application for the suite, the way production runs it: build, then serve the build.
//
//   node scripts/start.ts backend      reset fashion_store_e2e, seed once, build, `node dist/main`
//   node scripts/start.ts storefront   `next build` with MSW off, then `next start`
//   node scripts/start.ts cms          `vite build`, then `vite preview` (proxies /api/v1 to the Backend)
//
// Playwright's webServer runs these (playwright.config.ts). Output goes to the console and to
// e2e/.run/<app>.log, which the suite attaches to a failed test.
//
// E2E_SKIP_BUILD=1 reuses the last build; E2E_SKIP_INFRA=1 skips `docker compose up` (CI starts Redis itself);
// E2E_DB_FRESH=1 runs `migrate deploy` instead of `migrate reset` on a database created empty for this run.

import { spawn, spawnSync } from 'node:child_process';
import { createWriteStream, mkdirSync } from 'node:fs';
import { join } from 'node:path';

import { BACKEND_URL, PORTS, RUN_DIR, STOREFRONT_URL, WORKSPACE, backendEnv } from '../support/env.ts';

const app = process.argv[2];
const windows = process.platform === 'win32';

function step(cwd: string, command: string, args: string[], env: Record<string, string> = {}): void {
  console.log(`[e2e] ${cwd}: ${command} ${args.join(' ')}`);
  const result = spawnSync(command, args, { cwd, stdio: 'inherit', env: { ...process.env, ...env }, shell: windows });
  if (result.status !== 0) {
    console.error(`[e2e] failed: ${command} ${args.join(' ')} (exit ${String(result.status)})`);
    process.exit(1);
  }
}

// Runs the server in the foreground; its output is copied to e2e/.run/<app>.log.
function serve(cwd: string, command: string, args: string[], env: Record<string, string>): void {
  mkdirSync(RUN_DIR, { recursive: true });
  const log = createWriteStream(join(RUN_DIR, `${app}.log`));
  const child = spawn(command, args, { cwd, env: { ...process.env, ...env }, shell: windows });
  for (const stream of [child.stdout, child.stderr]) {
    stream.on('data', (chunk: Buffer) => {
      process.stdout.write(chunk);
      log.write(chunk);
    });
  }
  const stop = () => child.kill('SIGTERM');
  process.on('SIGINT', stop);
  process.on('SIGTERM', stop);
  child.on('exit', (code) => process.exit(code ?? 0));
}

const build = process.env.E2E_SKIP_BUILD !== '1';

switch (app) {
  case 'backend': {
    const cwd = join(WORKSPACE, 'apps/backend');
    const env = backendEnv();
    if (process.env.E2E_SKIP_INFRA !== '1') step(WORKSPACE, 'docker', ['compose', 'up', '-d', '--wait', 'redis', 'mailpit']);
    step(cwd, 'pnpm', ['run', 'prisma:generate'], env);
    // One reset and one seed per run; each test then creates its own data with unique codes.
    // E2E_DB_FRESH=1: the database was just created empty (a throwaway container), so migrating is enough.
    const migrate = process.env.E2E_DB_FRESH === '1' ? ['migrate', 'deploy'] : ['migrate', 'reset', '--force'];
    step(cwd, 'pnpm', ['exec', 'prisma', ...migrate, '--config', 'prisma7.config.ts'], env);
    step(cwd, 'pnpm', ['run', 'db:seed'], env);
    if (build) step(cwd, 'pnpm', ['run', 'build'], env);
    serve(cwd, 'node', ['dist/main'], env);
    break;
  }
  case 'storefront': {
    const cwd = join(WORKSPACE, 'apps/storefront');
    const env = {
      NODE_ENV: 'production',
      NEXT_PUBLIC_SITE_URL: STOREFRONT_URL,
      NEXT_PUBLIC_API_MOCKING: 'false',
      API_ORIGIN: BACKEND_URL,
    };
    if (build) step(cwd, 'pnpm', ['build'], env);
    serve(cwd, 'pnpm', ['start', '--port', String(PORTS.storefront), '--hostname', '127.0.0.1'], env);
    break;
  }
  case 'cms': {
    const cwd = join(WORKSPACE, 'apps/cms');
    if (build) step(cwd, 'pnpm', ['run', 'build']);
    serve(cwd, 'pnpm', ['exec', 'vite', 'preview', '--port', String(PORTS.cms), '--strictPort'], {});
    break;
  }
  default:
    console.error('Usage: node scripts/start.ts backend|storefront|cms');
    process.exit(2);
}
