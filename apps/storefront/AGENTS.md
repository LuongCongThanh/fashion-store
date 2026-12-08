# Hướng dẫn dành cho agent

## Cấu trúc dự án

- `src/app` giữ entry point và code riêng route trong `_lib/`; client, generated contract và Endpoint list ở `src/shared/api/`; schema dùng chung ở `src/shared/api/schemas/`, schema route-owned/form ở `_lib/schemas/`; request functions và mapper ở `_lib/api/` của route sở hữu; MSW ở `src/testing/msw/`. Xem [ADR 0004](docs/canonical/adr/0004-backend-code-shared-or-module.md) và [ADR 0005](docs/canonical/adr/0005-one-endpoint-list-request-functions-in-routes.md).
- Storefront là app Next.js trong `apps/storefront/` của pnpm/Nx monorepo; workspace root sở hữu pnpm workspace, lockfile và Nx. App phục vụ khách hàng, dùng App Router và hỗ trợ `vi`/`en`.
- Ngoại lệ: các route `account`, `cart`, `categories`, `checkout`, `home`, `orders`, `products`, `search` và `wishlist` không có screen module riêng. Code màn hình chỉ dùng trong một route nằm trong private `_lib/` của route đó, chia theo category (`api/`, `components/`, `hooks/`, `queries/`, `schemas/`); chỉ thêm thư mục feature khi category có từ 2 feature trở lên. Route con dùng chung `_lib` của route gốc. Route cần đăng nhập (`account`, `checkout`, `orders`) nằm trong route group `(shop)/(protected)/` với một layout `AuthGuard`. Các trang `(auth)` (`login`, `register`, `forgot-password`, `reset-password`) dùng chung một `(auth)/_lib/`; session (`guard/`), store và service cũng nằm trong `(auth)/_lib/`, và `(auth)/_lib/guard/` là phần duy nhất của `(auth)/_lib` mà group khác, layout và provider được import. Domain mà nhiều route shop dùng chung nằm trong `_lib` của route sở hữu: catalog và order keys/service ở `products/_lib/`, cart ở `cart/_lib/`, wishlist ở `wishlist/_lib/`; route khác và shop chrome trong `src/shared` (header, navigation; ngoại lệ ở ADR 0003) import thẳng. Quyết định và ranh giới chi tiết ở [ADR 0003](docs/canonical/adr/0003-route-local-screen-code.md).
- Đặt file `*.test.ts(x)` cạnh mã hoặc điểm vào được kiểm thử. Vitest setup nằm ở `src/testing/setup.ts`; helper render dùng chung ở `src/testing/render.tsx`.
- Catalog đọc API thật từ Backend trong workspace. MSW hỗ trợ các luồng storefront đang chờ API tương ứng.
- Không import source backend; mọi lời gọi Backend đi qua client trong `src/shared/api/` (`browser-client.ts`, `server-backend-client.ts`; transport axios cũ ở `src/shared/api/legacy/http.ts`; `ApiError` ở `src/shared/api/errors/api-error.ts`).

## Nguồn sự thật

- `README.md`: phạm vi sản phẩm, chạy local và lệnh kiểm tra.
- `CONTRIBUTING.md`: branch, commit, pull request, hook và CI.
- `DESIGN.md`: hợp đồng visual và các commerce interaction checks.
- `docs/canonical/adr/`: quyết định kiến trúc; phần ở `## Trạng thái triển khai` chưa phải hành vi hiện tại.
- `docs/canonical/architecture/README.md`: cấu trúc hiện tại; `docs/canonical/architecture/api-integration.md`: transport/cutover; `docs/supporting/plan/README.md`: ticket và thứ tự thực hiện.

- Không dựa vào đường dẫn tài liệu trước khi xác nhận nó tồn tại trong checkout hiện tại.
- Nếu tài liệu và code mâu thuẫn, báo rõ thay vì tự suy diễn yêu cầu ảnh hưởng public API hoặc domain behavior.

## Cài đặt và kiểm tra

```bash
corepack pnpm install --frozen-lockfile
```

| Phạm vi   | Lệnh                                       |
| --------- | ------------------------------------------ |
| Lint file | `pnpm exec eslint <file>`                  |
| Test file | `pnpm exec vitest run <file>`              |
| Toàn app  | `pnpm lint && pnpm typecheck && pnpm test` |

```bash
pnpm lint
pnpm format:check
pnpm docs:check
pnpm typecheck
pnpm test
pnpm build
```

- Chạy kiểm tra hẹp trước, sau đó gate cấp root tương ứng với phạm vi thay đổi.
- Chỉ chạy `pnpm test:e2e` khi thay đổi browser flow hoặc hạ tầng E2E.
- Không sửa thủ công file sinh tự động như `src/shared/api/generated/openapi.ts`.

## Ranh giới triển khai

- Giữ đúng chiều phụ thuộc: `src/app` và `src/providers` → `src/shared`; `src/shared` không import `src/app` (ngoại lệ shop chrome ở ADR 0003).
- Dùng `@/*` cho import nội bộ app, ví dụ `@/shared/components/Button`.
- Không dùng parent-relative import xuyên module, deep import vào file private của module khác hoặc tạo barrel `index.ts` mới.
- Route khác import thẳng file trong `_lib` của route sở hữu domain (ADR 0003); không có danh sách public entry. `pnpm lint` chạy thêm `pnpm lint:boundaries` (`scripts/check-module-boundaries.ts`); zone giữa route group và giữa `src/shared` với `src/app` ở `eslint.boundaries.mjs`. Chi tiết ở [kiến trúc](docs/canonical/architecture/README.md#cấu-trúc-và-dependency).
- Dùng TanStack Query cho server state, Zustand cho shared client state, React Hook Form cho form và URL cho filter/sort/pagination có thể chia sẻ.
- Guard xác thực phía frontend chỉ phục vụ UX; backend phải chịu trách nhiệm enforce authorization.
- Storefront hỗ trợ hai ngôn ngữ.
- Giữ thay đổi theo vertical slice có thể kiểm thử và bổ sung test gần nhất có giá trị.

- Convention chi tiết dùng chung nằm trong `.claude/rules/`. Claude Code nạp theo phạm vi đường dẫn. Codex đọc các file phù hợp theo bản đồ trong `docs/canonical/conventions/code-conventions.md`.
- Xem bản đồ convention và checklist tại `docs/canonical/conventions/code-conventions.md`.
- `CLAUDE.md` import file này để Codex và Claude Code dùng chung nguồn hướng dẫn cấp repository.

## Quy trình task và GitHub

- Ticket đang hoạt động của mọi app nằm tại workspace root `../../docs/supporting/plan/tasks/` dưới dạng một file cho mỗi Ticket; xem [Ticket flow](../../docs/agents/ticket-flow.md) và [chỉ mục](../../docs/supporting/plan/README.md). Không tạo Ticket mới trong cây `docs/supporting/plan/` của Storefront.
- Các ghi chú tại `docs/agents/issue-tracker.md` chỉ giúp đọc Ticket/Wayfinder cũ của Storefront; chúng không thay thế quy trình và trạng thái Ticket hiện hành ở workspace root. Runner riêng của Storefront nằm trong `docs/agents/runner.md`.
- Dùng chung [Git flow](../../docs/agents/git-flow.md); các thao tác GitHub chỉ thực hiện khi được yêu cầu và theo quyền trong flow đó.
- Đọc `../../GLOSSARY.md` và tài liệu canonical do app sở hữu trước khi đặt tên domain; báo xung đột thay vì tự đổi nghĩa.

## AI skills và cấu hình

- `AGENTS.md` là hướng dẫn dùng chung; `CLAUDE.md` là entrypoint chuyển tiếp. Copilot và các agent khác cần theo cùng quy ước, không thay thế chúng bằng hướng dẫn từ repo sibling.
- Chọn skill theo nhu cầu: `storefront-workflow` cho làm rõ/tracker, `plan-task` cho bước lập plan đã được workflow yêu cầu, `fashion-storefront-ui-director` cho UI, `feature` cho implementation, `vitest` cho test, và `api-security-review` chỉ cho review tĩnh/read-only.
- `api-security-review` không cho phép gọi service, chạy scanner/active test hoặc dùng credentials. UI guard chỉ phục vụ UX; không coi đó là authorization phía server.
- `.agents/skills/` là nguồn chuẩn của skill riêng Storefront; những skill expose cho Claude Code có bản mirror chọn lọc trong `.claude/skills/`. Skill mọi app dùng chỉ có một bản ở root workspace (`.agents/skills/`, chép sang `.claude/skills/` và `.github/skills/` bằng `node scripts/skills.mjs sync`, ghim trong `skills-lock.json` ở root); không thêm bản chép vào app. Copilot chỉ đọc skill ở `.github/skills/` của root, nên `.github/copilot-instructions.md` ở root chỉ tới skill riêng của app theo đường dẫn.
- Sửa skill tại `.agents/skills/`, cập nhật các mirror đã chọn trong cùng thay đổi và so sánh toàn bộ file (kể cả references) trước khi hoàn tất. Không sửa riêng một bản mirror.
- Giữ nguyên cấu hình, quyền, hooks và workflow theo định dạng riêng của từng nền tảng. Không sao chép settings cục bộ, quyền hoặc đường dẫn tuyệt đối giữa repo/máy.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
