---
status: ready-for-agent
pr:
blocked-by:
  - 16-monorepo-pnpm-workspace
---

# Add Nx, the shared api-contract package and affected-only CI

Cross-repo blocked by: —

Bước 3 của [ADR 0009](../../../../canonical/adr/0009-monorepo-pnpm-nx.md). Work Item `P0-MONO-NX` trong [Phase 0](../../../business-implementation/phases/phase-0.md).

## Yêu cầu

Phạm vi:

- Nx kiểu package-based: `nx.json` với `targetDefaults` và cache cho lint, typecheck, test, build; các plugin `@nx/next`, `@nx/vite`, `@nx/jest` tự suy ra target. Không dùng generator, không dùng Nx Cloud.
- `packages/api-contract` sinh TypeScript types từ `apps/backend/docs/openapi/openapi.json`. CMS và Storefront dùng nó qua `workspace:*` thay cho bản types tự sinh hiện nay. Nx build nó trước hai consumer.
- `e2e/` thành Nx project `e2e` với `implicitDependencies` tới ba app.
- CI chạy `nx affected -t lint typecheck test build e2e` so với `origin/dev`. Required check ở mức job nên vẫn báo trạng thái khi project không bị ảnh hưởng.
- `oasdiff` chạy trong PR như một check cảnh báo Breaking Change, không chặn merge.
- Scope commitlint: `backend`, `cms`, `storefront`, `api-contract`, `e2e`, `repo`, `docs`. Một job `commit-message-policy` ở root (kiểm cả AI attribution) thay cho job của từng app mà workspace#15 đã bỏ, chỉ kiểm commit mới của PR.

Tiêu chí hoàn tất:

- [ ] Một PR chỉ sửa `apps/cms` không chạy test của Backend và Storefront.
- [ ] Đổi một field có trong `openapi.json` mà không sửa consumer thì typecheck của consumer đỏ ngay trong PR đó.
- [ ] Chạy `nx run-many -t build` lần thứ hai thì mọi task đều lấy từ cache.
