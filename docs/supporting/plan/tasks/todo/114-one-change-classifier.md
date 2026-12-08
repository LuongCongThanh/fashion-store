---
status: todo
pr:
blocked-by:
  - 113-ci-guard-after-92
---

# One classifier for changed files, shared by the hooks, the PR checks and CI

Tìm thấy khi đánh giá CI ngày 2026-12-08 ([workspace#113](../done/113-ci-guard-after-92.md)); người dùng chọn ghi thành Ticket riêng thay vì sửa trong #113.

Repo có hai bộ quy tắc xếp loại file thay đổi, và chúng không khớp nhau:

| Dùng ở                                                   | Hàm                                                                                      | Dùng để                                                                                   |
| -------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Hook `pre-push`, job `PR title and commits` của `pr.yml` | `changeGroupOf` trong `scripts/git-policy.mjs` (`docs`, `ci`, `test`, `tooling`, `code`) | Bỏ typecheck khi push chỉ đổi doc hoặc CI; PR `docs`/`test` chỉ được đổi file của nhóm đó |
| Job `Changes` của `ci.yml`                               | `isDocs`, `isCi` trong `scripts/ci-changes.mjs`                                          | Chọn job CI                                                                               |

Ví dụ lệch:

- `.claude/skills/<skill>/scripts/run.sh`: `git-policy.mjs` xếp `tooling` (nên PR `docs` đổi nó bị chặn), `ci-changes.mjs` xếp docs (CI không build hay test gì).
- `.github/actions/setup-workspace/action.yml` và `.nvmrc`: `ci-changes.mjs` chạy toàn bộ CI, `git-policy.mjs` xếp `ci` và `code`.
- `.github/dependabot.yml`: `git-policy.mjs` xếp `ci`, `ci-changes.mjs` xếp code (đưa qua `nx affected`). File `.md` trong `.github/` (như `pull_request_template.md`) thì khớp: cả hai xếp docs, vì `.md` được xét trước `.github/`.
- File không phải `.md` trong `.github/skills/`: `git-policy.mjs` xếp `ci`, `ci-changes.mjs` xếp docs (regex `SKILLS`).
- File `.mdx`: `git-policy.mjs` xếp `docs` (`\.mdx?$`), `ci-changes.mjs` xếp code (`isDocs` chỉ nhận `.md`).

## Yêu cầu

Phạm vi:

- Một module định nghĩa loại của từng file; `git-policy.mjs` và `ci-changes.mjs` cùng đọc nó. Chốt với người dùng loại của skill đã cài (`docs` hay `tooling`) trước khi làm.
- Test chung cho các ví dụ lệch ở trên.
- Sửa bảng nhóm thay đổi trong `docs/agents/git-flow.md` và `quality-gates.md` cho khớp.

Tiêu chí hoàn tất:

- [ ] Hai script không còn danh sách đường dẫn hay regex riêng cho cùng một loại file.
- [ ] `node --test scripts/*.test.mjs` qua.
