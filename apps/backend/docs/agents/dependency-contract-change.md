# Khi `API Contract` đỏ: PR nâng dependency làm đổi API Contract

Job CI `API Contract` (`.github/workflows/ci.yml` ở root) chạy trên mọi PR. Với PR nâng dependency (tác giả hoặc branch Dependabot, hoặc tiêu đề `chore(deps)`, `chore(deps-dev)`, `build(deps)`), nó sinh lại `docs/openapi/openapi.json` từ code của PR và so với bản trên nhánh đích. Khác nhau thì job đỏ, và step summary có tóm tắt `oasdiff` (breaking, rồi mọi thay đổi).

Lý do: Contract Version chỉ đổi khi có người quyết định (ADR 0002 của workspace). PR #174 nâng nhóm npm minor/patch đã làm Swagger sinh output khác, và CI phát hành `openapi-v0.8.0` dù không operation nào đổi.

## Cách xử lý

1. Đọc tóm tắt `oasdiff` trong step summary của job.
2. Chọn một trong hai:
   - **Giữ contract cũ (thường gặp):** tìm package làm đổi output (thường là `@nestjs/swagger`, `class-validator`, `class-transformer`), ghim phiên bản cũ của nó trong PR này (`pnpm add <package>@<bản cũ>`, hoặc bỏ nó khỏi nhóm Dependabot trong `.github/dependabot.yml`). Chạy `pnpm run openapi:write`; `git diff docs/openapi/openapi.json` phải rỗng.
   - **Nhận contract mới có chủ đích:** tách thay đổi contract sang một PR riêng, tiêu đề không có scope `deps` (ví dụ `chore(contract): accept the Swagger output of @nestjs/swagger 11.3`), body ghi diff `oasdiff` và lý do. Merge PR đó trước; PR nâng dependency khi rebase sẽ không còn diff.
3. Không sửa `openapi.json` bằng tay.

Chạy ở máy: `pnpm run openapi:write && scripts/check-dependency-contract.sh origin/dev` (cần `oasdiff` trong PATH).
