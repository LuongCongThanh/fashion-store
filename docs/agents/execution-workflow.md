# Quy trình làm việc trong repository

## Tiếp tục từ yêu cầu tự nhiên

“Tiếp tục” tiếp tục yêu cầu đang làm ở bước chưa xong đầu tiên; không lặp lại bước đã hoàn tất và không tự cấp quyền commit, push, rebase, merge hay tạo PR. Nếu mục tiêu chưa rõ hoặc có nhiều yêu cầu đang dở, hỏi một câu ngắn để xác định.

## Trước khi sửa

- Đọc yêu cầu, Ticket/tiêu chí nghiệm thu liên quan, `AGENTS.md` ở root và mọi app bị chạm, cùng ADR/conventions sở hữu chủ đề.
- Kiểm tra trạng thái git và diff hiện tại. Giữ nguyên thay đổi có sẵn, đặc biệt file chưa theo dõi; không đưa chúng vào phạm vi hoặc ghi đè.
- Với thay đổi lớn hoặc có lựa chọn ảnh hưởng kiến trúc/sản phẩm, làm rõ lựa chọn trước khi sửa.
- Xác định cách chứng minh hoàn tất trước khi triển khai.

## Thực hiện

- Thay đổi nhỏ nhất đáp ứng đầy đủ phạm vi; không gộp code chỉ vì cùng tên hoặc cùng loại thư mục.
- Giữ logic nghiệp vụ trong app sở hữu. Nếu đổi API Contract, cập nhật Backend và consumer trong cùng PR.
- Dùng package manager và script của workspace/app; dùng Nx từ root khi cần chọn target theo dependency graph.
- Bổ sung kiểm tra tập trung khi thay đổi hành vi hoặc tooling. Tài liệu thuần không cần test trừ khi có docs gate.
- Không commit, push, tạo PR, rebase hay merge trừ khi người dùng yêu cầu rõ thao tác đó.

## Xác minh và báo cáo

- Chạy kiểm tra hẹp nhất trước, sau đó gate phù hợp: root docs/scripts, Nx target, hoặc script của app bị ảnh hưởng.
- Kiểm tra lại diff để bắt file ngoài phạm vi, link hỏng và thay đổi/xóa ngoài dự kiến.
- Chỉ báo những lệnh đã chạy và kết quả thật; ghi rõ lệnh không chạy hoặc blocker.
- Với PR, tuân theo [Git flow](git-flow.md) và template ở `.github/pull_request_template.md`.

## Skills và agent config

Skills dùng chung có nguồn tại root `.agents/skills/` và bản mirror ở `.claude/skills/`, `.github/skills/`; kiểm tra bằng `node scripts/skills.mjs check` và đồng bộ bằng `node scripts/skills.mjs sync`. Skill chỉ thuộc một app giữ trong `apps/<app>/.agents/skills/`.

Cấu hình Claude, Codex và Copilot giữ định dạng native. Giữ nguyên quyền/hook riêng của từng app và không chia sẻ `settings.local.json`. Đặt quy tắc dùng chung trong root `AGENTS.md` và `docs/agents/`; chỉ sửa mirror khi quy định của công cụ yêu cầu.
