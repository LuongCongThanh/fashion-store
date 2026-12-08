# Plan của workspace

> **Tài liệu bổ trợ**: chỉ tham khảo, không phải luật. Luật ở [tài liệu chính thống](../../README.md).

Chứa mọi Ticket chưa xong của monorepo, cùng Initiative điều phối quyết định liên app (bảng cuối trang). Ticket của workspace (bộ E2E full-stack trong `e2e/`, [ADR 0003](../../canonical/adr/0003-full-stack-e2e-in-workspace.md), và công cụ) không có `apps`; Ticket của một app có `apps: [backend]`, `[cms]` hoặc `[storefront]`. Từ workspace#24, Ticket chưa xong của ba app nằm ở đây với số từ 25, dòng `Trước đây:` giữ số cũ; Ticket đã xong vẫn ở `apps/<app>/docs/supporting/plan/`. Kế hoạch sản phẩm nằm ở [business-implementation](../business-implementation/README.md).

Quy ước theo [ADR 0008](../../canonical/adr/0008-document-types-and-one-file-tickets.md): mỗi Ticket mới là một file `tasks/{todo,done,wontfix}/NN-<slug>.md`, frontmatter `status`, `pr`, `blocked-by`, và `apps` nếu Ticket thuộc một hay nhiều app. `blocked-by` trỏ tới Ticket workspace trong cùng cây. Một số Ticket đã xong vẫn giữ nguyên cấu trúc cũ trong app để bảo toàn hồ sơ; workspace#13 sẽ xử lý phần Ticket cũ thuộc workspace.

| #   | Ticket                                                                                                                                          | Status          |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------------- | --------------- |
| 01  | [Dựng bộ E2E full-stack và chạy J0](tasks/done/01-full-stack-e2e-suite/spec.md)                                                                 | done            |
| 02  | [Test cho `scripts/audit.mjs`, chạy cả trên Windows](tasks/done/02-audit-tests/spec.md)                                                         | done            |
| 03  | [Tự mở PR sync khi `shared/` đổi, và một nguồn cho check bắt buộc](tasks/wontfix/03-shared-sync-automation/spec.md)                             | wontfix         |
| 04  | [Tài liệu agent dùng chung: Ticket, PR, job CI](tasks/done/04-shared-agent-docs/spec.md)                                                        | done            |
| 05  | [`docs:check` cho workspace chạy được ở máy local](tasks/done/05-workspace-docs-check/spec.md)                                                  | done            |
| 06  | [`scripts/doctor` kiểm môi trường máy dev](tasks/done/06-doctor/spec.md)                                                                        | done            |
| 07  | [Chuẩn hoá tài liệu workspace và khuôn ADR chung](tasks/done/07-docs-normalization/spec.md)                                                     | done            |
| 08  | [Dời `docs/` của workspace sang `canonical/` và `supporting/`](tasks/done/08-docs-canonical-supporting-move/spec.md)                            | done            |
| 09  | [`sync.sh` thêm skill dùng chung vào `.prettierignore` của mọi repo](tasks/done/09-prettierignore-shared-skills/spec.md)                        | done            |
| 10  | [Dịch `docs/supporting/business-implementation/` sang tiếng Việt](tasks/todo/10-business-implementation-vietnamese/spec.md)                     | todo            |
| 11  | [Viết lại luật tài liệu chung theo ADR 0008](tasks/done/11-docs-types-and-ticket-rules/spec.md)                                                 | done            |
| 12  | [`audit.mjs` đọc Ticket một file, và script chuyển Ticket cùng archive](tasks/done/12-one-file-ticket-tooling/spec.md)                          | done            |
| 13  | [Workspace chuyển sang Ticket một file và bỏ kiểu thư mục khỏi `audit.mjs`](tasks/todo/13-workspace-one-file-tickets/spec.md)                   | todo            |
| 14  | [Workspace có nhánh `dev` trước khi thành monorepo](tasks/done/14-monorepo-dev-branch.md)                                                       | done            |
| 15  | [Đưa lịch sử Backend, CMS và Storefront vào `apps/`](tasks/done/15-monorepo-import-apps.md)                                                     | done            |
| 16  | [Một pnpm workspace và một lockfile cho cả ba app](tasks/done/16-monorepo-pnpm-workspace.md)                                                    | done            |
| 17  | [Nx, package `api-contract` dùng chung và CI chỉ chạy phần bị ảnh hưởng](tasks/done/17-monorepo-nx-api-contract.md)                             | done            |
| 18  | [Bỏ tooling polyrepo, viết lại quy trình cho một repo, archive repo cũ](tasks/todo/18-monorepo-cleanup.md)                                      | blocked by #23  |
| 19  | [Tooling Git chung về root, bỏ sync](tasks/done/19-root-git-tooling.md)                                                                         | done            |
| 20  | [Bỏ tooling Contract Version và phần `.github` còn sót trong app](tasks/done/20-remove-contract-version.md)                                     | done            |
| 21  | [Cài skill một lần ở root](tasks/done/21-root-skills.md)                                                                                        | done            |
| 22  | [Mọi công cụ đọc Ticket ở root theo `apps`](tasks/done/22-root-tickets.md)                                                                      | done            |
| 23  | [Viết lại quy trình agent cho một repo](tasks/todo/23-one-repo-flows.md)                                                                        | in-progress     |
| 24  | [Chuyển mọi Ticket mở của ba app về root](tasks/done/24-move-app-tickets.md)                                                                    | done            |
| 25  | [MVP thương mại end-to-end](tasks/todo/25-mvp-commerce-end-to-end.md) (Backend)                                                                 | todo            |
| 26  | [Thanh toán online và đối soát](tasks/todo/26-online-payment.md) (Backend)                                                                      | todo            |
| 27  | [Đặt đơn online, Giữ hàng và xác nhận qua IPN](tasks/todo/27-online-checkout-settlement.md) (Backend)                                           | todo            |
| 28  | [Đối soát và hết hạn đơn chờ thanh toán](tasks/todo/28-reconciliation-expiry.md) (Backend)                                                      | todo            |
| 29  | [Tra cứu và xem đơn Buyer](tasks/todo/29-buyer-order-access.md) (Backend)                                                                       | todo            |
| 30  | [Huỷ đơn Buyer và hoàn nghĩa vụ](tasks/todo/30-buyer-cancellation.md) (Backend)                                                                 | todo            |
| 31  | [Vận đơn GHN và đối soát giao hàng](tasks/todo/31-ghn-fulfillment.md) (Backend)                                                                 | todo            |
| 32  | [Nghiệp vụ Staff xử lý đơn](tasks/todo/32-staff-order-operations.md) (Backend)                                                                  | todo            |
| 33  | [Hoàn hàng, Đổi trả và Hoàn tiền](tasks/todo/33-returns-refunds.md) (Backend)                                                                   | todo            |
| 34  | [Thông báo Email theo vòng đời đơn](tasks/todo/34-order-notifications.md) (Backend)                                                             | todo            |
| 35  | [Đồng ý dữ liệu, vận hành và báo cáo](tasks/todo/35-compliance-operations-reporting.md) (Backend)                                               | todo            |
| 36  | [Ghi movement khi trừ kho cho đơn hàng](tasks/todo/36-order-stock-movements.md) (Backend)                                                       | todo            |
| 37  | [Staff xử lý đơn COD cơ bản](tasks/todo/37-staff-cod-order-operations.md) (Backend)                                                             | todo            |
| 38  | [Khoá Biến thể theo thứ tự cố định khi sửa Giá khuyến mãi](tasks/todo/38-ordered-variant-locks.md) (Backend)                                    | todo            |
| 39  | [Chốt module sở hữu bảng `users`](tasks/todo/39-users-table-ownership.md) (Backend)                                                             | todo            |
| 40  | [Danh sách Tồn kho và lịch sử biến động cho Back-office](tasks/todo/40-inventory-list-movement-history.md) (Backend)                            | todo            |
| 41  | [Đọc giỏ vãng lai phải gia hạn 30 ngày](tasks/todo/41-guest-cart-read-extends-ttl.md) (Backend)                                                 | todo            |
| 42  | [Giỏ từ chối Biến thể của Sản phẩm không đang bán](tasks/todo/42-cart-rejects-inactive-product.md) (Backend)                                    | todo            |
| 43  | [Giỏ vãng lai hết hạn trả giỏ trống mới thay vì 409](tasks/todo/43-expired-guest-cart-session.md) (Backend)                                     | todo            |
| 44  | [`itemId` của giỏ không phải UUID trả 404 hoặc 400, không phải 500](tasks/todo/44-cart-item-id-uuid.md) (Backend)                               | todo            |
| 45  | [`variantId`/`countId` của Tồn kho không phải UUID trả 404 hoặc 400, không phải 500](tasks/todo/45-inventory-id-uuid.md) (Backend)              | todo            |
| 46  | [`addressId` không phải UUID trả 404 hoặc 400, không phải 500](tasks/todo/46-me-address-id-uuid.md) (Backend)                                   | todo            |
| 47  | [Bỏ index cũ "một ảnh chính cho mỗi Sản phẩm" để mỗi màu có ảnh chính riêng](tasks/todo/47-drop-one-primary-per-product-index.md) (Backend)     | todo            |
| 48  | [Loại trang phục, Phom và luật Giới tính của Sản phẩm](tasks/todo/48-garment-type-fit-gender.md) (Backend)                                      | todo            |
| 49  | [Phương thức bán Hàng có sẵn và May đo, điều kiện đăng bán](tasks/todo/49-product-offerings-publish-rule.md) (Backend)                          | todo            |
| 50  | [Vải, Kiểu ve, Kiểu cổ và danh sách Vải của mẫu May đo](tasks/todo/50-fabrics-and-style-options.md) (Backend)                                   | todo            |
| 51  | [Bảng số đo theo Loại trang phục và Giới tính](tasks/todo/51-size-charts.md) (Backend)                                                          | todo            |
| 52  | [Bộ vest liên kết Áo vest, Quần âu và Gile](tasks/todo/52-suits.md) (Backend)                                                                   | todo            |
| 53  | [Danh sách, tìm kiếm và bộ lọc Storefront cho Phương thức bán](tasks/todo/53-storefront-offering-listing.md) (Backend)                          | todo            |
| 54  | [Đưa `Clock` port vào cho luật dựa trên thời gian](tasks/todo/54-clock-port.md) (Backend)                                                       | todo            |
| 55  | [Checkout khoá giỏ và đóng giỏ sau khi đặt đơn](tasks/todo/55-checkout-locks-and-closes-cart.md) (Backend)                                      | todo            |
| 56  | [Giữ hàng bằng bản ghi `inventory_reservations`, bỏ bộ đếm `reserved_quantity`](tasks/todo/56-inventory-reservation-rows.md) (Backend)          | todo            |
| 57  | [Ghi audit cho mọi thao tác ghi ở back-office](tasks/todo/57-back-office-audit-logs.md) (Backend)                                               | todo            |
| 58  | [Lưu hash của `sessionId` giỏ vãng lai, không lưu nguyên văn](tasks/todo/58-hash-guest-cart-session.md) (Backend)                               | todo            |
| 59  | [Sinh lại Mã đơn khi trùng thay vì làm hỏng request đặt đơn](tasks/todo/59-retry-order-number-conflict.md) (Backend)                            | todo            |
| 60  | [Bỏ `PaymentModule` khỏi `imports` của `CheckoutModule` khi chưa dùng](tasks/todo/60-checkout-drop-payment-import.md) (Backend)                 | todo            |
| 61  | [Replace configurable RBAC with two fixed roles](tasks/todo/61-two-fixed-roles.md) (Backend)                                                    | todo            |
| 62  | [Drop account lockout after failed logins](tasks/todo/62-drop-login-lockout.md) (Backend)                                                       | todo            |
| 63  | [Activate accounts by email link and add one set-password endpoint](tasks/todo/63-link-activation-and-set-password.md) (Backend)                | todo            |
| 64  | [Invite Staff by email instead of setting their password](tasks/todo/64-staff-invitations.md) (Backend)                                         | todo            |
| 65  | [Google login activates a pending customer and asks for consent once](tasks/todo/65-google-login-links-pending-account.md) (Backend)            | todo            |
| 66  | [Reject the wrong account type at login with X-Client-Surface](tasks/todo/66-client-surface-header.md) (Backend)                                | todo            |
| 67  | [Serve /me to every account type and add PUT /me/password](tasks/todo/67-me-for-every-account.md) (Backend)                                     | todo            |
| 68  | [List, view and lock customer accounts in the back office](tasks/todo/68-back-office-customers.md) (Backend)                                    | todo            |
| 69  | [Spec: UI/UX hardening](tasks/todo/69-ui-ux-hardening.md) (CMS)                                                                                 | ready-for-agent |
| 70  | [Phase 4.1: Product list làm reference cho archetype List](tasks/todo/70-product-list-reference.md) (CMS)                                       | todo            |
| 71  | [Phase 4.1: rollout archetype List](tasks/todo/71-list-rollout.md) (CMS)                                                                        | ready-for-agent |
| 72  | [Phase 4.3: Order detail làm reference cho archetype Detail](tasks/todo/72-order-detail-reference.md) (CMS)                                     | ready-for-agent |
| 73  | [Phase 4.2: Product editor làm reference cho archetype Form](tasks/todo/73-product-editor-reference.md) (CMS)                                   | ready-for-agent |
| 74  | [Phase 4.4: Category tree + permission matrix](tasks/todo/74-tree-matrix.md) (CMS)                                                              | ready-for-agent |
| 75  | [Phase 5: Dashboard theo archetype](tasks/todo/75-dashboard-reference.md) (CMS)                                                                 | ready-for-agent |
| 76  | [Phase 6: visual regression + a11y + performance budget](tasks/todo/76-quality-gates.md) (CMS)                                                  | ready-for-agent |
| 77  | [Phase 7: motion có chọn lọc](tasks/todo/77-motion-policy.md) (CMS)                                                                             | todo            |
| 78  | [Command palette (⌘K)](tasks/todo/78-command-palette.md) (CMS)                                                                                  | ready-for-agent |
| 79  | [Nối API thật cho MVP theo từng module](tasks/todo/79-mvp-api-integration.md) (CMS)                                                             | todo            |
| 80  | [Nghiệm thu catalog trên API thật](tasks/todo/80-catalog-acceptance.md) (CMS)                                                                   | todo            |
| 81  | [Đăng nhập, session và quyền trên API thật](tasks/todo/81-identity-session.md) (CMS)                                                            | todo            |
| 82  | [Xử lý đơn COD](tasks/todo/82-cod-orders.md) (CMS)                                                                                              | todo            |
| 83  | [Tồn kho trên API thật](tasks/todo/83-inventory.md) (CMS)                                                                                       | todo            |
| 84  | [Nghiệm thu quản lý Voucher trên API thật](tasks/todo/84-voucher-acceptance.md) (CMS)                                                           | todo            |
| 85  | [Chuẩn hoá ADR, tài liệu chính thống và file gốc của CMS](tasks/todo/85-docs-normalization.md) (CMS)                                            | todo            |
| 86  | [Test cho mapper chưa có spec](tasks/todo/86-mapper-tests.md) (CMS)                                                                             | todo            |
| 87  | [Remove custom role screens and use the two fixed roles](tasks/todo/87-remove-role-screens.md) (CMS)                                            | todo            |
| 88  | [Add one set-password page for invitations and password resets](tasks/todo/88-set-password-page.md) (CMS)                                       | todo            |
| 89  | [Invite shop managers by email and manage their invitations](tasks/todo/89-cms-staff-invitations.md) (CMS)                                      | todo            |
| 90  | [Send X-Client-Surface, read /me, and add my profile and password page](tasks/todo/90-login-surface-and-profile.md) (CMS)                       | todo            |
| 91  | [View customers and lock their accounts on the real API](tasks/todo/91-customers-view-and-lock.md) (CMS)                                        | todo            |
| 92  | [Spec 06: Vòng đời trả hàng toàn đơn](tasks/todo/92-order-return-lifecycle.md) (Storefront)                                                     | todo            |
| 93  | [Spec 49: Nghiệm thu catalog SSR trên API thật](tasks/todo/93-catalog-real-api-acceptance.md) (Storefront)                                      | todo            |
| 94  | [Spec 50: Auth và session qua API thật](tasks/todo/94-auth-session-real-api.md) (Storefront)                                                    | todo            |
| 95  | [Spec 51: Giỏ hàng server và Add to Cart](tasks/todo/95-server-cart.md) (Storefront)                                                            | todo            |
| 96  | [Spec 52: Tính thử và đặt đơn COD qua API thật](tasks/todo/96-cod-checkout-real-api.md) (Storefront)                                            | todo            |
| 97  | [Spec 53: Lịch sử đơn và tra cứu đơn Khách vãng lai](tasks/todo/97-order-history-guest-lookup.md) (Storefront)                                  | todo            |
| 98  | [Spec 57: Nâng các dependency major](tasks/todo/98-major-dependency-upgrades.md) (Storefront)                                                   | todo            |
| 99  | [Spec 58: Test timeout và abort của backend client không chập chờn](tasks/todo/99-flaky-backend-client-abort-test.md) (Storefront)              | todo            |
| 100 | [Spec 60: Một module kết quả danh sách catalog cho `/products` và `/categories/[slug]`](tasks/todo/100-catalog-listing-results.md) (Storefront) | todo            |
| 101 | [Spec 61: Thông báo kết quả của mutation theo i18n](tasks/todo/101-mutation-toast-i18n.md) (Storefront)                                         | todo            |
| 102 | [Spec 62: JSON-LD tìm kiếm của site trỏ tới `/search`](tasks/todo/102-json-ld-search-target.md) (Storefront)                                    | todo            |
| 103 | [Spec 63: Test tạo repo git tạm không bị biến `GIT_*` của hook làm lệch](tasks/todo/103-git-tests-ignore-hook-env.md) (Storefront)              | todo            |
| 104 | [Spec 70: Form "Yêu cầu tư vấn may đo" trên trang chủ](tasks/todo/104-tailoring-consultation-form.md) (Storefront)                              | todo            |
| 105 | [Spec 71: Người mẫu 3D mặc Bộ vest ở phần mở màn trang chủ](tasks/todo/105-home-3d-model-figure.md) (Storefront)                                | todo            |
| 106 | [Spec 75: Trình thiết kế 3D đợt 1 (vải, màu và Kiểu vest) trên trang chi tiết](tasks/todo/106-pdp-3d-designer-fabric.md) (Storefront)           | todo            |
| 107 | [Spec 77: Scene vải phía sau phần đầu trang danh sách](tasks/todo/107-listing-scroll-scene.md) (Storefront)                                     | todo            |
| 108 | [Spec 78: Đo dung lượng KTX2 và chốt ngân sách texture](tasks/todo/108-ktx2-size-budget.md) (Storefront)                                        | todo            |
| 109 | [Đăng ký bằng Link kích hoạt và một trang đặt mật khẩu](tasks/todo/109-register-activation-link.md) (Storefront)                                | todo            |
| 110 | [Đổi mật khẩu trong trang tài khoản](tasks/todo/110-change-password.md) (Storefront)                                                            | todo            |
| 111 | [Chỉ chạy CI mà thay đổi cần](tasks/todo/111-lean-ci.md)                                                                                        | in-progress     |
| 112 | [Một công cụ kiểm link cho cả monorepo](tasks/todo/112-one-link-checker.md)                                                                     | todo            |
| 113 | [Chặn `dev` đỏ sau #92: Dependabot framework, test trình duyệt, hotfix, bảo vệ branch](tasks/todo/113-ci-guard-after-92.md)                     | in-progress     |
| 114 | [Một bộ phân loại file thay đổi cho hook, PR và CI](tasks/todo/114-one-change-classifier.md)                                                    | todo            |

## Thứ tự thực hiện

Cập nhật ngày 2026-12-02. Thứ tự giữa các repo và các đợt (wave): [kế hoạch thực hiện](../business-implementation/roadmap.md#execution-plan). Trạng thái chỉ ghi trong `spec.md` của từng Ticket.

1. **Đợt 1 (làm ngay, song song):**
   - [02 Test cho `scripts/audit.mjs`](tasks/done/02-audit-tests/spec.md) trước tiên: mọi số liệu của kế hoạch lấy từ script này.
   - [01 Bộ E2E full-stack](tasks/done/01-full-stack-e2e-suite/spec.md): không bị chặn; xong khi J0 chạy hằng đêm.
   - [03 Tự mở PR sync](tasks/wontfix/03-shared-sync-automation/spec.md), [04 Tài liệu agent dùng chung](tasks/done/04-shared-agent-docs/spec.md), [05 `docs:check` local](tasks/done/05-workspace-docs-check/spec.md), [06 `scripts/doctor`](tasks/done/06-doctor/spec.md): độc lập, xen vào khi rảnh.
2. **Quyết định Phase 0** ([map](initiatives/phase-0-decisions/map.md)): xử lý chỗ thiếu của Tier 1, module sở hữu bảng `users`, người phụ trách Release Gate. Mỗi phiên giải một ticket.
3. **Phase 1–2:** journey J0, rồi J1–J5 và J7 trong `e2e/` khi Storefront và CMS chạy trên API thật.

## Initiative

| Initiative                                                                                                                                                 | Status |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| [Phase 0 không còn việc phải quyết](initiatives/phase-0-decisions/map.md): map Wayfinder cho các quyết định Phase 0 cần, khác với Ticket thực thi          | open   |
| [Yêu cầu tư vấn May đo sẵn để làm](initiatives/consultation-request/map.md): map Wayfinder cho Yêu cầu tư vấn bản đầu (be-demo, CMS, Storefront ticket 70) | open   |
