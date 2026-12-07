---
status: in-progress
pr:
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

- [ ] Không còn `package-lock.json` nào trong repo.
- [ ] `pnpm install --frozen-lockfile` ở root qua; lint, typecheck, test và build của cả ba app qua.
- [ ] Danh sách version của dependency trực tiếp trước và sau khi chuyển được ghi trong mục Kết quả, kèm mọi chỗ khác nhau.

## Kế hoạch

1. Root: `package.json` (`packageManager`, husky, commitlint, lint-staged), `pnpm-workspace.yaml` (`apps/*`, `packages/*`, `e2e`; `allowBuilds` và `overrides` lấy từ Storefront), hook husky ở root chạy kiểm tra của từng app có file thay đổi.
2. Lockfile: `pnpm import` từng `package-lock.json` của Backend, CMS và `e2e`, gộp với lockfile của Storefront thành một `pnpm-lock.yaml` ở root, rồi `pnpm install`. Xoá mọi `package-lock.json`, lockfile và `pnpm-workspace.yaml` riêng của Storefront.
3. So version của mọi dependency trực tiếp trước và sau; khai thêm dependency "ma" mà typecheck phát hiện.
4. CI, `e2e`, `mprocs`, `bootstrap.sh` và Dockerfile của Backend (build context là root) dùng pnpm; đổi lệnh `npm`/`npx` trong tài liệu còn hiệu lực sang pnpm.
5. Kiểm: `pnpm install --frozen-lockfile`; lint, typecheck, test, build cả ba app; CI của PR (gồm Prisma migrate, e2e Backend, docker build).
