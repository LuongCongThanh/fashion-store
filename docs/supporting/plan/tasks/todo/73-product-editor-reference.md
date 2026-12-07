---
status: ready-for-agent
pr:
apps: [cms]
blocked-by: []
---

# Phase 4.2: Product editor làm reference cho archetype Form

Trước đây: cms#01 issue 10, một phần của [69-ui-ux-hardening](69-ui-ux-hardening.md).

## Yêu cầu

Form dài: section navigation, validation summary, action bar dính, label/help/error theo `DESIGN.md`. Bổ sung archetype Form vào `DESIGN.md` mục Layout.

Sau khi duyệt thì Category, Promotion và Settings kế thừa.

Test: ProductForm spec cho validation summary focus vào lỗi đầu tiên.

### Comments
- 2026-11-09: Section nav và card form: `UNavigationMenu` + `UPageCard` + `UForm`/`UFormField` theo cách ghép của `settings/*` trong template.
