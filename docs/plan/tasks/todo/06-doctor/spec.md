---
status: ready-for-agent
pr:
blocked-by: []
---

# `scripts/doctor` kiểm môi trường máy dev

Cross-repo blocked by: —

Work Item `P0-FND-WS-DOCTOR` trong [Phase 0](../../../../business-implementation/phases/phase-0.md). Nguồn: retro [các phiên trước](../../../../research/retros/2026-11-09-to-2026-12-01-earlier-sessions.md) mục 2.

## Vấn đề

Các phiên trước mất nhiều lượt cho lỗi môi trường mà không lệnh nào chỉ ra sẵn: `mani` không có trong PATH, `mise ERROR No version is set for shim: mani`, profile PowerShell gọi `mise` trước khi có, checkout Windows có `core.symlinks=false` làm hook Backend fail, Node sai phiên bản giữa các repo.

## Cách làm

- `scripts/doctor.mjs` (chạy bằng `node`, không cần `mani`/`mise` để chạy được) in một bảng `OK` / `FAIL` / `WARN`, mỗi dòng `FAIL` kèm đúng lệnh sửa:
  - `mise`, `mani`, `mprocs`, `pnpm`, `gh` có trong PATH và đúng phiên bản ghim trong `mise.toml`.
  - Node của từng repo khớp `.nvmrc` của repo đó.
  - `gh auth status` đã đăng nhập.
  - Mỗi repo app đã clone, đang ở branch nào, có thay đổi chưa commit không.
  - Trên Windows: `core.symlinks` của từng repo và Developer Mode (registry `AppModelUnlock\AllowDevelopmentWithoutDevLicense`); thiếu thì báo hook nào sẽ fail.
  - PostgreSQL trả lời ở cổng cấu hình; Redis và Mailpit (docker compose) đang chạy hay không (`WARN`, không `FAIL`).
- `mani.yaml` không cần task (script chạy ở workspace). README mục "Cài đặt lần đầu": chạy `node scripts/doctor.mjs` sau khi cài.
- Script chỉ đọc, không sửa gì trên máy.

## Tiêu chí hoàn tất

- [ ] Trên máy Windows hiện tại, `node scripts/doctor.mjs` báo đúng `core.symlinks=false` và Developer Mode tắt, kèm lệnh sửa.
- [ ] Trên Linux (CI), script chạy được và bỏ qua các mục chỉ dành cho Windows.
- [ ] Test các hàm kiểm tra bằng `node --test` (giả lập output lệnh, không gọi lệnh thật).
