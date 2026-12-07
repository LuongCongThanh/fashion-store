# Retro: các phiên Copilot gần đây (2026-12-02 → 2026-12-03)

Mình đã rà 6 phiên local với 35 lượt prompt trong hai ngày 2–3/12/2026, tập trung vào Storefront và một phiên nghiên cứu CMS. Đây không phải toàn bộ lịch sử của project: lịch sử cloud không trả về kết quả. Skill `/mattpocock-skills:retro` không có trong danh sách skill khả dụng, nên retro này được tổng hợp trực tiếp từ lịch sử local.

## Điều đang hiệu quả

- Người dùng thường hỏi lý do và quyền sở hữu code trước khi quyết định di chuyển. Từ yêu cầu xem lại `integrations/backend`, mục tiêu được làm rõ: mỗi nghiệp vụ nên gom API, schema, model và endpoint về cùng module; transport vẫn dùng chung. Đây là hướng kiến trúc cụ thể hơn một yêu cầu “dọn cấu trúc”.
- Người dùng nêu rõ giới hạn kiểm thử—chỉ chạy test trong `src`—khi phát hiện test ngoài phạm vi bị chạy. Ràng buộc này giúp quy trình kiểm tra đúng với kỳ vọng.
- Lint boundaries có tác dụng: lần kiểm tra cuối xác nhận 818 internal edges, 0 known exceptions; typecheck và 624 tests cũng qua. Bản sửa cảnh báo boundaries đã merge qua [PR #208](https://github.com/LuongCongThanh/fe-ecommerce-nike-style/pull/208).

## Điều cần cải thiện

### 1. Xác minh semantics trước khi áp dụng migration theo cảnh báo

`partialMatch: false` trông như thay thế trực tiếp, nhưng thực tế làm mất phân loại `shop-chrome` và gây lỗi lint. Dùng `boundaries/files` mới giữ đúng mục đích. Lần sau nên kiểm tra behavior của plugin và chạy lint ngay sau thay đổi cấu hình.

### 2. Kiểm tra trạng thái branch và PR trước khi push

Commit đã được đẩy lên `chore/src-only-test-lint` sau khi PR #207 được merge; remote đã tạo lại branch đó. Người dùng phát hiện vấn đề, sau đó commit được chuyển sang branch mới từ `dev`; branch cũ được giữ theo lựa chọn của người dùng. Có thể tránh bằng cách kiểm tra PR theo branch trước khi push.

### 3. Làm rõ mục tiêu trước khi bắt đầu refactor

Các phiên kiến trúc có nhiều vòng “xem → giải thích → chỉnh mục tiêu”. Quá trình này giúp làm rõ ưu tiên thật, nhưng có thể giảm vòng lặp nếu prompt ban đầu nêu rõ mục tiêu tổ chức, phạm vi file, thứ cần move, thứ phải giữ shared, và yêu cầu chỉ phân tích hay triển khai.

### 4. Kiểm tra khả dụng của skill

Tên skill `/mattpocock-skills:...` không khả dụng trong phiên này. Nên xác minh skill đã được đăng ký trước khi dựa vào nó; nếu không, cần chuyển sang quy trình thủ công thay vì để tên skill trở thành điểm nghẽn.

## Hành động đề xuất

1. Trước khi refactor, lập bảng **owner / consumer / public entry** để phân biệt code nghiệp vụ với transport và tiện ích thực sự dùng chung.
2. Với migration lint/plugin, chạy kiểm tra classification và `pnpm run lint` ngay sau khi đổi config; không chỉ dựa vào câu hướng dẫn của warning.
3. Trước mỗi push, kiểm tra branch có PR/đã merge chưa và branch base có phải `origin/dev` mới nhất không; sau đó push và tạo PR.
4. Ghi rõ trong prompt: **phân tích hay triển khai**, phạm vi, test được phép chạy và kỳ vọng về Git.

## Cảnh báo chưa xử lý

`pnpm run lint:tooling` còn cảnh báo `commitlint.config.mjs`; test cũng in cảnh báo về `configLoader: 'native'` của Vite. Cả hai không làm các gate lần này thất bại, nhưng nên theo dõi riêng để giảm nhiễu.

## Tồn đọng hiện tại của toàn project

Snapshot lấy từ [báo cáo kế hoạch liên repo](../business-implementation/plan.md), được sinh ngày 2026-12-03 bằng `node scripts/audit.mjs`. Báo cáo lấy trạng thái từ Ticket của Backend, CMS, Storefront và Workspace; đây là backlog theo kế hoạch, không phải danh sách mọi TODO trong source.

### Tổng quan

| Phase | Xong | Đang làm | Bị chặn | Chưa có Ticket | Exit gate |
|---|---:|---:|---:|---:|---:|
| 0 — Foundation | 51/59 (86%) | 0 | 0 | 0 | 0/4 |
| 1 — Catalog | 0/12 | 1 | 2 | 0 | 0/6 |
| 2 — Catalog đến COD | 0/26 | 0 | 6 | 0 | 0/5 |
| 3 — Thanh toán và GHN | 0/13 | 1 | 3 | 6 | 0/7 |
| 4 — Hậu mãi và tuân thủ | 0/18 | 0 | 6 | 8 | 0/6 |
| 5 — Sẵn sàng production | 0/8 | 0 | 1 | 5 | 0/6 |

Toàn MVP: **51/136 việc xong (38%)**, 2 đang làm, 18 bị chặn, 19 chưa có Ticket. Theo repo: Backend 14/40 (35%), CMS 25/53 (47%), Storefront 7/26 (27%), Workspace 5/17 (29%). Contract hiện ở `openapi-v0.9.0`, CMS và Storefront đã pin phiên bản này.

### Việc cần quyết định hoặc xử lý trước

1. **Foundation và quyết định còn mở**
   - Backend [#57 — owner bảng `users`](../../../be-demo/docs/supporting/plan/tasks/todo/57-users-table-ownership/spec.md): còn `todo`.
   - CMS [#01/07 — duyệt Product list reference](../../../cms/docs/supporting/plan/tasks/todo/01-ui-ux-hardening/issues/07-product-list-reference.md): `ready-for-human`; Products pilot đã xong.
   - Workspace [#03 — tự mở PR sync và quản lý required checks](../plan/tasks/todo/03-shared-sync-automation/spec.md): `ready-for-agent`.
   - Storefront còn các Ticket Foundation #58, #60–#63: test timeout/abort, catalog listing dùng chung, mutation toast i18n, JSON-LD tìm kiếm và cô lập Git test. Xem [Storefront plan](../../../fe-ecommerce-nike-style/docs/supporting/plan/README.md).

2. **Đưa catalog từ bản dựng sang nghiệm thu API thật**
   - CMS #07/01 chưa triage; category handoff `category-e2e/06` vẫn mở.
   - Storefront #49 chưa nghiệm thu SSR catalog trên API thật.
   - J0 đang chạy một phần; còn thiếu nhãn hết hàng.
   - Backend còn các việc nền liên quan stock movements, khóa Variant theo thứ tự và ảnh sản phẩm. Chi tiết trạng thái trong [plan liên repo](../business-implementation/plan.md#phase-1).

3. **Hoàn thiện luồng thương mại xuyên repo**
   - Phase 2 còn 20 việc todo và 6 bị chặn: auth/session thật, cart/merge guest, quote/COD, tồn kho, lịch sử đơn và thao tác COD của Staff.
   - Các điểm chờ lớn gồm Backend stock movements (#51), Backend order access (#30), Storefront #50–#53 và các CMS API acceptance chưa triage hoặc đang chờ Backend.

4. **Thanh toán, vận chuyển, hậu mãi và go-live**
   - Backend #29 (online payments) đang làm, nhưng audit ghi nhận công việc Phase 3 bắt đầu khi còn 12 việc Backend ở Phase trước có thể làm. Đây là carry-over đã được cho phép vì bắt đầu trước quy tắc thứ tự mới; cần theo dõi để không mở thêm việc vượt Phase.
   - GHN, hủy đơn, hoàn trả, email và compliance còn các Ticket bị chặn theo dependency.
   - Phase 3–5 còn **19 hạng mục chưa có Ticket**, gồm payment/shipping UI, AWS staging/production, backup/restore, release tests, compliance UI, báo cáo, legal pages và load/correctness run. Cần tạo Ticket trước khi bắt đầu Phase tương ứng, không phải bắt đầu tất cả ngay.

### Sai lệch cần dọn trong kế hoạch

- Storefront [#66 — Endpoint list và request functions](../../../fe-ecommerce-nike-style/docs/supporting/plan/tasks/done/66-endpoint-list-route-request-functions/spec.md) đang ở trạng thái `review`, nhưng audit đánh dấu là **Ticket mở nằm ngoài Work breakdown/Phase**. Cần đưa vào Phase phù hợp hoặc quyết định khác theo quy trình tracker.
- Audit trực tiếp mới nhất báo **51/136** việc hoàn tất, trong khi file sinh đang có trong repo ghi **50/136**. Cần chạy lại generator và cập nhật snapshot; không sửa tay [plan.md](../business-implementation/plan.md).
- Phase 0 có 0/4 exit checks được đánh dấu. Đây là trạng thái checklist, không phải mâu thuẫn với tỷ lệ 86%: [Phase 0](../business-implementation/phases/phase-0.md) còn một checklist Backend chưa đạt về ghi ADR/enforce owner bảng `users`, và map quyết định vẫn còn mở.

### Các mục từ retro cũ đã đóng

Không đưa các mục sau vào backlog mở: `scripts/doctor` (Workspace #06), test tooling Windows (Backend #67 và Storefront #56), test timeout CMS (CMS #08/04), hướng dẫn kiểm UI local CMS (#08/05), kiểm tra docs local (Workspace #05), và tài liệu PR/Ticket dùng chung (Workspace #04). Thay đổi ESLint boundaries đã merge qua [PR #208](https://github.com/LuongCongThanh/fe-ecommerce-nike-style/pull/208) ngày 2026-12-03.

### Đề xuất mới chưa có Ticket

- Thêm bước kiểm tra branch/PR đã merge trước khi push; incident branch cũ trong retro gần đây đã được xử lý bằng branch mới và [PR #208](https://github.com/LuongCongThanh/fe-ecommerce-nike-style/pull/208), nhưng hiện đây mới là đề xuất quy trình, chưa có Ticket.
- Kiểm tra skill thực sự được đăng ký trước khi dùng slash command. Đây có thể là giới hạn của môi trường hiện tại, chưa có bằng chứng để xem là Ticket của ứng dụng.
- Theo dõi riêng cảnh báo lint tooling và Vite đã nêu ở trên; hiện chưa có Ticket và không chặn các gate vừa chạy.
