# Fashion Store

Hệ thống thương mại điện tử thời trang gồm ba ứng dụng có version riêng, dùng chung một API Contract. Mỗi thuật ngữ giữ một tên tiếng Anh; lời định nghĩa viết tiếng Việt.

## Applications

**Backend**:
Ứng dụng sở hữu mọi dữ liệu và luật nghiệp vụ, đưa chúng ra qua API Contract.
_Avoid_: be-demo, server, API (khi muốn nói ứng dụng)

**CMS**:
Ứng dụng back-office, nơi nhân viên quản lý sản phẩm, đơn hàng và nội dung.
_Avoid_: admin, dashboard, backoffice

**Storefront**:
Cửa hàng cho khách, nơi người mua xem và mua hàng.
_Avoid_: fe, frontend, web, client, nike-style

## Integration

**API Contract**:
Bản mô tả có version của mọi endpoint Backend cung cấp; CMS và Storefront code theo bản này.
_Avoid_: schema, swagger, spec

**Contract Version**:
Một bản chụp được phát hành và đánh số của API Contract, để CMS và Storefront pin vào.
_Avoid_: API version, openapi tag

**Breaking Change**:
Một thay đổi của API Contract có thể làm một bản build CMS hoặc Storefront đang có bị lỗi hoặc chạy sai.
_Avoid_: major change

**Sync PR**:
PR duy nhất đang mở ở mỗi ứng dụng, đưa các bản chép hướng dẫn chung và Git tooling của ứng dụng về khớp với workspace.
_Avoid_: shared-sync PR, sync branch

## Planning

**Ticket**:
Một đơn vị việc có số. Trạng thái đi `todo` → `ready-for-agent` → `in-progress` → `done`, hoặc dừng ở `wontfix`. Chỉ người mới được chuyển sang `ready-for-agent`, và Ticket chỉ `done` khi PR của nó đã merge. Mỗi Ticket là một file `NN-slug.md`, và file đó là nguồn gốc của trạng thái (ADR 0008).
_Avoid_: task, card, issue (khi muốn nói một Ticket)

**Initiative**:
Một khối việc lớn được chia thành nhiều Ticket hoặc issue, dẫn dắt bằng một map của toàn khối.
_Avoid_: wayfinding, plans, epic

## Documentation

**Canonical docs**:
Luật mà người và agent phải tuân theo khi viết code và xây tính năng trong một repo. Chỉ source và config đứng trên chúng.
_Avoid_: final docs, main docs, official docs

**Supporting docs**:
Kế hoạch, nghiên cứu, report và lịch sử, dùng để tham khảo cho công việc nhưng không bao giờ là căn cứ để viết code.
_Avoid_: extra docs, secondary docs, notes

## Release

**Phase**:
Một giai đoạn của kế hoạch đưa MVP lên production, kết thúc bằng một cổng hoàn tất cần bằng chứng ở mọi ứng dụng mà nó chạm tới.
_Avoid_: milestone, sprint, stage

**Work Item**:
Một dòng trong Work breakdown của một Phase: một module trong một repo, trỏ tới Ticket thực hiện nó, tới một journey full-stack, hoặc ghi `NEW` khi chưa có Ticket.
_Avoid_: task, subtask (khi muốn nói dòng này)

**Feature**:
Một năng lực nghiệp vụ mà một người dùng được từ đầu tới cuối, ví dụ "Staff xác nhận một đơn COD". Feature do Backend làm cùng mọi ứng dụng đưa nó tới người đó. Một Feature gom các Work Item của mọi repo làm ra nó.
_Avoid_: module (khi muốn nói năng lực), ticket, story

**Feature Done**:
Trạng thái của một Feature khi: API Backend của nó nằm trong một Contract Version đã phát hành; mọi ứng dụng đưa Feature ra đều gọi Backend thật qua type sinh từ contract (không mock); có test qua ở Backend, ở từng ứng dụng dùng nó, và ở journey full-stack nếu có. Một Ticket done ở một repo không bao giờ làm một Feature done.
_Avoid_: done (đứng riêng, khi nói về Feature), integrated, finished

**Foundation Work Item**:
Work Item không đổi hành vi nào người dùng thấy được: tái cấu trúc, refactor, tooling, hạ tầng test hoặc môi trường. Nó chỉ tồn tại để giúp các Feature được nêu tên đạt Feature Done, và phải nêu tên các Feature đó. Foundation Work Item không mở đường cho Feature nào thì nằm ngoài kế hoạch.
_Avoid_: tech task, chore (khi muốn nói Work Item), refactor ticket

**Carry-over Ticket**:
Ticket đã mở, hoặc khoản nợ đã ghi nhận, trước khi kế hoạch phát hành được chốt ngày 2026-11-30. Nó thuộc một Phase như mọi Work Item khác và phải xong trước khi bắt đầu kế hoạch mới.
_Avoid_: legacy task, old backlog

**Cross-repo blocker**:
Một Ticket, issue hoặc Contract Version ở repo khác (hoặc ở một feature CMS khác) phải xong trước khi một Ticket được bắt đầu. Ghi ở dòng `Cross-repo blocked by:` của Ticket, không bao giờ ghi trong `blocked-by` của nó.
_Avoid_: external dependency, upstream

**Audit report**:
File `status-YYYY-MM-DD.md` có ngày, do `scripts/audit.mjs` sinh từ Work breakdown và Ticket của ba repo. Không bao giờ sửa tay.
_Avoid_: status report, progress update

**Release Gate**:
Một điều kiện phải có người phụ trách và bằng chứng trước khi go-live production, dù là kỹ thuật, pháp lý, kế toán hay vận hành.
_Avoid_: blocker (khi muốn nói một gate), checklist item
