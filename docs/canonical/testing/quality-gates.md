# Lịch chạy, gate và metric

## Lịch chạy

| Giai đoạn | Chạy gì                                                                                                                                                                                          | Ở đâu                 |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------- |
| Local     | Lint, typecheck, unit và component liên quan đến file đổi (`vitest related` hoặc theo thư mục)                                                                                                   | Máy dev, pre-commit   |
| PR        | Lint, typecheck, toàn bộ unit/component, coverage của project bị ảnh hưởng (`nx affected`); Backend: API và integration trên Postgres thật; contract diff                                        | CI của monorepo       |
| Nightly   | E2E giao diện của CMS (API mock) và Storefront (bản production); E2E full-stack J0–J9 (các hành trình đã chạy được); mutation testing, browser matrix (Chromium, Firefox, WebKit) cho Storefront | CI của repo workspace |
| Release   | Smoke thủ công với sandbox thật của VNPay, MoMo, GHN; xem kết quả nightly gần nhất                                                                                                               | Thủ công              |

Ba bộ test trình duyệt (CMS, Storefront production, E2E full-stack) không chạy trên PR, vì chúng là job chậm nhất: chúng chạy hằng đêm, khi chạy tay, khi PR đổi chính CI, khi PR có label `ci:full`, và trên PR Dependabot của group `framework` (workspace#111, workspace#113). Lỗi chúng bắt được lộ ra trên `dev` trong vòng một đêm. PR nào cần gắn `ci:full` trước khi merge: [git flow](../../agents/git-flow.md#khi-nào-chạy-toàn-bộ-ci).

## Job CI

Đối chiếu ngày 2026-12-08 với `.github/workflows/*.yml` (workspace#111). Cả monorepo có hai workflow. Trong `ci.yml`, job `changes` (`scripts/ci-changes.mjs`) chọn job cần chạy theo file thay đổi, không theo label:

- File `.md` và skill đã cài không phải code. PR chỉ sửa doc chạy `Docs and format`, không build hay test.
- Với file code, `nx show projects --affected --files` cho biết app nào bị ảnh hưởng. Đổi CMS thì chạy job của CMS, không chạy job của Backend.
- Chạy toàn bộ khi PR đổi chính CI (`.github/workflows/`, `ci-changes.mjs`, `nx-base.sh`), khi chạy hằng đêm, khi chạy tay, khi push lên PR có label `ci:full`, hoặc khi PR là Dependabot của group `framework` (`isFrameworkUpdate`). Chỉ khi đó ba bộ test trình duyệt mới chạy.
- `Backend Docker image` chỉ chạy khi đầu vào của image đổi: `apps/backend/Dockerfile`, `apps/backend/package.json`, `apps/backend/prisma/`, `package.json`, `pnpm-lock.yaml`, `pnpm-workspace.yaml`. Chưa workflow nào deploy image, và `Affected` đã build mọi thay đổi của Backend.

Job không cần thì skip. `CI OK` gom kết quả mọi job, nên là check bắt buộc duy nhất của `ci.yml`.

| Workflow | Job                                            | Lệnh chính                                                                                                                                    | Khi nào                                                |
| -------- | ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| `ci.yml` | `Affected (lint, typecheck, test, build)`      | `nx affected --files … -t lint lint:tooling lint:boundaries:check typecheck test:cov test:coverage build`                                     | Code của một app hoặc `e2e/` đổi                       |
| `ci.yml` | `Docs and format`                              | `check-docs.mjs` (doc ở root và của Backend); `nx affected -t docs:check format:check` (CMS, Storefront)                                      | Mọi thay đổi                                           |
| `ci.yml` | `Workspace scripts`                            | `node --test scripts/*.test.mjs`, `skills.mjs check`                                                                                          | Mọi lần chạy (vài giây)                                |
| `ci.yml` | `Backend (contract, migrations, e2e)`          | `openapi:write` rồi `git diff --exit-code`, `prisma migrate deploy`, kiểm migration khớp schema, seed, `test:e2e` trên Postgres và Redis thật | Backend bị ảnh hưởng                                   |
| `ci.yml` | `Backend Docker image`                         | `docker build`                                                                                                                                | Đầu vào của image đổi (danh sách ở trên); chạy toàn bộ |
| `ci.yml` | `CMS browser tests`                            | Playwright với API mock                                                                                                                       | Chạy toàn bộ                                           |
| `ci.yml` | `Storefront production browser (Chromium)`     | Build production, `check:no-msw`, rồi `test:e2e:production`                                                                                   | Chạy toàn bộ                                           |
| `ci.yml` | `Full-stack journeys`                          | `nx run e2e:e2e`                                                                                                                              | Chạy toàn bộ                                           |
| `ci.yml` | `API Contract`                                 | PR cập nhật dependency không được đổi contract; `oasdiff breaking` khi `openapi.json` đổi, chỉ cảnh báo                                       | Mọi PR (chỉ cài oasdiff khi cần)                       |
| `ci.yml` | `Dependency review`                            | Chặn dependency mới có lỗ hổng từ mức moderate                                                                                                | PR đổi `package.json` hoặc lockfile                    |
| `ci.yml` | `Ticket audit`                                 | `audit.mjs --strict`; không nằm trong `CI OK`                                                                                                 | Hằng đêm, chạy tay                                     |
| `ci.yml` | `CI OK`                                        | Fail khi một job ở trên fail hoặc bị huỷ                                                                                                      | Luôn chạy                                              |
| `pr.yml` | `PR title and commits`, `PR body`, `PR triage` | commitlint trên tiêu đề và commit; `git-policy.mjs changes` và `pr`; gán người, label `type:*`                                                | Mọi PR                                                 |

Check bắt buộc cho `dev` và `main`: `CI OK`, `PR title and commits`, `PR body`. Không còn chạy trong CI: `knip` của CMS (chưa bao giờ chặn merge; chạy `pnpm run knip` ở máy) và lychee của Backend (`check-docs.mjs` thay), và job `Windows` (chưa ai phát triển trên Windows; `test:windows` của Backend và Storefront vẫn chạy được ở máy). CMS và Storefront vẫn kiểm link bằng `docs:check` riêng: `check-docs.mjs` mà đọc doc của CMS thì báo 42 link trỏ sang repo cũ (`be-demo`, `fe-ecommerce-nike-style`), việc sửa chúng là [workspace#112](../../supporting/plan/tasks/todo/112-one-link-checker.md).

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
