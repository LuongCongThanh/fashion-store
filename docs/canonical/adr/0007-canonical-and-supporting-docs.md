---
status: accepted
date: 2026-12-04
implementation: partial
supersedes: [0004]
superseded-by: []
---

# Tài liệu chính thống và tài liệu bổ trợ ở hai thư mục riêng

## Bối cảnh

ADR 0004 cho mọi repo cùng một bộ thư mục trong `docs/`, nhưng các thư mục luật (`adr/`, `conventions/`, `architecture/`, `testing/`) nằm ngang hàng với thư mục việc và lịch sử (`plan/`, `research/`, `archive/`). Người và agent mở `docs/` không biết ngay file nào phải tuân theo, file nào chỉ là thiết kế một tính năng, nghiên cứu hay snapshot cũ; agent từng lấy ví dụ trong task đã đóng hoặc archive làm luật.

## Quyết định

Chúng tôi chia `docs/` của mỗi repo thành `canonical/` (tài liệu chính thống: luật phải tuân theo khi viết code và xây tính năng) và `supporting/` (tài liệu bổ trợ: plan, research, archive, hướng dẫn thao tác; chỉ để tham khảo). `agents/` đứng ngoài hai nhóm vì là file sync từ workspace và chứa cả luật lẫn hướng dẫn thao tác. Khi tài liệu nói khác nhau: source/config đúng về hành vi hiện tại, ADR đúng về quyết định, guide phải theo hai thứ đó, và tài liệu bổ trợ không bao giờ là căn cứ. Lời văn tài liệu viết tiếng Việt; tên file, code, commit và thuật ngữ trong `GLOSSARY.md` giữ tiếng Anh.

## Các phương án đã cân nhắc

- **Giữ cây ADR 0004, chỉ dán nhãn bằng bảng trong `docs/README.md` và dòng nhãn ở mỗi mục lục**: không gãy link, nhưng vẫn phải đọc nhãn mới biết nhóm; người dùng chọn tách thật để dễ tập trung.
- **Hai thư mục `canonical/` và `supporting/` (chọn)**: đường dẫn tự nói file thuộc nhóm nào, agent chỉ cần đọc một thư mục.
- **Chuyển mọi tài liệu sang tiếng Anh cho agent**: tiết kiệm context, nhưng phải dịch khoảng 820 file và team Việt duyệt luật chậm hơn; Claude đọc tiếng Việt gần như tốt bằng tiếng Anh.

## Hệ quả

- Thay phần cây thư mục của ADR 0004; phần còn lại (tạo thư mục khi cần, bộ file Ticket, mục "Khác biệt của repo này") giữ nguyên.
- Mỗi repo dời trong một PR riêng bằng `git mv`, sửa mọi link trong cùng PR, không để file chuyển hướng. Thứ tự: CMS, Backend, Storefront, rồi `docs/` của workspace. Link trong issue/PR cũ trên GitHub sẽ gãy.
- Trong lúc chuyển, `scripts/audit.mjs` đọc Ticket ở cả `docs/supporting/plan/` lẫn `docs/plan/`; bỏ đường dẫn cũ khi repo cuối đã dời.
- Khi một Ticket xong, quy tắc còn dùng lâu dài phải chuyển vào `canonical/`; Ticket chỉ còn là lịch sử.
- `CLAUDE.md` của mỗi repo có một khối ngắn trỏ tới `docs/canonical/` và thứ tự ưu tiên.

## Trạng thái triển khai

- CMS, Backend và Storefront đã dời sang `canonical/` và `supporting/`.
- `docs/` của workspace chưa dời: [workspace#08](../../supporting/plan/tasks/todo/08-docs-canonical-supporting-move/spec.md). Nhánh đọc đường dẫn cũ trong `scripts/audit.mjs` bỏ khi Ticket đó xong.
