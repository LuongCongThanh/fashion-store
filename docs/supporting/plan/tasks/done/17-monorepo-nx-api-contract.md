---
status: done
pr: "#88"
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

## Kế hoạch

1. Nx kiểu package-based: `nx` ở root, `nx.json` với `targetDefaults` (cache, `inputs`, `outputs`, `dependsOn: ["^build"]`) và `neverConnectToCloud`. Target là script trong `package.json` của từng project; không dùng plugin `@nx/*`: Backend chạy vitest chứ không phải jest, và plugin chỉ suy ra lại các lệnh đã có. Tên project ở `nx.name`: `backend`, `cms`, `storefront`, `api-contract`, `e2e`, `openapi`.
2. `apps/backend/docs/openapi/` thành project `openapi` (chỉ `project.json`), để Nx gán `openapi.json` cho nó thay vì cho Backend. `api-contract` và `backend` phụ thuộc ngầm vào `openapi`: đổi contract làm cả hai consumer thành affected, đổi Backend mà không đổi contract thì không. `openapi.json` giữ nguyên chỗ vì hơn 60 file trỏ tới đường dẫn đó.
3. `packages/api-contract`: `build` chạy `openapi-typescript` trên `openapi.json` ra `dist/index.d.ts` (không commit; `prepare` sinh lại sau `pnpm install`). CMS và Storefront khai `@fashion-store/api-contract: workspace:*`; file `generated` của mỗi app chỉ còn `export type * from '@fashion-store/api-contract'`, nên mọi import và luật ranh giới ESLint giữ nguyên. Bỏ `gen:api`, generator, `OPENAPI_URL` và job `openapi-contract` của hai consumer.
4. `e2e` thành project `e2e` với `implicitDependencies` tới ba app và target `e2e`.
5. CI: workflow `CI` với job `affected` chạy `nx affected` (lint, typecheck, test, build và các kiểm tra cùng loại của từng app) so với base của PR, job `e2e` chạy `nx affected -t e2e`, job `commit-message-policy` chạy commitlint trên commit mới của PR, job `contract-diff` chạy `oasdiff breaking` khi `openapi.json` đổi và chỉ cảnh báo. Workflow của từng app chỉ giữ việc không phải target Nx (Windows, Postgres, Docker, trình duyệt production, knip, dependency-review, contract-guard, lychee).
6. Scope commitlint: `backend`, `cms`, `storefront`, `api-contract`, `e2e`, `repo`, `docs`.
7. Kiểm: ba tiêu chí hoàn tất; `pnpm install --frozen-lockfile`; `nx run-many -t lint typecheck test build`; test script của workspace; CI của PR.

## Kết quả

- PR #88. Ba tiêu chí đạt: đổi `apps/cms/src/main.ts` chỉ làm `cms` và `e2e` affected; đổi `slug` trong `openapi.json` làm typecheck của CMS và Storefront đỏ (`TS2339`); `nx run-many -t build` lần hai lấy 5/5 task từ cache.
- Không dùng plugin `@nx/*` (ghi chú trong ADR 0009). `openapi.json` có project Nx riêng `openapi`.
- Types từ `openapi.json` hiện tại giống hệt bản `openapi-v0.9.0` mà hai consumer đang ghim, nên không phải sửa caller.
- Để lại cho workspace#18: `contract-bump` trong `apps/*`, `docs/agents/workspace.md`, Contract Version trong GLOSSARY.
