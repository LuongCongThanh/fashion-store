# Consumer pin Contract Version nào ở Phase 0

Part of: [Phase 0 không còn việc phải quyết](../map.md)
Type: grilling
Labels: wayfinder:grilling
Status: closed
Assignee: chủ dự án
Blocked by: —

## Question

Backend đã phát hành `openapi-v0.8.0` (2026-12-01), nhưng cms#08/01, storefront#54 và checklist Foundation của CMS, Storefront ghi pin `openapi-v0.7.1`; be-demo#66 ghi bump patch lên `openapi-v0.7.2`. CMS và Storefront hiện pin `v0.7.0`.

Chốt: consumer pin thẳng `v0.8.0` hay qua `v0.7.1`; #66 thành `v0.8.1`; và checklist ghi version cứng hay ghi quy tắc ("Contract Version mới nhất lúc Ticket bắt đầu"). Đầu ra: danh sách Ticket và checklist cần sửa ở từng repo.

## Resolution

2026-12-01, grilling với người dùng.

- **Sự thật:** `openapi-v0.8.0` không thêm hay bỏ operation nào so với `openapi-v0.7.1` (78 path). Ba khác biệt (`ProductStatus`, `ProductSort` bọc `allOf` kèm `example`/`default`, một `example` mảng) đến từ be-demo PR #174 nâng dependency; `oasdiff` xếp breaking nên CI nâng minor.
- **Pin:** CMS và Storefront pin thẳng Contract Version mới nhất lúc Ticket bắt đầu (hôm nay `openapi-v0.8.0`), không qua `v0.7.1`.
- **Ghi version:** Ticket và checklist không ghi cứng số; chỉ chỗ ghi lịch sử mới ghi số. cms#08/01 đổi tên thành `01-contract-pin-latest.md`, không còn cross-repo blocker.
- **be-demo#66:** CI tự phát hành bản patch kế tiếp (sẽ là `openapi-v0.8.1`), không ghi số.
- **Breaking Change:** giữ định nghĩa trong GLOSSARY (thay đổi có thể làm build consumer hỏng hoặc chạy sai). Thêm be-demo#68 (Work Item `P0-CON-BE-GUARD`): PR nâng dependency làm đổi `openapi.json` thì CI fail.
- **Cách đổi pin:** Ticket tự chạy `DRY_RUN=1 bash scripts/contract-bump.sh` và mở PR thường; secret `CONTRACT_BUMP_TOKEN` để sau, không chặn Phase 0.

PR: cms [#117](https://github.com/LuongCongThanh/fashion-store-cms/pull/117), Storefront [#169](https://github.com/LuongCongThanh/fe-ecommerce-nike-style/pull/169), be-demo [#184](https://github.com/LuongCongThanh/be-demo/pull/184), và PR workspace này.
