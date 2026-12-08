# Nghiên cứu Agent Skills cho Fashion Store

Ngày nghiên cứu: 2026-12-07  
Phạm vi: Backend, Storefront, CMS và kỹ năng dùng chung cho tài liệu, phân tích,
thiết kế và kiểm thử.

## Kết luận nhanh

**Ưu tiên cho dự án:** giữ bộ NestJS, Prisma, Vue, React và Playwright đã
ghim. Ứng viên mới nên xem trước là **`nuxt-ui` từ kho chính thức Nuxt UI**
cho CMS và **`web-design-guidelines`** cho các đợt review giao diện
Storefront/CMS. Với tài liệu và phân tích liên repo, bảng dưới nêu rõ
ứng viên nào phù hợp dù số lượt cài thấp hơn.

**Chưa nên cài thêm hàng loạt Skill.** Ba ứng dụng đã có nhiều Skill phù hợp
được ghim trong `skills-lock.json`; các kết quả nổi bật trên SkillsMP phần lớn
trùng hoặc gần trùng với chúng. Những lựa chọn bổ sung đáng cân nhắc nhất:

1. **`engineer-system-change`** — tham khảo khi đánh giá thay đổi ảnh hưởng nhiều
   repo hoặc API Contract; chỉ dùng bổ trợ cho quy trình Ticket/Feature hiện có.
2. **`nextjs-turbopack`** — chỉ hữu ích khi điều tra tốc độ phát triển Storefront
   hoặc quy ước Next.js 16; không phải lý do để đổi cấu hình build hiện tại.
3. **`playwright-component-testing`** — chỉ cân nhắc nếu có nhu cầu kiểm thử
   component CMS trên trình duyệt mà Vitest hiện chưa đáp ứng.
4. **`code-documentation`** — có ý tưởng hữu ích, nhưng phải điều chỉnh theo
   chuẩn tài liệu và lệnh kiểm tra của workspace; không nên dùng nguyên xi.

Đây là **danh sách tuyển chọn**, không phải toàn bộ SkillsMP: danh mục quá lớn,
và tìm kiếm từ khóa có thể bỏ sót Skill được mô tả bằng từ ngữ khác.

## Căn cứ về dự án

| Ứng dụng   | Stack đã xác nhận                                                                      | Tác động đến lựa chọn                                                                                                  |
| ---------- | -------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Backend    | NestJS 12, Prisma 7, PostgreSQL, npm                                                   | Ưu tiên Skill tương thích Prisma 7 và PostgreSQL; tránh lệnh migration chung chung nếu chưa đối chiếu quy ước Backend. |
| Storefront | Next.js 16, React 19, pnpm; `dev` dùng `next dev`, `build` dùng `next build --webpack` | Hướng dẫn Next.js phải khớp phiên bản 16; không mặc định thay Webpack của build.                                       |
| CMS        | Vue 3.5, Vite, Nuxt UI, npm; có Vitest và Playwright                                   | Đây là Vue/Vite, không phải ứng dụng Nuxt chỉ vì dùng Nuxt UI.                                                         |

Nguồn dự án: [Backend package.json](../../../apps/backend/package.json),
[CMS package.json](../../../apps/cms/package.json),
[Storefront package.json](../../../apps/storefront/package.json),
[GLOSSARY.md](../../../GLOSSARY.md) và
[chiến lược kiểm thử workspace](../../canonical/testing/README.md).

## Bảng đối chiếu lượt cài và độ phù hợp

Số sao lấy từ SkillsMP, riêng kho Kadajett lấy từ [GitHub API](https://api.github.com/repos/Kadajett/agent-nestjs-skills).
Lượt cài là số Skills.sh ghi nhận cho đúng cặp **nguồn + tên Skill** vào
2026-12-07. Các đường dẫn trong cột lượt cài trỏ đến nguồn thống kê.
Số sao đo độ phổ biến của kho, còn lượt cài phụ thuộc phạm vi đo của
Skills.sh. Dấu **—** nghĩa là chưa xác minh được số liệu cho đúng bản nguồn.
Không gộp lượt cài của các bản trùng tên hoặc các kho sao chép.

| Phạm vi                | Skill và nguồn                                                                                                                                     | Sao kho |                                                                                            Lượt cài | Dùng cho Fashion Store                                                                                                 | Ưu tiên                                                          |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | ------: | --------------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| Backend                | [nestjs-best-practices · Kadajett](https://github.com/Kadajett/agent-nestjs-skills)                                                                |     305 |                      [33.039](https://skills.sh/kadajett/agent-nestjs-skills/nestjs-best-practices) | Module, DTO, guard và service. Đối chiếu ví dụ với NestJS 12.                                                          | Giữ bản đã ghim. Sao kho thấp hơn ECC nhưng khớp nguồn hiện có.  |
| Backend                | [prisma-upgrade-v7 · Prisma](https://github.com/prisma/skills/tree/main/prisma-upgrade-v7)                                                         |      80 |                                        [452.320](https://skills.sh/prisma/skills/prisma-upgrade-v7) | Xử lý vấn đề tương thích Prisma 7. Dùng `prisma-client-api` đã ghim cho công việc truy vấn thường ngày.                | Giữ bản chính chủ đã ghim.                                       |
| Backend                | [supabase-postgres-best-practices · Supabase](https://github.com/supabase/agent-skills/tree/main/skills/supabase-postgres-best-practices)          |   3.193 |                 [511.083](https://skills.sh/supabase/agent-skills/supabase-postgres-best-practices) | Review index, query plan và hiệu năng PostgreSQL. Chọn phần áp dụng cho PostgreSQL của dự án.                          | Giữ bản đã ghim.                                                 |
| CMS                    | [vue-best-practices · vuejs-ai](https://github.com/vuejs-ai/skills/tree/main/skills/vue-best-practices)                                            |   3.413 |                                      [47.701](https://skills.sh/vuejs-ai/skills/vue-best-practices) | Composition API, reactivity và cấu trúc component. Dùng cùng skill Vue testing đã ghim.                                | Giữ bản đã ghim.                                                 |
| CMS                    | [nuxt-ui · Nuxt UI](https://github.com/nuxt/ui/tree/v4/skills/nuxt-ui)                                                                             |   7.120 |                                                                                                   — | Nguồn chính thức cho `@nuxt/ui` v4 trên Vue/Vite. Hữu ích cho form đăng nhập và màn hình quản trị.                     | Ưu tiên xem trước. Kiểm tra API theo v4.13 và cấu hình tại repo. |
| CMS                    | [nuxt-ui · onmax](https://github.com/onmax/nuxt-skills/tree/main/skills/nuxt-ui)                                                                   |     731 |                                                [7.419](https://skills.sh/onmax/nuxt-skills/nuxt-ui) | Bản cộng đồng cùng tên. Phần mở đầu cũng xác nhận hỗ trợ Vue/Vite.                                                     | Dùng để đối chiếu, chọn một nguồn.                               |
| Storefront             | [vercel-react-best-practices · Vercel](https://github.com/vercel-labs/agent-skills/tree/main/skills/react-best-practices)                          |  35.448 |                   [965.639](https://skills.sh/vercel-labs/agent-skills/vercel-react-best-practices) | Review render, fetching và kích thước bundle cho Next.js/React.                                                        | Giữ bản đã ghim.                                                 |
| Storefront             | [nextjs-turbopack · ECC](https://github.com/affaan-m/ECC/tree/main/.agents/skills/nextjs-turbopack)                                                | 315.531 |                                           [13.353](https://skills.sh/affaan-m/ecc/nextjs-turbopack) | Điều tra tốc độ chạy dev trên Next.js 16. Build hiện tại dùng Webpack.                                                 | Dùng theo Ticket hiệu năng dev.                                  |
| Storefront, CMS        | [web-design-guidelines · Vercel](https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines)                               |  35.448 |                         [950.599](https://skills.sh/vercel-labs/agent-skills/web-design-guidelines) | Review bàn phím, focus, biểu mẫu và UX. Áp dụng sau khi đọc chuẩn UI của từng repo.                                    | Ưu tiên bổ sung cho đợt review giao diện.                        |
| CMS, Storefront, E2E   | [playwright-best-practices · Currents](https://github.com/currents-dev/playwright-best-practices-skill)                                            |     443 | [116.685](https://skills.sh/currents-dev/playwright-best-practices-skill/playwright-best-practices) | Review locator, assertion và test flaky cho luồng đăng nhập, giỏ hàng và đơn hàng.                                     | Giữ bản đã ghim tại CMS và Storefront.                           |
| API Contract, tài liệu | [openapi-spec-generation · wshobson](https://github.com/wshobson/agents/tree/main/plugins/documentation-generation/skills/openapi-spec-generation) |  43.211 |                                 [17.812](https://skills.sh/wshobson/agents/openapi-spec-generation) | Checklist review OpenAPI và tính tương thích. Khi thay Contract Version, dùng quy trình workspace và pipeline Backend. | Tham khảo khi có thay đổi Contract.                              |
| Tài liệu kỹ thuật      | [code-documentation · DeerFlow](https://github.com/bytedance/deer-flow/tree/main/skills/public/code-documentation)                                 |  86.129 |                                   [2.008](https://skills.sh/bytedance/deer-flow/code-documentation) | Dàn ý README, onboarding và tài liệu kiến trúc. Đặt đầu ra theo chuẩn canonical/supporting docs.                       | Tham khảo theo đầu việc.                                         |
| Phân tích liên repo    | [engineer-system-change · DeerFlow](https://github.com/bytedance/deer-flow/tree/main/.agent/skills/engineer-system-change)                         |  86.129 |                                  [10](https://skills.sh/bytedance/deer-flow/engineer-system-change) | Lập danh sách consumer bị ảnh hưởng, phương án tương thích và bằng chứng kiểm thử.                                     | Phù hợp cao, lượt cài thấp. Dùng cùng Ticket flow.               |
| CI/CD                  | [github-actions-templates · wshobson](https://github.com/wshobson/agents/tree/main/plugins/cicd-automation/skills/github-actions-templates)        |  43.211 |                                [19.026](https://skills.sh/wshobson/agents/github-actions-templates) | Tham khảo khi thiết kế job test/build. Các workflow dùng chung được quản lý từ workspace.                              | Dùng theo Ticket CI.                                             |
| Review API             | [api-security-review · OWASP](https://github.com/OWASP/secure-agent-playbook/tree/main/plugins/code-security-skills/skills/api-security-review)    |     245 |                            [905](https://skills.sh/owasp/secure-agent-playbook/api-security-review) | Rà soát phòng thủ đối với phân quyền, validation và xử lý dữ liệu ở ranh giới API.                                     | Giữ bản đã ghim.                                                 |

Khi lọc kết quả, ưu tiên nguồn chính chủ và độ phù hợp phiên bản trước.
Ví dụ, CMS dùng Vue/Vite nên các Skill chủ yếu dạy Nuxt SSR có độ phù hợp
thấp. Truy vấn Redis theo tác giả `redis` trả về hướng dẫn đóng góp
cho `go-redis`, chưa có ứng viên đủ sát Redis trong Backend NestJS.
Ứng viên `technical-documentation` từ OpenClaw có sao kho cao nhưng đường
dẫn nguồn được lập chỉ mục không đọc được trong lần kiểm tra này.

## Skill chuẩn hóa và quản trị tài liệu

| Skill và nguồn                                                                                                  | Sao kho theo SkillsMP | Lượt cài      | Phù hợp với Fashion Store                                                                                                                                                                                                                        |
| --------------------------------------------------------------------------------------------------------------- | --------------------: | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [docs-governance · ECC](https://github.com/affaan-m/ECC/tree/main/.agents/skills/docs-governance)               |               315.531 | Chưa xác minh | **Ưu tiên cho lần rà soát đầu tiên.** Kiểm kê vai trò tài liệu, liên kết nội bộ, mục lục ADR và các file có thể thiếu liên kết từ mục lục. Skill có script audit đọc-only. Cần đọc hướng dẫn, file tham chiếu và kiểm tra script trước khi chạy. |
| [living-docs-governance · ECC](https://github.com/affaan-m/ECC/tree/main/pi/core/skills/living-docs-governance) |               315.531 | Chưa xác minh | **Dùng để duy trì lâu dài.** Gán rõ nơi lưu quy tắc, sơ đồ dự án, trạng thái và lịch sử. Tận dụng `AGENTS.md`, `docs/README.md`, Ticket và ADR hiện có để mỗi thông tin có một nguồn chính.                                                      |
| [perfect-docs · Matt Pocock](https://github.com/mattpocock/skills/tree/main/skills/in-progress/perfect-docs)    |               338.932 | Chưa xác minh | **Tham khảo cho onboarding và hướng dẫn.** Có nguyên tắc phân tách nội dung học, hướng dẫn thao tác và tra cứu. Skill đang ở `in-progress` và thiên về website tài liệu thư viện.                                                                |

Hai skill ECC dùng chung số sao vì nằm trong cùng kho GitHub. Đợt tìm bổ
sung đã đối chiếu mô tả SkillsMP với phần mở đầu của ba file `SKILL.md` gốc.

### Cách áp dụng vào workspace

1. Dùng [chuẩn thư mục tài liệu](../../../docs/agents/docs-structure.md)
   để xác định vai trò từng tài liệu. `canonical/` giữ quy tắc và kiến trúc
   hiện hành. `supporting/` giữ kế hoạch, nghiên cứu và lịch sử.
   `docs/README.md` làm mục lục và ghi ngoại lệ từng repo.
2. Rà soát đọc-only ở workspace trước. Lập bảng gồm đường dẫn hiện tại,
   vai trò, vấn đề có dẫn chứng, vị trí đề xuất và liên kết cần sửa.
   Kiểm tra ngoại lệ và tình trạng di chuyển trước khi đánh dấu thư mục cũ
   như `docs/research/` là đặt sai.
3. Sau khi thống nhất cách phân loại, dùng `docs:check` sẵn có của CMS và
   Storefront để xác định kiểm tra nào đã được tự động hóa. Khi dời file theo
   chuẩn workspace, dùng `git mv` và cập nhật liên kết trong cùng PR.

## Superpowers cho quy trình phát triển phần mềm

[Superpowers của obra](https://github.com/obra/superpowers) là bộ skill kết
nối các bước làm rõ yêu cầu, thiết kế, lập kế hoạch, triển khai, kiểm thử và
review. [Danh mục SkillsMP](https://skillsmp.com/creators/obra/superpowers)
ghi nhận 15 skill và 332.581 sao của kho GitHub tại lần kiểm tra 2026-12-07.
Lượt cài từng skill chưa được đối chiếu trong mục này.

### Danh sách 15 skill

| Giai đoạn                | Skill                            | Dùng khi nào                                                                                                                |
| ------------------------ | -------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Bắt đầu                  | `using-superpowers`              | Chọn skill phù hợp và hiểu cách phối hợp các skill trong phiên.                                                             |
| Làm rõ và thiết kế       | `brainstorming`                  | Làm rõ vấn đề, ràng buộc, phương án và thiết kế trước khi code. Tận dụng Ticket spec hiện có.                               |
| Lập kế hoạch             | `writing-plans`                  | Chia spec thành bước triển khai, xác định file cần sửa và cách xác minh từng bước.                                          |
| Cô lập công việc         | `using-git-worktrees`            | Tạo môi trường làm việc riêng khi cần. Xác định đúng repo ứng dụng trước khi thao tác.                                      |
| Thực thi                 | `executing-plans`                | Thực hiện kế hoạch trong phiên hiện tại và kiểm tra tiến độ theo từng phần.                                                 |
| Thực thi có phân công    | `subagent-driven-development`    | Giao các đầu việc triển khai độc lập cho sub-agent và review kết quả khi được phép phân công.                               |
| Nhiều đầu việc độc lập   | `dispatching-parallel-agents`    | Phân công song song các việc ít phụ thuộc nhau khi quy trình cho phép.                                                      |
| Kiểm thử                 | `test-driven-development`        | Viết test mô tả hành vi, xác nhận test thất bại đúng lý do, sửa nhỏ và chạy lại. Áp dụng theo chiến lược kiểm thử của repo. |
| Điều tra lỗi             | `systematic-debugging`           | Thu bằng chứng, khoanh vùng nguyên nhân và kiểm tra giả thuyết trước khi đề xuất sửa.                                       |
| Yêu cầu review           | `requesting-code-review`         | Chuẩn bị phạm vi, yêu cầu và bằng chứng để reviewer đánh giá thay đổi.                                                      |
| Xử lý review             | `receiving-code-review`          | Đối chiếu góp ý với source, test và yêu cầu rồi xác minh cách xử lý.                                                        |
| Xác minh                 | `verification-before-completion` | Chạy kiểm tra liên quan và đọc kết quả mới trước khi báo đã hoàn thành.                                                     |
| Kết thúc nhánh           | `finishing-a-development-branch` | Đánh giá cách bàn giao nhánh sau khi test pass. PR ứng dụng vẫn theo Git flow chung.                                        |
| Điều tra quy trình agent | `diagnosing-superpowers`         | Tìm nguyên nhân phiên Superpowers bỏ qua kế hoạch, lặp việc hoặc chọn sai skill.                                            |
| Bảo trì skill            | `writing-skills`                 | Viết, chỉnh và kiểm tra skill trước khi đưa vào sử dụng.                                                                    |

### Trạng thái cài trên máy

| Công cụ            | Cài cấp người dùng                                       | Kết quả xác minh                                                                                        |
| ------------------ | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Claude Code        | `superpowers@superpowers-marketplace` v7.0.2             | Registry local ghi `scope=user`. Tìm thấy 15 file `SKILL.md` trong plugin.                              |
| Codex              | `superpowers@openai-curated`, bản marketplace `981b02c0` | Plugin đã bật, có 14 skill. `diagnosing-superpowers` được cài riêng từ repo gốc vào `~/.agents/skills`. |
| GitHub Copilot CLI | `superpowers` v7.0.2, nguồn `obra/superpowers`           | CLI báo cài 15 skill và liệt kê plugin. Chưa kiểm tra việc nạp plugin trong VS Code Chat.               |

Các bản skill trùng tên có trước vẫn được giữ. Bảng trên ghi nhận đăng ký
plugin và file local tại thời điểm cài. Để kiểm tra host thực sự nạp đúng
nguồn, mở một phiên mới và yêu cầu dùng skill cụ thể trong một việc đọc-only.

### Áp dụng theo Ticket flow của Fashion Store

1. **Trước khi triển khai:** đọc Ticket, Glossary, canonical docs và ADR
   liên quan. Dùng `brainstorming` khi còn quyết định mở. Nếu cần review
   đặc tả BA, chọn checklist ở mục ngay trên trước khi chuyển sang kế hoạch.
2. **Khi triển khai:** dùng `writing-plans` cho các bước cần thực hiện.
   Mỗi ứng dụng giữ nhánh và PR riêng. Với thay đổi xuyên repo, tuân theo
   thứ tự của API Contract và dùng chiến lược kiểm thử của từng repo.
3. **Khi bàn giao:** dùng `verification-before-completion` để thu kết quả
   test mới rồi chuẩn bị review. PR ứng dụng hướng tới `dev` và squash theo
   Git flow. Ticket chỉ `done` sau khi PR được merge. Feature xuyên repo
   cần đạt các điều kiện Feature Done của workspace.

Xem [Ticket flow](../../../docs/agents/ticket-flow.md),
[API Contract flow](../../../docs/agents/workspace.md),
[Git flow](../../../docs/agents/git-flow.md) và
[chiến lược kiểm thử](../../canonical/testing/README.md).

Ví dụ yêu cầu thử sau khi đã có Ticket: “Dùng `writing-plans` của
Superpowers để lập các bước cho Ticket xác nhận đơn COD. Dựa trên
`spec.md`, chỉ ra phần việc của Backend và CMS, Contract Version cần
đối chiếu và bằng chứng kiểm thử. Trả kế hoạch trong chat.”

## Chi tiết ứng viên từ SkillsMP

Số sao dưới đây là số SkillsMP trả về cho **kho GitHub chứa Skill**, không phải
số sao riêng của Skill. Nhiều Skill cùng kho lặp lại cùng một con số. SkillsMP
không trả về số lượt cài đặt, vì vậy không thể xác nhận hay xếp hạng theo
“lượt cài đặt cao”. Sao GitHub cũng không chứng minh chất lượng, an toàn hoặc
độ tương thích.

| Skill                                                                                                                                                                                                                                                                                          | Phạm vi và độ phù hợp                                                                                                          | Sao kho GitHub* | Trạng thái trong dự án                                                                                                                                                                    | Đánh giá                                                                                                                                                                                                     |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ | --------------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [nestjs-patterns](https://skillsmp.com/creators/affaan-m/ecc/pi-core-skills-nestjs-patterns) ([source](https://github.com/affaan-m/ECC/tree/main/pi/core/skills/nestjs-patterns))                                                                                                              | Backend: module, provider, DTO validation, guard, filter, config và test NestJS.                                               |         315,531 | Đã có `nestjs-best-practices` trong [Backend skills-lock.json](../../../apps/backend/skills-lock.json).                                                                                   | **Độ phù hợp cao, không cần thêm bản trùng.** Các ví dụ trong Skill là mẫu tham khảo, không thay quy ước module/API của Backend.                                                                             |
| [prisma-patterns](https://skillsmp.com/creators/affaan-m/ecc/pi-core-skills-prisma-patterns) ([source](https://github.com/affaan-m/ECC/tree/main/pi/core/skills/prisma-patterns))                                                                                                              | Backend: schema, query, transaction, pagination và lỗi thường gặp của Prisma. Có nhắc driver adapter và thay đổi ở Prisma mới. |         315,531 | Backend đã ghim nhiều Skill Prisma, gồm `prisma-client-api`, `prisma-cli` và `prisma-upgrade-v7`.                                                                                         | **Độ phù hợp cao, trùng phần lớn.** Nếu tham khảo, kiểm tra ví dụ theo Prisma 7 và client/config thực tế của Backend; không sao chép ví dụ cũ theo phiên bản.                                                |
| [database-migrations](https://skillsmp.com/creators/affaan-m/ecc/pi-core-skills-database-migrations) ([source](https://github.com/affaan-m/ECC/tree/main/pi/core/skills/database-migrations))                                                                                                  | Backend: PostgreSQL, migration nhiều bước, expand/contract, backfill và lập kế hoạch thay đổi schema.                          |         315,531 | Có `prisma-cli` và quy ước Prisma riêng trong Backend.                                                                                                                                    | **Tham khảo có điều kiện.** Một số ví dụ là SQL/ORM tổng quát; không chạy lệnh migration hay áp dụng mẫu trực tiếp khi chưa kiểm tra quy ước và tài liệu Prisma hiện hành.                                   |
| [vue-patterns](https://skillsmp.com/creators/affaan-m/ecc/pi-core-skills-vue-patterns) ([source](https://github.com/affaan-m/ECC/tree/main/pi/core/skills/vue-patterns))                                                                                                                       | CMS: Composition API, reactivity, Pinia, Router, component và testing.                                                         |         315,531 | CMS đã có `vue-best-practices` và `vue-testing-best-practices` trong [CMS skills-lock.json](../../../apps/cms/skills-lock.json).                                                          | **Độ phù hợp cao, không cần thêm bản trùng.** Phần hướng dẫn riêng cho Nuxt không mặc nhiên áp dụng cho CMS Vite.                                                                                            |
| [nextjs-turbopack](https://skillsmp.com/creators/affaan-m/ecc/pi-core-skills-nextjs-turbopack) ([source](https://github.com/affaan-m/ECC/tree/main/pi/core/skills/nextjs-turbopack))                                                                                                           | Storefront: Next.js 16, Turbopack trong dev, build-tool và quy ước `proxy.ts`.                                                 |         315,531 | Chưa thấy Skill này trong [Storefront skills-lock.json](../../../apps/storefront/skills-lock.json).                                                                                       | **Ứng viên bổ trợ.** Hữu ích khi xử lý tốc độ dev hoặc Next 16. Storefront đang dùng `next build --webpack`; giữ nguyên cho tới khi có lý do và kiểm chứng riêng để đổi.                                     |
| [playwright-component-testing](https://skillsmp.com/creators/microsoft/playwright/packages-playwright-core-src-tools-skills-playwright-component-testing) ([source](https://github.com/microsoft/playwright/tree/main/packages/playwright-core/src/tools/skills/playwright-component-testing)) | CMS: kiểm thử component React/Vue trong browser bằng Playwright; hướng dẫn dùng gallery trên Vite.                             |         101,766 | CMS đã có `playwright-best-practices`; workspace có E2E full-stack qua browser/HTTP.                                                                                                      | **Ứng viên có điều kiện.** Chỉ thêm nếu thiếu kiểm thử component trong trình duyệt. Cần tạo gallery/story và đọc các tài liệu `references/` của Skill trước khi làm; đây không phải thay thế E2E hành trình. |
| [engineer-system-change](https://skillsmp.com/creators/bytedance/deer-flow/agent-skills-engineer-system-change) ([source](https://github.com/bytedance/deer-flow/tree/main/.agent/skills/engineer-system-change))                                                                              | Dùng chung: phân tích vấn đề, người tiêu thụ API/dữ liệu, phương án nhỏ nhất, tương thích, tác động và bằng chứng kiểm thử.    |          86,129 | Các repo đã có Ticket/Feature flow, `to-spec`, `codebase-design` và hướng dẫn riêng.                                                                                                      | **Ứng viên bổ trợ tốt cho thay đổi liên repo.** Có thể dùng như checklist phân tích; không thay Ticket flow, API Contract flow hay quyền triển khai của từng repo.                                           |
| [code-documentation](https://skillsmp.com/creators/bytedance/deer-flow/skills-public-code-documentation) ([source](https://github.com/bytedance/deer-flow/tree/main/skills/public/code-documentation))                                                                                         | Dùng chung: phân tích codebase rồi soạn README, API, kiến trúc, onboarding và changelog.                                       |          86,129 | Repo có chuẩn tài liệu riêng; CMS và Storefront có `docs:check`, Backend có quy ước docs.                                                                                                 | **Chỉ dùng làm tài liệu tham khảo.** Skill giả định nhiều loại đầu ra và có đường dẫn `/mnt/user-data/outputs/` không phù hợp Windows/workspace này. Giữ đúng ngôn ngữ, cấu trúc và nguồn sự thật của repo.  |
| [nextjs-app-router-patterns](https://skillsmp.com/creators/wshobson/agents/plugins-frontend-mobile-development-skills-nextjs-app-router-patterns) ([source](https://github.com/wshobson/agents/tree/main/plugins/frontend-mobile-development/skills/nextjs-app-router-patterns))               | Storefront: App Router, Server Components, streaming và data fetching.                                                         |          43,211 | Storefront đã dùng App Router và có `vercel-react-best-practices`; repo yêu cầu đối chiếu docs Next.js 16 trước khi sửa code.                                                             | **Không ưu tiên thêm.** Phần mô tả nhắm Next.js 14+; cần kiểm tra mọi chi tiết theo phiên bản 16. Tài liệu `references/details.md` chưa được đọc trong đợt này.                                              |
| [test-driven-development](https://skillsmp.com/creators/odysseus-dev/odysseus/resources-skills-general-test-driven-development) ([source](https://github.com/odysseus-dev/odysseus/tree/dev/resources/skills/general/test-driven-development))                                                 | Dùng chung: test đỏ → sửa nhỏ → test xanh → chạy suite liên quan.                                                              |          96,154 | `tdd` đã có trong cả ba [skills-lock.json](../../../apps/backend/skills-lock.json), [CMS](../../../apps/cms/skills-lock.json) và [Storefront](../../../apps/storefront/skills-lock.json). | **Không cần thêm bản trùng.** Quy trình hiện tại đã yêu cầu test phù hợp và kiểm tra theo app.                                                                                                               |
| [brainstorming](https://skillsmp.com/creators/obra/superpowers/skills-brainstorming) ([source](https://github.com/obra/superpowers/tree/main/skills/brainstorming))                                                                                                                            | Dùng chung: làm rõ yêu cầu và so sánh cách thiết kế trước khi xây tính năng.                                                   |         332,581 | Đã có `grill-with-docs`, `to-spec`, `to-tickets` và Ticket flow.                                                                                                                          | **Không ưu tiên thêm.** Skill đặt các cổng bắt buộc viết/duyệt design doc trước khi làm; dễ trùng hoặc làm chậm các task nhỏ đã rõ theo quy trình hiện tại.                                                  |
| [design-taste-frontend](https://skillsmp.com/creators/leonxlnx/taste-skill/skills-taste-skill) ([source](https://github.com/Leonxlnx/taste-skill/tree/main/skills/taste-skill))                                                                                                                | Storefront: hướng dẫn thiết kế/đánh giá website bán hàng, ảnh và giao diện.                                                    |         125,406 | Storefront có `DESIGN.md`, các Skill animation/design và kiểm tra UI riêng.                                                                                                               | **Chưa khuyến nghị.** `SKILL.md` khai báo Stop hook chạy Node script và quy tắc visual rất áp đặt. Chưa kiểm tra hook/script và các reference đi kèm; cần review đầy đủ trước khi cân nhắc.                  |

*Số sao là số SkillsMP trả về tại thời điểm tìm kiếm 2026-12-07; chưa được xác minh như số cài đặt. Với các Skill ECC, cùng một số sao xuất hiện cho nhiều Skill vì chúng thuộc cùng kho.

## Những gì dự án đã có

| Repo                   | Skill đã ghim liên quan đến nhu cầu này                                                                                                               |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Backend                | `nestjs-best-practices`, `prisma-client-api`, `prisma-cli`, `prisma-upgrade-v7`, `api-and-interface-design`, `tdd`, `code-review`, `codebase-design`. |
| CMS                    | `vue-best-practices`, `vue-testing-best-practices`, `playwright-best-practices`, `tdd`, `code-review`.                                                |
| Storefront             | `vercel-react-best-practices`, `tanstack-query`, `playwright-best-practices`, `frontend-a11y`, `tdd`, cùng các Skill về animation/design.             |
| Quy trình và phân tích | `grill-with-docs`, `to-spec`, `to-tickets`, `domain-modeling`, `codebase-design` và Ticket/API Contract flow.                                         |

Nguồn: [Backend skills-lock.json](../../../apps/backend/skills-lock.json),
[CMS skills-lock.json](../../../apps/cms/skills-lock.json),
[Storefront skills-lock.json](../../../apps/storefront/skills-lock.json).
Danh sách trong lock file là bằng chứng dự án đã ghim Skill, không phải bằng
chứng Skill đã được tải/chạy thành công trong phiên này.

## Rủi ro và quy tắc áp dụng

- SkillsMP tập hợp nội dung từ GitHub; listing, sao và bài cộng đồng **không
  chứng nhận** Skill an toàn, chính xác hoặc phù hợp.
- Các file `SKILL.md` là hướng dẫn bên thứ ba. Không chạy script, cài đặt hoặc
  làm theo chỉ dẫn bên trong chỉ vì chúng xuất hiện trong kết quả tìm kiếm.
- Backend, CMS và Storefront là ba repo riêng. Nếu sau này muốn thêm Skill,
  phải review source/license, kiểm tra host compatibility, áp dụng `skills-lock`
  và quy tắc của repo đích; không cài một bản tùy tiện từ workspace root.
- Quy tắc trong `AGENTS.md`, `CLAUDE.md`, `DESIGN.md`, canonical docs, Ticket và
  API Contract của repo tương ứng luôn quyết định cách làm. Skill bên ngoài chỉ
  bổ trợ, không ghi đè các quy tắc đó.
- Với hướng dẫn Next.js, ưu tiên docs Next.js 16 tại repo Storefront. Ví dụ trong
  Skill có thể cũ hơn; ví dụ `proxy.ts` đã được đối chiếu với
  [tài liệu Proxy chính thức](https://nextjs.org/docs/app/getting-started/proxy)
  và khái niệm Turbopack với
  [tài liệu Turbopack chính thức](https://nextjs.org/docs/app/api-reference/turbopack).
- Với Prisma 7, đối chiếu hướng dẫn với
  [tài liệu kết nối Prisma ORM v7](https://www.prisma.io/docs/orm/v7/prisma-client/setup-and-configuration/databases-connections).

## Cách tìm và phạm vi đã kiểm tra

Đợt bổ sung chạy 24 truy vấn SkillsMP theo stack, công việc và tác giả,
lọc bản trùng và đối chiếu lock file. Bảng mới dùng thêm dữ liệu Skills.sh.
Đã kiểm tra phần mô tả và mở đầu của các nguồn mới như Nuxt UI, Vercel
Web Interface Guidelines, OpenAPI và GitHub Actions. Các ứng viên mới
vẫn cần đọc đầy đủ `SKILL.md` cùng file tham chiếu trước khi cài.

### Phạm vi của bản nghiên cứu ban đầu

- Đã gọi `search_skills` 4 lần: `NestJS Prisma PostgreSQL e-commerce backend`,
  một truy vấn về Vue/Nuxt UI/Next.js, một truy vấn về tài liệu/kiến trúc/kiểm
  thử, và một truy vấn về Prisma/PostgreSQL. Đây là mô tả chủ đề, không phải
  bản ghi nguyên văn truy vấn.
- Mỗi truy vấn trả một trang 20 kết quả. Không phân trang hoặc tự động thử lại.
  Các tìm kiếm thành công tiêu thụ tối đa 4 lượt tìm kiếm tài khoản.
- Đã kiểm tra tĩnh 12 file `SKILL.md` ứng viên; một URL Context7 khác trả về 404. Một số file dài cần nhiều lần đọc tiếp. Đã đọc 3 tài liệu framework
  chính thức và đối chiếu package manifests, `skills-lock.json` cùng hướng dẫn
  dự án. Đây không phải thử nghiệm thực thi hay chứng nhận an toàn.
- Tóm tắt số lần gọi công cụ: 4 lần tìm kiếm SkillsMP; 24 lần `web_fetch` cho
  nguồn Skill/tài liệu và phần đọc tiếp; sau đó 6 lần đọc GitHub API cùng 1 lần
  đọc tiếp metadata (kết quả không đủ để xác minh độc lập số sao). Một số lần
  fetch có thể tạo nhiều HTTP request nội bộ; số HTTP thực tế không được công
  cụ tiết lộ. Không có truy vấn cơ sở dữ liệu/local function call trong nghiên
  cứu này.
- Community reads: 0. Không cài hoặc chạy Skill nào. Các `references/` chưa đọc
  được nêu rõ tại từng hàng.
