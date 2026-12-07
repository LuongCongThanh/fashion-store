# Lịch chạy, gate và metric

## Lịch chạy

| Giai đoạn | Chạy gì                                                                                                                                                          | Ở đâu                 |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| Local     | Lint, typecheck, unit và component liên quan đến file đổi (`vitest related` hoặc theo thư mục)                                                                   | Máy dev, pre-commit   |
| PR        | Lint, typecheck, toàn bộ unit/component, coverage của project bị ảnh hưởng (`nx affected`); Backend: API và integration trên Postgres thật; E2E giao diện với API mock; E2E full-stack; contract diff | CI của monorepo       |
| Nightly   | E2E full-stack J0–J9 (các hành trình đã chạy được), mutation testing, browser matrix (Chromium, Firefox, WebKit) cho Storefront                                  | CI của repo workspace |
| Release   | Smoke thủ công với sandbox thật của VNPay, MoMo, GHN; xem kết quả nightly gần nhất                                                                               | Thủ công              |

E2E full-stack chạy hằng đêm và trên mọi PR mà project `e2e` bị ảnh hưởng (workspace#17).

## Job CI

Đối chiếu ngày 2026-12-07 với `.github/workflows/*.yml` (workspace#17). Mọi job chạy trong monorepo; `dev` chưa có check bắt buộc. Lint, typecheck, test và build của cả ba app chạy qua Nx: `nx affected` chỉ chạy project mà thay đổi chạm tới, gồm cả `cms` và `storefront` khi `openapi.json` đổi. Việc không phải target Nx ở lại workflow của từng app.

| Workflow | Job | Lệnh chính | Khi nào |
|---|---|---|---|
| `ci.yml` | `affected` | `nx affected -t lint lint:tooling lint:boundaries:check format:check docs:check typecheck test:cov test:coverage build` | Mọi PR và push lên `dev`/`main` |
| `ci.yml` | `commit-message-policy` | commitlint (type, scope, không AI attribution) trên commit mới của PR | Mọi PR |
| `ci.yml` | `contract-diff` | `oasdiff breaking` khi `openapi.json` đổi; chỉ cảnh báo, không chặn | Mọi PR |
| `e2e.yml` | `journeys` | `nx affected -t e2e` (PR), `nx run e2e:e2e` (nightly, chạy tay) | Mọi PR; hằng đêm |
| `ci-backend.yml` | `agent-config`, `agent-config-windows` | `agents:test`, `agents:check`, `git-policy:test`; checkout không symlink trên Windows | PR đổi Backend |
| `ci-backend.yml` | `e2e-test` | `prisma migrate deploy`, kiểm migration khớp schema, seed, `test:e2e` trên Postgres và Redis thật | PR đổi Backend |
| `ci-backend.yml` | `openapi-contract` | `openapi:write`, `git diff --exit-code docs/openapi/openapi.json` | PR đổi Backend |
| `ci-backend.yml` | `contract-guard` | PR cập nhật dependency không được đổi contract | PR đổi Backend |
| `ci-backend.yml` | `docs-links`, `docker` | lychee `--offline` trên `.md`; `docker build` | PR đổi Backend |
| `ci-cms.yml` | `e2e`, `knip`, `dependency-review` | Playwright với API mock; `knip` (không chặn); dependency mới | PR đổi CMS hoặc contract |
| `ci-storefront.yml` | `tooling-windows`, `production-browser` | `test:tooling` trên Windows; build production rồi `test:e2e:production` | PR đổi Storefront hoặc contract |
| `workspace.yml` | `script-tests`, `cross-repo` | Test script của workspace, `doctor.mjs`; `audit.mjs --strict`, `check-docs.mjs` | PR đổi file workspace; hằng ngày |
| `pr-title.yml`, `pr-body.yml`, `pr-metadata.yml` | `conventional-title`, `template-sections`, `triage` | Tiêu đề, body và label của PR | Mọi PR |

Cách chạy E2E full-stack ở máy: [`e2e/README.md`](../../../e2e/README.md).

## Gate không bù được bằng điểm

Một gate fail thì không merge (PR) hoặc không release, dù điểm audit cao:

- [ ] Mọi luật P0 đã build có ít nhất một test PASS ở tầng đã chọn trong traceability.
- [ ] Không có lỗi đã biết, chưa xử lý, về tiền, Tồn kho, phân quyền hoặc mất dữ liệu.
- [ ] Test đồng thời của Tồn kho và Voucher PASS (hai người mua món cuối, hai đơn dùng lượt cuối).
- [ ] Idempotency PASS: đặt đơn hai lần, IPN lặp, Hoàn tiền xử lý lại.
- [ ] Không có test flaky chưa xử lý trong bộ P0.
- [ ] Không dùng `skip`, `only` hoặc retry để làm xanh CI; ngoại lệ phải có issue và hạn sửa.
- [ ] Typecheck của CMS và Storefront xanh với `openapi.json` của cùng commit.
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
| Pact                                                      | N/A        | OpenAPI và type sinh trong cùng commit đã bảo vệ hợp đồng                 | Có consumer ngoài ba app   |
| Đa tiền tệ, đa Kho, marketplace, subscription             | N/A        | Ngoài phạm vi MVP (BR-INV-01: một Kho; giá VND)                           | Phạm vi đổi                |
| Visual regression bằng dịch vụ ngoài (Chromatic, Percy)   | N/A        | Chưa có ngân sách; dùng screenshot Playwright khi cần                     | Có ngân sách               |
