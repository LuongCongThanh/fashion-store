# Hoàn thiện Git tooling sau khi gộp repo

Ngày 2026-12-08, người dùng chốt phạm vi GitHub tooling, Husky và tài liệu liên quan. Luật commit, branch, PR và các kiểm tra chuyên biệt được giữ nguyên. Đây là phần hoàn thiện ADR 0009 sau Ticket 19 (PR #89), không cần một ADR mới.

## Kết quả đánh giá

Husky, commitlint, Git policy, PR template và Dependabot đã có một bản ở root. Những phần còn thiếu là lint-staged cho file ngoài app, typecheck local theo dependency graph và setup CI dùng chung.

## Thiết kế đã chốt

- `pre-commit` kiểm tra file staged. Cấu hình lint-staged ở root dùng Prettier cho file ngoài app, gồm `docs/`, `scripts/`, `.github/`, `packages/` và `e2e/`. App giữ cấu hình gần file nhất: Backend dùng oxlint và Prettier; CMS dùng ESLint và Prettier; Storefront dùng Prettier và kiểm docs.
- Husky và lint-staged chỉ khai báo dependency ở root. App giữ formatter và linter của nó. Prettier ở root cung cấp lệnh format cho file ngoài app.
- `pre-push` giữ kiểm tra đích push và tên branch. Thay đổi chỉ gồm Markdown và `.github/` bỏ qua typecheck. Các thay đổi khác gọi `scripts/pre-push-typecheck.mjs`, chạy Nx affected target `typecheck` với `--excludeTaskDependencies`, so `origin/dev` với `HEAD`, để tính cả consumer của API Contract và E2E. Thiếu `origin/dev` phải fetch trước khi push.
- Trước typecheck, hook chỉ sinh types API Contract nếu CMS/Storefront bị ảnh hưởng và sinh Prisma Client nếu Backend bị ảnh hưởng. Bỏ dependency tasks của Nx trong hook vì `e2e` phụ thuộc ba app: `^build` sẽ kéo theo build cả ba. Cấu hình dependency tasks của CI giữ nguyên; test và build app chạy trên CI.
- Composite action `.github/actions/setup-workspace/action.yml` cung cấp setup pnpm, Node, cache và install với lockfile cố định. Mỗi job vẫn cài dependency trong runner riêng; việc gom cấu hình không chia sẻ `node_modules` giữa các job.
- Giữ các job có PostgreSQL, Redis, Docker, Windows và trình duyệt production. Giữ tên job và trigger hiện có; thêm đường dẫn composite action vào bộ lọc của CI từng app.

## Tiêu chí kiểm tra

- File staged ngoài app được format; cấu hình root không thay thế cấu hình app.
- Đổi API Contract chọn typecheck cả CMS và Storefront; đổi E2E chọn E2E.
- Markdown và workflow thuần không chạy typecheck; lỗi typecheck hoặc thiếu base chặn push.
- YAML workflow hợp lệ và mọi job chuyên biệt vẫn tồn tại.
- Test script của workspace và kiểm tra tài liệu qua. Windows và dịch vụ CI cần được xác nhận trên GitHub sau khi mở PR.

## Bằng chứng kiểm tra local

- `node --test 'scripts/*.test.mjs'`: 111 test qua.
- Typecheck Backend, CMS, Storefront và E2E qua bằng Nx với `--excludeTaskDependencies`.
- Nx chọn Backend, CMS, Storefront và E2E khi OpenAPI đổi; E2E khi chỉ package E2E đổi.
- Lint-staged chạy trong repo tạm: file root, package và E2E được format; cấu hình gần file của app được ưu tiên.
- Hook lấy đường dẫn CLI từ `bin.nx` trong package metadata, tương thích layout `dist/bin/` của Nx 24; có test hồi quy cho layout này.
- Actionlint qua; tên job, runner, services, điều kiện, biến môi trường và quyền ở cấp job được giữ nguyên.
- `pnpm install --frozen-lockfile`, kiểm cấu hình agent, skill mirrors, liên kết tài liệu, định dạng các file tooling mới và `git diff --check` qua.

Chưa chạy workflow trên GitHub hoặc kiểm trực tiếp trên Windows.
