# Lịch chạy, gate và metric

## Lịch chạy

| Giai đoạn | Chạy gì                                                                                                                                                          | Ở đâu                 |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| Local     | Lint, typecheck, unit và component liên quan đến file đổi (`vitest related` hoặc theo thư mục)                                                                   | Máy dev, pre-commit   |
| PR        | Lint, typecheck, toàn bộ unit/component, coverage; Backend: API và integration trên Postgres thật, gồm test đồng thời; E2E giao diện với API mock; contract diff | CI của từng app       |
| Nightly   | E2E full-stack J0–J9 (các hành trình đã chạy được), mutation testing, browser matrix (Chromium, Firefox, WebKit) cho Storefront                                  | CI của repo workspace |
| Release   | Smoke thủ công với sandbox thật của VNPay, MoMo, GHN; xem kết quả nightly gần nhất                                                                               | Thủ công              |

E2E full-stack bắt đầu ở nightly. Khi bộ này đã ổn định, người dùng quyết định hành trình nào thành gate của PR vào `dev`.

## Job CI theo repo

Đối chiếu ngày 2026-12-02 với `.github/workflows/*.yml` và cấu hình bảo vệ branch. "Bắt buộc" là check bắt buộc của branch PR nhắm vào: `dev` ở ba app, `main` ở workspace. Mọi app còn có `pr-title / conventional-title` và `pr-body / template-sections` (bắt buộc), gọi workflow dùng chung của workspace. Ở `main` của ba app, hai check này vẫn mang tên cũ `conventional-title` và `template-sections`. Workflow `pr-metadata.yml` (job `triage`, gán người mở PR; không bắt buộc) cũng được `scripts/sync.sh` chép từ workspace sang ba app.

| Repo | Job | Lệnh chính | Bắt buộc | Workflow |
|---|---|---|---|---|
| Workspace | `conventional-title` | Kiểm tiêu đề PR | Có | `.github/workflows/pr-title.yml` |
| Workspace | `cross-repo` | `scripts/sync.sh --check`, `node scripts/audit.mjs --strict`, test `git-policy`, `node scripts/check-docs.mjs` (link và anchor) | Không: không chạy trên PR (so với `dev` của ba app); chạy sau khi merge vào `main`, hằng ngày và khi chạy tay | `.github/workflows/workspace.yml` |
| Workspace | `script-tests` (ubuntu, windows) | `node --test "scripts/*.test.mjs"`, `node scripts/doctor.mjs` chạy hết trên từng nền tảng | Không: chờ nó xanh rồi mới merge | `.github/workflows/workspace.yml` |
| Workspace | `journeys` (workflow `E2E`) | `pnpm exec playwright test` trong `e2e/`, ba app build production trên `dev` | Không: nightly, và chạy trên PR đổi `e2e/` | `.github/workflows/e2e.yml` |
| Backend | `agent-config` | `pnpm run agents:test`, `agents:check`, `git-policy:test` | Có | `be-demo/.github/workflows/ci.yml` |
| Backend | `commit-message-policy` | commitlint và git-policy trên các commit của PR | Có | `be-demo/.github/workflows/ci.yml` |
| Backend | `lint` | `pnpm run lint`, `lint:boundaries:check` | Có | `be-demo/.github/workflows/ci.yml` |
| Backend | `typecheck` | `pnpm run typecheck` | Có | `be-demo/.github/workflows/ci.yml` |
| Backend | `unit-test` | `pnpm run test:cov` | Có | `be-demo/.github/workflows/ci.yml` |
| Backend | `e2e-test` | `prisma migrate deploy`, kiểm migration khớp schema, seed, `pnpm run test:e2e` trên Postgres thật | Có | `be-demo/.github/workflows/ci.yml` |
| Backend | `openapi-contract` | `pnpm run openapi:write`, `git diff --exit-code docs/openapi/openapi.json` | Có | `be-demo/.github/workflows/ci.yml` |
| Backend | `docs-links` | lychee `--offline` trên mọi `.md` | Có | `be-demo/.github/workflows/ci.yml` |
| Backend | `build` | `pnpm run build`, `docker build` | Có | `be-demo/.github/workflows/ci.yml` |
| Backend | `tag`, `release` | Tag và phát hành Contract Version khi `openapi.json` đổi trên `dev` | Không (chạy sau merge) | `be-demo/.github/workflows/openapi-version.yml`, `openapi-release.yml` |
| CMS | `lint` | `pnpm run lint`, `format:check`, `docs:check` | Có | `cms/.github/workflows/ci.yml` |
| CMS | `commit-message-policy` | commitlint và git-policy | Có | `cms/.github/workflows/ci.yml` |
| CMS | `typecheck` | `pnpm run typecheck` | Có | `cms/.github/workflows/ci.yml` |
| CMS | `test` | `pnpm run test:coverage` | Có | `cms/.github/workflows/ci.yml` |
| CMS | `openapi-contract` | `pnpm run gen:api`, `git diff --exit-code` file sinh | Có | `cms/.github/workflows/ci.yml` |
| CMS | `build` | `pnpm run build` | Có | `cms/.github/workflows/ci.yml` |
| CMS | `e2e` | `pnpm run test:e2e` (Playwright, Chromium, API mock) | Có | `cms/.github/workflows/ci.yml` |
| CMS | `knip` | `pnpm run knip` | Có | `cms/.github/workflows/ci.yml` |
| CMS | `dependency-review` | Kiểm dependency mới | Có | `cms/.github/workflows/ci.yml` |
| CMS | `bump` | Mở PR `chore/contract-openapi-v*`; bỏ qua khi thiếu secret `CONTRACT_BUMP_TOKEN` | Không | `cms/.github/workflows/contract-bump.yml` |
| Storefront | `Commit message policy` | commitlint và git-policy | Có | `fe-ecommerce-nike-style/.github/workflows/ci.yml` |
| Storefront | `Documentation` | `pnpm docs:check` | Có | `fe-ecommerce-nike-style/.github/workflows/ci.yml` |
| Storefront | `Lint & format` | `pnpm run lint`, `format:check` | Có | `fe-ecommerce-nike-style/.github/workflows/ci.yml` |
| Storefront | `OpenAPI contract` | `pnpm gen:api`, `git diff --exit-code` thư mục sinh | Có | `fe-ecommerce-nike-style/.github/workflows/ci.yml` |
| Storefront | `Typecheck` | `pnpm run typecheck` | Có | `fe-ecommerce-nike-style/.github/workflows/ci.yml` |
| Storefront | `Unit tests` | `pnpm run test` | Có | `fe-ecommerce-nike-style/.github/workflows/ci.yml` |
| Storefront | `Unit coverage` | `pnpm run test:coverage` | Có | `fe-ecommerce-nike-style/.github/workflows/ci.yml` |
| Storefront | `Production build` | `pnpm run build` | Có | `fe-ecommerce-nike-style/.github/workflows/ci.yml` |
| Storefront | `Production browser (Chromium)` | Build rồi `pnpm run test:e2e:production` | Có | `fe-ecommerce-nike-style/.github/workflows/ci.yml` |
| Storefront | `bump` | Như CMS | Không | `fe-ecommerce-nike-style/.github/workflows/contract-bump.yml` |

Backend có chạy e2e trong CI (`e2e-test`). E2E full-stack qua cả ba app chạy ở workflow `E2E` của workspace (`.github/workflows/e2e.yml`): hằng đêm trên `dev` của ba app, và trên PR đổi `e2e/`. Cách chạy local: [`e2e/README.md`](../../../e2e/README.md).

## Gate không bù được bằng điểm

Một gate fail thì không merge (PR) hoặc không release, dù điểm audit cao:

- [ ] Mọi luật P0 đã build có ít nhất một test PASS ở tầng đã chọn trong traceability.
- [ ] Không có lỗi đã biết, chưa xử lý, về tiền, Tồn kho, phân quyền hoặc mất dữ liệu.
- [ ] Test đồng thời của Tồn kho và Voucher PASS (hai người mua món cuối, hai đơn dùng lượt cuối).
- [ ] Idempotency PASS: đặt đơn hai lần, IPN lặp, Hoàn tiền xử lý lại.
- [ ] Không có test flaky chưa xử lý trong bộ P0.
- [ ] Không dùng `skip`, `only` hoặc retry để làm xanh CI; ngoại lệ phải có issue và hạn sửa.
- [ ] Contract diff sạch ở cả ba app.
- [ ] Bằng chứng có commit, môi trường và thời điểm chạy.

## Metric

| Metric                        | Ngưỡng                                      | Ghi chú                                                                                     |
| ----------------------------- | ------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Coverage line/branch/function | Sàn 50% cho cả ba app                       | Chỉ là sàn để phát hiện vùng bỏ quên, không phải mục tiêu. Backend bật lại ngưỡng ở task 49 |
| Mutation score                | ≥ 75% trên phạm vi mutation                 | Nightly, không chặn PR                                                                      |
| Luật P0 đã build có test PASS | 100%                                        | Đo từ traceability                                                                          |
| Luật P1 đã build có test PASS | Theo dõi, hướng tới 100%                    |                                                                                             |
| Hành trình full-stack PASS    | 100% các hành trình "Chạy được"             |                                                                                             |
| Flaky rate                    | < 1%, hướng tới 0                           | Flaky = pass/fail khác nhau khi code và dữ liệu không đổi                                   |
| Thời gian CI của PR           | Theo dõi; cảnh báo khi một job vượt 15 phút | Không bỏ test P0 để CI nhanh hơn                                                            |
| Lỗi lọt                       | Theo dõi                                    | Mỗi lỗi lọt có regression test khi khả thi                                                  |

**Phạm vi mutation** (Stryker), chỉ logic tiền và tồn kho của Backend:

- Tính tiền Voucher, phân bổ Voucher về Dòng đơn hàng (BR-VCH-10, BR-ORD-02).
- Giá áp dụng và mức giảm của Giá khuyến mãi (BR-PRC-03, BR-PRC-04).
- Số lượng bán được, Giữ hàng, Hàng chờ xuất (BR-INV-02, BR-INV-05, BR-INV-10).
- Chuyển trạng thái Đơn hàng T1–T14.

Ví dụ mutant phải bị giết: `available >= quantity` đổi thành `available > quantity` → test đặt đúng bằng Số lượng bán được phải fail.

## N/A và lý do

Hạng mục kiểm thử không áp dụng cho project. Kịch bản N/A hoặc khoảng trống của handbook nằm ở [handbook-mapping.md](handbook-mapping.md).

| Hạng mục                                                  | Trạng thái | Lý do                                                                     | Bật lại khi                |
| --------------------------------------------------------- | ---------- | ------------------------------------------------------------------------- | -------------------------- |
| Load và stress test (k6)                                  | N/A        | Chưa có môi trường staging; không chạy tải trên máy dev hay provider thật | Có staging                 |
| Rehearsal migration trên dữ liệu đại diện, backup/restore | N/A        | Chưa có dữ liệu production                                                | Có staging hoặc production |
| Chaos testing                                             | N/A        | Một instance, chưa có hạ tầng phân tán                                    | Chạy nhiều instance        |
| Pact                                                      | N/A        | OpenAPI + client sinh + diff đã bảo vệ hợp đồng                           | Có consumer ngoài ba app   |
| Đa tiền tệ, đa Kho, marketplace, subscription             | N/A        | Ngoài phạm vi MVP (BR-INV-01: một Kho; giá VND)                           | Phạm vi đổi                |
| Visual regression bằng dịch vụ ngoài (Chromatic, Percy)   | N/A        | Chưa có ngân sách; dùng screenshot Playwright khi cần                     | Có ngân sách               |
