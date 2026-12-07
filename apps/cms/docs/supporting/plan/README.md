# Kế hoạch và tracker CMS

> **Tài liệu bổ trợ**: chỉ tham khảo, không phải luật. Luật ở [tài liệu chính thống](../../README.md).

Đối chiếu ngày 01/12/2026. Thư mục này giữ plan tổng theo chủ đề, tracker công việc và map Wayfinder. Trạng thái ở dòng `Status:` của từng issue (effort kiểu thư mục) hoặc ở frontmatter `status` (Ticket một file) là nguồn chuẩn; README này chỉ điều hướng. Cách tạo, đọc và đóng ticket: [issue tracker](../../agents/issue-tracker.md).

## Cấu trúc

```text
docs/supporting/plan/
├── README.md
├── initiatives/<slug>/     # map Wayfinder còn mở (map.md + issues/): category-end-to-end. Map đã đóng ở docs/supporting/archive/initiatives/
└── tasks/
    ├── todo/               # trống: Ticket chưa xong ở tasks/todo/ của workspace (workspace#24)
    ├── done/               # mọi issue đã done, resolved hoặc superseded
    └── wontfix/            # effort đã quyết định không làm, lý do ghi trong spec
        ├── <NN>-<slug>.md  # Ticket một file (từ 12): frontmatter status/pr/blocked-by, ## Yêu cầu, ## Kết quả
        └── <NN>-<feature-slug>/
            ├── spec.md     # mục tiêu, phạm vi, trạng thái effort
            ├── guide.md    # thiết kế đích của effort (khi có)
            └── issues/     # mỗi ticket một file <NN>-<slug>.md, có Status: và Blocked by:
```

| Thư mục                             | Số effort | Ý nghĩa                                     |
| ----------------------------------- | --------- | ------------------------------------------- |
| [tasks/done/](tasks/done)           | 7         | Mọi issue đã đóng.                          |
| [tasks/wontfix/](tasks/wontfix)     | 1         | Đã quyết định không làm.                    |
| [initiatives/](initiatives)          | 1         | Map Wayfinder còn mở; `resolved` không phải merge. |

## Chưa hoàn tất

Từ workspace#24, Ticket chưa xong của CMS nằm ở `docs/supporting/plan/tasks/todo/` của workspace, frontmatter có `apps: [cms]`: xem [bảng Ticket của workspace](../../../../../docs/supporting/plan/README.md). Mỗi issue còn mở thành một Ticket; issue đã xong còn một dòng trong `## Kết quả` của Ticket cha. `tasks/todo/` của CMS không còn Ticket.

| Trước đây | Ở workspace |
| --- | --- |
| Effort 01 UI/UX hardening, issue 07–15 | [69](../../../../../docs/supporting/plan/tasks/todo/69-ui-ux-hardening.md) (cha), 70–78 |
| Effort 07 API MVP, issue 01–05 | [79](../../../../../docs/supporting/plan/tasks/todo/79-mvp-api-integration.md) (cha), 80–84 |
| Effort 11 Docs normalization, issue 05 | [85](../../../../../docs/supporting/plan/tasks/todo/85-docs-normalization.md) (cha), 86 |
| Ticket 12–16 | 87–91 |

## Đã hoàn tất (`tasks/done/`)

Xếp theo ngày hoàn tất (ngày merge PR cuối hoặc ngày giải issue cuối); cùng ngày thì theo số effort. Effort mới xong thêm vào cuối bảng.

| Xong ngày  | Effort                                              | Nội dung                                    | PR       |
| ---------- | --------------------------------------------------- | ------------------------------------------- | -------- |
| 10/11/2026 | [03-ui-audit-fixes](tasks/done/03-ui-audit-fixes/spec.md) | Sửa lỗi giao diện theo audit 2026-11-10     | #56      |
| 12/11/2026 | [02-login-page](tasks/done/02-login-page/spec.md)         | Trang đăng nhập, quên mật khẩu, guest guard | #55, #58 |
| 02/12/2026 | [05-three-repo-restructure](tasks/done/05-three-repo-restructure/spec.md) | Bỏ StoreScope, prototype, media; chuyển Generated API; dashboard, menu, vouchers; nhu cầu API Tier 1 ([api-restructure (lưu trữ)](../archive/initiatives/api-restructure/map.md)) | #70–#74; issue 07 giải không cần PR |
| 02/12/2026 | [08-phase-0-foundation](tasks/done/08-phase-0-foundation/spec.md) | Phase 0 của kế hoạch release ở workspace (`docs/business-implementation/phases/phase-0.md`) | #117–#127 |
| 03/12/2026 | [06-cms-architecture-design](tasks/done/06-cms-architecture-design/spec.md) | Migration cấu trúc CMS sang `modules/` + `integrations/` (ADR 0001, 0003, 0004) | #82–#157 |
| 04/12/2026 | [09-backend-code-in-modules](tasks/done/09-backend-code-in-modules/spec.md) | Code gọi Backend: lõi ở `shared/api/`, endpoint ở `lib/api/` của module sở hữu; bỏ `src/integrations` (ADR 0005) | #163–#167 |
| 07/12/2026 | [10-cms-docs-review](tasks/done/10-cms-docs-review/spec.md) | Rà soát và đồng bộ tài liệu CMS; issue tổng 01 đóng `superseded` (cms#11/06) | #174 |

## Không thực hiện (`tasks/wontfix/`)

| Effort                                                          | Lý do                                                                                                                   |
| --------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| [04-openapi-typed-paths](tasks/wontfix/04-openapi-typed-paths/spec.md) | Được thay bởi [issue 06 của 06-cms-architecture-design](tasks/done/06-cms-architecture-design/issues/06-typed-endpoint-proof.md) theo ADR 0003 |

## Wayfinding

| Map                                                       | Trạng thái                                                                  |
| --------------------------------------------------------- | --------------------------------------------------------------------------- |
| [category-end-to-end](initiatives/category-end-to-end/map.md) | 01–05, 07 `resolved`; 06 mở, đã hết blocker. Phía Backend đã xong ở be-demo task 24 |

## Lịch sử Phase 0–5

Các Phase 0–5 và thứ tự theo đợt dưới đây là lịch sử lập kế hoạch, không phải hàng đợi hiện hành. Phần lớn Foundation, migration cấu trúc và các lát cắt chuyển module đã hoàn tất; các issue đã xong vẫn ở đúng effort và vị trí, không đưa lại vào kế hoạch tương lai. Tham khảo hồ sơ hoàn tất: [Phase 0 foundation](tasks/done/08-phase-0-foundation/spec.md), [CMS architecture design](tasks/done/06-cms-architecture-design/spec.md), [three-repo restructure](tasks/done/05-three-repo-restructure/spec.md) và [Backend code in modules](tasks/done/09-backend-code-in-modules/spec.md).

Thứ tự Phase ban đầu: Phase 0 (Foundation), Phase 1 (catalog/UI), Phase 2 (identity, orders, inventory, vouchers), rồi Phase 3–5. Không xem các mục hoặc quan hệ phụ thuộc trong thứ tự cũ là kế hoạch mở; dùng bảng Ticket của workspace và execution plan tại workspace để xác định công việc hiện tại.

## Quy tắc cập nhật

- Ticket mới đặt ở `docs/supporting/plan/tasks/todo/` của workspace với `apps: [cms]`, và thêm một dòng vào [bảng Ticket của workspace](../../../../../docs/supporting/plan/README.md).
- Từ trạng thái: issue triển khai dùng nhãn triage (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`) cùng `done` và `superseded`; ticket Wayfinder dùng `claimed`/`resolved`. Không dùng từ đồng nghĩa như `completed`.
- Khi mọi issue của effort đã `done`, `superseded` hoặc `wontfix`: `git mv` cả thư mục sang `tasks/done/`, chuyển dòng xuống cuối bảng **Đã hoàn tất** kèm ngày xong và sửa link trỏ tới nó trong cùng thay đổi.
- Khi quyết định bỏ: ghi quyết định và lý do trong spec, đặt `Status: wontfix`, rồi chuyển cả thư mục sang `tasks/wontfix/`. Chưa rõ hoặc đang bị chặn thì vẫn ở `tasks/todo/`.
- `Blocked by` ghi số issue trong cùng effort; không ghi `todo/`, `done/` hay `wontfix/`.
- Khi thay đổi nhóm, cập nhật bảng và số đếm trong README này.
