---
status: ready-for-agent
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
