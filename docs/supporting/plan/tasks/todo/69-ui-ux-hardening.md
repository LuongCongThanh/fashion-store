---
status: ready-for-agent
pr:
apps: [cms]
blocked-by:
  - 70-product-list-reference
  - 71-list-rollout
  - 72-order-detail-reference
  - 73-product-editor-reference
  - 74-tree-matrix
  - 75-dashboard-reference
  - 76-quality-gates
  - 77-motion-policy
  - 78-command-palette
---

# Spec: UI/UX hardening

Trước đây: cms#01.

## Yêu cầu

**Nguồn:** thiết kế đích [`guide.md`](69-ui-ux-hardening.md#kế-hoạch) (gộp từ plan `initiatives/ui-hardening`, #41) · contract `DESIGN.md` (#43) · hướng thiết kế đã duyệt `mockup-decision.md` (prototype #42, screenshot #46) · audit `audit-hallmark.md`, `audit-break-ui.md` · skill `design-skills.md`.

### Problem Statement

User CMS (nhân viên vận hành, quản lý Store) đang làm việc trên một giao diện không nhất quán và dễ vỡ:

- Tiền, số, ngày hiển thị thô hoặc theo locale trình duyệt (`15500000`, chuỗi ISO, "1 results"). Phần formatter đã xong ở #44; một số chỗ vẫn còn số thô (tồn `0` thay vì "Hết").
- Dưới 1024px không có điều hướng; header vỡ ở 375px.
- Chữ màu trạng thái và badge `solid` warning/info không đạt tương phản AA.
- Control tự viết (`<select>` trần) không có focus ring, tab tự viết không điều hướng được bằng phím.
- Mỗi màn List/Detail/Form/Dashboard tự dựng bố cục riêng: bảng thưa, thanh thao tác hàng loạt lệch contract, Order detail ba card cao lệch nhau, dữ liệu dài (tên, email, địa chỉ) tràn khỏi khung.
- Không có cổng chất lượng nào (screenshot, axe, budget) để giữ các sửa chữa này không bị thoái lui.

### Solution

Đưa toàn bộ CMS về đúng `DESIGN.md` theo bốn lớp: **nền tảng** (formatter, điều hướng mobile, control Nuxt UI, token) → **pattern dùng chung** (bảng nghiệp vụ, state loading/empty/error) → **archetype màn hình** (List, Detail, Form, Dashboard, cây/ma trận), mỗi archetype có một reference implementation được duyệt trước khi rollout → **cổng chất lượng** (Playwright screenshot + axe + performance budget, báo cáo trước rồi mới chặn merge). Motion được để sau cùng và chỉ làm khi có lý do.

### User Stories

#### Định dạng dữ liệu

1. As a User CMS, I want mọi số tiền hiển thị kèm ₫ và dấu phân cách theo ngôn ngữ của app, so that tôi đọc giá không cần đếm chữ số.
2. As a User CMS dùng giao diện tiếng Anh, I want tiền và ngày theo locale app chứ không theo trình duyệt, so that cùng một màn luôn hiển thị nhất quán.
3. As a User CMS, I want ngày giờ trong lịch sử Order được format dễ đọc, so that tôi không phải đọc chuỗi ISO.
4. As a User CMS, I want cột tiền và số căn phải và dùng `tabular-nums`, so that tôi so sánh giá trị theo cột nhanh.
5. As a User CMS, I want "1 kết quả" / "1 result" đúng số ít, so that giao diện không có lỗi ngữ pháp.
6. As a User CMS, I want tồn kho `0` hiện badge "Hết" thay vì số `0`, so that tôi nhận ra Variant hết hàng ngay.

#### Điều hướng và header trên mobile

7. As a User CMS dùng điện thoại, I want mở menu điều hướng bằng nút trong header, so that tôi vào được mọi màn dưới 1024px.
8. As a User CMS dùng bàn phím, I want drawer giữ focus bên trong, đóng bằng Esc và trả focus về nút mở, so that tôi không bị lạc focus.
9. As a User CMS, I want drawer tự đóng khi tôi đổi route, so that tôi thấy ngay nội dung trang mới.
10. As a User CMS ở 375px, I want header chỉ giữ nút menu, Store switcher, breadcrumb rút gọn và User menu, so that header không vỡ hàng.
11. As a User CMS trên mobile, I want đổi ngôn ngữ và theme trong User menu, so that tôi vẫn có các lựa chọn này mà header không chật.
12. As a User CMS, I want trang không cuộn ngang ở 320–414px, so that chỉ bảng mới cuộn trong khung của nó.

#### Control và khả năng tiếp cận

13. As a User CMS dùng bàn phím, I want mọi select/input có focus ring rõ (≥ 3:1 so với nền), so that tôi biết mình đang ở đâu.
14. As a User CMS dùng trình đọc màn hình, I want mọi control có label truy cập được bằng role và tên, so that tôi biết mỗi control làm gì.
15. As a User CMS có thị lực kém, I want chữ trạng thái đạt AA (đi qua badge `subtle`/`soft`), so that tôi đọc được trạng thái.
16. As a User CMS dùng bàn phím, I want tab bộ lọc đã lưu là link điều hướng bình thường với `aria-current`, so that tôi không gặp tab giả thiếu phím mũi tên.

#### Bảng nghiệp vụ dùng chung

17. As a User CMS, I want bảng compact (row khoảng 36px, control `sm`), so that tôi thấy nhiều dòng hơn trên một màn hình.
18. As a User CMS, I want header bảng dính khi cuộn, so that tôi luôn biết cột nào là gì.
19. As a User CMS, I want khi chọn dòng thì thanh thao tác hàng loạt thay vào chỗ tiêu đề bảng, và bỏ chọn thì tiêu đề quay lại, so that thao tác hàng loạt ở đúng chỗ tôi đang nhìn.
20. As a User CMS, I want tên dài bị cắt còn 1 dòng kèm tooltip `title`, so that các dòng giữ chiều cao đều và menu ⋯ không bị đẩy khỏi màn.
21. As a User CMS, I want bấm tên mở trang chi tiết mà không tải lại cả app, so that thao tác nhanh và không mất state.
22. As a User CMS trên màn nhỏ, I want các cột ít quan trọng ẩn theo thứ tự ưu tiên ở `sm`, so that tôi không phải cuộn ngang mới thấy thông tin chính.

#### State dùng chung

23. As a User CMS, I want mọi widget/bảng có loading (skeleton), empty và error kèm nút thử lại, so that tôi luôn biết dữ liệu đang ở trạng thái nào.
24. As a User CMS, I want Order không có sản phẩm hiện empty state thay vì bảng trống, so that tôi hiểu đó là dữ liệu rỗng, không phải lỗi.
25. As a User CMS, I want email và mã vận đơn dài xuống dòng trong khung, so that tôi đọc được đủ mà không tràn card.
26. As a developer, I want màn `/design-system` hiển thị badge, bảng, các state, focus, light/dark, so that tôi kiểm pattern trước khi dùng.

#### Archetype List (reference: Product list)

27. As a User CMS, I want tab bộ lọc đã lưu kèm số lượng (badge `soft`), so that tôi chuyển nhanh giữa các nhóm Product hay dùng.
28. As a User CMS, I want thanh lọc nằm trên một dòng, bộ lọc đang bật hiện thành chip bỏ được, so that tôi thấy và gỡ bộ lọc nhanh.
29. As a User CMS, I want ảnh nhỏ cạnh tên Product, có ảnh thay thế khi thiếu ảnh, so that tôi nhận ra Product bằng mắt.
30. As a User CMS, I want tab và bộ lọc phản ánh vào URL query, so that tôi chia sẻ hoặc quay lại đúng danh sách.
31. As a User CMS, I want list Order, Customer, Inventory, Promotion, User, Role theo cùng pattern, so that tôi học một lần dùng mọi nơi.

#### Archetype Detail (reference: Order detail)

32. As a User CMS, I want header Order gồm link quay lại, mã, badge trạng thái và **một** nút hành động tiếp theo nổi bật, so that tôi biết việc cần làm ngay.
33. As a User CMS, I want nút tiếp theo đúng theo luồng trạng thái hợp lệ của Order, so that tôi không thể chuyển sai trạng thái.
34. As a User CMS, I want Huỷ nằm trong menu và phải xác nhận, so that tôi không huỷ nhầm.
35. As a User CMS, I want thanh tiến trình trạng thái đánh dấu bước hiện tại (`aria-current=step`), so that tôi thấy Order đang ở đâu trong luồng.
36. As a User CMS trên desktop, I want bố cục hai cột: sản phẩm + tổng tiền bên trái, sidebar dính gồm khách, giao hàng, thanh toán, lịch sử bên phải, so that tôi không phải cuộn qua lại.
37. As a User CMS, I want bảng sản phẩm của Order có SKU mono, giá căn phải, `tabular-nums`, so that tôi đối chiếu nhanh.
38. As a User CMS, I want Product detail và Customer detail theo cùng archetype sau khi Order detail được duyệt, so that các màn chi tiết nhất quán.

#### Archetype Form (reference: Product editor)

39. As a User CMS sửa Product dài, I want section navigation, so that tôi nhảy nhanh tới phần cần sửa.
40. As a User CMS, I want khi submit lỗi thì có validation summary và focus vào lỗi đầu tiên, so that tôi sửa ngay mà không phải đi tìm.
41. As a User CMS, I want action bar dính (Lưu/Huỷ), so that tôi lưu được từ bất kỳ vị trí nào trong form.
42. As a User CMS, I want label, help text và lỗi đặt nhất quán, so that mọi form đọc giống nhau.
43. As a User CMS, I want Category, Promotion, Settings kế thừa archetype Form, so that trải nghiệm nhập liệu đồng nhất.

#### Cây và ma trận

44. As a User CMS dùng bàn phím, I want sắp xếp Category bằng bàn phím/menu thay cho kéo-thả, so that tôi không bắt buộc phải dùng chuột.
45. As a User CMS, I want ma trận quyền có header và nhãn dính, điều hướng bằng phím mũi tên, so that tôi gán quyền cho Role không lạc hàng/cột.

#### Dashboard

46. As a quản lý Store, I want câu tóm tắt ở header và hàng "Cần xử lý" ở đầu, so that tôi biết ngay việc cần xử lý hôm nay.
47. As a quản lý Store, I want bấm một ô hàng đợi để tới list đã lọc sẵn, so that tôi xử lý luôn.
48. As a quản lý Store, I want một KPI hero kèm chart (điểm cao nhất tô `primary`, có tóm tắt bằng chữ), so that tôi nắm xu hướng chính, kể cả khi dùng trình đọc màn hình.
49. As a quản lý Store, I want delta KPI phụ hiện bằng badge, so that tăng/giảm đọc được mà không cần dựa vào màu chữ.
50. As a User CMS với quyền hạn chế, I want chỉ thấy widget mình có quyền, so that dashboard không hiện lỗi 403.

#### Cổng chất lượng

51. As a developer, I want screenshot Playwright ở 375/768/1280, light + dark, với fixture xấu nhất, so that thoái lui về giao diện bị phát hiện.
52. As a developer, I want axe đo tương phản và ARIA thật, so that các con số tính tay trong audit được xác nhận.
53. As a developer, I want performance budget theo baseline route chunk, so that hardening không làm app nặng thêm.
54. As a tech lead, I want các gate chạy ở chế độ báo cáo trước, chỉ chặn merge khi đã ổn định và có người phụ trách, so that CI không bị đỏ vô cớ.
55. As a developer, I want mỗi đề xuất motion trả lời đủ 5 câu hỏi của plan, so that animation chỉ thêm khi có giá trị.

### Implementation Decisions

- **Nguồn luật duy nhất là `DESIGN.md`.** Ticket nào cần đổi luật thì sửa `DESIGN.md` trong cùng PR. Skill thiết kế ngoài chỉ tư vấn/audit.
- **Sửa contract trước:** hai lỗi critical của audit hallmark (#1 chữ màu trạng thái, #2 badge `solid` warning/info) là lỗi trong chính `DESIGN.md`. Luật: màu trạng thái không dùng làm màu chữ; chữ trạng thái đi qua badge `subtle`/`soft`; `solid` chỉ cho `error`/`neutral`/`primary`.
- **Luật focus:** element tự viết dùng outline `primary` 2px, offset 2px, chỉ khi `focus-visible`; ring ≥ 3:1 so với nền. Không tự viết `role="tab"`: dùng `UTabs`, hoặc `<nav>` + `aria-current` nếu là link.
- **Primitive:** dùng Nuxt UI (`USelect`, `UInput`, `USlideover`, `UTabs`, `UTable`…). Chỉ viết wrapper khi đã chứng minh có khoảng trống.
- **Format:** mọi tiền/số/ngày đi qua shared module format (`formatMoney`, `formatNumber`, `formatDateTime`, composable `useFormat()`) theo locale app. Module đã xong (#44); các ticket sau chỉ dùng nó, không gọi `toLocaleString()` trần.
- **Layout shell (chốt lại 2026-11-09, thay bản tự viết ở #47):**
  - Dựng bằng các component `UDashboard*` có sẵn trong `@nuxt/ui`, theo cách ghép của template [nuxt-ui-templates/dashboard](https://github.com/nuxt-ui-templates/dashboard). Không copy file template (template là app Nuxt, repo này là Vue + Vite).
  - Khung: `UDashboardGroup` (`storage="local"`, `storageKey="cms.dashboard"`; bỏ key cũ `cms.sidebarCollapsed`, ghi vào mục Migration của PR) → `UDashboardSidebar` (`collapsible`, không `resizable`, độ rộng `px` 256/64 theo `DESIGN.md`, `mode="slideover"` mở từ trái dưới `lg`) → `UDashboardPanel` (navbar dính, `PageContainer` nằm trong slot body).
  - Sidebar: Store switcher ở đầu (vị trí giống chọn team của template), `SidebarNav` lấy dữ liệu từ `Navigation.ts` (lọc theo quyền), nút thu gọn ở chân. User menu nằm ở navbar, không đặt ở chân sidebar.
  - Navbar (`UDashboardNavbar`): nút `UDashboardSidebarCollapse`/toggle + breadcrumb; bên phải là locale + theme (chỉ trên desktop) và User menu. Navbar không lặp tiêu đề trang; tiêu đề lớn vẫn nằm trong `PageHeader`.
  - Locale và theme có trong User menu. Padding trang `px-4 lg:px-6`.
  - `UDashboardToolbar` chưa dùng; ticket 07 quyết định thanh lọc nằm ở toolbar hay trong trang.
  - Trong `DESIGN.md`, chữ "drawer" đổi thành "slideover từ trái" để không nhầm với `drawer` (bottom sheet) của Nuxt UI.
- **Tái dùng template dashboard của Nuxt UI:** chỉ lấy cách ghép các component `U*`, dựng trên khung của repo (`Navigation.ts`, i18n, quyền, `HttpClient`, `shared/lib/format`) và theo `DESIGN.md`. Tránh tự viết lại component Nuxt UI đã có.

  | Nhóm | Template | Component Nuxt UI | Thay / áp vào | Ticket |
  | --- | --- | --- | --- | --- |
  | Lấy | `layouts/default.vue` | `UDashboardGroup`, `UDashboardSidebar`, `UNavigationMenu` | `DashboardLayout`, `AppSidebar`, `MobileNavDrawer` | 03 |
  | Lấy | `pages/*.vue` (khung) | `UDashboardPanel`, `UDashboardNavbar`, `UDashboardSidebarCollapse` | `AppHeader`, nút thu gọn tự viết | 03 |
  | Lấy | `TeamsMenu.vue` | `UDropdownMenu` ở đầu sidebar | `StoreSwitcher` chuyển lên đầu sidebar | 03 |
  | Lấy | `UserMenu.vue` | `UDropdownMenu` + color mode | Cách xếp nhóm của `UserMenu` | 03/04 |
  | Lấy | `pages/customers.vue` | `UTable` (`rowSelection`, `columnVisibility`, pagination), `UInput`, `USelect`, `UPagination` | `DataTablePagination`, `DataTableBulkActions`, `DataTableColumnVisibility`, các filter | 04, 05 |
  | Lấy | `settings.vue` | `UDashboardToolbar` + `UNavigationMenu` ngang | `PageTabs`, tab bộ lọc đã lưu | 07, 10 |
  | Lấy | `settings/index.vue`, `security.vue` | `UPageCard`, `UForm`, `UFormField` | `FormSection`, archetype Form | 06, 10 |
  | Có điều kiện | `layouts/default.vue` | `UDashboardSearch`, `UDashboardSearchButton`, `defineShortcuts` | Command palette từ `command` meta của `Navigation.ts` | 15 |
  | Có điều kiện | `home/HomeStats.vue` | `UPageGrid`, `UPageCard`, `UBadge` | KPI phụ (delta qua badge) | 12 |
  | Có điều kiện | `home/HomeChart.vue` | `UChart` | KPI hero chart: kiểm dependency + bundle trước | 12 |
  | Có điều kiện | `HomeDateRangePicker.vue` | `UPopover`, `UCalendar` | Có thể thay `FilterDateRange` | 05 |
  | Có điều kiện | `NotificationsSlideover.vue` | `USlideover`, `UChip` | Chỉ khi có API thông báo | — |
  | Không | trang home | — | Đã chốt Dashboard A (`mockup-decision.md`) | — |
  | Không | `inbox.vue`, `UDashboardResizeHandle` | — | CMS không có inbox; sidebar độ rộng cố định | — |
  | Không | `customers/AddModal.vue` | — | Form là trang riêng (archetype Form) | — |
  | Không | `server/api`, `date-fns`, auto-import | — | Đặc thù Nuxt; đã có `HttpClient`, `shared/lib/format` | — |

  **Giữ lại** (pattern riêng theo `DESIGN.md`, đã dựng trên `U*`): `PageHeader`, `EmptyState`/`ErrorState`/`LoadingState`, `StatusBadge`, `ActiveFilterTags`, `FilterBar`, `ConfirmDialog`.
- **Pattern bảng (`DataTable`):** compact `py-1.5`, `thead` dính, thanh hàng loạt thay vào tiêu đề bảng (bỏ khối `DataTableBulkActions` riêng), cột tên là router link + `line-clamp-1` + `title`, cột tiền căn phải, cuộn ngang trong khung. Thứ tự ưu tiên cột ở `sm` được ghi vào `DESIGN.md`. Header sắp xếp dùng chung `sortHeader()` (có focus ring); trạng thái rỗng và đang tải của bảng đi qua `EmptyState`/`LoadingState`.
  - **Hoãn có chủ đích:** ticket 05 chỉ gắn `DataTableToolbar` cho Product list (reference); các list khác rollout ở ticket 08. Class `hidden sm:table-cell` cho từng bảng gắn ở ticket 07 (Product) và 08 (các bảng còn lại).
  - Chiều cao khung bảng `max-h-[calc(100dvh-16rem)]` là giá trị tạm, chốt sau khi kiểm tay ở ticket 07.
- **`FormSection` không dựng trên `UPageCard`:** title của `UPageCard` không phải heading, sẽ mất `<h2>` cho trình đọc màn hình. `FormSection` giữ markup riêng với token `rounded-lg`.
- **Token:** `rounded-lg` (bỏ `rounded-xl`), khoảng cách dọc `space-y-4`/`space-y-6` (bỏ `space-y-5`).
- **State dùng chung:** `LoadingState`/skeleton, `EmptyState`, error có nút thử lại. Mọi widget dashboard và bảng đều có đủ ba state.
- **Archetype đã chốt (`mockup-decision.md`):**
  - Dashboard = phương án A + câu tóm tắt của B.
  - List = bảng dày + tab bộ lọc đã lưu.
  - Detail = hai cột (`lg:grid-cols-[1fr_22rem]`) + thanh tiến trình trạng thái.
  - Form = section nav + validation summary + action bar dính. Archetype này được bổ sung vào `DESIGN.md` mục Layout.
- **Rollout bằng reference:** Product list (List), Order detail (Detail), Product editor (Form), Dashboard. Reference phải được user duyệt rồi mới rollout sang màn khác.
- **Quyết định từ break-ui:** tên trong bảng cắt 1 dòng + `title`, hiện đủ ở Detail. Email ở Detail xuống dòng (`break-all`), không cắt.
- **Order detail:** nút tiếp theo lấy từ luồng trạng thái hợp lệ hiện có (`nextOrderStatuses`). Huỷ dùng confirm dùng chung (`useConfirm`).
- **Dashboard hàng đợi:** cần endpoint backend; nếu chưa có thì tạm đếm từ list API và ghi vào Gap. Không đổi API contract trong spec này.
- **Fixture xấu nhất:** tái dùng fixture của prototype (tên/email/địa chỉ dài, giá 15.500.000 ₫, thiếu ảnh, tồn 0) làm fixture test và fixture screenshot.
- **Phase 0 baseline** ([inventory](69-ui-ux-hardening.md#tài-liệu-kèm), [baseline](69-ui-ux-hardening.md#tài-liệu-kèm), 02/12/2026): inventory trang/component được đánh dấu `implemented`/`partial`/`missing`/`backlog`, và có `baseline.md` (route → chunk KB; danh sách lệch phân loại design-system gap / shared-pattern gap / feature gap). Đây là mốc cho performance budget.
- **Cổng chất lượng:** Playwright screenshot (Login, Dashboard, Product list, Product edit, Category tree, Order detail, Design system, App shell mobile) + `@axe-core/playwright` + performance budget. Ban đầu chỉ báo cáo.
- **Motion:** CSS/Vue transition trước; GSAP chỉ khi đã chứng minh cần. Ticket ở `needs-triage` cho tới khi có đề xuất cụ thể.

### Testing Decisions

- **Test hành vi bên ngoài, không test chi tiết cài đặt:** query theo role và accessible name, kiểm tra chuỗi người dùng thấy (tiền đã format, nhãn "Hết"), điều hướng router, focus. Không assert class Tailwind hay cấu trúc DOM nội bộ.
- **Seam (ưu tiên seam có sẵn, càng cao càng tốt):**
  1. **View qua `renderWithPlugins()`**: seam chính. Dựng app runtime thật (i18n, router, pinia, query) và chỉ override HTTP. Dùng cho Layout (drawer, focus trả về, đóng khi đổi route), DataTable (chọn dòng → thanh hàng loạt, link không reload), ProductListView (tab → query, chip, fixture xấu nhất giữ menu ⋯), OrderDetailView (nút tiếp theo, huỷ có xác nhận, bước hiện tại), ProductForm (validation summary focus lỗi đầu), DashboardView (widget theo quyền, hàng đợi → list đã lọc), Category tree (di chuyển bằng bàn phím).
  2. **Unit thuần cho shared module format**: bảng vi/en, 0, số âm, null (đã có từ #44).
  3. **Playwright** (Phase 6): screenshot + axe + budget. Đây là seam mới duy nhất, ở tầng cao nhất (app chạy thật trong trình duyệt). **Không cần backend:** network mock bằng `page.route()` trả fixture xấu nhất, đăng nhập bằng Mock auth. Seam này bắt những gì jsdom không thấy: tràn ở 375px, tương phản thật, light/dark, kích thước chunk.
- **Prior art:** `Layout.spec.ts`, `CmsRouting.spec.ts`, `DashboardView.spec.ts`, `ProductListView.spec.ts`, `LoginView.spec.ts`, `UseConfirm.spec.ts`, `Format.spec.ts`. Có screenshot Playwright của prototype ở #46.
- **Đổi control native sang Nuxt UI:** spec hiện có phải vẫn xanh; chỉ cập nhật selector sang role + name.
- **TDD:** red → green ở seam công khai cho từng ticket. Phần kiểm tay (375px, light/dark, `/design-system`) ghi trong ticket.

### Out of Scope

- Storefront và landing page.
- WebGL/3D, React Bits, Canvas UI, Scroll World.
- Đổi business flow hay API contract (endpoint hàng đợi dashboard chỉ ghi vào Gap).
- Màu brand chính thức. Palette rose + font hiện tại giữ tạm, chờ guideline.
- Nút chuyển mật độ bảng.
- Chế độ xem gallery cho Product list và bản in invoice cho Order (bị loại khỏi mặc định, có thể làm sau).
- Figma.
- E2E với backend/API thật (luồng nghiệp vụ đầu-cuối). Làm sau khi có API.

### Further Notes

- **Ticket:** `issues/01`–`15`. Ticket 03 mở lại để làm lại shell bằng `UDashboard*` (PR #47 chưa merge, làm trên cùng branch). Làm ticket nào hết bị chặn trước (dòng `Blocked by`). Ticket 02 (formatter) đã xong ở #44; phần nhãn "Hết" chuyển sang ticket 12.
- **Thứ tự phase:**
  - 0: baseline (01).
  - 2–3: nền tảng + pattern (02–06).
  - 4: archetype (07–11).
  - 5: Dashboard (12).
  - 6: gate (13).
  - 7: motion (14).
- Các tỉ lệ tương phản trong audit hallmark là tính tay theo màu mặc định của Nuxt UI. Phase 6 phải đo lại bằng axe.
- Audit break-ui suy luận từ code, chưa xem trên màn hình. Khi làm Phase 3–4 có thể thêm toggle `?data=worst` dùng fixture xấu nhất.
- Prototype chạy ở `/prototype/{dashboard,products,orders}?variant=A|B|C` (chỉ DEV) để đối chiếu khi làm reference.

## Kế hoạch

### Thiết kế đích của UI/UX hardening (`guide.md`)

Lộ trình và tiêu chí chia theo nhóm công việc. [DESIGN.md](../../../../../apps/cms/DESIGN.md) là nguồn chuẩn giao diện; [tracker](69-ui-ux-hardening.md) là nguồn tiến độ.

> **Plan còn hiệu lực, cập nhật trạng thái 26/11/2026:** `DESIGN.md` đã tồn tại và là design contract. Phần dựng mockup/contract bên dưới là lịch sử; công việc còn lại và trạng thái từng ticket ở [UI/UX hardening tracker](69-ui-ux-hardening.md). Không tạo lại DESIGN hoặc xem mọi Phase đã hoàn thành.

#### Theo chủ đề

- [Mục tiêu, phạm vi và nguồn chuẩn](#mục-tiêu-phạm-vi-và-nguồn-chuẩn)
- [Công cụ và hướng thiết kế](#công-cụ-và-hướng-thiết-kế)
- [Quality gates, motion và nghiệm thu](#quality-gates-motion-và-nghiệm-thu)
- [Baseline, mockup và Design contract](#baseline-mockup-và-design-contract)
- [App shell và pattern dùng chung](#app-shell-và-pattern-dùng-chung)
- [Archetype nghiệp vụ và Dashboard](#archetype-nghiệp-vụ-và-dashboard)
- [Automation và motion](#automation-và-motion)

Mỗi chủ đề có một nơi giữ nội dung chuẩn. Khi sửa policy, cập nhật file chủ đề và source/config thực thi trong cùng thay đổi.

#### Mục tiêu, phạm vi và nguồn chuẩn

> Kế hoạch UI còn hiệu lực; DESIGN đã có, tracker giữ tiến độ. Không coi các Phase dưới đây là báo cáo hoàn thành.

##### Mục tiêu

Nâng chất lượng giao diện Fashion Store CMS theo hướng **Fashion editorial + operational clarity**: có bản sắc thời trang và nhịp điệu thị giác có chủ đích, nhưng vẫn ưu tiên khả năng đọc, quét dữ liệu và thao tác nhanh của một CMS nghiệp vụ.

Plan này không thay thế inventory page/component hiện tại. Nó xác định cách xây dựng design contract, đo baseline, cải thiện các pattern giao diện và thiết lập quality gate để chất lượng không suy giảm khi thêm feature.

###### Kết quả mong muốn

- Duy trì `DESIGN.md` là **Design contract** hiện có của project.
- App shell, page anatomy, form, table và detail view nhất quán trên desktop, tablet và mobile.
- Light/dark mode, keyboard/focus, reduced motion và các trạng thái loading/empty/error/offline có tiêu chuẩn nghiệm thu rõ ràng.
- Có visual regression, accessibility checks và performance budget dựa trên baseline thực tế.
- External design skill chỉ là công cụ khám phá hoặc audit; không trở thành nguồn luật ngang hàng với design contract của project.

##### Phạm vi

###### Trong phạm vi

- CMS nghiệp vụ hiện tại: authentication, dashboard, catalog, order, customer, inventory, Voucher, Tài khoản nội bộ/Vai trò và settings.
- Design direction, token, responsive behavior, component state và interaction pattern.
- Tính nhất quán của Nuxt UI primitives và shared/feature components.
- Accessibility, visual testing và performance của UI.
- Microinteraction phục vụ phản hồi trạng thái hoặc làm rõ quan hệ không gian.

###### Ngoài phạm vi

- Storefront, landing page và brand campaign.
- 3D scroll experience, WebGL/WebGPU decoration hoặc video scroll-scrubbing trong CMS core.
- Sao chép theme, brand asset hoặc hình ảnh từ các repo tham khảo.
- Thay đổi business flow, API contract hoặc kiến trúc feature không cần thiết cho UI hardening.
- Cài ngay cả 12 repo, viết ngay `DESIGN.md` hoặc sửa UI trong phase planning này.

##### Khoảng trống ghi nhận khi lập kế hoạch

Stack và shared pattern hiện có: xem [FE_architecture.md](../../../../../apps/cms/docs/canonical/architecture/README.md) và [CONVENTIONS.md](../../../../../apps/cms/docs/canonical/conventions/README.md).

Các khoảng trống dưới đây là đầu vào của plan; kiểm source và tracker trước khi kết luận chúng còn tồn tại:

1. Palette brand trong `src/assets/styles/main.css` vẫn được ghi là tạm thời; token hiện chưa bao phủ đầy đủ spacing, elevation, density, motion, icon và image treatment.
2. `DesignSystemView` chưa đại diện đầy đủ cho forms, tables, charts, interaction states, responsive behavior và accessibility.
3. Một số form/detail/table vẫn dùng markup hoặc style cục bộ, làm giảm tính nhất quán với Nuxt UI và shared components.
4. Mobile navigation chưa hoàn chỉnh; header, page actions và các layout mật độ cao chưa có responsive contract rõ ràng.
5. Dashboard thiếu phân cấp thị giác giữa KPI chính, chart, recent activity và operational alerts.
6. Playwright mới thiên về smoke test; chưa có screenshot baseline, multi-viewport visual regression hoặc accessibility automation.
7. Bundle hiện đã đáng kể, nên animation hoặc visual dependency mới phải chứng minh giá trị và không gây regression.

##### Quan hệ với tài liệu hiện tại

###### `DESIGN.md` — nguồn chuẩn đã có

`DESIGN.md` là design contract, chịu trách nhiệm cho:

- design principles và visual direction;
- color, typography, spacing, radius, elevation và density tokens;
- responsive breakpoints và page anatomy;
- component/state/interaction rules;
- motion và reduced-motion policy;
- accessibility và content guidance;
- data visualization và image treatment.

Schema hoặc CLI của Google DESIGN.md có thể được dùng làm nền tảng, nhưng không được trở thành runtime dependency. Do format còn alpha, phải pin version và review migration trước khi nâng cấp.

**Ranh giới với `docs/canonical/conventions/README.md` §L:** hiện §L ghi nguồn chuẩn token là `main.css` `@theme` + Nuxt UI color map trong `src/app/config/Ui.config.ts`. §L đã thu gọn thành pointer sang `DESIGN.md`; `main.css` và `Ui.config.ts` là _implementation_ của token, không phải nguồn luật thứ hai. Thay đổi token đi theo thứ tự `DESIGN.md` → `main.css`/`Ui.config.ts`, trong cùng một PR.

###### `fashion-store-cms-pages-components.md` — inventory cần reconciliation

[Danh mục prototype lịch sử](../../../../../apps/cms/docs/supporting/archive/cms-initial-build/catalog/README.md) giữ tiêu chí ban đầu để reconciliation. Route hiện hành theo navigation-flow và route source; không coi danh mục prototype là inventory mới nhất hoặc design contract.

Khi triển khai plan cần:

- đối chiếu lại từng mục với code và đánh dấu `implemented`, `partial`, `missing` hoặc `backlog`;
- sửa các tuyên bố lỗi thời về layout/shared components và feature views;
- liên kết sang `DESIGN.md` thay vì lặp lại visual rules;
- bổ sung cho từng pattern quan trọng: responsive behavior, keyboard/focus, loading/empty/error/offline, worst-case content và visual acceptance;
- giữ terminology nhất quán với `GLOSSARY.md`.

Không tạo ADR chỉ để ghi lại lựa chọn thẩm mỹ có thể đảo ngược. Chỉ cân nhắc ADR nếu sau này project chọn một toolchain/design format có lock-in đáng kể hoặc áp dụng boundary khó thay đổi.

Tra cứu: [Mục lục chủ đề](#thiết-kế-đích-của-uiux-hardening-guidemd) · [Toàn bộ tài liệu](../../../../../apps/cms/README.md).

#### Công cụ và hướng thiết kế

> Kế hoạch UI còn hiệu lực; DESIGN đã có, tracker giữ tiến độ. Không coi các Phase dưới đây là báo cáo hoàn thành.

##### Công cụ và skill cho CMS

Tiêu chí chọn: giúp màn hình nghiệp vụ dễ đọc, dễ quét, thao tác nhanh. Công cụ thiên về landing page/marketing chỉ dùng ở phạm vi hẹp hoặc loại bỏ. Chỉ nạp skill cần cho bước đang làm.

| Bước                                 | Skill                                                                        | Nguồn                               |
| ------------------------------------ | ---------------------------------------------------------------------------- | ----------------------------------- |
| Phase 0 — reconcile, baseline        | `ux-heuristics`, `break-ui`                                                  | Emil Kowalski, bổ sung              |
| Phase 0.5 — HTML mockup              | `ui-ux-pro-max`, `design-taste-frontend`, `refactoring-ui`, `web-typography` | UI/UX Pro Max, Taste Skill, bổ sung |
| Phase 1 — viết `DESIGN.md`           | `design-md`, `write-design-md`                                               | Google DESIGN.md                    |
| Phase 1 — audit sau khi có contract  | `hallmark`, `break-ui`, `anti-ui-slop` / `unslop-ui` (report-only)           | Hallmark, Emil, thay cho Impeccable |
| Phase 2–4 — shell, shared, archetype | `refactoring-ui`, `ux-heuristics`, `emil-design-eng`, `break-ui`             | Emil Kowalski, bổ sung              |
| Phase 5 — dashboard, chart           | `refactoring-ui`, `web-typography`                                           | bổ sung                             |
| Phase 6 — quality gates              | `hallmark`, `anti-ui-slop` / `unslop-ui`, `animation-performance`            | Hallmark, Emil                      |
| Phase 7 — motion                     | `emil-design-eng`, `improve-animations`, `animation-performance`             | Emil Kowalski                       |

Lưu ý khi dùng:

- **Google DESIGN.md**: format còn alpha — pin version, không thành runtime dependency.
- **UI/UX Pro Max, Taste Skill**: chỉ cho discovery/critique; kết quả được chọn phải chuyển vào `DESIGN.md` mới có hiệu lực. Taste Skill thiên marketing nên chỉ dùng cho mockup, login, empty state.
- **Hallmark**: không lấy theme catalog làm design system.
- **Awesome DESIGN.md, Open Design**: chỉ tham khảo cấu trúc / sandbox prototype, không sao chép theme.
- **GSAP Skills**: chỉ khi CSS/Vue transition không đủ (xem Phase 7).
- **Không dùng trong CMS**: React Bits, Canvas UI (React/WebGL, license Commons Clause), Scroll World (3D landing) — xem §2 Ngoài phạm vi.

###### Công cụ thiết kế

Không dùng Figma (tài khoản free, Figma AI/MCP có giới hạn). Hướng thiết kế được chốt bằng **mockup HTML** do agent tạo; nếu cần đưa vào Figma, import mockup qua plugin html.to.design. Penpot là phương án vẽ tay miễn phí nếu cần.

###### Thứ tự quyền lực

```text
DESIGN.md của project
  → Nuxt UI theme và project tokens
    → page/component inventory
      → implementation
        → external audit tools
```

External skill không được tự đổi palette, typography, density hoặc component contract nếu chưa cập nhật design contract và được review.

##### Visual direction ban đầu

Các quyết định dưới đây là input cho phase viết `DESIGN.md`, chưa phải token specification hoàn chỉnh:

- Dùng hướng **Fashion editorial + operational clarity**, trong đó **operational clarity luôn thắng** khi xung đột: màn hình list, form, detail ưu tiên mật độ thông tin, khả năng quét và tốc độ thao tác; chất editorial chỉ thể hiện qua typography, khoảng trắng và accent ở login, empty state, page header và dashboard.
- Giữ palette rose hiện tại làm brand direction tạm thời, dùng có kiểm soát trên accent và primary action; neutral/slate đảm nhiệm phần lớn surface và data-dense UI.
- Giữ font hiện tại làm baseline để đánh giá trước khi cân nhắc thay đổi.
- Dùng density `comfortable` mặc định; table/list nghiệp vụ có thể hỗ trợ `compact`.
- Mobile không thu nhỏ nguyên desktop UI: sidebar chuyển thành drawer, action được ưu tiên lại và content được reflow theo task.
- Motion chỉ dùng cho feedback, state transition và spatial relationship; không dùng để trang trí hoặc làm chậm bulk workflow.
- Mọi motion phải hỗ trợ `prefers-reduced-motion`.

Tra cứu: [Mục lục chủ đề](#thiết-kế-đích-của-uiux-hardening-guidemd) · [Toàn bộ tài liệu](../../../../../apps/cms/README.md).

#### Quality gates, motion và nghiệm thu

> Kế hoạch UI còn hiệu lực; DESIGN đã có, tracker giữ tiến độ. Không coi các Phase dưới đây là báo cáo hoàn thành.

##### Quality checklist bắt buộc

###### Responsive

- Không có hành động thiết yếu chỉ xuất hiện khi hover.
- Table có chiến lược overflow/column priority rõ ràng.
- Dialog, drawer và sticky actions không vượt viewport.
- Mobile layout ưu tiên task, không chỉ thu nhỏ desktop.

###### Accessibility

- Keyboard order hợp lý và focus indicator rõ.
- Focus trap/restore hoạt động cho modal và drawer.
- Color contrast đạt yêu cầu và màu không phải tín hiệu duy nhất.
- Form error có label, message và summary phù hợp.
- Drag-and-drop có alternative không phụ thuộc pointer.
- Motion tôn trọng `prefers-reduced-motion`.

###### Data và content

- Kiểm tra chuỗi tiếng Việt/Anh dài, giá trị tiền lớn, nhiều tag và missing image.
- Loading, empty, error, offline và partial-data states có thiết kế riêng.
- Numeric/currency/date alignment và formatting nhất quán.
- Destructive và bulk actions có confirmation/undo policy rõ.

###### Performance

- Không thêm animation/WebGL dependency nếu chưa có đo lường.
- Theo dõi route chunk, initial load và main-thread cost trước/sau thay đổi.
- Không regression so với baseline đã duyệt; mục tiêu giảm bundle được đặt sau khi xác định nguồn chi phí.

##### Guardrail cho external tools

- Pin tag hoặc commit SHA; không chạy trực tiếp từ `main` trong workflow ổn định.
- Review `SKILL.md`, install script, binary, network access và file diff trước khi chạy.
- Ghi lại nguồn, version và license của technique/asset được sử dụng.
- Không cho external agent/tool tự ý thay design contract.
- Không cấp credential hoặc inherited environment nếu không thật sự cần.
- Không chạy audit tool ở chế độ vô hiệu hóa approvals/sandbox.
- Không biến output của audit tool thành CI blocking trước khi triage false positive.
- Asset hoặc source có license hạn chế phải legal review trước khi copy/distribute.

##### Rủi ro và cách giảm thiểu

| Rủi ro                                     | Hệ quả                               | Giảm thiểu                                                            |
| ------------------------------------------ | ------------------------------------ | --------------------------------------------------------------------- |
| Nhiều skill đưa ra style mâu thuẫn         | UI thiếu nhất quán                   | `DESIGN.md` là nguồn chuẩn duy nhất; external tools chỉ audit/advice. |
| Redesign toàn bộ cùng lúc                  | Diff lớn, khó review, regression cao | Làm theo archetype và reference implementation.                       |
| Snapshot test nhiều noise                  | CI bị bỏ qua hoặc update mù quáng    | Fixture ổn định, reporting trước, blocking sau.                       |
| Fashion aesthetic làm giảm usability       | CMS đẹp nhưng thao tác chậm          | Operational clarity và task completion là acceptance gate.            |
| Animation làm tăng bundle/main-thread cost | UI chậm, khó bảo trì                 | CSS/Vue first; đo baseline; GSAP on demand.                           |
| Schema DESIGN.md alpha thay đổi            | Tooling churn                        | Pin version, giữ runtime độc lập, review migration.                   |
| Asset/reference không rõ license           | Rủi ro pháp lý                       | Không sao chép mặc định; provenance và license review bắt buộc.       |

##### Definition of Done

Effort UI/UX hardening được xem là hoàn tất khi:

- `DESIGN.md` được review và phản ánh trong Nuxt UI/Tailwind tokens.
- Page/component inventory khớp với code và liên kết đúng tới design contract.
- Các reference archetype cho list, form, detail, tree/matrix và dashboard đạt acceptance criteria.
- Mobile navigation và responsive page anatomy hoạt động trên route chính.
- Baseline representative screens có visual regression ổn định.
- Accessibility và performance gates đã qua giai đoạn reporting; các check đáng tin cậy được chuyển sang blocking.
- Không có external tool hoặc visual dependency nào trở thành nguồn luật không được kiểm soát.
- Motion production đáp ứng policy về mục đích, reduced motion và performance.

##### Tiếp tục triển khai

Đọc [tracker UI/UX hardening](69-ui-ux-hardening.md) và các issue của effort để chọn phần chưa làm. Mockup và [DESIGN.md](../../../../../apps/cms/DESIGN.md) đã có; không lặp lại chuỗi merge plan → dựng mockup → tạo contract ban đầu. Giữ từng reference archetype và quality gate theo tiêu chí bên trên; không coi kế hoạch là báo cáo đã chạy visual/accessibility/performance checks.

Tra cứu: [Mục lục chủ đề](#thiết-kế-đích-của-uiux-hardening-guidemd) · [Toàn bộ tài liệu](../../../../../apps/cms/README.md).

#### Baseline, mockup và Design contract

> Acceptance của kế hoạch UI; đọc tracker để biết phần đã làm. Mockup/Design contract đã có, không dựng lại chỉ vì mô tả Phase gốc.

##### Visual baseline

###### Màn hình đại diện

1. Login.
2. Dashboard.
3. Product list.
4. Product create/edit.
5. Category tree.
6. Order detail.
7. Design system.
8. App shell trên mobile.

###### Ma trận baseline

Không cần nhân mọi trường hợp thành toàn bộ tổ hợp. Chọn tổ hợp theo rủi ro, nhưng tối thiểu phải bao phủ:

- desktop, tablet và mobile;
- light và dark mode trên các màn hình đại diện phù hợp;
- default, loading, empty, error và populated state;
- keyboard focus và validation errors;
- text dài, nhiều column, nhiều action và dữ liệu biên;
- reduced motion.

Baseline phải được review và chấp thuận trước khi snapshot trở thành CI gate. Snapshot không được dùng để hợp thức hóa giao diện đang lỗi.

##### Kế hoạch triển khai

###### Phase 0 — Reconcile và đo baseline

**Mục tiêu:** xác định chính xác UI hiện có trước khi thay đổi.

**Công việc**

- Reconcile page/component inventory với source hiện tại.
- Chụp baseline cho bộ màn hình đại diện.
- Ghi nhận viewport, theme, data fixture và state của từng ảnh.
- Đo bundle/route chunks, render timing và các điểm layout shift hiện tại.
- Audit keyboard, focus, contrast, reduced motion và responsive overflow.
- Lập danh sách raw inputs/tables/local styles đang lệch shared pattern.

**Deliverable**

- Inventory đã cập nhật trạng thái.
- Baseline image set có fixture ổn định.
- Audit report phân loại theo severity và pattern, không chỉ theo page.
- Performance baseline theo route/chunk.

**Acceptance criteria**

- Mỗi màn hình đại diện có owner, fixture và viewport rõ ràng.
- Các vấn đề được nhóm thành design-system gap, shared-pattern gap hoặc feature-specific gap.
- Chưa có CI blocking từ snapshot/audit mới.

###### Phase 0.5 — HTML mockup và duyệt hướng thiết kế

**Mục tiêu:** chốt hướng thiết kế bằng mắt trước khi viết thành luật.

**Công việc**

- Tạo mockup HTML cho Dashboard, Product list và Order detail, có light và dark mode.
- Dùng palette rose và font hiện tại (provisional), density `comfortable`.
- Critique mockup bằng `design-taste-frontend` và `refactoring-ui` trước khi trình duyệt.

**Acceptance criteria**

- User duyệt mockup; chưa duyệt thì không sang Phase 1.
- Mockup không phải code production: nếu nằm trong `src/` thì chỉ được nạp qua route dev (`import.meta.env.DEV`), không có trong bundle production.

###### Phase 1 — Viết Design contract

**Mục tiêu:** biến visual direction thành nguồn chuẩn có thể kiểm tra.

**Công việc**

- Tạo `DESIGN.md` dựa trên Google DESIGN.md và nhu cầu thực tế của Vue/Nuxt UI project.
- Định nghĩa token cho color, typography, spacing, radius, elevation, density, motion, icon và image treatment.
- Định nghĩa semantic surfaces, borders, focus ring và status colors cho light/dark mode.
- Định nghĩa page anatomy, responsive layout, content hierarchy và action priority.
- Định nghĩa pattern cho forms, tables, filters, detail sections, feedback và charts.
- Ghi rõ provisional brand choices và điều kiện thay thế khi có brand guideline chính thức.
- Thu gọn `docs/canonical/conventions/README.md` §L thành pointer sang `DESIGN.md`.
- Sau khi có contract, audit mockup và màn hình hiện tại bằng `hallmark` và `break-ui` (report-only).

**Deliverable**

- `DESIGN.md` được review.
- Audit report đối chiếu với contract.
- Mapping giữa design tokens và Tailwind/Nuxt UI config.
- Danh sách gap giữa contract và implementation hiện tại.

**Acceptance criteria**

- Không có token quan trọng chỉ được định nghĩa bằng ví dụ hình ảnh.
- Light/dark và comfortable/compact đều có contract rõ ràng.
- Agent có thể trả lời “component này nên trông và hoạt động thế nào” từ design contract mà không cần chọn ngẫu nhiên từ external skill.

Tra cứu: [Mục lục chủ đề](#thiết-kế-đích-của-uiux-hardening-guidemd) · [Toàn bộ tài liệu](../../../../../apps/cms/README.md).

#### App shell và pattern dùng chung

> Acceptance của kế hoạch UI; đọc tracker để biết phần đã làm. Mockup/Design contract đã có, không dựng lại chỉ vì mô tả Phase gốc.

###### Phase 2 — App shell và responsive foundation

**Mục tiêu:** ổn định navigation, page frame và responsive behavior trước khi polish từng feature.

**Công việc**

- Thiết kế mobile navigation drawer và hành vi đóng/mở/focus trap.
- Rework header để breadcrumb, Store switcher, locale, theme và User menu reflow có thứ tự ưu tiên.
- Chuẩn hóa `PageContainer`, `PageHeader`, page actions và responsive spacing.
- Xử lý overflow, sticky region và safe-area trên mobile.
- Bổ sung app-shell states vào Design System view.

**Acceptance criteria**

- Toàn bộ route chính truy cập được bằng keyboard và mobile navigation.
- Không có horizontal page overflow ngoài vùng table được chỉ định.
- Focus được trả về trigger sau khi drawer/dialog đóng.
- Primary action vẫn rõ ràng ở viewport nhỏ.

###### Phase 3 — Shared component và state coverage

**Mục tiêu:** giảm style cục bộ và làm shared patterns phản ánh design contract.

**Công việc**

- Chuẩn hóa input/select/textarea/date/upload thông qua Nuxt UI hoặc wrapper thực sự cần dùng lại.
- Hoàn thiện form section, validation summary, help/error text và sticky actions.
- Chuẩn hóa table density, alignment, overflow, numeric formatting, row action và pagination.
- Hoàn thiện loading, skeleton, empty, error, offline và disabled states.
- Mở rộng Design System view thành catalog cho state và pattern, không chỉ là color/type demo.

**Acceptance criteria**

- Không tạo primitive thay thế Nuxt UI nếu không có gap được chứng minh.
- Form và table representative chạy được với keyboard, zoom và text dài.
- Shared component không chứa business status mapping hoặc feature knowledge.
- Mỗi shared pattern có demo cho light/dark và state quan trọng.

Tra cứu: [Mục lục chủ đề](#thiết-kế-đích-của-uiux-hardening-guidemd) · [Toàn bộ tài liệu](../../../../../apps/cms/README.md).

#### Archetype nghiệp vụ và Dashboard

> Acceptance của kế hoạch UI; đọc tracker để biết phần đã làm. Mockup/Design contract đã có, không dựng lại chỉ vì mô tả Phase gốc.

###### Phase 4 — Feature polish theo archetype

**Mục tiêu:** áp dụng pattern theo loại màn hình thay vì redesign rời rạc từng route.

###### 4.1 List/table archetype

- Product list làm reference implementation.
- Chuẩn hóa filter hierarchy, active filter visibility, bulk actions và compact density.
- Sau khi đạt chuẩn, rollout sang order, customer, inventory, Voucher, Tài khoản nội bộ và Vai trò lists.

###### 4.2 Form/editor archetype

- Product editor làm reference cho form dài, section navigation, validation summary và sticky actions.
- Category/Voucher/settings forms kế thừa contract, không tự tạo styling riêng.

###### 4.3 Detail archetype

- Order detail làm reference cho information hierarchy, monetary alignment, timeline, responsive table và action placement.
- Product/customer detail kế thừa pattern phù hợp.

###### 4.4 Tree/matrix archetype

- Category tree có keyboard/mobile alternative cho drag-and-drop.
- Permission matrix xử lý overflow, sticky headers/labels và focus navigation.

**Acceptance criteria**

- Mỗi archetype có một reference implementation được duyệt trước khi rollout.
- Feature-specific exception phải được ghi trong component inventory hoặc design contract nếu có tính tái sử dụng.
- Worst-case fixture không làm mất action, che data hoặc phá layout.

###### Phase 5 — Dashboard và data visualization

**Mục tiêu:** tạo hierarchy rõ ràng thay vì một grid card có visual weight ngang nhau.

**Công việc**

- Phân cấp KPI chính, trend, recent orders, top products và low-stock alerts.
- Chuẩn hóa chart palette, tooltip, legend, empty/loading/error và keyboard-accessible summary.
- Giảm decorative chrome; dùng typography, scale và spacing để tạo hierarchy.
- Kiểm tra chart trong dark mode, locale dài và dữ liệu biên.

**Acceptance criteria**

- Người dùng nhận biết được tình trạng cần hành động mà không phải quét mọi widget.
- Không dùng màu làm tín hiệu duy nhất.
- Chart có textual fallback hoặc summary đủ để hiểu insight chính.

Tra cứu: [Mục lục chủ đề](#thiết-kế-đích-của-uiux-hardening-guidemd) · [Toàn bộ tài liệu](../../../../../apps/cms/README.md).

#### Automation và motion

> Acceptance của kế hoạch UI; đọc tracker để biết phần đã làm. Mockup/Design contract đã có, không dựng lại chỉ vì mô tả Phase gốc.

###### Phase 6 — Automation và quality gates

**Mục tiêu:** biến chất lượng UI thành tiêu chí có thể lặp lại.

**Công việc**

- Thêm Playwright screenshot tests cho bộ baseline.
- Thêm accessibility checks cho landmark, name/role/value, contrast, focus và keyboard flow.
- Chạy responsive overflow, reduced motion và dark-mode checks.
- Pilot `hallmark`, `break-ui` và `anti-ui-slop` trên phạm vi nhỏ, đối chiếu false positive trước khi tự động hóa.
- Thiết lập performance budget từ baseline theo route/chunk và nguyên tắc không regression.

**Rollout gate**

1. **Reporting:** kết quả hiển thị trong CI nhưng chưa chặn merge; triage noise và ổn định fixture.
2. **Blocking:** chỉ các check ổn định, có owner và remediation rõ ràng mới được chặn CI.

**Acceptance criteria**

- Snapshot diff có quy trình review và update rõ ràng.
- Không dùng threshold rộng để che layout regression.
- Accessibility check tự động không thay thế keyboard/screen-reader review cho flow quan trọng.
- Performance budget không phải con số tùy ý: phải dựa trên baseline và theo dõi delta.

###### Phase 7 — Motion và prototype chọn lọc

**Mục tiêu:** chỉ thêm chuyển động sau khi foundation đã ổn định.

**Quy trình phê duyệt**

Mỗi motion proposal phải trả lời:

1. Nó giải thích state change hoặc spatial relationship nào?
2. CSS/Vue transition có đáp ứng được không?
3. Reduced-motion behavior là gì?
4. Chi phí bundle, main-thread và maintenance là bao nhiêu?
5. Nó có làm chậm bulk workflow hoặc che feedback quan trọng không?

GSAP chỉ được pilot khi câu trả lời cho câu 2 là “không” và giá trị interaction đã được chứng minh.

Tra cứu: [Mục lục chủ đề](#thiết-kế-đích-của-uiux-hardening-guidemd) · [Toàn bộ tài liệu](../../../../../apps/cms/README.md).

## Kết quả

Effort này chia thành các Ticket [70-product-list-reference](70-product-list-reference.md), [71-list-rollout](71-list-rollout.md), [72-order-detail-reference](72-order-detail-reference.md), [73-product-editor-reference](73-product-editor-reference.md), [74-tree-matrix](74-tree-matrix.md), [75-dashboard-reference](75-dashboard-reference.md), [76-quality-gates](76-quality-gates.md), [77-motion-policy](77-motion-policy.md), [78-command-palette](78-command-palette.md); nó xong khi các Ticket đó xong. Issue đã xong trước khi chuyển:

- Issue 01 Phase 0: reconcile inventory + baseline: `done`. [Issue đã xong](../../../../../apps/cms/docs/supporting/plan/tasks/done/01-ui-ux-hardening/issues/01-reconcile-inventory-baseline.md).
- Issue 02 Formatter tiền / số / ngày dùng chung: `done`. [Issue đã xong](../../../../../apps/cms/docs/supporting/plan/tasks/done/01-ui-ux-hardening/issues/02-shared-formatters.md).
- Issue 03 Phase 2: drawer mobile + header reflow: `done`. [Issue đã xong](../../../../../apps/cms/docs/supporting/plan/tasks/done/01-ui-ux-hardening/issues/03-mobile-nav-header.md).
- Issue 04 Phase 3: thay control native bằng Nuxt UI: `done`. [Issue đã xong](../../../../../apps/cms/docs/supporting/plan/tasks/done/01-ui-ux-hardening/issues/04-nuxt-ui-controls.md).
- Issue 05 Phase 3: pattern bảng nghiệp vụ dùng chung: `done`. [Issue đã xong](../../../../../apps/cms/docs/supporting/plan/tasks/done/01-ui-ux-hardening/issues/05-shared-table-pattern.md).
- Issue 06 Phase 3: state dùng chung + dọn token: `done`. [Issue đã xong](../../../../../apps/cms/docs/supporting/plan/tasks/done/01-ui-ux-hardening/issues/06-shared-states-tokens.md).
- Issue 16 Form: thay control native bằng Nuxt UI: `done`. [Issue đã xong](../../../../../apps/cms/docs/supporting/plan/tasks/done/01-ui-ux-hardening/issues/16-form-controls.md).

## Tài liệu kèm

### Audit Phase 1 — `break-ui` (chỉ báo cáo) (`audit-break-ui.md`)

Ngày 2026-11-09. Phạm vi: `layouts/`, Dashboard, Product list, Order detail (code trên `dev`).

**Ghi chú về phương pháp:**

- **Suy luận từ code, chưa xem trên màn hình.** Lý do: không được sửa file nên không dựng toggle dữ liệu, và backend chưa chạy.
- Fixture xấu nhất nên dùng lại fixture của prototype (`prototype/ui-direction`): tên/địa chỉ/email dài, 15.500.000 ₫, thiếu ảnh, tồn 0.
- Bỏ qua các lỗi đã có trong `audit-hallmark.md`.

#### Phần 1 — Chỗ vỡ

| #   | Mức     | Trường                             | Giá trị xấu nhất                                                               | Chuyện gì xảy ra                                                                                                                                    | Sửa                                                                                                                       |
| --- | ------- | ---------------------------------- | ------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| 1   | Broken  | `product.price`                    | `15500000`                                                                     | Cột giá không có hàm render: hiển thị `15500000`, không dấu phân cách, không ₫, căn trái                                                            | Thêm `cell` format tiền theo locale app + `text-right` (`ProductTable.vue:65`)                                            |
| 2   | Broken  | `product.name`                     | `Đầm midi lụa xếp ly cổ yếm phối nơ lưng — phiên bản giới hạn Thu Đông 2026`   | Ô `<td>` của UTable mặc định `whitespace-nowrap` nên bảng phình ngang. Ở 375px phải cuộn ngang mới tới menu `⋯`. Link là `<a href>` nên tải lại cả trang | `RouterLink` + `line-clamp-1 max-w-80` + `title` (`ProductTable.vue:63`)                                                  |
| 3   | Broken  | `customer.email`, `trackingNumber` | `minhkhai.phuong.nguyen@example-mail.com.vn`                                   | Trong `md:grid-cols-3`, chuỗi không có chỗ ngắt dòng nên tràn khỏi card (cột grid đang `min-width:auto`)                                            | `break-all`/`overflow-wrap:anywhere` cho email, mã (`OrderCustomerInfo.vue`, `OrderShippingInfo.vue`, `OrderPaymentInfo.vue`) |
| 4   | Broken  | `timeline.createdAt`               | `2026-11-09T08:42:00Z`                                                         | Hiển thị nguyên chuỗi ISO, không format, `<time>` thiếu `datetime`                                                                                   | Format bằng `Intl.DateTimeFormat` theo locale app (`OrderTimeline.vue:3`)                                                 |
| 5   | Ugly    | tiền / số                          | `1284560000` khi locale app là `en`                                            | `toLocaleString()` lấy locale của **trình duyệt**, không lấy locale của app. Không có ₫                                                               | Formatter dùng chung theo `useLocale()` (`StatCard.vue:6`, `OrderSummary.vue:13`, `ProductDetailView.vue:35`)             |
| 6   | Ugly    | giá trị list dashboard             | `12350000` trong Recent orders, `0` trong Low stock                            | `RecentOrders`/`TopProducts`/`LowStockList` hiển thị `{{ item.value }}` thô: không định dạng, không `tabular-nums`, tồn 0 hiện `0` thay vì "Hết"     | Formatter + nhãn trạng thái (`features/dashboard/components/*`)                                                           |
| 7   | Ugly    | `order.items` rỗng                 | `[]`                                                                           | Bảng chỉ còn header, không có empty state                                                                                                           | `EmptyState` khi rỗng (`OrderItems.vue`)                                                                                  |
| 8   | Ugly    | địa chỉ dài                        | `Tầng 12, Toà nhà Bitexco, 2 Hải Triều, Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh` | Xuống dòng được, nhưng 3 card trong `md:grid-cols-3` cao lệch nhau                                                                                  | Chấp nhận được. Archetype Detail mới đưa phần này sang sidebar                                                            |
| 9   | Fragile | `product.name`, `customer.name`    | —                                                                              | Không thấy giới hạn độ dài trong schema FE (chỉ có `pageSize`). Coi như không giới hạn                                                               | Lấy `maxLength` từ Swagger khi chạy `gen:api`, khớp ở form                                                                |
| 10  | Fragile | `meta.total`                       | `1`                                                                            | `vi` đúng ("1 kết quả"), nhưng chuỗi `en` ghép số + "results" cố định nên sẽ ra "1 results"                                                          | Dùng plural của i18n (`DataTablePagination.vue`)                                                                          |

#### Phần 2 — Cần bạn quyết

- **Tên sản phẩm trong bảng: cắt hay xuống dòng?** Mình đề xuất cắt còn 1 dòng, kèm `title`, và hiện đầy đủ ở trang Detail. Lý do: bảng compact cần giữ chiều cao dòng đều.
- **Email trong Detail: cắt ở giữa hay xuống dòng?** Mình đề xuất cho xuống dòng (`break-all`), vì người dùng cần đọc được đủ email.
- **Formatter tiền và ngày dùng chung đặt ở đâu?** Mình đề xuất `shared/lib/format/` và ghi luật vào `DESIGN.md`: "mọi tiền/ngày đi qua formatter dùng chung".

#### Phần 3 — Những gì đã ổn

- `id` trong URL đều qua `encodeURIComponent`.
- `pageSize` bị giới hạn tối đa 100 nên không có lỗi hiệu năng với 1.000 dòng.
- Badge trạng thái luôn có chữ.
- `DataTable` có error state và nút thử lại. Bảng sản phẩm có empty text.
- Sidebar dùng `min-w-0` cho cột nội dung nên trang không bị cuộn ngang, chỉ bảng cuộn.

**Không có toggle**, vì bạn yêu cầu chỉ báo cáo. Ở Phase 3–4 có thể thêm `?data=worst` dùng fixture của prototype.

### Audit Phase 1 — `hallmark` (chỉ báo cáo) (`audit-hallmark.md`)

Ngày 2026-11-09. Phạm vi gồm:

- `DESIGN.md`
- `layouts/`
- Dashboard, Product list, Order detail (code trên `dev`, chưa áp dụng phương án đã chọn)

Trọng tâm: độ tương phản, focus, mobile. Không sửa code. Không dùng theme catalog của Hallmark, vì `DESIGN.md` là nguồn chuẩn.

**Ghi chú về phương pháp:**

- Tỉ lệ tương phản là tính toán dựa trên màu mặc định của Nuxt UI (màu trạng thái ở light mode dùng bước 500). Chưa đo bằng công cụ. Phase 6 sẽ đo lại bằng axe.
- Các gate dành cho trang marketing (hero, stamp macrostructure, đa dạng hoá theme) không áp dụng cho CMS nên bỏ qua.

#### Critical

1. **Màu trạng thái dùng làm chữ không đạt AA.** Nằm ở `DESIGN.md` mục Tokens/Colors (dòng `success`/`warning`/`error`: "delta tăng/giảm") và ở các phương án đã chọn (`text-success`, `text-warning`, `text-error` cho delta, tồn kho, "Hết").
   - Trên nền trắng: amber-500 ≈ 2.1:1, emerald-500 ≈ 2.5:1, sky-500 ≈ 2.8:1, red-500 ≈ 3.8:1. Ngưỡng cần là 4.5:1.
   - **Sửa:** thêm luật vào `DESIGN.md`: "Màu trạng thái chỉ dùng làm nền/viền/badge `subtle`. Chữ trạng thái phải là badge, hoặc token chữ riêng ở bước ≥ 700 khi light mode (≥ 300 khi dark mode)." Hoặc đẩy `--ui-success|warning|error|info` lên bước 600/700 trong `main.css`, như cách đã làm với `primary`.
2. **Badge `solid` warning/info chữ trắng không đạt.** Nằm ở `DESIGN.md` mục Components/Badge ("đếm hàng đợi dùng `variant="solid"`") và ở hàng "Cần xử lý" của Dashboard A.
   - Chữ trắng trên amber-500 ≈ 2.1:1, trên sky-500 ≈ 2.8:1.
   - **Sửa:** badge đếm dùng `variant="soft"`/`subtle`, hoặc chỉ cho phép `solid` với `error`/`neutral`/`primary` (ở bước ≥ 600).
3. **Không có điều hướng trên mobile.** Nằm ở `layouts/components/AppSidebar.vue` (`hidden … lg:flex`). Dưới 1024px không còn cách nào mở menu.
   - `DESIGN.md` mục Layout đã ghi "dưới `lg` thì sidebar thành drawer", nhưng code chưa có.
   - **Sửa:** Phase 2, làm drawer kèm nút mở trong `AppHeader`, có focus trap và trả focus về nút mở khi đóng.

#### Major

4. **Header vỡ ở 375px.** Nằm ở `AppHeader.vue`: `px-6`, Store switcher, breadcrumb, 2 `<select>` và User menu nằm trên một hàng, không có `min-w-0`, không ẩn bớt hay xuống dòng.
   - **Sửa:** Phase 2. Thêm luật thứ tự ưu tiên vào `DESIGN.md`: trên mobile, locale và theme chuyển vào User menu.
5. **Control tự viết dùng `<select>` trần.** Gặp ở `LanguageSwitcher`, `ThemeSwitcher`, `ProductFilters`, `DataTablePagination`. Các control này không có focus ring của Nuxt UI và cũng không có style. Lệch với `DESIGN.md` ("ưu tiên Nuxt UI primitive", "giữ focus ring").
   - **Sửa:** Phase 3, thay bằng `USelect`/`UInput`.
6. **Bảng và tiền trong Order detail không theo contract.**
   - `OrderItems.vue` là `<table>` trần: không có `tabular-nums`, giá không căn phải, SKU không dùng mono.
   - `OrderSummary.vue` hiển thị tiền bằng `toLocaleString()` không có đơn vị ₫, cũng không có `tabular-nums`.
   - **Sửa:** Phase 4.3, lấy archetype Detail làm chuẩn.
7. **Thanh thao tác hàng loạt không giống contract.** `DataTableBulkActions.vue` là một khối `bg-muted` riêng nằm trên bảng. `DESIGN.md` lại quy định thanh này thay vào chỗ tiêu đề bảng.
   - **Sửa:** Phase 3, hoặc ghi rõ đây là ngoại lệ.
8. **`DESIGN.md` thiếu luật focus cụ thể.** Hiện chỉ có câu "giữ focus ring của Nuxt UI". Không quy định gì cho link ô tự viết (hàng đợi), tab tự viết hay checkbox trong bảng, và không nêu độ tương phản tối thiểu của ring.
   - **Sửa:** thêm "Element tự viết dùng `focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2`; ring ≥ 3:1 so với nền".
9. **Tab tự viết thiếu điều hướng bằng phím mũi tên.** `DESIGN.md` mô tả "tab bộ lọc đã lưu" nhưng không ghi ARIA. Prototype đang dùng `role="tab"` mà không có phím ←/→ và không có `tabindex` roving.
   - **Sửa:** ghi vào `DESIGN.md`: "dùng `UTabs`, hoặc nếu là link thì dùng `<nav>` + `aria-current`, không dùng `role=tab` tự viết".

#### Minor

10. **Mobile của bảng chỉ dựa vào cuộn ngang.** `DESIGN.md` chưa có thứ tự ưu tiên cột (ẩn cột nào ở `sm`). **Sửa:** thêm mục ưu tiên cột cho archetype List.
11. **Còn dùng `rounded-xl`.** Ở `FormSection.vue` và `DashboardView.vue`. Đã ghi nhận trong `DESIGN.md`, sẽ sửa ở Phase 3.
12. **Dashboard loading chỉ là chữ.** `DashboardView.vue` dùng `<p role="status">` thay vì `LoadingState`/skeleton. **Sửa:** Phase 5.
13. **`text-dimmed` cho số thứ tự trang trí** (`DESIGN.md` Typography) chỉ chấp nhận được khi có `aria-hidden`. Nên ghi rõ điều này.

#### Đếm

**3 critical · 6 major · 4 minor.**

Hai lỗi critical (1, 2) nằm **trong chính `DESIGN.md`**, nên cần sửa contract trước khi merge PR. Các lỗi còn lại thuộc về code hiện có và đã được phân vào Phase 2–5.

### Audit — `design-taste-frontend` (chỉ báo cáo) (`audit-taste.md`)

Ngày 2026-11-10. Yêu cầu gốc: "redesign everything". Quyết định: audit + plan trước, chưa sửa code.

#### Kết luận

Không cần đổi hướng thiết kế. `DESIGN.md` đã đủ; phần còn thiếu là **màn hình chưa theo archetype** và **form còn control native**. "Redesign" = chạy hết backlog Phase 4 (#07–#12) + một ticket mới (#16).

Skill `design-taste-frontend` nhắm landing page (hero ảnh, scroll moment, "một section mỗi màn hình"). Phần lớn luật của nó **trái** `DESIGN.md` (operational clarity thắng) nên bị loại. Chỉ giữ: kiểm tương phản, một hệ nút/card/radius, focus ring, không hành động chỉ hiện khi hover.

#### Đã sạch (grep `src/**/*.vue`, bỏ `prototype/` và `DesignSystemView`)

- Không class palette thô, không hex/rgb, không `rounded-xl`, không `space-y-5`, không shadow/gradient trang trí.
- Không `outline-none` trần, không `text-success|warning|info|error` cho chữ (chỉ 1 icon ở `LoginForm.vue:100`, chấp nhận được vì là icon).
- Mọi `transition` đều có `motion-reduce`. Không hành động chỉ hiện khi hover.
- `toLocaleString` chỉ còn trong `prototype/` (fixture), không ở code thật.

#### Lệch contract

| # | Mức | Chỗ | Lệch | Ticket |
|---|-----|-----|------|--------|
| 1 | Cao | `DashboardView.vue` | Lưới 4 cột card đồng đều. Thiếu câu tóm tắt, hàng đợi "Cần xử lý", KPI hero + chart 2 cột, đơn gần đây / sắp hết hàng. | #12 |
| 2 | Cao | `OrderDetailView.vue` | Badge và action nằm dưới header thay vì trong header; không có link quay lại, thanh tiến trình trạng thái, layout `lg:grid-cols-[1fr_22rem]` với sidebar dính. Ba `FormSection` xếp `md:grid-cols-3`. | #09 |
| 3 | Cao | 15 file form (`ProductForm`, `ProductSeoFields`, `ProductVariantTable`, `CategoryForm`, `CategorySelector`, `PromotionForm`, `RoleForm`, `PermissionMatrix`, `UserForm`, `UserRoleSelector`, `UserStoreSelector`, `StoreSettingsForm`, `LocalizationSettingsForm`, `StockAdjustDialog`, `ImageUploader`) | `<input>`/`<select>` trần, phần lớn không style, lỗi `role="alert"` không gắn field. #04 chỉ phủ filter + phân trang. | **#16 (mới)** |
| 4 | TB | `StatCard.vue:11` | `text-3xl font-bold`; contract: KPI hero `text-4xl font-bold`, KPI phụ `text-2xl font-semibold`. | #12 |
| 5 | TB | `DataTableToolbar.vue:52` | `font-display text-base` — display chỉ cho chữ ≥ 18px. | #08 |
| 6 | TB | `FormSection.vue:7` | `font-display text-lg`; contract: tiêu đề section/card `text-base font-semibold` (Inter). | #10 |
| 7 | TB | List views (Order, Customer, Inventory, Promotion, Role, User) | Chưa có tab bộ lọc đã lưu như Product list (chờ #07 duyệt). | #07 → #08 |
| 8 | Thấp | `ProductListView.vue` | 2 `UButton` ở header + bulk; OK (bulk là `outline`), ghi lại để #13 lint "1 primary mỗi màn". | #13 |

#### Thứ tự đề xuất

1. **#07** — user review Product list (đang `ready-for-human`, chặn #08).
2. **#16** form controls — không bị chặn, làm song song; mở khoá #10.
3. **#12** dashboard, **#09** order detail — mỗi cái một PR, ảnh 1280 + 375, light/dark.
4. **#08** rollout list, **#10** product editor, **#11** tree/matrix.
5. **#13** quality gates: thêm lint chặn `<input`/`<select` trần trong `features/**` và `font-display` với cỡ < `text-lg`.

Không đổi token, palette hay font (Open question 1 vẫn chờ brand guideline).

### Baseline giao diện CMS (Phase 0) (`baseline.md`)

Mốc cho performance budget và cho các issue hardening sau (01/03 trở đi). Đo ngày 02/12/2026 trên `dev`, `pnpm run analyze` (`vite build --mode analyze`, báo cáo chi tiết ở `dist/stats.html`), Node v24.22.2. Chưa thêm CI gate (issue 13).

#### Kích thước chunk theo route

Mỗi route tải chunk dùng chung (bảng dưới) cộng chunk view của nó. Route trong layout dashboard tải thêm `DashboardLayout`; route đăng nhập tải `AuthLayout`.

| Chunk dùng chung | KB | KB gzip |
|---|---|---|
| `index` | 581.88 | 192.94 |
| `DashboardLayout` | 164.16 | 35.82 |
| `AuthLayout` | 2.11 | 1.08 |

| Route | Chunk view | KB | KB gzip |
|---|---|---|---|
| `login` | `LoginView` | 3.81 | 1.75 |
| `forgot-password` | `ForgotPasswordView` | 1.70 | 0.87 |
| `reset-password` | `ResetPasswordView` | 2.65 | 1.10 |
| `` (dashboard) | `DashboardView` | 7.66 | 3.05 |
| `products` | `ProductListView` | 4.38 | 1.82 |
| `products/new` | `ProductCreateView` | 0.74 | 0.43 |
| `products/:id/edit` | `ProductEditView` | 60.99 | 14.92 |
| `categories` | `CategoryListView` | 3.28 | 1.52 |
| `categories/new` | `CategoryCreateView` | 0.91 | 0.50 |
| `categories/:id/edit` | `CategoryEditView` | 1.50 | 0.78 |
| `sizes` | `SizeListView` | 1.76 | 0.88 |
| `sizes/new`, `sizes/:id/edit` | `SizeEditView` | 4.28 | 1.84 |
| `colors` | `ColorListView` | 1.96 | 0.96 |
| `colors/new`, `colors/:id/edit` | `ColorEditView` | 4.58 | 1.96 |
| `vouchers` | `VoucherListView` | 3.00 | 1.34 |
| `vouchers/new` | `VoucherCreateView` | 0.66 | 0.41 |
| `vouchers/:id/edit` | `VoucherEditView` | 1.65 | 0.86 |
| `internal-accounts` | `InternalAccountListView` | 2.04 | 1.01 |
| `internal-accounts/new` | `InternalAccountCreateView` | 3.13 | 1.34 |
| `internal-accounts/:id/edit` | `InternalAccountEditView` | 5.47 | 2.24 |
| `roles` | `RoleListView` | 2.03 | 1.03 |
| `roles/new` | `RoleCreateView` | 0.94 | 0.51 |
| `roles/:id/edit` | `RoleEditView` | 1.43 | 0.73 |
| `orders` (ẩn) | `OrderListView` | 4.76 | 2.00 |
| `orders/:id` (ẩn) | `OrderDetailView` | 3.80 | 1.39 |
| `customers` (ẩn) | `CustomerListView` | 2.96 | 1.33 |
| `customers/:id` (ẩn) | `CustomerDetailView` | 4.21 | 1.75 |
| `inventory` (ẩn) | `InventoryListView` | 5.12 | 2.14 |
| `inventory/movements` (ẩn) | `InventoryMovementListView` | 2.31 | 1.06 |
| `settings/store` (ẩn) | `StoreSettingsView` | 4.39 | 1.73 |
| `403` | `ForbiddenView` | 0.29 | 0.24 |
| 404 | `NotFoundView` | 0.29 | 0.24 |

Điểm cần theo dõi: `index` (581,88 KB, 192,94 KB gzip) gánh Vue, Nuxt UI, vue-query và vue-i18n; `ProductEditView` (60,99 KB) lớn nhất trong các view vì gom thông tin, ảnh, Biến thể và Giá khuyến mãi.

#### Chỗ lệch DESIGN.md

Quét `src/**/*.vue` ngày 02/12/2026: control HTML tự viết, màu palette thô hoặc hex (`text-red-500`, `#fff`, `dark:bg-…`), `rounded-xl`, `space-y-5`, khối `<style>` và `style=` inline, số không `tabular-nums` hay không căn phải. Không tìm thấy màu palette thô, hex trong class, `dark:` thô, `rounded-xl` hay `space-y-5`.

| # | Chỗ lệch | File | Phân loại | Ghi chú |
|---|---|---|---|---|
| 1 | `<table>` tự viết thay cho bảng dùng chung | `orders/components/OrderItems.vue`, `products/components/ProductVariants.vue`, `products/components/ProductSalePrices.vue`, `roles/components/PermissionMatrix.vue` | shared-pattern gap | `DataTable` chỉ phục vụ list có phân trang; chưa có bảng gọn cho lưới con có sửa tại chỗ (Biến thể, Giá khuyến mãi, ma trận quyền). Issue 01/11 (size × color matrix) |
| 2 | Cột tiền và số không căn phải, không `tabular-nums` | `vouchers/components/VoucherTable.vue` (cột giảm giá, lượt dùng) | shared-pattern gap | `DataTable` chưa có meta cột số (căn phải + `tabular-nums`), nên từng bảng phải tự xử lý |
| 3 | Thụt lề cây bằng `style` inline | `categories/components/CategoryTree.vue` (`paddingLeft` theo độ sâu) | feature gap | Issue 01/11 (Category tree) |
| 4 | Animation cục bộ bằng `<style scoped>` | `auth/views/LoginView.vue` (keyframes `auth-enter`, có `prefers-reduced-motion`) | design-system gap | DESIGN.md chưa có token motion; nếu cần motion dùng chung thì đưa vào hệ thống |
| 5 | Màu swatch bằng `style` inline | `ProductImages.vue`, `ProductVariants.vue`, `ProductSalePrices.vue` (`backgroundColor` từ hex của Màu) | chấp nhận | Màu là dữ liệu (`color.hex`), không phải token giao diện |

### UI/UX hardening — skill được chọn (`design-skills.md`)

Chốt ngày 2026-11-09 (grilling session cho PR #41).

#### Dùng

| Repo gốc         | Skill                                                                        | Dùng khi                                      |
| ---------------- | ---------------------------------------------------------------------------- | --------------------------------------------- |
| Google DESIGN.md | `design-md`, `write-design-md`                                               | Viết / cập nhật `DESIGN.md`                   |
| UI/UX Pro Max    | `ui-ux-pro-max`                                                              | Discovery: palette, font pair, UX rule        |
| Hallmark         | `hallmark`                                                                   | Audit contrast, focus, mobile (report-only)   |
| Taste Skill      | `design-taste-frontend`                                                      | Critique thẩm mỹ login, empty state, mockup   |
| Emil Kowalski    | `emil-design-eng`, `break-ui`, `animation-performance`, `improve-animations` | Microinteraction, stress test, reduced motion |
| Impeccable       | thay bằng `anti-ui-slop` / `unslop-ui`                                       | Phát hiện UI rập khuôn                        |
| Bổ sung          | `refactoring-ui`, `web-typography`, `ux-heuristics`                          | Hierarchy, typography, heuristic review       |

#### Không dùng trong CMS

React Bits, Canvas UI (React / Commons Clause), Scroll World (3D landing), GSAP (chỉ khi CSS/Vue transition không đủ).

#### Quyết định liên quan

- Palette rose + font hiện tại giữ **tạm thời**, ghi rõ trong `DESIGN.md`.
- Không dùng Figma: mockup HTML trước (có thể import Figma qua html.to.design sau).
- Bỏ 2 thuật ngữ thiết kế khỏi `GLOSSARY.md`; README trỏ tới `DESIGN.md`.
- Thứ tự: mockup HTML (Dashboard, Product list, Order detail; light/dark) → user duyệt → `DESIGN.md` → audit `hallmark` + `break-ui`.
- PR #41 merge riêng; mockup + `DESIGN.md` ở PR mới tách từ `dev`.

### Inventory trang và component (đối chiếu catalog với code) (`inventory.md`)

Đối chiếu [catalog ban đầu](../../../../../apps/cms/docs/supporting/archive/cms-initial-build/catalog/README.md) (bản ghi lịch sử) với source tại `553bccd` (`dev`, 02/12/2026). Trạng thái: `implemented` có route/view và chạy trên API thật; `partial` có màn hình nhưng thiếu phần catalog mô tả hoặc chưa có API (module ẩn, xem [checklist operation](../../../../../apps/cms/docs/supporting/plan/tasks/done/06-cms-architecture-design/api-contract-checklist.md)); `missing` catalog có, code không có; `backlog` catalog ghi ngoài phạm vi hiện tại. Quy tắc hình ảnh không chép ở đây: xem [DESIGN.md](../../../../../apps/cms/DESIGN.md).

#### Trang (catalog chương 4)

| Catalog | Route hiện có | Trạng thái | Ghi chú |
|---|---|---|---|
| 4.1 auth | `login`, `forgot-password`, `reset-password` | implemented | |
| 4.2 dashboard | `` (`DashboardView`) | partial | Chỉ widget `products` có API; widget đơn, khách, tồn kho chờ contract (`blocked-no-contract`) |
| 4.3 products: list, create, edit | `products`, `products/new`, `products/:id/edit` | implemented | |
| 4.3 products: `ProductDetailView` | `products/:id` chuyển hướng sang edit | missing | Không có trang chi tiết riêng; editor thay thế |
| 4.4 categories | `categories`, `categories/new`, `categories/:id/edit` | implemented | |
| 4.5 orders | `orders`, `orders/:id` | partial | Màn hình có, ẩn, chưa có API (cms#07/03, be-demo#53) |
| 4.6 customers | `customers`, `customers/:id` | partial | Ẩn, chưa có API (Phase 4) |
| 4.7 inventory | `inventory`, `inventory/movements` (`InventoryMovementListView`, catalog gọi `StockMovementListView`) | partial | Ẩn, chưa có API (cms#07/04) |
| 4.8 promotions | `vouchers`, `vouchers/new`, `vouchers/:id/edit` | implemented | Đổi tên thành Voucher theo GLOSSARY |
| 4.9 users | `internal-accounts`, `/new`, `/:id/edit` | implemented | Đổi tên thành Tài khoản nội bộ |
| 4.9 roles | `roles`, `roles/new`, `roles/:id/edit` | implemented | |
| 4.10 media | `ProductImages`, `ImageUploader` trong editor sản phẩm | partial | Ảnh theo màu trong editor; thư viện media là backlog |
| 4.11 settings: store | `settings` → `settings/store` | partial | Ẩn, chưa có API |
| 4.11 settings: localization | không có | missing | |
| (ngoài catalog) sizes, colors | `sizes`, `colors` (+ `/new`, `/:id/edit`) | implemented | Thêm sau catalog |
| Chương 5 backlog: content, payment/shipping/email settings, `AppNotifications`, `ActivityTimeline`, page builder, media library, translation manager, import/export | không có | backlog | Giữ backlog |

#### Component (catalog chương 1 và 4)

| Component | Vị trí hiện có | Trạng thái |
|---|---|---|
| `AppBreadcrumb`, `LanguageSwitcher`, `ThemeSwitcher` | `src/layouts/components/` | implemented |
| `PageContainer`, `PageTabs` | `src/shared/components/page/` | implemented |
| `StatusBadge`, `LoadingState` | `src/shared/components/feedback/` | implemented |
| `FilterDateRange`, `ActiveFilterTags` | `src/shared/components/list/` | implemented |
| Bảng dùng chung | `src/shared/components/table/DataTable.vue` | implemented |
| `CategoryTree` | `src/features/categories/components/` | implemented |
| `CategorySelector` | không có component riêng; chọn danh mục bằng select option trong `ProductFilters`/`ProductInfoForm` | partial |
| `ProductTable`, `ProductFilters`, `ProductStatusBadge` | `src/features/products/components/` | implemented |
| `ProductForm` | `ProductInfoForm` (tên, mô tả, danh mục, slug) | partial (catalog chia section Basic/Pricing/SEO; Pricing ở Biến thể và Giá khuyến mãi) |
| `ProductVariantTable` | `ProductVariants` | implemented (đổi tên) |
| `ProductSeoFields` | không có (chỉ hiện slug) | missing |
| `OrderStatusBadge`, `OrderItems`, `OrderTimeline`, `OrderSummary` | `src/features/orders/components/` | partial (module ẩn) |

### Phase 0.5: kết luận duyệt hướng thiết kế (`mockup-decision.md`)

Chốt ngày 2026-11-09.

**Câu hỏi:** Các màn CMS đại diện nên có cấu trúc thế nào khi theo hướng "Fashion editorial + operational clarity"?

**Tư liệu gốc:** PR #42, merge vào `dev` dưới dạng route chỉ có khi DEV. Chạy `pnpm run dev` rồi mở `/prototype/dashboard`, `/prototype/products`, `/prototype/orders` với `?variant=A|B|C`.

| Màn          | Chọn                     | Giữ lại                                                                                         |
| ------------ | ------------------------ | ----------------------------------------------------------------------------------------------- |
| Dashboard    | A + câu tóm tắt của B    | Hàng "Cần xử lý" ở đầu, 1 KPI hero kèm chart, KPI phụ, bảng đơn gần đây, danh sách sắp hết hàng. Header có 1 câu tóm tắt kiểu tạp chí. |
| Product list | A + tab views của B      | Bảng dày có ảnh nhỏ, bộ lọc nằm trên một dòng kèm chip, thanh thao tác hàng loạt thay vào chỗ tiêu đề bảng khi chọn dòng. Có tab bộ lọc đã lưu kèm số lượng. |
| Order detail | A + stepper của B        | Hai cột: sản phẩm + tổng tiền / sidebar dính chứa khách, giao hàng, thanh toán, lịch sử. Phía trên có thanh tiến trình trạng thái và 1 nút hành động tiếp theo nổi bật. |

**Bị loại:**

- Editorial report (Dashboard B): khó quét.
- Ops console (Dashboard C): quá dày cho màn tổng quan.
- Faceted sidebar (Product list B): tốn chiều ngang.
- Gallery (Product list C): có thể làm chế độ xem phụ, không làm mặc định.
- Invoice (Order detail C): phù hợp làm bản in, không hợp làm màn thao tác.

**Hệ quả cho `DESIGN.md`:**

- Chất editorial chỉ nằm ở chữ trong header/tóm tắt và ở accent.
- Bảng nghiệp vụ mặc định dùng mật độ dày (row khoảng 36px).
- Chỉ một nút hành động chính cho mỗi màn.
- Có trạng thái hàng đợi (queue) làm pattern dùng chung.
