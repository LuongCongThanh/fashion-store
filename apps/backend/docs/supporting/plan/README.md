# Kế hoạch và nhiệm vụ

> **Tài liệu bổ trợ**: chỉ tham khảo, không phải luật. Luật ở [tài liệu chính thống](../../README.md).

Nơi theo dõi công việc của dự án (thay cho GitHub Issues).

## Cấu trúc

```
docs/supporting/plan/
├── README.md                     ← file này: bảng tổng hợp nhiệm vụ
├── initiatives/<effort>/         ← map quyết định (map.md + issues/) khi có; kết quả chốt đi vào docs/canonical/adr/ và sinh ra nhiệm vụ trong tasks/.
│                                   Initiative đã đóng nằm ở docs/supporting/archive/initiatives/ (ví dụ realign-identity-catalog, src-wide-architecture-standard).
└── tasks/
    ├── todo/                     ← trống: Ticket chưa xong ở tasks/todo/ của workspace (workspace#24)
    ├── done/                     ← nhiệm vụ đã hợp nhất (status done)
    └── wontfix/                  ← nhiệm vụ đã quyết định không làm, kèm lý do trong file Ticket
        ├── <NN>-<kebab-name>.md  ← Ticket một file (từ 94): frontmatter status/pr/blocked-by, ## Yêu cầu, ## Kết quả
        └── <NN>-<kebab-name>/    ← Ticket kiểu thư mục cũ
            ├── spec.md    ← trước khi viết mã: mục tiêu, phạm vi, tiêu chí nghiệm thu; metadata status/pr/blocked-by
            ├── plan.md    ← trước khi viết mã: các bước, nhánh, rủi ro
            ├── guide.md   ← trước khi viết mã: hướng dẫn triển khai (vị trí sửa, gợi ý, kiểm thử, lưu ý) — không phải mã hoàn chỉnh
            ├── metric.md  ← số liệu trước → sau
            └── report.md  ← sau khi hợp nhất: kết quả, điểm khác với đặc tả, bài học
```

| Thư mục                           | Số nhiệm vụ | Ý nghĩa                                    |
| --------------------------------- | ----------- | ------------------------------------------ |
| [tasks/done/](./tasks/done)       | 56          | Đã hợp nhất.                               |
| [tasks/wontfix/](./tasks/wontfix) | 3           | Đã quyết định không làm, lý do trong spec. |

Quy ước:

- `NN` là thứ tự thực hiện. Tên thư mục dùng tiếng Anh theo kiểu kebab-case.
- Ticket mới (từ 94) là **một file** `tasks/<trạng thái>/NN-<slug>.md` theo khuôn ở ADR 0008 của workspace (`docs/canonical/adr/0008-document-types-and-one-file-tickets.md`); bản chép `docs/agents/docs-structure.md` có khuôn này từ Sync PR kế tiếp; `blocked-by` ghi tên file không có `.md`. Ticket kiểu thư mục cũ giữ nguyên tới PR chuyển Ticket của repo.
- Trường `status` trong frontmatter của file Ticket (Ticket kiểu thư mục: đầu `spec.md`) nhận một trong các giá trị `todo` | `ready-for-agent` | `in-progress` | `done`. `ready-for-agent` theo [nhãn triage](../../agents/triage-labels.md): task đã đủ đặc tả để agent bắt đầu; chỉ người dùng chuyển `todo` sang `ready-for-agent`. Cập nhật bảng cùng lúc.
- Chỉ viết đầy đủ nội dung nhiệm vụ khi bắt đầu (sau khi nhiệm vụ trước đã được hợp nhất); trước đó chỉ cần khung Ticket. Ngoại lệ: các nhiệm vụ được tạo từ cùng một buổi phân tích/đánh giá kiến trúc (ví dụ 07–08) có thể được viết đầy đủ cùng lúc để lưu lại các quyết định; khi bắt đầu từng nhiệm vụ phải đối chiếu lại với mã hiện tại.
- Khi phát sinh việc mới: tạo Ticket ở `docs/supporting/plan/tasks/todo/` của workspace với `apps: [backend]`, và thêm một dòng vào [bảng Ticket của workspace](../../../../../docs/supporting/plan/README.md).
- Thư mục nhóm theo tình trạng chỉ để điều hướng; `status` trong frontmatter vẫn là nguồn chuẩn. Task `todo` và `in-progress` đều nằm trong `tasks/todo/`.
- Khi task hợp nhất: đặt `status: done`, ghi `pr`, viết `## Kết quả` (Ticket kiểu thư mục: `report.md`), rồi `git mv` file hoặc cả thư mục sang `tasks/done/`, chuyển dòng sang bảng **Đã hoàn tất** và sửa các link trỏ tới task đó. Task cha (như 25) chỉ chuyển khi mọi task con đã `done` và tiêu chí của nó đạt.
- Khi quyết định không làm: ghi quyết định và lý do trong file Ticket, rồi `git mv` file hoặc cả thư mục sang `tasks/wontfix/`. Chưa rõ hoặc đang bị chặn thì vẫn ở `tasks/todo/`.
- `blocked-by` ghi tên thư mục task (ví dụ `46-migrate-checkout`), không kèm `todo/`, `done/` hay `wontfix/`; khi tra phụ thuộc, tìm trong cả ba nhóm.
- Không lặp lại trạng thái trong phần thân Ticket (ví dụ dòng `**Status:**`); chỉ dùng frontmatter.
- `metric.md` ghi số token **đo thực tế** (không ước lượng), chia theo mã nguồn / kiểm thử / tài liệu / khảo sát: `pnpm run tokens -- <sessionId|latest> [--since <ISO>] [--until <ISO>] --md` (`scripts/token-usage.ts` đọc bản ghi phiên Claude Code tại `~/.claude/projects/`; chỉ phân loại được tệp sửa bằng Write/Edit — sửa bằng Bash được tính vào `explore/chat`).

## Danh sách nhiệm vụ

Kế hoạch phát hành liên repo (Phase, việc của từng repo): `docs/business-implementation/plan.md` trong workspace. Initiative đã đóng: [`docs/supporting/archive/initiatives/`](../archive/initiatives/).

Đề xuất Backend-only về Hàng có sẵn và May đo (bản nháp, chưa phải Ticket): [roadmap.md](./roadmap.md). Map quyết định: [initiatives/product-offerings/](./initiatives/product-offerings/map.md).

### Chưa hoàn tất

Từ workspace#24, Ticket chưa xong của Backend nằm ở `docs/supporting/plan/tasks/todo/` của workspace, frontmatter có `apps: [backend]`: xem [bảng Ticket của workspace](../../../../../docs/supporting/plan/README.md). `tasks/todo/` của Backend không còn Ticket.

### Đã hoàn tất (`tasks/done/`)

| #   | Nhiệm vụ                                                                                                                                | PR        |
| --- | --------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| 01  | [Mô hình bốn vai trò](./tasks/done/01-rename-roles/spec.md)                                                                             | #60       |
| 02  | [Đăng nhập trả vai trò, quản lý nhân viên, lệnh tạo quản trị](./tasks/done/02-login-role-staff-cli/spec.md)                             | #60       |
| 03  | [Trạng thái sản phẩm và lưu trữ](./tasks/done/03-product-status-archive/spec.md)                                                        | #60       |
| 04  | [Kích cỡ, màu sắc và quy tắc biến thể](./tasks/done/04-sizes-colors-variants/spec.md)                                                   | #60       |
| 05  | [Danh mục nhiều cấp](./tasks/done/05-nested-categories/spec.md)                                                                         | #60       |
| 06  | [Gộp chức năng danh mục và sản phẩm thành một mô-đun](./tasks/done/06-catalog-module/spec.md)                                           | #63       |
| 07  | [Gộp `auth` và `staff` vào mô-đun định danh](./tasks/done/07-identity-module/spec.md)                                                   | #65       |
| 08  | [Tách `AuthService` theo từng nghiệp vụ](./tasks/done/08-identity-use-case-services/spec.md)                                            | #76       |
| 09  | [Cổng phân quyền `@Authorize` ở `common/auth/`](./tasks/done/09-authorize-decorator/spec.md)                                            | #67       |
| 10  | [Gom hạ tầng vào `infrastructure/`](./tasks/done/10-infrastructure-folder/spec.md)                                                      | #68       |
| 12  | [`identity/` theo cấu trúc phẳng](./tasks/done/12-identity-subfolders/spec.md)                                                          | #77       |
| 13  | [`catalog/` theo cấu trúc phẳng](./tasks/done/13-catalog-subfolders/spec.md)                                                            | #75       |
| 14  | [Phát hành hợp đồng OpenAPI theo phiên bản](./tasks/done/14-openapi-contract/spec.md)                                                   | #80       |
| 15  | [Lược đồ RBAC và chuyển đổi dữ liệu `ADMIN`/`STAFF`](./tasks/done/15-rbac-schema/spec.md)                                               | #81       |
| 16  | [`PermissionsGuard` và `auth/me`](./tasks/done/16-permissions-guard/spec.md)                                                            | #82       |
| 17  | [API quản lý vai trò và quyền](./tasks/done/17-access-admin-api/spec.md)                                                                | #83, #115 |
| 18  | [Chi tiết tài khoản nội bộ kèm vai trò](./tasks/done/18-staff-detail-roles/spec.md)                                                     | #85       |
| 19  | [Tìm kiếm, sắp xếp, lọc giá Sản phẩm](./tasks/done/19-catalog-search-sort/spec.md)                                                      | #86       |
| 20  | [Tải ảnh sản phẩm lên Cloudinary](./tasks/done/20-product-image-upload/spec.md)                                                         | #87       |
| 21  | [Slug sản phẩm, giới tính và lọc danh mục con](./tasks/done/21-product-slug-gender/spec.md)                                             | #90       |
| 22  | [Giá khuyến mãi](./tasks/done/22-sale-prices/spec.md)                                                                                   | #91       |
| 23  | [Quản lý voucher](./tasks/done/23-vouchers/spec.md)                                                                                     | #92       |
| 24  | [Hoàn thiện hợp đồng danh mục cho CMS và cửa hàng](./tasks/done/24-category-content/spec.md)                                            | #98, #116 |
| 26  | [Giỏ hàng Buyer và gộp giỏ](./tasks/done/26-buyer-cart/spec.md)                                                                         | #118      |
| 27  | [Tồn kho và điều chỉnh Staff](./tasks/done/27-inventory-availability/spec.md)                                                           | #119      |
| 28  | [Tính thử và đặt đơn COD](./tasks/done/28-cod-checkout/spec.md)                                                                         | #120      |
| 37  | [Định danh và hồ sơ Khách hàng](./tasks/done/37-customer-identity-profile/spec.md)                                                      | #117      |
| 38  | [Viết tài liệu chuẩn kiến trúc module](./tasks/done/38-architecture-standard-docs/spec.md)                                              | #141      |
| 39  | [Nền móng dùng chung cho kiến trúc mới](./tasks/done/39-shared-architecture-foundations/spec.md)                                        | #142      |
| 40  | [Script sinh luật lint ranh giới](./tasks/done/40-lint-boundary-generator/spec.md)                                                      | #143      |
| 41  | [Chuyển module inventory sang kiến trúc chung](./tasks/done/41-migrate-inventory/spec.md)                                               | #144      |
| 42  | [Chuyển module voucher sang kiến trúc chung](./tasks/done/42-migrate-voucher/spec.md)                                                   | #146      |
| 43  | [Chuyển feature catalog/category sang kiến trúc chung](./tasks/done/43-migrate-catalog-category/spec.md)                                | #153      |
| 44  | [Chuyển catalog/product, product-option, pricing và tạo CatalogService](./tasks/done/44-migrate-catalog-product-option-pricing/spec.md) | #154      |
| 45  | [Chuyển module cart sang kiến trúc chung](./tasks/done/45-migrate-cart/spec.md)                                                         | #159      |
| 46  | [Chuyển module checkout sang kiến trúc chung](./tasks/done/46-migrate-checkout/spec.md)                                                 | #155      |
| 47  | [Chuyển identity/access và internal-account sang kiến trúc chung](./tasks/done/47-migrate-identity-access-internal-account/spec.md)     |           |
| 48  | [Chuyển identity/auth sang kiến trúc chung](./tasks/done/48-migrate-identity-auth/spec.md)                                              |           |
| 49  | [Hoàn tất chuyển đổi kiến trúc](./tasks/done/49-finalize-architecture-migration/spec.md)                                                | #162      |
| 50  | [Sửa race khi xác nhận phiếu kiểm kê](./tasks/done/50-fix-stock-count-confirm-race/spec.md)                                             | #145      |
| 52  | [Cập nhật thiết kế theo quy tắc sau giao hàng](./tasks/done/52-after-delivery-rules-design/spec.md)                                     | #195      |
| 58  | [E2e chặn merge trong CI và báo cáo operation chưa có e2e](./tasks/done/58-e2e-ci-gate/spec.md)                                         | #190      |
| 59  | [E2e cho Giỏ hàng](./tasks/done/59-cart-e2e/spec.md)                                                                                    | #196      |
| 60  | [E2e cho Giá khuyến mãi và Voucher ở Back-office](./tasks/done/60-sale-price-voucher-e2e/spec.md)                                       | #197      |
| 61  | [E2e HTTP cho Tồn kho](./tasks/done/61-inventory-http-e2e/spec.md)                                                                      | #198      |
| 62  | [E2e cho phần Định danh còn thiếu](./tasks/done/62-identity-e2e-gaps/spec.md)                                                           | #199      |
| 63  | [E2e đồng thời và quote lỗi thời cho đặt đơn COD](./tasks/done/63-checkout-concurrency-e2e/spec.md)                                     | #200      |
| 64  | [E2e cho luồng ảnh Sản phẩm](./tasks/done/64-product-image-presign-e2e/spec.md)                                                         | #201      |
| 66  | [Khai header `X-Cart-Session` trong API Contract](./tasks/done/66-cart-session-header-contract/spec.md)                                 | #191      |
| 67  | [`agents:check` chạy được trên checkout Windows không có symlink](./tasks/done/67-agents-check-windows/spec.md)                         | #194      |
| 68  | [Chặn PR nâng dependency làm đổi API Contract ngoài ý muốn](./tasks/done/68-contract-change-from-dependency/spec.md)                    | #193      |
| 75  | [Fingerprint của Tính thử không chứa số tồn](./tasks/done/75-quote-fingerprint-without-stock/spec.md)                                   | #204      |
| 77  | [E2e happy path cho 4 operation còn thiếu](./tasks/done/77-e2e-remaining-operations/spec.md)                                            | #205      |
| 78  | [`pnpm test` đạt trên Windows](./tasks/done/78-windows-unit-tests/spec.md)                                                              | #210      |
| 85  | [Chuẩn hoá ADR và sửa tài liệu chính thống lệch với code](./tasks/done/85-docs-normalization/spec.md)                                   | #227      |
| 93  | [Tài liệu cấu hình, hợp đồng lỗi và request pipeline theo code hiện tại](./tasks/done/93-as-built-api-config-docs/spec.md)              | #229      |

Ghi chú:

- Nhiệm vụ 17 hoàn tất qua hai PR: #83 hợp nhất phần API RBAC, #115 hợp nhất closure tài liệu và guard CLI ngăn tạo Admin thứ hai active.
- Nhiệm vụ 24 hoàn tất phần BE: ticket 01–03 về locale, backfill và biên tập bản dịch (PR #98, closure tài liệu #116). Danh sách ticket nằm trong [issues của nhiệm vụ](./tasks/done/24-category-content/issues/README.md). Phần cập nhật CMS/cửa hàng và triển khai chuyển đổi dữ liệu/bản dịch cần kế hoạch riêng, chưa tính vào nhiệm vụ này.
- Nhiệm vụ 25 là nhiệm vụ cha/điều phối của các nhiệm vụ 26–37 cũ, không có PR triển khai riêng. Chỉ chuyển sang `tasks/done/` khi mọi Ticket trong `blocked-by` của nó đã `done` và kiểm thử end-to-end tổng thể trong spec đã đạt.
- Nhiệm vụ 28 là một vertical slice độc lập: quote nhận danh sách dòng trực tiếp; tích hợp Cart (26), GHN (32) và cấu hình vận hành là phần mở rộng.

## Thứ tự thực hiện

Cập nhật ngày 2026-12-02. Thứ tự giữa bốn repo, các đợt (wave) và điểm chờ repo khác nằm ở mục "Execution plan" của `docs/business-implementation/roadmap.md` trong workspace. Phase của từng nhiệm vụ do bảng Work breakdown trong `docs/business-implementation/phases/` của workspace quyết định. Trạng thái chỉ ghi trong `spec.md`. Agent chạy song song tối đa năm worktree.

Từ workspace#24, Ticket chưa xong nằm ở `docs/supporting/plan/tasks/todo/` của workspace và mang số mới (dòng `Trước đây: be-demo#NN` trong Ticket giữ số cũ). Trong mục này, số có link `tasks/done/` là số cũ của Backend, các số còn lại là số ở workspace.

**Phase 0 (Foundation): Backend xong nền móng rồi mới làm tính năng.**

1. **Đợt 1 (làm ngay, song song):**
   - [58 e2e chặn merge trong CI](./tasks/done/58-e2e-ci-gate/spec.md) trước tiên: 59–64 và 65 chờ nó.
   - [66 khai `X-Cart-Session` trong contract](./tasks/done/66-cart-session-header-contract/spec.md): khi merge, CI phát hành Contract Version kế tiếp (bản minor: header bắt buộc của `merge` là breaking theo oasdiff, xem report); Storefront 51 chờ bản này.
   - [52 thiết kế sau giao hàng](./tasks/done/52-after-delivery-rules-design/spec.md): chỉ sửa tài liệu.
   - [67 `agents:check` trên Windows](./tasks/done/67-agents-check-windows/spec.md) và [68 chặn contract đổi do nâng dependency](./tasks/done/68-contract-change-from-dependency/spec.md).
2. **Đợt 2:**
   - Sau 58: [59 Giỏ hàng](./tasks/done/59-cart-e2e/spec.md), [60 Giá khuyến mãi và Voucher](./tasks/done/60-sale-price-voucher-e2e/spec.md), [61 Tồn kho](./tasks/done/61-inventory-http-e2e/spec.md), [62 Định danh](./tasks/done/62-identity-e2e-gaps/spec.md), [63 checkout đồng thời](./tasks/done/63-checkout-concurrency-e2e/spec.md), [64 ảnh Product](./tasks/done/64-product-image-presign-e2e/spec.md); thứ tự bất kỳ, song song được.
   - [39 module sở hữu bảng `users`](../../../../../docs/supporting/plan/tasks/todo/39-users-table-ownership.md): chờ người dùng chọn phương án ở map `phase-0-decisions` (ticket 05) của workspace, rồi chuyển code theo ADR.
3. **Ngoại lệ:** [26 thanh toán online](../../../../../docs/supporting/plan/tasks/todo/26-online-payment.md) làm tiếp: phần 01 đã merge (be-demo#156), còn [27](../../../../../docs/supporting/plan/tasks/todo/27-online-checkout-settlement.md) rồi [28](../../../../../docs/supporting/plan/tasks/todo/28-reconciliation-expiry.md).

**Phase 1:** [36 movement khi trừ kho](../../../../../docs/supporting/plan/tasks/todo/36-order-stock-movements.md), [38 khóa Variant theo thứ tự id](../../../../../docs/supporting/plan/tasks/todo/38-ordered-variant-locks.md).

**Phase 2:** [29 tra cứu và xem đơn Buyer](../../../../../docs/supporting/plan/tasks/todo/29-buyer-order-access.md); [37 Staff xử lý đơn COD](../../../../../docs/supporting/plan/tasks/todo/37-staff-cod-order-operations.md) sau 36; [40 danh sách tồn kho và sổ biến động](../../../../../docs/supporting/plan/tasks/todo/40-inventory-list-movement-history.md) sau 36 và be-demo#58 (đã xong).

**Phase 2, Hàng có sẵn và May đo** ([map quyết định](./initiatives/product-offerings/map.md)): [48](../../../../../docs/supporting/plan/tasks/todo/48-garment-type-fit-gender.md) → [49](../../../../../docs/supporting/plan/tasks/todo/49-product-offerings-publish-rule.md) (Breaking Change; CMS và Storefront nâng Contract Version sau khi nó phát hành) → song song [50](../../../../../docs/supporting/plan/tasks/todo/50-fabrics-and-style-options.md), [52](../../../../../docs/supporting/plan/tasks/todo/52-suits.md), [53](../../../../../docs/supporting/plan/tasks/todo/53-storefront-offering-listing.md); [51](../../../../../docs/supporting/plan/tasks/todo/51-size-charts.md) làm được ngay sau 48, khi đã chốt cột số đo.

**Phase 2, Định danh theo ADR 0022** ([ADR 0022](../../canonical/adr/0022-two-fixed-roles-and-link-based-activation.md), quyết định 2026-12-07):

1. Song song: [61](../../../../../docs/supporting/plan/tasks/todo/61-two-fixed-roles.md), [62](../../../../../docs/supporting/plan/tasks/todo/62-drop-login-lockout.md), [63](../../../../../docs/supporting/plan/tasks/todo/63-link-activation-and-set-password.md), [66](../../../../../docs/supporting/plan/tasks/todo/66-client-surface-header.md).
2. Sau 61 và 63: [64](../../../../../docs/supporting/plan/tasks/todo/64-staff-invitations.md), [65](../../../../../docs/supporting/plan/tasks/todo/65-google-login-links-pending-account.md) (chỉ cần 63), [67](../../../../../docs/supporting/plan/tasks/todo/67-me-for-every-account.md) (chỉ cần 61), [68](../../../../../docs/supporting/plan/tasks/todo/68-back-office-customers.md).
3. 61, 63–67 là Breaking Change. Merge liên tiếp; CMS và Storefront để mở PR bump minor tới khi Ticket breaking cuối cùng merge rồi sửa một lần trên đó. 68 chỉ thêm route. Màn hình ở 87–91 (CMS) và 94, 109, 110 (Storefront).

**Phase 3–5:** 26–28, 30–35 theo `blocked-by` và Phase của workspace. 25 đóng sau cùng, khi mọi Ticket trong `blocked-by` của nó đã `done` và kiểm thử end-to-end tổng thể đạt.

### Không làm (`tasks/wontfix/`)

| #   | Nhiệm vụ                                                                                                | Lý do                                                                       |
| --- | ------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| 11  | [Triển khai backend miễn phí (Render + Neon)](./tasks/wontfix/11-deploy-render-free/spec.md)            | AWS staging ở Phase 3 của kế hoạch phát hành thay cho bản demo              |
| 54  | [Đăng nhập Google tôn trọng khoá tài khoản](./tasks/wontfix/54-google-login-lock-check/spec.md)         | ADR 0022 bỏ khoá đăng nhập (2026-12-07); không còn khoá để tôn trọng        |
| 56  | [Dọn hai ngoại lệ còn lại của kiến trúc chung](./tasks/wontfix/56-application-boundary-cleanup/spec.md) | Kế hoạch phát hành (2026-12-01) hoãn đến sau khi MVP go-live; mở lại khi đó |

### Mức độ xác nhận

Nhiệm vụ 01–05, 09–10 đã có PR hợp nhất nhưng thiếu báo cáo nghiệm thu theo từng nhiệm vụ (báo cáo 01 còn khung trống; một số nhiệm vụ chưa có `report.md`). Vì vậy `done` ở các mục này dựa trên việc đã hợp nhất và bằng chứng kiểm thử tổng hợp, không phải báo cáo đầy đủ từng tiêu chí.

### Phần giao nhau và đánh số

- Trước đây thư mục `21-category-content` dùng trùng số với nhiệm vụ `21-product-slug-gender` đã hoàn thành. Nhiệm vụ danh mục đã được chuyển thành nhiệm vụ 24; các liên kết và danh sách đã cập nhật.
- Nhiệm vụ 21 đã bổ sung chức năng lọc sản phẩm theo danh mục con. Nhiệm vụ 24 mở rộng quy tắc cho nhánh bị ẩn và xử lý nhất quán giữa danh mục với sản phẩm; đây là phần phát triển thêm, không phải triển khai lại hành vi cũ.
- Nhiệm vụ 24 dùng lại chức năng tải ảnh Cloudinary từ nhiệm vụ 20. Nhiệm vụ 22 (giá khuyến mãi) và nhiệm vụ 23 (voucher) giải quyết các nghiệp vụ khác nhau, không trùng lặp.
