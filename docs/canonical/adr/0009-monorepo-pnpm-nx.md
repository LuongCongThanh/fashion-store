---
status: accepted
date: 2026-12-07
implementation: partial
supersedes: [0001, 0002]
superseded-by: []
---

# Gộp Backend, CMS và Storefront vào một monorepo dùng pnpm workspace và Nx

## Bối cảnh

[ADR 0001](0001-polyrepo-with-coordination-repo.md) giữ ba repo riêng và một repo workspace mỏng. Hai lý do từ chối monorepo khi đó đã hết: đợt migration kiến trúc của Backend đã xong, và [ADR 0005](0005-one-git-flow.md) đã gom git flow về một. Trong khi đó, giữ ba repo đồng bộ tốn ngày càng nhiều công:

- `scripts/sync.sh` (206 dòng) chép `shared/agents/`, `shared/git/` và skills sang ba repo qua Sync PR, cùng một check hằng ngày bắt các bản chép bị lệch.
- Contract Version ([ADR 0002](0002-automatic-contract-versioning.md)) cần `oasdiff`, tag `openapi-v*`, workflow phát hành ở Backend và `contract-bump.yml` ở hai consumer.
- Một Feature chạm nhiều app phải tách thành nhiều PR và merge theo thứ tự (Backend, rồi Contract Version, rồi PR bump, rồi PR tính năng).

Ngày 2026-12-07 người dùng chọn chuyển sang monorepo. Chưa có app nào được deploy, nên đây là lúc chuyển rẻ nhất.

## Quyết định

1. **Repo `fashion-store` thành monorepo.** Các app nằm ở `apps/backend`, `apps/cms`, `apps/storefront`. Lịch sử nhánh `dev` của mỗi repo cũ được giữ bằng `git filter-repo --to-subdirectory-filter`; link PR trong commit message được viết lại thành `LuongCongThanh/<repo>#N`. Ba repo cũ được archive, không xoá. Các tag và merge commit phát hành chỉ có trên `main` không được mang theo.
2. **pnpm workspace với một lockfile**, Backend và CMS chuyển từ npm bằng `pnpm import` để giữ đúng các version đang resolve. **Nx kiểu package-based**: mỗi app giữ `package.json` và script của nó, plugin của Nx tự suy ra target, chỉ cache local, không dùng Nx Cloud.
3. **Package `packages/api-contract`** sinh TypeScript types từ `apps/backend/docs/openapi/openapi.json`. CMS và Storefront dùng nó qua `workspace:*`. Bỏ Contract Version, tag `openapi-v*` và `contract-bump.yml`. `oasdiff` chỉ còn là check cảnh báo Breaking Change trong PR.
4. **Một cặp `dev`/`main`** cho cả repo. Phát hành `dev → main` là phát hành cả ba app cùng lúc. CI chạy `nx affected`. `e2e/` là một Nx project phụ thuộc ngầm (`implicitDependencies`) vào ba app.
5. **Một Ticket là một PR, và được chạm nhiều app.** Chỉ tách thành nhiều Ticket khi PR quá lớn để review. Ticket mới nằm ở `docs/supporting/plan/tasks/` ở root, trường `apps` trong frontmatter ghi những app nó chạm. Mọi Ticket dùng một bộ trạng thái và đóng trong PR của chính nó, bỏ ngoại lệ của Storefront.
6. **Docs:** tài liệu cấp hệ thống ở `docs/` ở root, tài liệu riêng của app ở `apps/*/docs/` theo [ADR 0007](0007-canonical-and-supporting-docs.md). Mỗi app giữ `AGENTS.md` riêng, và luật của app thắng luật ở root. Bỏ `shared/`, `sync.sh` và `mani`; giữ `mprocs`. Dependabot dùng một file ở root.

## Các phương án đã cân nhắc

- **Giữ polyrepo, chỉ giảm việc sync** (reusable workflow, một package config dùng chung): giải quyết được việc chép file, nhưng không bỏ được Contract Version và các PR phải merge theo thứ tự.
- **Monorepo mỏng, mỗi app giữ npm hoặc pnpm riêng**: chuyển nhanh hơn, nhưng không có package dùng chung, nên mỗi consumer vẫn tự sinh một bản types riêng.
- **Turborepo thay cho Nx**: nhẹ hơn, nhưng người dùng chọn Nx để sau này có thể thêm luật module boundaries và các plugin cho NestJS, Next.js và Vite.
- **Repo mới tinh thay cho `fashion-store`**: phải chuyển ADR, `e2e/` và cấu hình công cụ sang đó mà không được lợi gì.
- **Chỉ chép snapshot, không giữ lịch sử**: đơn giản hơn, nhưng làm đứt `git blame` của khoảng 780 commit.

## Hệ quả

- Thay thế ADR 0001 và ADR 0002. Thay một phần ADR 0005: phần chép `shared/git/` sang từng repo và mô hình chỉ có `main` của workspace. Thay một phần [ADR 0008](0008-document-types-and-one-file-tickets.md): phần Ticket nằm theo từng repo; quy tắc một Ticket một file vẫn giữ.
- Một PR đổi contract theo kiểu breaking sẽ làm type-check của consumer lỗi ngay trong PR đó, nên consumer phải được sửa cùng PR.
- `GLOSSARY.md` bỏ Contract Version, Sync PR và Cross-repo blocker, và định nghĩa lại Feature Done.
- `scripts/audit.mjs`, `ticket-flow.md`, `git-flow.md` và `workspace.md` phải viết lại cho một repo. Các bước của ADR 0008 chưa làm sẽ chạy trong monorepo, không qua `sync.sh --pr`.
- Trong pnpm, Prisma và các dependency "ma" (dùng trong code nhưng không khai báo) phải được kiểm ở bước 2 của phần triển khai.

## Trạng thái triển khai

Đã xong bước 0–3. Ticket theo dõi: [workspace#14](../../supporting/plan/tasks/done/14-monorepo-dev-branch.md), [workspace#15](../../supporting/plan/tasks/done/15-monorepo-import-apps.md), [workspace#16](../../supporting/plan/tasks/done/16-monorepo-pnpm-workspace.md), [workspace#17](../../supporting/plan/tasks/done/17-monorepo-nx-api-contract.md), [workspace#18](../../supporting/plan/tasks/todo/18-monorepo-cleanup.md). Mỗi bước là một PR, và repo vẫn chạy được nếu dừng sau bất kỳ bước nào:

0. Workspace: tạo `dev` từ `main` và đặt làm default branch; merge, retarget hoặc xoá các branch đang treo; đóng CMS #179.
1. Gộp lịch sử ba app vào `apps/*`, vẫn dùng npm, CI xanh.
2. Chuyển sang pnpm workspace với một lockfile.
3. Thêm Nx, `packages/api-contract`, CI chạy `nx affected`, và `e2e` thành một Nx project.
4. Dọn dẹp: bỏ `shared/`, `sync.sh`, `mani`, `contract-bump`; viết lại docs và quy trình; archive ba repo cũ.

Theo quyết định của người dùng ngày 2026-12-08, việc archive các repository cũ không thuộc phạm vi triển khai hiện tại và vẫn cần người có quyền thực hiện. Vì vậy ADR giữ `implementation: partial` cho tới khi điều kiện đó được giải quyết.

Khác với quyết định 2 ở bước 3 (workspace#17): target của Nx là script trong `package.json` của từng project, cache, `inputs` và `outputs` khai trong `nx.json`; chưa dùng plugin `@nx/*`. Backend chạy vitest chứ không phải jest, và với các target đã có script, plugin chỉ suy ra lại cùng lệnh dưới tên khác. Thêm plugin sau vẫn được, khi cần module boundaries hay generator. `openapi.json` có project Nx riêng (`openapi`, ở `apps/backend/docs/openapi/`), để đổi contract làm hai consumer thành affected mà đổi Backend thì không.
