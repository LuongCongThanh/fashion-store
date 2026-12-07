---
status: ready-for-agent
pr:
apps: [cms]
blocked-by: []
---

# Command palette (⌘K)

Trước đây: cms#01 issue 15, một phần của [69-ui-ux-hardening](69-ui-ux-hardening.md).

## Yêu cầu

Thêm `UDashboardSearch` + `UDashboardSearchButton` vào shell, mở bằng ⌘K/Ctrl+K (`defineShortcuts`), theo cách ghép trong `layouts/default.vue` của template [nuxt-ui-templates/dashboard](https://github.com/nuxt-ui-templates/dashboard).

- Dữ liệu lấy từ `command` meta của route qua `Navigation.ts`, đã lọc theo quyền. Không tự đọc route meta trong component.
- Nhãn đi qua i18n.
- Chọn mục → điều hướng bằng router, palette đóng.

Test: Layout.spec cho mở bằng phím tắt, chỉ hiện route có quyền, chọn mục thì điều hướng.
