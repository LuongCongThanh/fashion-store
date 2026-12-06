---
status: in-progress
pr:
blocked-by: []
---

# `sync.sh` thêm skill dùng chung vào `.prettierignore` của mọi repo

Cross-repo blocked by: —

Work Item `P0-SKL-WS` trong [Phase 0](../../../../business-implementation/phases/phase-0.md). Nguồn: đợt rà soát tài liệu ngày 07/12/2026; mục `## Trạng thái triển khai` của ADR 0002 Storefront (`fe-ecommerce-nike-style/docs/canonical/adr/0002-external-skills-byte-identical-to-upstream.md`).

## Vấn đề

ADR 0002 của Storefront yêu cầu skill bên ngoài giữ đúng từng byte như nguồn, nên phải liệt kê thư mục của chúng trong `.prettierignore` ở cả ba vị trí `.agents/skills/`, `.claude/skills/`, `.github/skills/`. 10 skill trong `shared/skills.txt` do `scripts/sync.sh` cài là skill bên ngoài, nhưng script chỉ thêm các file chép từ `shared/` vào `.prettierignore`, không thêm thư mục skill. `format:check` hiện vẫn qua chỉ vì nội dung nguồn tình cờ đã đúng định dạng Prettier. Một bản cập nhật upstream không đúng định dạng sẽ bị Prettier sửa lúc commit, làm `computedHash` trong `skills-lock.json` không còn khớp.

ADR còn ghi mirror là symlink. `sync.sh` cố ý cài bằng `--copy` (comment ở dòng cài skill: repo commit thư mục thật, và symlink thay thư mục đã track làm hỏng backup `git stash` của lint-staged). Ticket này giữ `--copy`; ADR 0002 ghi chú sự thật đó tại câu liên quan (storefront#79).

## Cách làm

1. `scripts/sync.sh`: thêm hàm `ignore_shared_skills`, gọi sau `copy_shared_files`. Hàm thêm một dòng đánh dấu riêng, rồi `<vị trí>/<skill>/` cho từng skill trong `shared/skills.txt` và từng vị trí trong ba vị trí. Hàm idempotent: dòng đã có thì không thêm.
2. Chạy cả khi `SKIP_SKILLS=1`, vì thư mục skill đã có trong repo từ lần sync trước.
3. Sau khi merge, `bash scripts/sync.sh --pr` đưa thay đổi vào ba repo.

## Ngoài phạm vi

- Đổi cách cài skill sang symlink.
- Gỡ dòng ignore khi một skill bị bỏ khỏi `shared/skills.txt` (sync hiện cũng không gỡ skill).

## Tiêu chí hoàn tất

- [x] Chạy hàm hai lần trên một `.prettierignore` tạm: 30 dòng skill (10 skill × 3 vị trí), không dòng trùng.
- [x] `bash -n scripts/sync.sh` qua.
- [ ] Sync PR của ba repo có các dòng ignore và CI xanh.
