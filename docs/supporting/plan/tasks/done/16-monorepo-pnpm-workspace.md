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
- Version dependency trực tiếp: so cả bốn project (Backend, CMS, Storefront, `e2e`) trước (`package-lock.json`, lockfile của Storefront trên `dev`) và sau. Không chỗ nào khác. Dependency khai thêm, với đúng version npm từng cài: `@types/pg` 8.23.1, `dotenv` 17.4.2 (Backend), `workbox-window` 7.4.1 (CMS, peer dep của `vite-plugin-pwa`).
- pnpm bỏ qua `overrides` của npm trong `package.json` của app. Override của Backend (`effect`, `multer`, `mysql2`, `deepmerge-ts`, `minimatch` của `@nestjs/cli`) và CMS (`glob`, `minimatch` của `editorconfig`) chuyển vào `pnpm-workspace.yaml`, chung với override của Storefront; nay áp cho cả repo. `terser` lên 5.51.4 (GHSA-6jpm-p5cq-9q44), nên `dependency-review` của CMS hết đỏ.
- Dependency gián tiếp: so cả cây. Các package pnpm resolve lại đều bằng hoặc cao hơn trước, trừ: `nanoid` 3.3.20 → 6.0.1 ở Backend và CMS (override `>=3.3.17` của Storefront, vốn đã dùng 6); `path-scurry` 3.0.3 → 3.0.0 ở CMS; các binding wasm tuỳ chọn (`@emnapi/*`, `@tybys/wasm-util`) không còn cài.
- Hook ở root: kiểm tra của từng app chạy khi không có `GIT_DIR`/`GIT_INDEX_FILE` mà git truyền cho hook, vì từ thư mục app các biến này làm `git ls-files` trả đường dẫn sai. lint-staged của Storefront tính đường dẫn theo thư mục app.
- Dockerfile của Backend build từ root (`docker build -f apps/backend/Dockerfile .`); script `prepare` ở root chịu được khi thiếu husky, vì image không cài dev dependency.
- `pnpm peers check` còn một cảnh báo có từ trước: `@vitest/eslint-plugin` muốn TypeScript >=6, đang dùng 5.9.3.
