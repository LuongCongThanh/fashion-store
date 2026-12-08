# Danh mục kỹ năng agent và cách sử dụng

**Cập nhật:** 2026-12-07. Gộp bản kiểm kê ngày 2026-12-06 và bản tổng hợp skill đã tra cứu ngày 2026-12-07.

**Phạm vi:** skill dùng cho Backend, CMS, Storefront và workspace: chức năng và cách dùng từng skill, skill đã tra cứu trên [skills.sh](https://www.skills.sh) cùng quyết định cài, và skill theo từng repo. Danh sách skill mọi repo phải có là `shared/skills.txt`; skill cài cấp user chỉ để dùng thử và không phải yêu cầu. Repo này public nên tài liệu không ghi trạng thái cài đặt của máy cá nhân (đường dẫn, số skill trên máy); kiểm trên máy bằng các lệnh ở mục "Kiểm tra và cập nhật".

Plugin `superpowers` không còn bật; chỉ 5 skill của bộ này được cài riêng (mục "Bộ skill `obra/superpowers`").

## Chức năng và cách dùng từng kỹ năng

Kỹ năng có thể tự kích hoạt theo yêu cầu viết bằng ngôn ngữ tự nhiên. Nếu agent không tự chọn, hãy nêu tên kỹ năng trong yêu cầu. Cú pháp dấu gạch chéo có thể khác nhau tùy agent và tùy việc cài dưới dạng plugin hay tệp kỹ năng thông thường.

### Tìm kiếm, trình duyệt, tài liệu và quy trình kỹ thuật

| Kỹ năng hoặc lệnh                            | Chức năng                                                                 | Ví dụ sử dụng                                                                                                                   |
| -------------------------------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `find-skills`                                | Tìm kỹ năng agent phù hợp với một việc cần làm.                           | Yêu cầu: “Dùng `find-skills` tìm kỹ năng hỗ trợ migration Prisma.”                                                              |
| `agent-browser`                              | Điều khiển trình duyệt bằng terminal và đọc trang dưới dạng cây trợ năng. | Trước khi thao tác, chạy `agent-browser skills get core`; sau đó dùng `agent-browser open …`, `snapshot` và các lệnh tương tác. |
| `document-skills`                            | Gói plugin Anthropic hỗ trợ xử lý tài liệu.                               | Yêu cầu Claude dùng kỹ năng PDF, Word, PowerPoint hoặc bảng tính phù hợp với tệp.                                               |
| `docx`                                       | Tạo, đọc, chỉnh sửa và định dạng tài liệu Word.                           | Yêu cầu chỉnh sửa hoặc tạo tệp `.docx`.                                                                                         |
| `pdf`                                        | Đọc, trích xuất, tạo hoặc xử lý tài liệu PDF.                             | Yêu cầu trích xuất thông tin từ PDF hoặc tạo PDF.                                                                               |
| `pptx`                                       | Tạo, đọc và chỉnh sửa bản trình chiếu PowerPoint.                         | Yêu cầu tạo hoặc sửa tệp `.pptx`.                                                                                               |
| `xlsx`                                       | Tạo, đọc, chỉnh sửa và phân tích bảng tính.                               | Yêu cầu xử lý tệp `.xlsx`, `.csv` hoặc `.tsv`.                                                                                  |
| `example-skills`                             | Gói plugin Anthropic chứa các kỹ năng mẫu.                                | Hỏi tên kỹ năng mẫu muốn dùng hoặc yêu cầu agent tìm kỹ năng mẫu phù hợp.                                                       |
| `superpowers:brainstorming`                  | Làm rõ vấn đề và thiết kế giải pháp trước khi triển khai.                 | Bắt đầu yêu cầu tính năng bằng `/superpowers:brainstorming`.                                                                    |
| `superpowers:using-git-worktrees`            | Tách công việc vào Git worktree riêng.                                    | Dùng sau khi thống nhất thiết kế nếu cần môi trường làm việc tách biệt.                                                         |
| `superpowers:writing-plans`                  | Tạo kế hoạch triển khai theo từng bước.                                   | Yêu cầu lập kế hoạch sau khi duyệt thiết kế.                                                                                    |
| `superpowers:subagent-driven-development`    | Thực hiện kế hoạch bằng các subagent tập trung, có bước review.           | Dùng khi kế hoạch phù hợp để chia việc cho subagent.                                                                            |
| `superpowers:executing-plans`                | Thực hiện kế hoạch ngay trong phiên agent hiện tại.                       | Dùng khi muốn triển khai tuần tự, không giao từng việc cho subagent.                                                            |
| `superpowers:test-driven-development`        | Áp dụng quy trình kiểm thử trước: đỏ/xanh/refactor.                       | Dùng trong quá trình triển khai thay đổi hành vi.                                                                               |
| `superpowers:systematic-debugging`           | Điều tra lỗi bằng cách truy nguyên nguyên nhân gốc.                       | Dùng khi cần tìm nguyên nhân của lỗi có thể tái hiện.                                                                           |
| `superpowers:verification-before-completion` | Yêu cầu có bằng chứng kiểm tra trước khi báo hoàn tất.                    | Dùng trước khi kết luận đã sửa xong lỗi hoặc hoàn thành tính năng.                                                              |
| `superpowers:requesting-code-review`         | Yêu cầu review thay đổi dựa trên kế hoạch triển khai.                     | Dùng giữa các bước làm việc hoặc trước khi kết thúc.                                                                            |
| `superpowers:finishing-a-development-branch` | Kiểm tra kết quả và hướng dẫn chọn merge, PR hoặc dọn nhánh.              | Dùng sau khi triển khai và kiểm tra xong.                                                                                       |
| `superpowers:diagnosing-superpowers`         | Tìm nguyên nhân Superpowers hoạt động bất thường trong một phiên.         | Hỏi vì sao kỹ năng Superpowers không kích hoạt hoặc hoạt động không như mong đợi.                                               |

### Kỹ năng kỹ thuật của Matt Pocock

| Kỹ năng                         | Chức năng                                                                                                | Ví dụ sử dụng                                                                           |
| ------------------------------- | -------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `ask-matt`                      | Chọn kỹ năng hoặc chuỗi quy trình phù hợp với vấn đề.                                                    | Hỏi nên dùng quy trình kỹ thuật nào cho một công việc.                                  |
| `grill-me`                      | Phỏng vấn để làm rõ kế hoạch hoặc thiết kế.                                                              | Dùng trước khi chốt kế hoạch hoặc hướng sản phẩm chưa liên quan đến code.               |
| `grill-with-docs`               | Phỏng vấn để hoàn thiện kế hoạch/thiết kế và ghi lại quyết định trong tài liệu.                          | Yêu cầu làm rõ một tính năng, đồng thời ghi quyết định và thuật ngữ vào tài liệu dự án. |
| `setup-matt-pocock-skills`      | Cấu hình công cụ theo dõi issue, thuật ngữ triage và quy ước tài liệu cho dự án.                         | Chạy một lần trong dự án trước khi dùng các kỹ năng kỹ thuật khác.                      |
| `triage`                        | Phân loại issue/PR và tạo bản mô tả sẵn sàng giao cho agent.                                             | Dùng khi phân loại issue mới hoặc pull request bên ngoài.                               |
| `to-questionnaire`              | Chuyển quyết định chưa rõ thành câu hỏi để người khác trả lời.                                           | Dùng khi cần stakeholder cung cấp thông tin còn thiếu.                                  |
| `to-spec`                       | Tổng hợp cuộc trò chuyện hiện tại thành đặc tả tính năng và đưa lên hệ thống theo dõi issue đã cấu hình. | Dùng sau khi đã thảo luận yêu cầu; kỹ năng này không phỏng vấn thêm.                    |
| `to-tickets`                    | Chia kế hoạch/đặc tả thành các ticket nhỏ có liên kết phụ thuộc.                                         | Dùng khi đặc tả hoặc kế hoạch đã sẵn sàng để thực hiện.                                 |
| `writing-shape`                 | Sắp xếp tư liệu thô thành cấu trúc bài viết hoặc từng đoạn.                                              | Dùng khi bản nháp chưa có hình thức tổng thể rõ ràng.                                   |
| `writing-beats`                 | Sắp xếp tư liệu thành chuỗi ý theo hành trình của người đọc.                                             | Dùng khi thứ tự lập luận hoặc hành trình người đọc chưa rõ.                             |
| `writing-fragments`             | Tìm và gom các mảnh ý từ ghi chú thô, chưa ép thành cấu trúc.                                            | Dùng ở giai đoạn khám phá ban đầu khi viết.                                             |
| `implement`                     | Triển khai một phần công việc dựa trên đặc tả hoặc nhóm ticket.                                          | Yêu cầu triển khai một hạng mục đã được duyệt.                                          |
| `implement-spec`                | Triển khai đặc tả hoặc ticket được tạo bởi các kỹ năng lập kế hoạch liên quan.                           | Dùng sau khi chạy `to-spec` hoặc `to-tickets`.                                          |
| `software-factory`              | Mô hình hóa tác vụ và dịch vụ tích hợp trong một quy trình tự động hóa phát triển phần mềm.              | Dùng khi thiết kế quy trình tự động hóa kỹ thuật.                                       |
| `improve-codebase-architecture` | Tìm cơ hội cải thiện kiến trúc module và trình bày để chọn.                                              | Yêu cầu phân tích codebase để tìm cơ hội cải thiện kiến trúc.                           |
| `handoff`                       | Tạo bản bàn giao ngắn gọn cho agent hoặc phiên làm việc khác.                                            | Chạy trước khi chuyển phần việc chưa xong cho agent khác.                               |
| `retro`                         | Nhìn lại một phiên làm việc lập trình để rút kinh nghiệm.                                                | Dùng sau một phiên làm việc để tìm cách cải thiện quy trình.                            |
| `wayfinder`                     | Lập bản đồ cho khối lượng công việc lớn bằng các ticket quyết định.                                      | Dùng cho initiative lớn hơn khả năng xử lý của một phiên agent.                         |
| `wait-what`                     | Diễn giải lại khi phần giải thích trước chưa rõ hoặc chưa thuyết phục.                                   | Yêu cầu giải thích lại theo cách khác.                                                  |

### Kỹ năng giao diện, thiết kế và chuyển động

| Kỹ năng                        | Chức năng                                                                                                | Ví dụ sử dụng                                                                                   |
| ------------------------------ | -------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `ui-ux-pro-max`                | Gợi ý mẫu giao diện, phong cách, màu sắc, kiểu chữ và hướng dẫn theo công nghệ.                          | Yêu cầu đề xuất design system hoặc hướng dẫn UI theo loại sản phẩm/framework.                   |
| `design-taste-frontend`        | Định hướng giao diện web có cá tính, hình ảnh phù hợp, responsive tốt và được kiểm tra trên trình duyệt. | Dùng khi xây mới hoặc thiết kế lại website/giao diện sản phẩm.                                  |
| `hallmark`                     | Thiết kế hoặc kiểm tra trang theo chủ đề thị giác và tiêu chí chất lượng.                                | Yêu cầu `/hallmark audit <path>` hoặc `/hallmark redesign <path>` nếu agent hỗ trợ cú pháp này. |
| `impeccable`                   | Cải thiện, phản biện, kiểm toán hoặc gia cố giao diện hiện có.                                           | Trong Claude dùng `/impeccable critique <target>`; Codex có thể dùng `$impeccable`.             |
| `design`                       | Tạo nhận diện hình ảnh, logo, banner, slide, icon và tài sản thương hiệu liên quan.                      | Nêu rõ loại tài sản thiết kế và nền tảng cần dùng.                                              |
| `design-system`                | Xây dựng design token, quy tắc component và nền tảng thị giác nhất quán.                                 | Dùng khi tạo hoặc cập nhật token/spec cho design system.                                        |
| `scroll-world`                 | Tạo landing page gồm các cảnh nối tiếp nhau theo thao tác cuộn.                                          | Yêu cầu tạo trang cuộn xuyên qua nhiều cảnh; duyệt chi phí trước khi tạo tài sản.               |
| `emil-design-eng`              | Áp dụng tiêu chuẩn thiết kế kỹ thuật vào độ hoàn thiện giao diện và chuyển động.                         | Dùng để review chi tiết tương tác hoặc lựa chọn hiệu ứng.                                       |
| `animate`                      | Thiết kế và triển khai một hoạt ảnh web với thuộc tính, nhịp và easing phù hợp.                          | Mô tả phần tử và tương tác mong muốn.                                                           |
| `animate-expo`                 | Tạo gesture và animation cho React Native/Expo.                                                          | Dùng cho transition, sheet, gesture hoặc haptic trong Expo.                                     |
| `review-animations`            | Review chuyển động hiện có theo tiêu chuẩn chất lượng cao.                                               | Yêu cầu review một hoạt ảnh cụ thể.                                                             |
| `improve-animations`           | Kiểm tra chuyển động trong codebase và đề xuất việc cần cải thiện theo thứ tự ưu tiên.                   | Dùng khi cần kế hoạch cải thiện motion, không yêu cầu sửa trực tiếp.                            |
| `find-animation-opportunities` | Tìm chỗ nên thêm chuyển động và loại bỏ đề xuất không cần thiết.                                         | Hỏi chuyển động có thể cải thiện màn hình ở đâu.                                                |
| `remove-animations`            | Gỡ chuyển động gây nhiễu hoặc làm giảm khả năng sử dụng.                                                 | Dùng khi giao diện có quá nhiều animation.                                                      |
| `choreograph`                  | Phối hợp thời điểm và chuyển động của nhiều phần tử.                                                     | Dùng cho danh sách xuất hiện lần lượt, hero entrance hoặc transition nhiều thành phần.          |
| `animation-performance`        | Tìm và sửa animation bị giật hoặc không đạt tốc độ khung hình.                                           | Dùng khi animation khựng hoặc rớt FPS.                                                          |
| `animation-vocabulary`         | Tìm tên chính xác của một kiểu chuyển động để mô tả rõ hơn.                                              | Mô tả hiệu ứng và hỏi tên chuẩn của kiểu animation đó.                                          |
| `apple-design`                 | Áp dụng nguyên tắc giao diện, kiểu chữ, gesture và chuyển động theo hướng Apple.                         | Dùng cho gesture, sheet hoặc chuyển động có cảm giác tự nhiên.                                  |
| `gestures`                     | Xây dựng thao tác kéo, vuốt và sheet bám sát ngón tay.                                                   | Dùng khi tương tác phải theo tay và có thể ngắt giữa chừng.                                     |
| `pick-ui-library`              | Chọn thư viện UI dựa trên yêu cầu và ràng buộc của dự án.                                                | Hỏi chọn thư viện nào trước khi thêm dependency.                                                |
| `prototype`                    | Tạo nhiều biến thể giao diện để so sánh.                                                                 | Dùng khi cần khám phá nhiều hướng trước khi chốt thiết kế.                                      |
| `mobile-native`                | Giúp website hoạt động tự nhiên hơn trên thiết bị di động.                                               | Dùng để sửa hành vi chạm, viewport, safe area hoặc input trên mobile.                           |
| `break-ui`                     | Thử giao diện với dữ liệu xấu nhất và các trường hợp biên.                                               | Yêu cầu kiểm tra nhãn dài, danh sách rỗng, số lượng lớn và văn bản bất thường.                  |
| `fix-layout-shift`             | Tìm và sửa nội dung bị dịch chuyển khi tải hoặc tương tác.                                               | Dùng khi nội dung hoặc nút bị nhảy vị trí trên màn hình.                                        |
| `learn-taste`                  | Chuyển các chỉnh sửa thiết kế thành hướng dẫn bền vững cho dự án.                                        | Chạy gần cuối phiên thiết kế sau khi đã thực hiện các chỉnh sửa.                                |
| `ask-emil`                     | Điều hướng vấn đề thiết kế/chuyển động đến kỹ năng hoặc quy trình phù hợp.                               | Mô tả vấn đề giao diện và hỏi nên dùng chuỗi kỹ năng nào.                                       |
| `ask-sonner`                   | Hướng dẫn cài đặt, tạo kiểu và xử lý lỗi thư viện toast Sonner.                                          | Dùng cho vấn đề cài đặt, giao diện, vị trí hoặc lỗi toast của Sonner.                           |

### Kỹ năng GSAP

| Kỹ năng              | Chức năng                                                      | Ví dụ sử dụng                                                     |
| -------------------- | -------------------------------------------------------------- | ----------------------------------------------------------------- |
| `gsap-core`          | Tween, easing, thời lượng, stagger và cấu hình mặc định.       | Hỏi cách tạo animation GSAP cơ bản hoặc dùng API lõi.             |
| `gsap-timeline`      | Nối nhiều animation bằng timeline và tham số vị trí.           | Dùng khi cần sắp xếp thứ tự hoặc độ chồng lấp của animation.      |
| `gsap-scrolltrigger` | Tạo animation gắn với cuộn trang, pinning và scrub.            | Dùng cho hiệu ứng theo cuộn hoặc section ghim cố định.            |
| `gsap-plugins`       | Chọn và cấu hình plugin GSAP.                                  | Dùng cho Flip, Draggable, SplitText, ScrollTo và plugin tương tự. |
| `gsap-utils`         | Dùng tiện ích GSAP như clamp, mapRange, snap và wrap.          | Dùng khi cần biến đổi, giới hạn hoặc kết hợp giá trị animation.   |
| `gsap-react`         | Tích hợp GSAP vào React với selector có phạm vi và cleanup.    | Dùng khi tạo animation trong component React/Next.js.             |
| `gsap-frameworks`    | Tích hợp GSAP theo vòng đời của Vue, Svelte và framework khác. | Dùng để quản lý vòng đời và cleanup ngoài React.                  |
| `gsap-performance`   | Tối ưu cách GSAP render, tránh animation gây nhiều layout.     | Dùng khi animation GSAP bị giật hoặc tốn tài nguyên.              |

### Kỹ năng Backend mới trong worktree

| Kỹ năng                            | Chức năng                                                                  | Ví dụ sử dụng                                                                            |
| ---------------------------------- | -------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `api-and-interface-design`         | Thiết kế API và ranh giới giao diện ổn định, dễ dùng đúng và khó dùng sai. | Dùng trước khi thiết kế endpoint, schema GraphQL, module boundary hoặc public interface. |
| `github-actions-hardening`         | Review bảo mật riêng cho workflow GitHub Actions.                          | Yêu cầu kiểm tra hoặc gia cố tệp trong `.github/workflows/`.                             |
| `supabase-postgres-best-practices` | Hướng dẫn thiết kế schema, migration, RLS, index và tối ưu PostgreSQL.     | Nạp trước khi sửa schema, SQL, migration hoặc điều tra hiệu năng Postgres.               |

## Các công cụ không phải kỹ năng agent

| Công cụ              | Bản chất                                                | Cách sử dụng                                                                                                                                   |
| -------------------- | ------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| UI/UX Pro Max CLI    | Công cụ cài đặt vào dự án và cung cấp dữ liệu kỹ năng.  | Trong dự án, cài `ui-ux-pro-max-cli`, rồi chạy `uipro init --ai claude`, `--ai codex` hoặc `--ai copilot`. Chưa xác minh CLI đã cài.           |
| Trình cài Impeccable | Trình cài kỹ năng ở cấp dự án.                          | Chạy `npx impeccable install` trong dự án đích, sau đó khởi tạo dự án trong agent.                                                             |
| OpenDesign           | Ứng dụng thiết kế có tích hợp CLI/MCP.                  | Cài ứng dụng trước, rồi dùng `od mcp install claude`, `od mcp install codex` hoặc `od mcp install copilot`. Chưa xác minh đã cài trên máy này. |
| Awesome DESIGN.md    | Bộ sưu tập tài liệu design system mẫu.                  | Chọn một file `DESIGN.md` phù hợp và đưa vào dự án; không cài toàn bộ bộ sưu tập như kỹ năng.                                                  |
| Google DESIGN.md     | Định dạng tài liệu thiết kế và CLI kiểm tra.            | Khi dự án có file `DESIGN.md`, chạy `npx @google/design.md lint DESIGN.md`.                                                                    |
| React Bits           | Thư viện/registry component React.                      | Thêm component được chọn vào ứng dụng bằng trình cài component theo tài liệu; không phải kỹ năng toàn cục cho agent.                           |
| Canvas UI            | Thư viện/registry component canvas cho nhiều framework. | Thêm component cần dùng vào ứng dụng, ví dụ qua shadcn; không phải kỹ năng toàn cục cho agent.                                                 |

## Kiểm tra và cập nhật

```bash
# Xem các kỹ năng cấp toàn cục bằng CLI skills
npx skills ls -g

# Kiểm tra CLI trình duyệt độc lập đã được cài chưa
command -v agent-browser

# Kiểm tra trạng thái plugin Claude Code
claude plugin list
```

Với Copilot CLI, dùng `copilot skill list` và `copilot skill list --json` để kiểm tra nguồn, đường dẫn và trạng thái nhận diện; đọc cả stderr. CLI hỗ trợ personal skill tại `~/.copilot/skills/` hoặc `~/.agents/skills/`, và project skill tại `.github/skills/`, `.agents/skills/`, `.claude/skills/`. Không cài thêm chỉ vì thiếu một thư mục. Với Copilot trong VS Code hoặc trên cloud, kiểm tra đúng phiên bản và môi trường sử dụng trước khi suy rộng kết quả CLI.

Chỉ cập nhật hoặc đồng bộ sau khi đã chọn nguồn và phạm vi. Dùng hướng dẫn cập nhật của nguồn tương ứng; không lấy HEAD khác commit lock làm bằng chứng skill cần nâng cấp.

## Tài liệu nguồn

Tài liệu chính thức dùng để kiểm tra cơ chế discovery:

- [Codex: nơi tải skill cục bộ](https://learn.chatgpt.com/docs/build-skills#where-codex-loads-local-skills)
- [Claude Code: vị trí và cách tải skill](https://code.claude.com/docs/en/skills)
- [GitHub Copilot: skill và các vị trí hỗ trợ](https://docs.github.com/en/copilot/concepts/customizations/agent-skills)
- [VS Code: Agent Skills reference](https://code.visualstudio.com/docs/agents/reference/agent-skills-reference)

Nguồn skill và công cụ:

- [Vercel Skills CLI](https://github.com/vercel-labs/skills)
- [Agent được hỗ trợ và đường dẫn kỹ năng](https://github.com/vercel-labs/skills/blob/main/docs/agents.md)
- [Anthropic Skills](https://github.com/anthropics/skills)
- [Superpowers](https://github.com/obra/superpowers)
- [Matt Pocock Skills](https://github.com/mattpocock/skills)
- [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)
- [Agent Browser](https://github.com/vercel-labs/agent-browser)
- [Taste Skill](https://github.com/Leonxlnx/taste-skill)
- [Impeccable](https://github.com/pbakaus/impeccable)
- [Hallmark](https://github.com/nutlope/hallmark)
- [Kỹ năng của Emil Kowalski](https://github.com/emilkowalski/skills)
- [GSAP Skills](https://github.com/greensock/gsap-skills)
- [Scroll World](https://github.com/oso95/scroll-world)
- [Awesome DESIGN.md](https://github.com/VoltAgent/awesome-design-md)
- [OpenDesign](https://github.com/nexu-io/open-design)
- [React Bits](https://github.com/DavidHDev/react-bits)
- [Canvas UI](https://github.com/DavidHDev/canvas-ui)
- [Google DESIGN.md](https://github.com/google-labs-code/design.md)

## Bảng tổng hợp các Skill Design & UI

| STT | Tên Skill                       | Kho lưu trữ (Repo)                     | Liên kết trực tiếp                                                                                                                                       | Mô tả chức năng                                                                                                       |
| :-: | :------------------------------ | :------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------- |
|  1  | **frontend-design**             | `anthropics/skills`                    | [https://www.skills.sh/anthropics/skills/frontend-design](https://www.skills.sh/anthropics/skills/frontend-design)                                       | Các mẫu thiết kế frontend toàn diện và hướng dẫn trau chuốt hình ảnh.                                                 |
|  2  | **web-design-guidelines**       | `vercel-labs/agent-skills`             | [https://www.skills.sh/vercel-labs/agent-skills/web-design-guidelines](https://www.skills.sh/vercel-labs/agent-skills/web-design-guidelines)             | Bộ quy chuẩn giao diện web của Vercel, bao gồm khoảng cách, kiểu chữ, tương tác và khả năng tiếp cận (accessibility). |
|  3  | **vercel-composition-patterns** | `vercel-labs/agent-skills`             | [https://www.skills.sh/vercel-labs/agent-skills/vercel-composition-patterns](https://www.skills.sh/vercel-labs/agent-skills/vercel-composition-patterns) | Các mẫu kết hợp (composition) trong React giúp kiến trúc component UI linh hoạt và dễ mở rộng.                        |
|  4  | **ui-ux-pro-max**               | `nextlevelbuilder/ui-ux-pro-max-skill` | [https://www.skills.sh/nextlevelbuilder/ui-ux-pro-max-skill/ui-ux-pro-max](https://www.skills.sh/nextlevelbuilder/ui-ux-pro-max-skill/ui-ux-pro-max)     | Các mẫu UI/UX nâng cao dành cho giao diện phức tạp và thiết kế tương tác.                                             |
|  5  | **sleek-design-mobile-apps**    | `sleekdotdesign/agent-skills`          | [https://www.skills.sh/sleekdotdesign/agent-skills/sleek-design-mobile-apps](https://www.skills.sh/sleekdotdesign/agent-skills/sleek-design-mobile-apps) | Nguyên tắc thiết kế ưu tiên di động (mobile-first) cho giao diện ứng dụng iOS và Android.                             |
|  6  | **canvas-design**               | `anthropics/skills`                    | [https://www.skills.sh/anthropics/skills/canvas-design](https://www.skills.sh/anthropics/skills/canvas-design)                                           | Tạo và lặp lại thiết kế trong môi trường làm việc dựa trên canvas.                                                    |
|  7  | **polish**                      | `pbakaus/impeccable`                   | [https://www.skills.sh/pbakaus/impeccable/polish](https://www.skills.sh/pbakaus/impeccable/polish)                                                       | Tinh chỉnh hình ảnh ở bước cuối: thu gọn khoảng cách, làm sắc nét chữ, làm sạch các đường viền/cạnh.                  |
|  8  | **critique**                    | `pbakaus/impeccable`                   | [https://www.skills.sh/pbakaus/impeccable/critique](https://www.skills.sh/pbakaus/impeccable/critique)                                                   | Phản biện thiết kế có cấu trúc với các góp ý cụ thể, áp dụng được ngay.                                               |
|  9  | **bolder**                      | `pbakaus/impeccable`                   | [https://www.skills.sh/pbakaus/impeccable/bolder](https://www.skills.sh/pbakaus/impeccable/bolder)                                                       | Đẩy thiết kế theo hướng tăng sức nặng thị giác và sự nổi bật.                                                         |
| 10  | **delight**                     | `pbakaus/impeccable`                   | [https://www.skills.sh/pbakaus/impeccable/delight](https://www.skills.sh/pbakaus/impeccable/delight)                                                     | Thêm các vi tương tác (micro-interactions) và chuyển động giúp giao diện sống động hơn.                               |
| 11  | **distill**                     | `pbakaus/impeccable`                   | [https://www.skills.sh/pbakaus/impeccable/distill](https://www.skills.sh/pbakaus/impeccable/distill)                                                     | Lược bỏ thiết kế về các thành phần cốt lõi, loại bỏ sự rườm rà và tăng độ rõ ràng.                                    |
| 12  | **quieter**                     | `pbakaus/impeccable`                   | [https://www.skills.sh/pbakaus/impeccable/quieter](https://www.skills.sh/pbakaus/impeccable/quieter)                                                     | Giảm nhiễu thị giác và tạo ra giao diện điềm tĩnh, tập trung.                                                         |
| 13  | **extract-design-system**       | `arvindrk/extract-design-system`       | [https://www.skills.sh/arvindrk/extract-design-system/extract-design-system](https://www.skills.sh/arvindrk/extract-design-system/extract-design-system) | Trích xuất các token, component và mẫu thiết kế từ một mã nguồn có sẵn.                                               |
| 14  | **design-taste-frontend**       | `leonxlnx/taste-skill`                 | [https://www.skills.sh/leonxlnx/taste-skill/design-taste-frontend](https://www.skills.sh/leonxlnx/taste-skill/design-taste-frontend)                     | Gu thiết kế frontend mang tính chính kiến rõ ràng kèm lý giải cụ thể cho từng quyết định hình ảnh.                    |
| 15  | **high-end-visual-design**      | `leonxlnx/taste-skill`                 | [https://www.skills.sh/leonxlnx/taste-skill/high-end-visual-design](https://www.skills.sh/leonxlnx/taste-skill/high-end-visual-design)                   | Cảm quan thẩm mỹ cao cấp dành cho giao diện mang phong cách xa xỉ hoặc tạp chí biên tập (editorial).                  |
| 16  | **emil-design-eng**             | `emilkowalski/skill`                   | [https://www.skills.sh/emilkowalski/skill/emil-design-eng](https://www.skills.sh/emilkowalski/skill/emil-design-eng)                                     | Các nguyên tắc kỹ thuật thiết kế của Emil Kowalski về chuyển động, chi tiết và sự chỉn chu thủ công.                  |

### Cài đặt nhanh qua Skills CLI

Bạn có thể cài đặt từng skill bằng lệnh:

```bash
npx skills add <owner/repo> --skill <skill-name>
```

**Ví dụ:**

```bash
npx skills add anthropics/skills --skill frontend-design
npx skills add vercel-labs/agent-skills --skill web-design-guidelines
npx skills add pbakaus/impeccable --skill polish
```

### Phân nhóm gợi ý theo mục đích sử dụng

- **Quy chuẩn & Kiến trúc UI:** `web-design-guidelines`, `vercel-composition-patterns`, `ui-ux-pro-max`, `sleek-design-mobile-apps`
- **Thẩm mỹ & Gu thiết kế:** `frontend-design`, `design-taste-frontend`, `high-end-visual-design`, `emil-design-eng`, `canvas-design`
- **Rà soát & Tinh chỉnh (`pbakaus/impeccable`):** `critique`, `polish`, `bolder`, `delight`, `distill`, `quieter`
- **Tái sử dụng Design System:** `extract-design-system`

## Skill rà soát và tối ưu tài liệu

Tra cứu ngày 2026-12-07 trên [skills.sh](https://www.skills.sh) (qua `npx skills find`). Chưa tra được trên [skillsmp.com](https://skillsmp.com) vì trang chặn truy cập tự động (HTTP 403).

**Kết luận:** chưa có skill nào vừa uy tín vừa làm trọn việc tổng hợp và tối ưu cả hệ thống tài liệu. Mỗi skill dưới đây chỉ làm một phần.

| STT | Tên Skill                                                                                                                | Kho lưu trữ (Repo)                  | Lượt cài | Sao repo | Mô tả chức năng                                                                                                                                                                                                                                                                                        |
| :-: | :----------------------------------------------------------------------------------------------------------------------- | :---------------------------------- | -------: | -------: | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  1  | [**developer-docs-structure-audit**](https://skills.sh/samber/developer-relations-skills/developer-docs-structure-audit) | `samber/developer-relations-skills` |    13.8K |       21 | Rà cấu trúc bộ tài liệu có sẵn theo 4 loại Diátaxis (tutorial, how-to, reference, explanation). Tìm trang đặt sai chỗ, trang trộn nhiều loại, phần còn thiếu, menu lệch so với cây thư mục. Chấm điểm theo CNCF TechDocs và đưa ra danh sách việc cần sửa. Không viết trang, không đối chiếu với code. |
|  2  | [**docs-sync-audit**](https://skills.sh/github/awesome-copilot/docs-sync-audit)                                          | `github/awesome-copilot`            |      119 |    41.9K | Chỉ đọc: kiểm tra tài liệu còn khớp với code, config, CLI, API không, báo tài liệu cũ hoặc thiếu kèm bằng chứng. Không gộp hay sắp xếp lại.                                                                                                                                                            |
|  3  | [**ln-610-docs-auditor**](https://skills.sh/levnikolaevich/claude-code-skills/ln-610-docs-auditor)                       | `levnikolaevich/claude-code-skills` |      315 |      599 | Điều phối các skill con ln-611 đến ln-614 để rà cấu trúc, mức liên quan và độ chính xác. Snyk báo "Warn".                                                                                                                                                                                              |
|  4  | [**consolidate-docs**](https://skills.sh/bobalazek/skills/consolidate-docs)                                              | `bobalazek/skills`                  |        5 |        — | Sát nhu cầu nhất: liệt kê tài liệu, đối chiếu với code, gán mỗi loại thông tin một chỗ duy nhất, gộp phần trùng, sửa link sau khi di chuyển. Chưa được kiểm chứng, cần đọc mã nguồn trước khi dùng.                                                                                                    |

**Lưu ý khi đọc số liệu:**

- Sao GitHub là của cả repo, không phải của riêng skill. Ví dụ `awesome-copilot` có 41.9K sao vì là repo tổng hợp hàng trăm skill, còn bản thân `docs-sync-audit` chỉ có 119 lượt cài.
- skills.sh không có điểm đánh giá hay review cho từng skill, chỉ có lượt cài, nguồn và kết quả quét bảo mật.

**Đã loại:** `anthropics/knowledge-work-plugins@documentation`, `github/awesome-copilot@documentation-writer` và các skill `technical-writing`. Các skill này hướng dẫn viết tài liệu mới, không rà soát bộ tài liệu có sẵn.

### Đã chọn và cài đặt

`developer-docs-structure-audit` được cài ở cấp user ngày 2026-12-07 để dùng thử, chưa thêm vào `shared/skills.txt`:

```bash
npx skills add samber/developer-relations-skills@developer-docs-structure-audit -g -y
```

- **Lý do chọn:** được dùng nhiều nhất trong nhóm, và bổ sung phần tổ chức lại cấu trúc mà `addyosmani/agent-skills@documentation-and-adrs` (đang dùng thử, lo việc phát hiện tài liệu lệch so với code) còn thiếu. `docs-sync-audit` bị bỏ vì trùng với phần đó.
- **Quét bảo mật khi cài:** Gen: Safe · Socket: 0 alerts · Snyk: Low Risk.
- **Cách dùng:** yêu cầu "audit cấu trúc docs" và chỉ rõ thư mục, ví dụ `docs/` của workspace hoặc của một ứng dụng.
- **Ràng buộc:** khi đề xuất của skill khác quy ước trong [`shared/agents/docs-structure.md`](../../../docs/agents/docs-structure.md) (`docs/canonical/` và `docs/supporting/`), quy ước của repo được ưu tiên.
- **Việc gộp phần trùng và dọn tài liệu cũ:** chưa có skill đủ tin cậy. Có thể làm thủ công, hoặc dựa trên `consolidate-docs` để viết một skill riêng cho workspace.

### Tra cứu bổ sung: review, lọc trùng, chuẩn hóa, hệ thống lại tài liệu

Tra cứu thêm ngày 2026-12-07 trên skills.sh với các từ khóa: docs review, duplicate, deduplicate, style guide, docs lint, Diátaxis, cleanup, reorganize, maintenance, living documentation. skillsmp.com vẫn chặn truy cập tự động (HTTP 403 ngay từ trang chủ).

**Kết luận:** không có skill nào làm đủ cả 5 việc. Skill phù hợp nhất cho từng việc:

| Việc cần làm          | Skill                                                                                                          | Lượt cài | Sao repo | Quét bảo mật          | Ghi chú                                                                                                                        |
| :-------------------- | :------------------------------------------------------------------------------------------------------------- | -------: | -------: | :-------------------- | :----------------------------------------------------------------------------------------------------------------------------- |
| Review tài liệu       | [`metabase/metabase@docs-review`](https://skills.sh/metabase/metabase/docs-review)                             |       2K |    50.8K | Snyk: Warn            | Review theo PR hoặc local, nhưng áp style guide riêng của Metabase. Hợp làm mẫu để tự viết skill.                              |
| Tìm điểm trùng lặp    | [`affaan-m/ecc@knowledge-ops`](https://skills.sh/affaan-m/ecc/knowledge-ops)                                   |     7.1K |     317K | Snyk: Warn            | Có lọc trùng và sắp xếp lại, nhưng thiết kế cho knowledge base (MCP memory, Supabase…), không phải thư mục `docs/` trong repo. |
| Chuẩn hóa văn phong   | [`vercel-labs/agent-skills@writing-guidelines`](https://skills.sh/vercel-labs/agent-skills/writing-guidelines) |     150K |    35.5K | Snyk: Warn            | Báo lỗi dạng file:dòng, bộ quy tắc tải từ GitHub mỗi lần chạy. Trùng với `lean-writing`.                                       |
| Hệ thống lại cấu trúc | [`mcollina/skills@documentation`](https://skills.sh/mcollina/skills/documentation)                             |     2.1K |       2K | Cả 3 đều Pass         | Dùng Diátaxis, hỗ trợ tái cấu trúc tài liệu có sẵn, hỏi lại trước khi viết.                                                    |
| Hệ thống lại cấu trúc | `developer-docs-structure-audit`                                                                               |    13.8K |       21 | Safe / 0 alerts / Low | **Đã cài** (xem mục trên).                                                                                                     |
| Tổng hợp, gộp lại     | không có skill đủ tin cậy                                                                                      |          |          |                       | `bobalazek/skills@consolidate-docs` sát nhất nhưng chỉ 5 lượt cài.                                                             |

**Đã loại:**

- `zernie/vigiles@linter-docs`: tra cứu luật ESLint/Ruff, không liên quan đến tài liệu.
- `anthropics/knowledge-work-plugins@knowledge-synthesis`: tổng hợp kết quả tìm kiếm từ chat và email.
- `trogonstack/agentskills@diataxis-organize-docs` (63 lượt cài) và `levnikolaevich/claude-code-skills@ln-611-docs-structure-auditor` (256 lượt cài): quá ít người dùng.

**Skill đã có sẵn cho từng việc:**

| Việc                                | Skill                                                                                                                                                                         |
| :---------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Hệ thống lại cấu trúc               | `developer-docs-structure-audit`                                                                                                                                              |
| Phát hiện tài liệu lệch so với code | `documentation-and-adrs`                                                                                                                                                      |
| Chuẩn hóa văn phong                 | `lean-writing`                                                                                                                                                                |
| Chuẩn hóa thuật ngữ (GLOSSARY.md)   | `domain-modeling`                                                                                                                                                             |
| **Tìm trùng lặp, gộp tài liệu**     | **Còn thiếu.** Đề xuất tự viết một skill riêng cho workspace, lấy ý tưởng từ `consolidate-docs` và `knowledge-ops`, bám theo quy ước `docs/canonical/` và `docs/supporting/`. |

## Bộ skill `obra/superpowers`

[`obra/superpowers`](https://github.com/obra/superpowers): khoảng 334K sao GitHub, giấy phép MIT, cập nhật gần nhất 2026-12-06. Đây là bộ quy trình phát triển phần mềm (lên ý tưởng → lập kế hoạch → triển khai → kiểm tra → review). **Bộ này không có skill nào về tài liệu.**

Workspace đã chuẩn hóa theo bộ Matt Pocock (`shared/skills.txt`), nên chỉ cài các skill không trùng, tránh hai skill cùng mục đích tranh nhau kích hoạt.

### Đã cài (2026-12-07)

Cài ở cấp user cho Claude Code, Codex và GitHub Copilot. Chưa thêm vào `shared/skills.txt`.

```bash
npx skills add obra/superpowers -g -y -a claude-code codex github-copilot \
  -s verification-before-completion receiving-code-review using-git-worktrees \
     subagent-driven-development dispatching-parallel-agents
```

| Skill                            | Tác dụng                                                      |
| :------------------------------- | :------------------------------------------------------------ |
| `verification-before-completion` | Agent phải chạy kiểm tra và có bằng chứng trước khi báo xong. |
| `receiving-code-review`          | Agent xử lý góp ý review có phản biện, không sửa máy móc.     |
| `using-git-worktrees`            | Tách việc vào một git worktree riêng.                         |
| `subagent-driven-development`    | Chia kế hoạch cho nhiều subagent làm, có bước review.         |
| `dispatching-parallel-agents`    | Chạy song song các việc độc lập.                              |

### Cố ý không cài

| Skill superpowers                | Lý do                                                                                                        |
| :------------------------------- | :----------------------------------------------------------------------------------------------------------- |
| `test-driven-development`        | Trùng `tdd`.                                                                                                 |
| `systematic-debugging`           | Trùng `diagnosing-bugs`.                                                                                     |
| `requesting-code-review`         | Trùng `code-review`.                                                                                         |
| `brainstorming`, `writing-plans` | Trùng `grilling`, `to-spec`, `to-tickets`.                                                                   |
| `writing-skills`                 | Trùng `writing-for-agents`.                                                                                  |
| `executing-plans`                | Bắt buộc gọi các skill trùng ở trên.                                                                         |
| `finishing-a-development-branch` | Có lựa chọn merge thẳng trên máy, trái với git flow (PR vào `dev`, merge squash). Workspace đã có `ship-pr`. |
| `using-superpowers`              | Bắt agent kiểm tra skill trước mọi phản hồi và ưu tiên skill superpowers, dễ gây tranh nhau kích hoạt.       |
| `diagnosing-superpowers`         | Chỉ dùng khi bật cả bộ.                                                                                      |

### Lưu ý

- `receiving-code-review` bị Snyk cảnh báo mức MEDIUM ([chi tiết](https://skills.sh/obra/superpowers/receiving-code-review/security/snyk)). Đọc qua không thấy lệnh tải nội dung lạ; có thể do skill đọc bình luận review trên GitHub qua `gh api`.
- `using-git-worktrees` tự thêm thư mục worktree vào `.gitignore` và commit nếu chưa có. Quy tắc git của từng repo được ưu tiên.
- `be-demo/` có bản riêng của `verification-before-completion` và `subagent-driven-development`. Khi làm việc trong `be-demo/`, bản của repo được dùng.

## Phụ lục: Skill theo repo, agent và phiên bản nguồn

Mỗi dòng tương ứng một mục trong `skills-lock.json`. `Version metadata` lấy từ `SKILL.md` nếu có. `Commit cài` là SHA được ghim; `HEAD mới nhất` là commit đầu nhánh mặc định của repo nguồn tại ngày rà soát. `HEAD khác` không đồng nghĩa skill chắc chắn đã đổi nội dung. Hash trống hoặc commit thiếu được giữ nguyên trạng thái không xác định.

| Repo                      | Skill                                  | Agent mirror                | Version metadata        | Nguồn                                          | Commit cài                                 | HEAD mới nhất                              | Đối chiếu commit                  | Fingerprint lock                                                   |
| ------------------------- | -------------------------------------- | --------------------------- | ----------------------- | ---------------------------------------------- | ------------------------------------------ | ------------------------------------------ | --------------------------------- | ------------------------------------------------------------------ |
| `be-demo`                 | `api-and-interface-design`             | Codex, Claude Code, Copilot | `Không khai báo semver` | `addyosmani/agent-skills`                      | `57d90c8b288b6d87787e6451f24af6e095ef4488` | `57d90c8b288b6d87787e6451f24af6e095ef4488` | Trùng HEAD                        | `f8cb4ee59fe787bf94bfe40086ca4652d3cb738e16805d10acca2da3b80a001e` |
| `be-demo`                 | `api-security-review`                  | Codex, Claude Code, Copilot | `Không khai báo semver` | `OWASP/secure-agent-playbook`                  | `65d4efd2cd0b081d52101e9708792b944e4ddebb` | `65d4efd2cd0b081d52101e9708792b944e4ddebb` | Trùng HEAD                        | `3278d70ea006ffb3c0457114fae4fa45263fefadec48d08487969aba195aa673` |
| `be-demo`                 | `code-review`                          | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills`                            | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `0754aabfc90c431bd4c6136283c4f950deaec881673747d2e4ea01c5d6081e39` |
| `be-demo`                 | `codebase-design`                      | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills`                            | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `d40f025dc1b0f2020663260f38f2bcb8d6ed3523afb11e5fda624b01238677e8` |
| `be-demo`                 | `diagnosing-bugs`                      | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills`                            | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `87c78ae966e591f9ceb177789cc5cc9de69277cd26679ffd36ca5300f430d513` |
| `be-demo`                 | `docker-compose-patterns`              | Codex, Claude Code, Copilot | `Không khai báo semver` | `docker/skills`                                | `caeee2024f7527d890a29dd1732b62a112f56d0e` | `ce4693b88722334625780ca8e9d54201b2d96f6d` | HEAD khác; chưa so nội dung skill | `fd752b44e789bbf42f8c0edd92df89c84871d46aee92785230e5260f866e8f99` |
| `be-demo`                 | `domain-modeling`                      | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills`                            | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `0309daaa3e5520b6a1d9c8496bb20284c478748148910730294311ee5690e364` |
| `be-demo`                 | `finishing-a-development-branch`       | Codex, Claude Code, Copilot | `Không khai báo semver` | `sickn33/agentic-awesome-skills`               | `55d9399a4ea05dccbfccfa63ad430478c74ca1e9` | `87b76a6084fa1f194041f2bf931451a248c8a662` | HEAD khác; chưa so nội dung skill | `Không có hash trong lock`                                         |
| `be-demo`                 | `github-actions-hardening`             | Codex, Claude Code, Copilot | `Không khai báo semver` | `github/awesome-copilot`                       | `43a11657b19afaa96568f4736a14f80583b8f583` | `43a11657b19afaa96568f4736a14f80583b8f583` | Trùng HEAD                        | `ce7df8e90622480a41ffae4a81c78dbf4de3a6965cc21a91693efdf15fb3284c` |
| `be-demo`                 | `grill-with-docs`                      | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills`                            | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `02e258f41d210f9b2e7cce9faf62b3c59e8fcebe5d2736369c3cd07d471324f8` |
| `be-demo`                 | `grilling`                             | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills`                            | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `2ec305e94fd9cc7fb73af2d068c70ab9afe7f9a90d5a0dfb982b00a8f8f350a3` |
| `be-demo`                 | `implement`                            | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills`                            | `5863806dd4e15c63174bee4e7515a4256792ecfa` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `Không có hash trong lock`                                         |
| `be-demo`                 | `nestjs-best-practices`                | Codex, Claude Code, Copilot | `1.2.0`                 | `Kadajett/agent-nestjs-skills`                 | `3986e0cede33958e000f959031cbee0cd83c2941` | `3986e0cede33958e000f959031cbee0cd83c2941` | Trùng HEAD                        | `15dfabf74412bab8e6232cbe111b56048aac496d2f151a08995f305475d82fad` |
| `be-demo`                 | `prisma-cli`                           | Codex, Claude Code, Copilot | `7.9.1`                 | `prisma/skills`                                | `Không có commit`                          | `8bc720f16102b3acce16e789c027f19b26492e87` | Không thể so: lock thiếu commit   | `Không có hash trong lock`                                         |
| `be-demo`                 | `prisma-client-api`                    | Codex, Claude Code, Copilot | `7.9.1`                 | `prisma/skills`                                | `Không có commit`                          | `8bc720f16102b3acce16e789c027f19b26492e87` | Không thể so: lock thiếu commit   | `Không có hash trong lock`                                         |
| `be-demo`                 | `prisma-compute`                       | Codex, Claude Code, Copilot | `1.5.1`                 | `prisma/skills`                                | `Không có commit`                          | `8bc720f16102b3acce16e789c027f19b26492e87` | Không thể so: lock thiếu commit   | `Không có hash trong lock`                                         |
| `be-demo`                 | `prisma-database-setup`                | Codex, Claude Code, Copilot | `8.0.0`                 | `prisma/skills`                                | `a6f192959cf43b08aa330fe1ffca090267215812` | `8bc720f16102b3acce16e789c027f19b26492e87` | HEAD khác; chưa so nội dung skill | `79848d903a92d69c3ee173fe26e565381b7b8a2ca66f82da156093e981087ce5` |
| `be-demo`                 | `prisma-driver-adapter-implementation` | Codex, Claude Code, Copilot | `7.9.1`                 | `prisma/skills`                                | `Không có commit`                          | `8bc720f16102b3acce16e789c027f19b26492e87` | Không thể so: lock thiếu commit   | `Không có hash trong lock`                                         |
| `be-demo`                 | `prisma-mongodb-upgrade`               | Codex, Claude Code, Copilot | `0.1.0`                 | `prisma/skills`                                | `Không có commit`                          | `8bc720f16102b3acce16e789c027f19b26492e87` | Không thể so: lock thiếu commit   | `Không có hash trong lock`                                         |
| `be-demo`                 | `prisma-postgres`                      | Codex, Claude Code, Copilot | `7.9.1`                 | `prisma/skills`                                | `Không có commit`                          | `8bc720f16102b3acce16e789c027f19b26492e87` | Không thể so: lock thiếu commit   | `Không có hash trong lock`                                         |
| `be-demo`                 | `prisma-postgres-setup`                | Codex, Claude Code, Copilot | `1.1.0`                 | `prisma/skills`                                | `Không có commit`                          | `8bc720f16102b3acce16e789c027f19b26492e87` | Không thể so: lock thiếu commit   | `Không có hash trong lock`                                         |
| `be-demo`                 | `prisma-upgrade-v7`                    | Codex, Claude Code, Copilot | `7.6.0`                 | `prisma/skills`                                | `Không có commit`                          | `8bc720f16102b3acce16e789c027f19b26492e87` | Không thể so: lock thiếu commit   | `Không có hash trong lock`                                         |
| `be-demo`                 | `subagent-driven-development`          | Codex, Claude Code, Copilot | `Không khai báo semver` | `sickn33/agentic-awesome-skills`               | `55d9399a4ea05dccbfccfa63ad430478c74ca1e9` | `87b76a6084fa1f194041f2bf931451a248c8a662` | HEAD khác; chưa so nội dung skill | `Không có hash trong lock`                                         |
| `be-demo`                 | `supabase-postgres-best-practices`     | Codex, Claude Code, Copilot | `1.1.1`                 | `supabase/agent-skills`                        | `c9be0e931b7930f7d02126d04774d904c381e7d7` | `c9be0e931b7930f7d02126d04774d904c381e7d7` | Trùng HEAD                        | `3eb972c2d7c818e544e35cc33ea8d7147d4d78ae08142ef40037b0fbac7a2505` |
| `be-demo`                 | `systematic-debugging`                 | Codex, Claude Code, Copilot | `Không khai báo semver` | `sickn33/agentic-awesome-skills`               | `55d9399a4ea05dccbfccfa63ad430478c74ca1e9` | `87b76a6084fa1f194041f2bf931451a248c8a662` | HEAD khác; chưa so nội dung skill | `Không có hash trong lock`                                         |
| `be-demo`                 | `tdd`                                  | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills`                            | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `e3e0f78ff1c2d52ffefa0378baa1e80e129d359288cf9a56f4e59afcd2aac86c` |
| `be-demo`                 | `to-spec`                              | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills`                            | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `eb934b5eda9523c7853a2741544bd4721ee1bea471f5a04f8397827f67bdbdda` |
| `be-demo`                 | `to-tickets`                           | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills`                            | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `47fd8213fdeb06518742443d9acee53deeded22572a88d8528dfca523234503b` |
| `be-demo`                 | `verification-before-completion`       | Codex, Claude Code, Copilot | `Không khai báo semver` | `sickn33/agentic-awesome-skills`               | `55d9399a4ea05dccbfccfa63ad430478c74ca1e9` | `87b76a6084fa1f194041f2bf931451a248c8a662` | HEAD khác; chưa so nội dung skill | `Không có hash trong lock`                                         |
| `be-demo`                 | `vitest`                               | Codex, Claude Code, Copilot | `2026.10.23`            | `antfu/skills`                                 | `4a6bb39e7b45e26402eb215393c51ccf5df1ca4c` | `891e3274dce6202665d6ad8bf5c5e629c102f31f` | HEAD khác; chưa so nội dung skill | `bd95e41d66d76da9008893c9bc48c30f0a68f352cd2b00017767f5e4c129501d` |
| `cms`                     | `api-security-review`                  | Codex, Claude Code, Copilot | `Không khai báo semver` | `OWASP/secure-agent-playbook`                  | `65d4efd2cd0b081d52101e9708792b944e4ddebb` | `65d4efd2cd0b081d52101e9708792b944e4ddebb` | Trùng HEAD                        | `3278d70ea006ffb3c0457114fae4fa45263fefadec48d08487969aba195aa673` |
| `cms`                     | `code-review`                          | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills`                            | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `0754aabfc90c431bd4c6136283c4f950deaec881673747d2e4ea01c5d6081e39` |
| `cms`                     | `codebase-design`                      | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills`                            | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `d40f025dc1b0f2020663260f38f2bcb8d6ed3523afb11e5fda624b01238677e8` |
| `cms`                     | `diagnosing-bugs`                      | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills`                            | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `87c78ae966e591f9ceb177789cc5cc9de69277cd26679ffd36ca5300f430d513` |
| `cms`                     | `domain-modeling`                      | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills`                            | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `0309daaa3e5520b6a1d9c8496bb20284c478748148910730294311ee5690e364` |
| `cms`                     | `grill-with-docs`                      | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills`                            | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `02e258f41d210f9b2e7cce9faf62b3c59e8fcebe5d2736369c3cd07d471324f8` |
| `cms`                     | `grilling`                             | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills`                            | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `2ec305e94fd9cc7fb73af2d068c70ab9afe7f9a90d5a0dfb982b00a8f8f350a3` |
| `cms`                     | `playwright-best-practices`            | Codex, Claude Code, Copilot | `1.2`                   | `currents-dev/playwright-best-practices-skill` | `0b75b5835a87de1fdd202ba965f3bc5a27738fdf` | `0b75b5835a87de1fdd202ba965f3bc5a27738fdf` | Trùng HEAD                        | `111e9d3e9d63dea34814120fb6583c0b28ee45371662801d8e8d8bdf4b05dcb0` |
| `cms`                     | `tdd`                                  | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills`                            | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `e3e0f78ff1c2d52ffefa0378baa1e80e129d359288cf9a56f4e59afcd2aac86c` |
| `cms`                     | `to-spec`                              | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills`                            | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `eb934b5eda9523c7853a2741544bd4721ee1bea471f5a04f8397827f67bdbdda` |
| `cms`                     | `to-tickets`                           | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills`                            | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `47fd8213fdeb06518742443d9acee53deeded22572a88d8528dfca523234503b` |
| `cms`                     | `vue-best-practices`                   | Codex, Claude Code, Copilot | `19.1.0`                | `vuejs-ai/skills`                              | `198f0cd8f7f9c0a3d9b566ccc16de6677519ee78` | `198f0cd8f7f9c0a3d9b566ccc16de6677519ee78` | Trùng HEAD                        | `2b4ee45c8b9d77d99896c510ca1c0ecb56914b7bdda84dcbd872f3941d3b9f54` |
| `cms`                     | `vue-testing-best-practices`           | Codex, Claude Code, Copilot | `1.0.0`                 | `vuejs-ai/skills`                              | `198f0cd8f7f9c0a3d9b566ccc16de6677519ee78` | `198f0cd8f7f9c0a3d9b566ccc16de6677519ee78` | Trùng HEAD                        | `f4dc766acbf3883e5840669dbc347d519b084f559db6704ea6257b8e2443cdec` |
| `fe-ecommerce-nike-style` | `animation-vocabulary`                 | Codex                       | `Không khai báo semver` | `emilkowalski/skills`                          | `107aeda7d9886d25bb812097a30a05bda3e5a92f` | `f2a50de0df80919bea4a498af1c7d2b38bce5ebf` | HEAD khác; chưa so nội dung skill | `9c7f01918f4bacf2378c8644155f3cfc875244afba6047feac7e1bda8b65eefd` |
| `fe-ecommerce-nike-style` | `api-security-review`                  | Codex, Claude Code, Copilot | `Không khai báo semver` | `OWASP/secure-agent-playbook`                  | `65d4efd2cd0b081d52101e9708792b944e4ddebb` | `65d4efd2cd0b081d52101e9708792b944e4ddebb` | Trùng HEAD                        | `3278d70ea006ffb3c0457114fae4fa45263fefadec48d08487969aba195aa673` |
| `fe-ecommerce-nike-style` | `apple-design`                         | Codex                       | `Không khai báo semver` | `emilkowalski/skills`                          | `56de6f5d6642f761b5e17629fccf53e303b3da9b` | `f2a50de0df80919bea4a498af1c7d2b38bce5ebf` | HEAD khác; chưa so nội dung skill | `4752d2d4207173cf812960e8c1308103aab1786a4919e571d6722653f56b9696` |
| `fe-ecommerce-nike-style` | `code-review`                          | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills`                            | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `0754aabfc90c431bd4c6136283c4f950deaec881673747d2e4ea01c5d6081e39` |
| `fe-ecommerce-nike-style` | `codebase-design`                      | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills`                            | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `d40f025dc1b0f2020663260f38f2bcb8d6ed3523afb11e5fda624b01238677e8` |
| `fe-ecommerce-nike-style` | `diagnosing-bugs`                      | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills`                            | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `87c78ae966e591f9ceb177789cc5cc9de69277cd26679ffd36ca5300f430d513` |
| `fe-ecommerce-nike-style` | `domain-modeling`                      | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills`                            | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `0309daaa3e5520b6a1d9c8496bb20284c478748148910730294311ee5690e364` |
| `fe-ecommerce-nike-style` | `emil-design-eng`                      | Codex                       | `Không khai báo semver` | `emilkowalski/skills`                          | `86cf9f7d91c6de0215cbb2e36fccfe6c8127a841` | `f2a50de0df80919bea4a498af1c7d2b38bce5ebf` | HEAD khác; chưa so nội dung skill | `d80dbb053bf35f3ef9f3ffe493054b76d93f4ae5e2c85a97ee1222677471a622` |
| `fe-ecommerce-nike-style` | `find-animation-opportunities`         | Codex                       | `Không khai báo semver` | `emilkowalski/skills`                          | `86cf9f7d91c6de0215cbb2e36fccfe6c8127a841` | `f2a50de0df80919bea4a498af1c7d2b38bce5ebf` | HEAD khác; chưa so nội dung skill | `e62e151525e9269ab118aeeff57cc121aa2923091ff75a85c523a35a01fad20c` |
| `fe-ecommerce-nike-style` | `frontend-a11y`                        | Codex, Claude Code, Copilot | `Không khai báo semver` | `affaan-m/ECC`                                 | `4adeee6732a12d1540f49a4d50a38ce8c97f9a53` | `4adeee6732a12d1540f49a4d50a38ce8c97f9a53` | Trùng HEAD                        | `a75b4ef44b6b14f0eef8e48238f6e8e15c44cf3d329bf517e6bbc471de74efd2` |
| `fe-ecommerce-nike-style` | `grill-with-docs`                      | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills`                            | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `02e258f41d210f9b2e7cce9faf62b3c59e8fcebe5d2736369c3cd07d471324f8` |
| `fe-ecommerce-nike-style` | `grilling`                             | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills`                            | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `2ec305e94fd9cc7fb73af2d068c70ab9afe7f9a90d5a0dfb982b00a8f8f350a3` |
| `fe-ecommerce-nike-style` | `hallmark`                             | Codex                       | `1.1.0`                 | `nutlope/hallmark`                             | `aeb42fb354ff4efa36ab475773a082315a3af2ce` | `04977e15f3dfd6ee4b74c887dac3eb52665d6c92` | HEAD khác; chưa so nội dung skill | `21dd43ff72ea3aaef39289d464fe942a9673a9138264c814b21339b67756c261` |
| `fe-ecommerce-nike-style` | `improve-animations`                   | Codex                       | `Không khai báo semver` | `emilkowalski/skills`                          | `86cf9f7d91c6de0215cbb2e36fccfe6c8127a841` | `f2a50de0df80919bea4a498af1c7d2b38bce5ebf` | HEAD khác; chưa so nội dung skill | `d1fd903616de3877eb28102be78a19f0585f09e073d719dae2485960317e8c87` |
| `fe-ecommerce-nike-style` | `pick-ui-library`                      | Codex                       | `Không khai báo semver` | `emilkowalski/skills`                          | `f6f79ca1d8e9e2d82c8b90d7481b70ca66f4adfb` | `f2a50de0df80919bea4a498af1c7d2b38bce5ebf` | HEAD khác; chưa so nội dung skill | `cbfae520514ad32123b55dc8e7fd28ab909ee1ace522744b4e4d447238e04cd9` |
| `fe-ecommerce-nike-style` | `playwright-best-practices`            | Codex, Claude Code, Copilot | `1.2`                   | `currents-dev/playwright-best-practices-skill` | `0b75b5835a87de1fdd202ba965f3bc5a27738fdf` | `0b75b5835a87de1fdd202ba965f3bc5a27738fdf` | Trùng HEAD                        | `111e9d3e9d63dea34814120fb6583c0b28ee45371662801d8e8d8bdf4b05dcb0` |
| `fe-ecommerce-nike-style` | `prototype`                            | Codex                       | `Không khai báo semver` | `emilkowalski/skills`                          | `70744e3816f1d93eafb697161a8b880a7384c5ff` | `f2a50de0df80919bea4a498af1c7d2b38bce5ebf` | HEAD khác; chưa so nội dung skill | `77681eb9f09521896cf4246247857fd28a8fabdb89de7f865d281e05ba299196` |
| `fe-ecommerce-nike-style` | `review-animations`                    | Codex                       | `Không khai báo semver` | `emilkowalski/skills`                          | `86cf9f7d91c6de0215cbb2e36fccfe6c8127a841` | `f2a50de0df80919bea4a498af1c7d2b38bce5ebf` | HEAD khác; chưa so nội dung skill | `afcbbacb346bc1ac4e0098ed90cfe53df4b95abcde752fb4865adc815b6c0636` |
| `fe-ecommerce-nike-style` | `tanstack-query`                       | Codex, Claude Code, Copilot | `Không khai báo semver` | `tanstack-skills/tanstack-skills`              | `6f5521ecbdfbfa3d54d335eba6c8b4df0b804c03` | `6f5521ecbdfbfa3d54d335eba6c8b4df0b804c03` | Trùng HEAD                        | `b27696896a18acff7cb9099d753effb74bdf4b4339881f941fea4cca56abb1fa` |
| `fe-ecommerce-nike-style` | `tdd`                                  | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills`                            | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `e3e0f78ff1c2d52ffefa0378baa1e80e129d359288cf9a56f4e59afcd2aac86c` |
| `fe-ecommerce-nike-style` | `to-spec`                              | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills`                            | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `eb934b5eda9523c7853a2741544bd4721ee1bea471f5a04f8397827f67bdbdda` |
| `fe-ecommerce-nike-style` | `to-tickets`                           | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills`                            | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `47fd8213fdeb06518742443d9acee53deeded22572a88d8528dfca523234503b` |
| `fe-ecommerce-nike-style` | `vercel-react-best-practices`          | Codex, Claude Code, Copilot | `1.0.0`                 | `vercel-labs/agent-skills`                     | `5a37a6329fbad3666c3207392a6a7c0110e92efb` | `5a37a6329fbad3666c3207392a6a7c0110e92efb` | Trùng HEAD                        | `7991ed4fbecdac23f47c1a40c243e00a212a9e7f3604db93959b3ae11dffe299` |

### Lưu ý về độ mới

- Các repo nguồn được tra HEAD nhánh mặc định bằng GitHub API ngày **2026-12-06**.
- Với lock pin trùng HEAD, phiên bản nguồn của repo đúng bằng HEAD tại thời điểm kiểm tra.
- Với lock pin khác HEAD, có commit mới hơn/khác trong repo nguồn; cần so nội dung đúng thư mục skill trước khi kết luận bản skill đã cũ. Tài liệu này không đánh dấu “cần cập nhật” chỉ dựa trên việc SHA khác.
- Skill toàn cục không khớp fingerprint lockfile vẫn có thể là bản hợp lệ, nhưng không đủ bằng chứng để truy ngược nguồn/commit. Muốn có version/upstream chính xác cần cài lại từ nguồn đã xác định và dùng lockfile.
- Khi kiểm tra lại ngày 2026-12-06, worktree Backend sạch và các bản mirror hiện có khớp giữa ba thư mục. Xem trạng thái hiện tại của repo nếu đọc tài liệu sau ngày này.
