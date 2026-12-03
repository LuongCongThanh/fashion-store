# Pull Request

## 1. Type

- [x] chore

## 2. Summary

- **Thay đổi:** Chép lại các file dùng chung từ `shared/` của workspace (`scripts/sync.sh --pr`): hướng dẫn trong `docs/agents/` và Git tooling (hook, commitlint, policy, PR template, workflow).
- **Lý do:** Mọi repo dùng chung một Git flow (workspace ADR 0005); bản chép phải giống hệt `shared/`.
- **Kết quả:** `scripts/sync.sh --check` của workspace không còn báo lệch cho repo này sau khi merge.

## 5. Verification

- [x] Typecheck: hook pre-push khi push branch
- [x] Code review: diff chỉ gồm file chép từ `shared/` và dòng `.prettierignore` tương ứng; nội dung đã được review ở PR workspace

**CI Status:** Pending
