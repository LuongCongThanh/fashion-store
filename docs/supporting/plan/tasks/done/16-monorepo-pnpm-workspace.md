---
status: done
pr: "#86"
blocked-by:
  - 15-monorepo-import-apps
---

# Move all three apps onto one pnpm workspace and lockfile

Cross-repo blocked by: —

Bước 2 của [ADR 0009](../../../../canonical/adr/0009-monorepo-pnpm-nx.md). Work Item `P0-MONO-PNPM` trong [Phase 0](../../../business-implementation/phases/phase-0.md).

## Yêu cầu

Phạm vi:

- `pnpm-workspace.yaml` ở root gồm `apps/*` và `packages/*`; một `pnpm-lock.yaml` ở root. Gộp `pnpm-workspace.yaml` hiện có của Storefront vào đó.
- Backend và CMS chuyển từ npm bằng `pnpm import`, để giữ đúng các version đang resolve trong `package-lock.json`, rồi xoá `package-lock.json`.
- Kiểm Prisma (`prisma generate`, migrate, test e2e của Backend) dưới cơ chế symlink của pnpm.
- Dependency được dùng trong code nhưng không khai báo: khai thêm vào `package.json` của app. Không bật `shamefully-hoist`.
- Hook husky, commitlint, CI và `mise` dùng pnpm. `packageManager` khai ở `package.json` của root.

Tiêu chí hoàn tất:

- [x] Không còn `package-lock.json` nào trong repo.
- [x] `pnpm install --frozen-lockfile` ở root qua; lint, typecheck, test và build của cả ba app qua.
- [x] Danh sách version của dependency trực tiếp trước và sau khi chuyển được ghi trong mục Kết quả, kèm mọi chỗ khác nhau.

## Kế hoạch

1. Root: `package.json` (`packageManager`, husky, commitlint, lint-staged), `pnpm-workspace.yaml` (`apps/*`, `packages/*`, `e2e`; `allowBuilds` và `overrides` lấy từ Storefront), hook husky ở root chạy kiểm tra của từng app có file thay đổi.
2. Lockfile: `pnpm import` từng `package-lock.json` của Backend, CMS và `e2e`, gộp với lockfile của Storefront thành một `pnpm-lock.yaml` ở root, rồi `pnpm install`. Xoá mọi `package-lock.json`, lockfile và `pnpm-workspace.yaml` riêng của Storefront.
3. So version của mọi dependency trực tiếp trước và sau; khai thêm dependency "ma" mà typecheck phát hiện.
4. CI, `e2e`, `mprocs`, `bootstrap.sh` và Dockerfile của Backend (build context là root) dùng pnpm; đổi lệnh `npm`/`npx` trong tài liệu còn hiệu lực sang pnpm.
5. Kiểm: `pnpm install --frozen-lockfile`; lint, typecheck, test, build cả ba app; CI của PR (gồm Prisma migrate, e2e Backend, docker build).

## Kết quả

Xong ngày 2026-12-07, PR #86.

- Không còn `package-lock.json`: một `pnpm-lock.yaml` ở root cho Backend, CMS, Storefront và `e2e`. `pnpm install --frozen-lockfile`, lint, typecheck, test, build của cả ba app và toàn bộ CI của PR (gồm Prisma migrate, e2e Backend, journey full-stack, docker build) đều qua.
- Version dependency trực tiếp: so cả bốn project (Backend, CMS, Storefront, `e2e`) trước (`package-lock.json`, lockfile của Storefront trên `dev`) và sau; danh sách đầy đủ ở [mục dưới](#version-dependency-trực-tiếp). Không chỗ nào khác. Dependency khai thêm, với đúng version npm từng cài: `@types/pg` 8.23.1, `dotenv` 17.4.2 (Backend), `workbox-window` 7.4.1 (CMS, peer dep của `vite-plugin-pwa`).
- pnpm bỏ qua `overrides` của npm trong `package.json` của app. Override của Backend (`effect`, `multer`, `mysql2`, `deepmerge-ts`, `minimatch` của `@nestjs/cli`) và CMS (`glob`, `minimatch` của `editorconfig`) chuyển vào `pnpm-workspace.yaml`, chung với override của Storefront; nay áp cho cả repo. `terser` lên 5.51.4 (GHSA-6jpm-p5cq-9q44), nên `dependency-review` của CMS hết đỏ.
- Dependency gián tiếp: so cả cây. Các package pnpm resolve lại đều bằng hoặc cao hơn trước, trừ: `nanoid` 6.0.1 → 3.3.20 ở Storefront (override nay là `nanoid@<3.3.17: ^3.3.17`, giữ mọi app trong khoảng `^3.3.20` mà `postcss` khai báo; override `>=3.3.17` cũ đẩy Backend và CMS lên 6); `path-scurry` 3.0.3 → 3.0.0 ở CMS; các binding wasm tuỳ chọn (`@emnapi/*`, `@tybys/wasm-util`) không còn cài.
- Hook ở root: kiểm tra của từng app chạy khi không có `GIT_DIR`/`GIT_INDEX_FILE` mà git truyền cho hook, vì từ thư mục app các biến này làm `git ls-files` trả đường dẫn sai. lint-staged của Storefront tính đường dẫn theo thư mục app.
- Dockerfile của Backend build từ root (`docker build -f apps/backend/Dockerfile .`); script `prepare` ở root chịu được khi thiếu husky, vì image không cài dev dependency.
- `pnpm peers check` còn một cảnh báo có từ trước: `@vitest/eslint-plugin` muốn TypeScript >=6, đang dùng 5.9.3.

### Version dependency trực tiếp

Trước: `package-lock.json` của Backend, CMS và `e2e`, lockfile của Storefront trên `dev`. Sau: importer tương ứng trong `pnpm-lock.yaml`. Dòng có `—` ở cột Trước là dependency mới khai báo.

<details>
<summary>Root (`.`): 4 dependency</summary>

| Dependency | Trước | Sau |
|---|---|---|
| `@commitlint/cli` | — | 21.3.0 |
| `@commitlint/config-conventional` | — | 21.2.4 |
| `husky` | — | 9.1.7 |
| `lint-staged` | — | 17.6.3 |

</details>

<details>
<summary>Backend (`apps/backend`): 55 dependency</summary>

| Dependency | Trước | Sau |
|---|---|---|
| `@commitlint/cli` | 21.3.0 | 21.3.0 |
| `@commitlint/config-conventional` | 21.3.0 | 21.3.0 |
| `@nestjs-cls/transactional` | 4.0.2 | 4.0.2 |
| `@nestjs-cls/transactional-adapter-prisma` | 2.0.2 | 2.0.2 |
| `@nestjs/cli` | 12.0.15 | 12.0.15 |
| `@nestjs/common` | 12.6.3 | 12.6.3 |
| `@nestjs/config` | 12.1.1 | 12.1.1 |
| `@nestjs/core` | 12.6.3 | 12.6.3 |
| `@nestjs/jwt` | 12.0.5 | 12.0.5 |
| `@nestjs/mapped-types` | 12.0.1 | 12.0.1 |
| `@nestjs/passport` | 12.0.2 | 12.0.2 |
| `@nestjs/platform-express` | 12.6.3 | 12.6.3 |
| `@nestjs/schematics` | 12.0.17 | 12.0.17 |
| `@nestjs/swagger` | 12.1.3 | 12.1.3 |
| `@nestjs/terminus` | 12.2.0 | 12.2.0 |
| `@nestjs/testing` | 12.6.3 | 12.6.3 |
| `@nestjs/throttler` | 6.8.0 | 6.8.0 |
| `@prisma/adapter-pg` | 7.10.1 | 7.10.1 |
| `@prisma/client` | 7.10.1 | 7.10.1 |
| `@types/cookie-parser` | 1.4.10 | 1.4.10 |
| `@types/express` | 5.0.6 | 5.0.6 |
| `@types/ms` | 2.1.0 | 2.1.0 |
| `@types/node` | 24.19.4 | 24.19.4 |
| `@types/nodemailer` | 8.0.2 | 8.0.2 |
| `@types/passport-jwt` | 4.0.2 | 4.0.2 |
| `@types/pg` | — | 8.23.1 |
| `@types/supertest` | 7.2.1 | 7.2.1 |
| `@vitest/coverage-v8` | 5.1.2 | 5.1.2 |
| `argon2` | 0.45.2 | 0.45.2 |
| `class-transformer` | 0.5.1 | 0.5.1 |
| `class-validator` | 0.15.1 | 0.15.1 |
| `cookie-parser` | 1.4.7 | 1.4.7 |
| `dotenv` | — | 17.4.2 |
| `google-auth-library` | 11.3.4 | 11.3.4 |
| `husky` | 9.1.7 | 9.1.7 |
| `lint-staged` | 17.6.3 | 17.6.3 |
| `ms` | 2.1.3 | 2.1.3 |
| `nestjs-cls` | 7.0.2 | 7.0.2 |
| `nodemailer` | 10.6.1 | 10.6.1 |
| `oxlint` | 1.95.0 | 1.95.0 |
| `oxlint-tsgolint` | 7.0.2009 | 7.0.2009 |
| `passport` | 0.7.0 | 0.7.0 |
| `passport-jwt` | 4.0.1 | 4.0.1 |
| `pg` | 8.23.1 | 8.23.1 |
| `prettier` | 3.10.1 | 3.10.1 |
| `prisma` | 7.10.1 | 7.10.1 |
| `prom-client` | 15.1.3 | 15.1.3 |
| `reflect-metadata` | 0.2.2 | 0.2.2 |
| `rxjs` | 7.8.2 | 7.8.2 |
| `slugify` | 1.6.9 | 1.6.9 |
| `source-map-support` | 0.5.21 | 0.5.21 |
| `supertest` | 7.3.2 | 7.3.2 |
| `tsx` | 4.23.15 | 4.23.15 |
| `typescript` | 6.0.3 | 6.0.3 |
| `vitest` | 5.1.2 | 5.1.2 |

</details>

<details>
<summary>CMS (`apps/cms`): 57 dependency</summary>

| Dependency | Trước | Sau |
|---|---|---|
| `@commitlint/cli` | 21.3.0 | 21.3.0 |
| `@commitlint/config-conventional` | 21.3.0 | 21.3.0 |
| `@faker-js/faker` | 10.6.0 | 10.6.0 |
| `@fontsource-variable/inter` | 5.3.0 | 5.3.0 |
| `@fontsource-variable/plus-jakarta-sans` | 5.3.0 | 5.3.0 |
| `@iconify-json/lucide` | 1.2.161 | 1.2.161 |
| `@nuxt/ui` | 4.13.1 | 4.13.1 |
| `@pinia/testing` | 2.0.2 | 2.0.2 |
| `@playwright/test` | 1.65.1 | 1.65.1 |
| `@tanstack/vue-query` | 5.108.4 | 5.108.4 |
| `@tanstack/vue-query-devtools` | 6.4.7 | 6.4.7 |
| `@tiptap/starter-kit` | 3.35.1 | 3.35.1 |
| `@tiptap/vue-3` | 3.35.1 | 3.35.1 |
| `@types/node` | 24.19.4 | 24.19.4 |
| `@vite-pwa/assets-generator` | 2.0.0 | 2.0.0 |
| `@vitejs/plugin-vue` | 6.0.11 | 6.0.11 |
| `@vitest/coverage-v8` | 5.1.2 | 5.1.2 |
| `@vue/test-utils` | 2.6.0 | 2.6.0 |
| `@vue/tsconfig` | 0.9.1 | 0.9.1 |
| `@vueuse/core` | 15.1.0 | 15.1.0 |
| `axios` | 1.21.1 | 1.21.1 |
| `axios-mock-adapter` | 2.1.0 | 2.1.0 |
| `echarts` | 6.1.0 | 6.1.0 |
| `eslint` | 10.16.0 | 10.16.0 |
| `eslint-config-prettier` | 10.1.9 | 10.1.9 |
| `eslint-plugin-check-file` | 3.3.2 | 3.3.2 |
| `eslint-plugin-perfectionist` | 5.14.0 | 5.14.0 |
| `eslint-plugin-unused-imports` | 4.4.1 | 4.4.1 |
| `eslint-plugin-vue` | 10.12.1 | 10.12.1 |
| `husky` | 9.1.7 | 9.1.7 |
| `jiti` | 2.7.0 | 2.7.0 |
| `jsdom` | 31.0.1 | 31.0.1 |
| `knip` | 6.49.0 | 6.49.0 |
| `lint-staged` | 17.6.3 | 17.6.3 |
| `openapi-typescript` | 7.13.0 | 7.13.0 |
| `pinia` | 4.1.0 | 4.1.0 |
| `prettier` | 3.10.1 | 3.10.1 |
| `prettier-plugin-tailwindcss` | 0.8.1 | 0.8.1 |
| `rollup-plugin-visualizer` | 7.3.0 | 7.3.0 |
| `tailwindcss` | 4.3.5 | 4.3.5 |
| `tsx` | 4.23.15 | 4.23.15 |
| `typescript` | 5.9.3 | 5.9.3 |
| `typescript-eslint` | 8.74.0 | 8.74.0 |
| `vee-validate` | 4.15.1 | 4.15.1 |
| `vite` | 8.4.0 | 8.4.0 |
| `vite-plugin-checker` | 1.1.0 | 1.1.0 |
| `vite-plugin-pwa` | 2.0.0 | 2.0.0 |
| `vite-plugin-vue-devtools` | 8.2.1 | 8.2.1 |
| `vite-tsconfig-paths` | 6.1.1 | 6.1.1 |
| `vitest` | 5.1.2 | 5.1.2 |
| `vue` | 3.5.46 | 3.5.46 |
| `vue-echarts` | 8.3.2 | 8.3.2 |
| `vue-i18n` | 11.4.24 | 11.4.24 |
| `vue-router` | 5.5.3 | 5.5.3 |
| `vue-tsc` | 3.3.14 | 3.3.14 |
| `workbox-window` | — | 7.4.1 |
| `zod` | 4.6.7 | 4.6.7 |

</details>

<details>
<summary>Storefront (`apps/storefront`): 91 dependency</summary>

| Dependency | Trước | Sau |
|---|---|---|
| `@commitlint/cli` | 21.3.0 | 21.3.0 |
| `@commitlint/config-conventional` | 21.3.0 | 21.3.0 |
| `@eslint/js` | 9.39.5 | 9.39.5 |
| `@gltf-transform/cli` | 4.5.1 | 4.5.1 |
| `@gsap/react` | 2.1.2 | 2.1.2 |
| `@hookform/resolvers` | 5.9.2 | 5.9.2 |
| `@next/bundle-analyzer` | 16.4.6 | 16.4.6 |
| `@next/eslint-plugin-next` | 16.4.6 | 16.4.6 |
| `@playwright/test` | 1.65.1 | 1.65.1 |
| `@radix-ui/react-accordion` | 1.3.1 | 1.3.1 |
| `@radix-ui/react-checkbox` | 1.4.1 | 1.4.1 |
| `@radix-ui/react-dialog` | 1.3.1 | 1.3.1 |
| `@radix-ui/react-dropdown-menu` | 2.2.1 | 2.2.1 |
| `@radix-ui/react-label` | 2.1.17 | 2.1.17 |
| `@radix-ui/react-popover` | 1.3.1 | 1.3.1 |
| `@radix-ui/react-scroll-area` | 1.4.0 | 1.4.0 |
| `@radix-ui/react-select` | 2.4.1 | 2.4.1 |
| `@radix-ui/react-separator` | 1.2.0 | 1.2.0 |
| `@radix-ui/react-slot` | 1.5.0 | 1.5.0 |
| `@radix-ui/react-tooltip` | 1.4.1 | 1.4.1 |
| `@react-three/drei` | 10.7.9 | 10.7.9 |
| `@react-three/fiber` | 9.8.2 | 9.8.2 |
| `@serwist/next` | 9.6.0 | 9.6.0 |
| `@shadscan/cli` | 0.17.0 | 0.17.0 |
| `@tailwindcss/postcss` | 4.3.5 | 4.3.5 |
| `@tanstack/react-query` | 5.108.4 | 5.108.4 |
| `@tanstack/react-query-devtools` | 5.108.4 | 5.108.4 |
| `@testing-library/jest-dom` | 6.10.0 | 6.10.0 |
| `@testing-library/react` | 16.3.3 | 16.3.3 |
| `@testing-library/user-event` | 14.6.13 | 14.6.13 |
| `@types/node` | 24.19.4 | 24.19.4 |
| `@types/react` | 19.3.3 | 19.3.3 |
| `@types/react-dom` | 19.3.0 | 19.3.0 |
| `@types/three` | 0.187.0 | 0.187.0 |
| `@vitejs/plugin-react` | 6.3.0 | 6.3.0 |
| `@vitest/coverage-v8` | 4.1.12 | 4.1.12 |
| `@vitest/eslint-plugin` | 1.6.28 | 1.6.28 |
| `axios` | 1.21.1 | 1.21.1 |
| `class-variance-authority` | 0.7.1 | 0.7.1 |
| `client-only` | 0.0.1 | 0.0.1 |
| `clsx` | 2.1.1 | 2.1.1 |
| `date-fns` | 4.4.0 | 4.4.0 |
| `embla-carousel-react` | 8.6.0 | 8.6.0 |
| `eslint` | 9.39.5 | 9.39.5 |
| `eslint-config-next` | 16.4.6 | 16.4.6 |
| `eslint-config-prettier` | 10.1.9 | 10.1.9 |
| `eslint-import-resolver-typescript` | 4.4.5 | 4.4.5 |
| `eslint-plugin-boundaries` | 7.4.5 | 7.4.5 |
| `eslint-plugin-import` | 2.32.0 | 2.32.0 |
| `eslint-plugin-import-x` | 4.18.1 | 4.18.1 |
| `eslint-plugin-no-relative-import-paths` | 1.7.3 | 1.7.3 |
| `eslint-plugin-react` | 7.37.5 | 7.37.5 |
| `eslint-plugin-react-hooks` | 7.1.1 | 7.1.1 |
| `eslint-plugin-simple-import-sort` | 14.0.0 | 14.0.0 |
| `eslint-plugin-sonarjs` | 4.2.3 | 4.2.3 |
| `eslint-plugin-tailwindcss` | 4.4.0 | 4.4.0 |
| `eslint-plugin-unused-imports` | 4.4.1 | 4.4.1 |
| `framer-motion` | 12.43.0 | 12.43.0 |
| `gsap` | 3.15.1 | 3.15.1 |
| `http-status-codes` | 2.3.0 | 2.3.0 |
| `husky` | 9.1.7 | 9.1.7 |
| `jsdom` | 29.1.1 | 29.1.1 |
| `lenis` | 1.3.30 | 1.3.30 |
| `lint-staged` | 17.6.3 | 17.6.3 |
| `lucide-react` | 1.84.0 | 1.84.0 |
| `msw` | 2.15.0 | 2.15.0 |
| `next` | 16.4.6 | 16.4.6 |
| `next-intl` | 4.16.2 | 4.16.2 |
| `next-nprogress-bar` | 2.4.7 | 2.4.7 |
| `next-themes` | 0.4.6 | 0.4.6 |
| `openapi-fetch` | 0.17.0 | 0.17.0 |
| `openapi-typescript` | 7.13.0 | 7.13.0 |
| `prettier` | 3.10.1 | 3.10.1 |
| `prettier-plugin-tailwindcss` | 0.8.1 | 0.8.1 |
| `react` | 19.3.1 | 19.3.1 |
| `react-dom` | 19.3.1 | 19.3.1 |
| `react-hook-form` | 7.92.0 | 7.92.0 |
| `server-only` | 0.0.1 | 0.0.1 |
| `serwist` | 9.6.0 | 9.6.0 |
| `sonner` | 2.0.8 | 2.0.8 |
| `tailwind-merge` | 3.7.1 | 3.7.1 |
| `tailwindcss` | 4.3.5 | 4.3.5 |
| `three` | 0.187.0 | 0.187.0 |
| `tsx` | 4.23.15 | 4.23.15 |
| `typescript` | 5.9.3 | 5.9.3 |
| `typescript-eslint` | 8.74.0 | 8.74.0 |
| `use-intl` | 4.15.1 | 4.15.1 |
| `vite-tsconfig-paths` | 6.1.1 | 6.1.1 |
| `vitest` | 4.1.12 | 4.1.12 |
| `zod` | 4.6.7 | 4.6.7 |
| `zustand` | 5.1.0 | 5.1.0 |

</details>

<details>
<summary>e2e (`e2e`): 3 dependency</summary>

| Dependency | Trước | Sau |
|---|---|---|
| `@playwright/test` | 1.65.1 | 1.65.1 |
| `@types/node` | 24.19.4 | 24.19.4 |
| `typescript` | 5.9.3 | 5.9.3 |

</details>
