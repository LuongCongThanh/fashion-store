// One place for the ports, URLs and credentials the suite uses. Every value can be overridden by an environment
// variable, so CI and a developer machine run the same code.

import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const WORKSPACE = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
export const RUN_DIR = resolve(WORKSPACE, 'e2e/.run');

// The workspace ports (AGENTS.md). The CMS build proxies /api/v1 to localhost:8080, so the Backend keeps 8080.
export const PORTS = { backend: 8080, storefront: 3000, cms: 3001 } as const;

export const BACKEND_URL = `http://localhost:${PORTS.backend}`;
// Matches NEXT_PUBLIC_SITE_URL and the Backend's FRONTEND_URL (CORS).
export const STOREFRONT_URL = `http://127.0.0.1:${PORTS.storefront}`;
export const CMS_URL = `http://localhost:${PORTS.cms}`;

// The suite's own database: reset on every run, never the development one.
export const DATABASE_URL =
  process.env.E2E_DATABASE_URL ?? 'postgresql://nestjs_demo:nestjs_demo@localhost:5432/fashion_store_e2e';

// The seeded Admin (prisma/seed.ts reads these). Test-only values.
export const ADMIN = {
  email: process.env.E2E_ADMIN_EMAIL ?? 'e2e-admin@example.com',
  password: process.env.E2E_ADMIN_PASSWORD ?? 'E2E-Only-Password-123!',
};

// Environment of the Backend under test: production build, local Redis and Mailpit, no external providers.
export function backendEnv(): Record<string, string> {
  return {
    NODE_ENV: 'production',
    PORT: String(PORTS.backend),
    DATABASE_URL,
    JWT_ACCESS_SECRET: 'e2e-only-secret-at-least-32-characters-long',
    ADMIN_BOOTSTRAP_EMAIL: ADMIN.email,
    ADMIN_BOOTSTRAP_PASSWORD: ADMIN.password,
    FRONTEND_URL: STOREFRONT_URL,
    REDIS_URL: process.env.E2E_REDIS_URL ?? 'redis://localhost:6379',
    SMTP_HOST: 'localhost',
    SMTP_PORT: '1025',
    SMTP_USER: 'e2e',
    SMTP_PASS: 'e2e',
    SMTP_FROM: 'no-reply@e2e.local',
  };
}
