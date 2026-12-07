# Phase 0 không còn việc phải quyết

Labels: wayfinder:map

## Destination

Mọi quyết định mà Foundation và exit gate của [Phase 0](../../../business-implementation/phases/phase-0.md) cần đều đã chốt và ghi vào Ticket hoặc ADR của repo sở hữu. Đích đạt khi mọi Ticket thực thi Phase 0 làm được mà không agent nào phải tự chọn thay người dùng.

## Notes

- Lập ngày 2026-12-01. Map chỉ lập kế hoạch: mỗi ticket ra một quyết định, không ra code. Ticket thực thi Phase 0 (be-demo#58–#64, chuỗi cms#06 04d→10, storefront#54/#55…) nằm ngoài map, theo dõi bằng `node scripts/audit.mjs`.
- Mỗi phiên đọc skill wayfinder; ticket grilling gọi thêm grilling và domain-modeling. Đọc `AGENTS.md` của repo bị ảnh hưởng. Domain nghiệp vụ do Backend sở hữu (`be-demo/GLOSSARY.md`, `be-demo/docs/canonical/business/`).
- Ticket dùng format của map CMS: `Type`, `Labels: wayfinder:<type>`, `Status: open|closed`, `Assignee:` (claim), `Blocked by:` theo số ticket trong `issues/`. Frontier = open, chưa claim, mọi blocker đã closed.
- Ticket research ghi kết quả trên nhánh `research/<tên>` (đẩy lên, không mở PR) và để link trong ticket.
- Một quyết định đổi Ticket của repo khác: sửa Ticket đó trong một PR của repo đó, link PR vào resolution.

## Decisions so far

- [Nhu cầu Tier 1 của CMS đối chiếu `openapi-v0.8.0`](issues/02-tier1-needs-vs-v0-8-0.md): 26/32 thiếu, 6 một phần; phần lớn đã có Ticket Backend (53, 65, 36), còn một nhóm không Ticket nào phủ.
- [Ai đang đọc ghi bảng `users` trong Backend](issues/04-users-table-access.md): chỉ `identity`, ba feature với ba Port riêng cùng ghi một số cột; ngoài `identity` chỉ có khóa ngoại.
- [Xử lý chỗ thiếu của Tier 1 trong API Contract](issues/03-tier1-gaps.md): mọi chỗ thiếu vào be-demo#65, #53, #36 (be-demo PR #212); Nhập kho là lý do của Điều chỉnh tồn kho; Settings ở lại Phase 4.
- [Module nào sở hữu bảng `users`](issues/05-users-table-owner.md): module `identity` (quy tắc sở hữu tính theo module); be-demo#57 chỉ còn ADR và luật chặn code ngoài `identity` chạm `users`.
- [Consumer pin Contract Version nào ở Phase 0](issues/01-consumer-contract-pin.md): pin thẳng bản mới nhất (`v0.8.0`), không ghi cứng số; thêm be-demo#68 chặn contract đổi do nâng dependency.

## Not yet specified

- **Duyệt Product list reference** ([cms#01/07](../../../../../cms/docs/supporting/plan/tasks/todo/01-ui-ux-hardening/issues/07-product-list-reference.md)): duyệt trên code sau Products pilot (cms#06/07), không trên nhánh `feat/product-list-reference` ngày 2026-11-09. Thành ticket prototype khi cms#06/07 merge; khi đó mới rõ phải duyệt lại toàn bộ hay chỉ phần lệch.
- Ticket 03 không sinh Ticket Backend mới: mọi chỗ thiếu vào Ticket đã có. Ticket 05 không đổi be-demo#30, #53: chúng lấy dữ liệu người dùng qua service của `identity`.

## Out of scope

- Ticket thực thi Phase 0 đã có, kể cả be-demo#52: quy tắc nghiệp vụ đã chốt ở be-demo PR #157, câu còn mở (`return_shipping_paid_by`) ticket tự hỏi người dùng. Quyết định 2026-12-01.
- Quyết định của Phase 1–5 (lập theo quy tắc rolling planning trước khi Phase đó bắt đầu).
- Chi tiết thiết kế bên trong từng Ticket CMS restructure: agent làm theo ADR của CMS.
