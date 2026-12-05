# Danh mục kỹ năng AI và cách sử dụng

**Ngày rà soát:** 2026-12-06

**Phạm vi:** Kiểm kê các thư mục kỹ năng toàn cục của agent tìm thấy trên máy, plugin Claude Code, cùng các kỹ năng được khóa trong Backend, CMS và Storefront. Bỏ qua cache và worktree tạm. Số liệu phản ánh trạng thái ngày rà soát; việc có tệp không đảm bảo agent đã nạp kỹ năng trong phiên đang mở.

## Tình trạng cài đặt theo agent

| Agent/phạm vi | Số kỹ năng tìm thấy | Đường dẫn đã kiểm tra |
|---|---:|---|
| Codex, thư mục dùng chung | 101 | `~/.agents/skills/` |
| Claude Code | 101 | `~/.claude/skills/` |
| Codex, kỹ năng hệ thống | 6 | `~/.codex/skills/.system/` |
| Cursor | 8 | `~/.cursor/skills/` |
| OpenCode | 1 | `~/.config/opencode/skills/` |
| Gemini CLI | 8 | `~/.gemini/skills/` |
| Factory Droid | 7 | `~/.factory/skills/` |
| Continue | 7 | `~/.continue/skills/` |
| Roo Code | 7 | `~/.roo/skills/` |
| Kiro CLI | 1 | `~/.kiro/skills/` |
| Augment | 7 | `~/.augment/skills/` |
| GitHub Copilot, toàn cục | 0 được phát hiện | `~/.copilot/skills/` không tồn tại khi kiểm tra |

| Repo | Tổng skill trong lockfile | Codex | Claude Code | GitHub Copilot |
|---|---:|---:|---:|---:|
| Backend (`be-demo/`) | 30 | 30 | 30 | 30 |
| CMS (`cms/`) | 13 | 13 | 13 | 13 |
| Storefront (`fe-ecommerce-nike-style/`) | 23 | 23 | 14 | 14 |

| Plugin Claude Code | Phạm vi/trạng thái ghi nhận | Phiên bản |
|---|---|---|
| `superpowers@claude-plugins-official` | Bật ở phạm vi người dùng | `7.0.2` |
| `document-skills` | Bật ở phạm vi người dùng và cục bộ | Không có semver trong kết quả kiểm tra |
| `example-skills` | Bật ở phạm vi người dùng | Không có semver trong kết quả kiểm tra |

### Cách hiểu trạng thái

- Thư mục `~/.claude/skills/` có 101 kỹ năng; các kỹ năng dùng chung được liên kết tới `~/.agents/skills/`. Các thư mục agent khác được kiểm kê riêng, không suy luận rằng mọi agent đã nạp tệp đó trong phiên.
- GitHub Copilot không có thư mục kỹ năng toàn cục trong lần kiểm tra này; các số liệu của Copilot trong ba repo là kỹ năng được mirror trong repo, không phải cài toàn cục.
- `skills-lock.json` của mỗi ứng dụng là bằng chứng cho nguồn, commit cài, fingerprint và các đường dẫn agent đã mirror. Một số mục Prisma thiếu commit hoặc fingerprint.
- Với skill không có semver, commit trong lockfile là phiên bản nguồn được ghim. HEAD nhánh mặc định của repo nguồn được tra cứu ngày rà soát; HEAD khác commit cài chỉ cho biết repo đã có commit mới hơn/khác, **không chứng minh nội dung skill đó đã thay đổi**.
- Nếu `SKILL.md` khai báo `version` trong metadata, phụ lục ghi riêng giá trị đó; giá trị này không thay thế commit nguồn trong lockfile.
- Với skill toàn cục không khớp fingerprint trong lockfile ứng dụng, ghi fingerprint nội dung để nhận diện bản đang có; nếu không xác định được nguồn thì không thể xác định commit cài hoặc phiên bản upstream mới nhất.
- Các bảng chức năng bên dưới mô tả những kỹ năng được đề cập trước đó; phụ lục sau tài liệu liệt kê toàn bộ skill toàn cục và toàn bộ mục trong ba lockfile.
- Lần rà soát phát hiện `be-demo/` có thay đổi chưa commit: lockfile, ba skill mới và các tệp hướng dẫn agent. Theo phạm vi đã xác nhận, số liệu phản ánh worktree hiện tại; ba skill mới đã có trong Codex, Claude Code và Copilot nhưng chưa được commit.

## Chức năng và cách dùng từng kỹ năng

Kỹ năng có thể tự kích hoạt theo yêu cầu viết bằng ngôn ngữ tự nhiên. Nếu agent không tự chọn, hãy nêu tên kỹ năng trong yêu cầu. Cú pháp dấu gạch chéo có thể khác nhau tùy agent và tùy việc cài dưới dạng plugin hay tệp kỹ năng thông thường.

### Tìm kiếm, trình duyệt, tài liệu và quy trình kỹ thuật

| Kỹ năng hoặc lệnh | Chức năng | Ví dụ sử dụng |
|---|---|---|
| `find-skills` | Tìm kỹ năng agent phù hợp với một việc cần làm. | Yêu cầu: “Dùng `find-skills` tìm kỹ năng hỗ trợ migration Prisma.” |
| `agent-browser` | Điều khiển trình duyệt bằng terminal và đọc trang dưới dạng cây trợ năng. | Trước khi thao tác, chạy `agent-browser skills get core`; sau đó dùng `agent-browser open …`, `snapshot` và các lệnh tương tác. |
| `document-skills` | Gói plugin Anthropic hỗ trợ xử lý tài liệu. | Yêu cầu Claude dùng kỹ năng PDF, Word, PowerPoint hoặc bảng tính phù hợp với tệp. |
| `docx` | Tạo, đọc, chỉnh sửa và định dạng tài liệu Word. | Yêu cầu chỉnh sửa hoặc tạo tệp `.docx`. |
| `pdf` | Đọc, trích xuất, tạo hoặc xử lý tài liệu PDF. | Yêu cầu trích xuất thông tin từ PDF hoặc tạo PDF. |
| `pptx` | Tạo, đọc và chỉnh sửa bản trình chiếu PowerPoint. | Yêu cầu tạo hoặc sửa tệp `.pptx`. |
| `xlsx` | Tạo, đọc, chỉnh sửa và phân tích bảng tính. | Yêu cầu xử lý tệp `.xlsx`, `.csv` hoặc `.tsv`. |
| `example-skills` | Gói plugin Anthropic chứa các kỹ năng mẫu. | Hỏi tên kỹ năng mẫu muốn dùng hoặc yêu cầu agent tìm kỹ năng mẫu phù hợp. |
| `superpowers:brainstorming` | Làm rõ vấn đề và thiết kế giải pháp trước khi triển khai. | Bắt đầu yêu cầu tính năng bằng `/superpowers:brainstorming`. |
| `superpowers:using-git-worktrees` | Tách công việc vào Git worktree riêng. | Dùng sau khi thống nhất thiết kế nếu cần môi trường làm việc tách biệt. |
| `superpowers:writing-plans` | Tạo kế hoạch triển khai theo từng bước. | Yêu cầu lập kế hoạch sau khi duyệt thiết kế. |
| `superpowers:subagent-driven-development` | Thực hiện kế hoạch bằng các subagent tập trung, có bước review. | Dùng khi kế hoạch phù hợp để chia việc cho subagent. |
| `superpowers:executing-plans` | Thực hiện kế hoạch ngay trong phiên agent hiện tại. | Dùng khi muốn triển khai tuần tự, không giao từng việc cho subagent. |
| `superpowers:test-driven-development` | Áp dụng quy trình kiểm thử trước: đỏ/xanh/refactor. | Dùng trong quá trình triển khai thay đổi hành vi. |
| `superpowers:systematic-debugging` | Điều tra lỗi bằng cách truy nguyên nguyên nhân gốc. | Dùng khi cần tìm nguyên nhân của lỗi có thể tái hiện. |
| `superpowers:verification-before-completion` | Yêu cầu có bằng chứng kiểm tra trước khi báo hoàn tất. | Dùng trước khi kết luận đã sửa xong lỗi hoặc hoàn thành tính năng. |
| `superpowers:requesting-code-review` | Yêu cầu review thay đổi dựa trên kế hoạch triển khai. | Dùng giữa các bước làm việc hoặc trước khi kết thúc. |
| `superpowers:finishing-a-development-branch` | Kiểm tra kết quả và hướng dẫn chọn merge, PR hoặc dọn nhánh. | Dùng sau khi triển khai và kiểm tra xong. |
| `superpowers:diagnosing-superpowers` | Tìm nguyên nhân Superpowers hoạt động bất thường trong một phiên. | Hỏi vì sao kỹ năng Superpowers không kích hoạt hoặc hoạt động không như mong đợi. |

### Kỹ năng kỹ thuật của Matt Pocock

| Kỹ năng | Chức năng | Ví dụ sử dụng |
|---|---|---|
| `ask-matt` | Chọn kỹ năng hoặc chuỗi quy trình phù hợp với vấn đề. | Hỏi nên dùng quy trình kỹ thuật nào cho một công việc. |
| `grill-me` | Phỏng vấn để làm rõ kế hoạch hoặc thiết kế. | Dùng trước khi chốt kế hoạch hoặc hướng sản phẩm chưa liên quan đến code. |
| `grill-with-docs` | Phỏng vấn để hoàn thiện kế hoạch/thiết kế và ghi lại quyết định trong tài liệu. | Yêu cầu làm rõ một tính năng, đồng thời ghi quyết định và thuật ngữ vào tài liệu dự án. |
| `setup-matt-pocock-skills` | Cấu hình công cụ theo dõi issue, thuật ngữ triage và quy ước tài liệu cho dự án. | Chạy một lần trong dự án trước khi dùng các kỹ năng kỹ thuật khác. |
| `triage` | Phân loại issue/PR và tạo bản mô tả sẵn sàng giao cho agent. | Dùng khi phân loại issue mới hoặc pull request bên ngoài. |
| `to-questionnaire` | Chuyển quyết định chưa rõ thành câu hỏi để người khác trả lời. | Dùng khi cần stakeholder cung cấp thông tin còn thiếu. |
| `to-spec` | Tổng hợp cuộc trò chuyện hiện tại thành đặc tả tính năng và đưa lên hệ thống theo dõi issue đã cấu hình. | Dùng sau khi đã thảo luận yêu cầu; kỹ năng này không phỏng vấn thêm. |
| `to-tickets` | Chia kế hoạch/đặc tả thành các ticket nhỏ có liên kết phụ thuộc. | Dùng khi đặc tả hoặc kế hoạch đã sẵn sàng để thực hiện. |
| `writing-shape` | Sắp xếp tư liệu thô thành cấu trúc bài viết hoặc từng đoạn. | Dùng khi bản nháp chưa có hình thức tổng thể rõ ràng. |
| `writing-beats` | Sắp xếp tư liệu thành chuỗi ý theo hành trình của người đọc. | Dùng khi thứ tự lập luận hoặc hành trình người đọc chưa rõ. |
| `writing-fragments` | Tìm và gom các mảnh ý từ ghi chú thô, chưa ép thành cấu trúc. | Dùng ở giai đoạn khám phá ban đầu khi viết. |
| `implement` | Triển khai một phần công việc dựa trên đặc tả hoặc nhóm ticket. | Yêu cầu triển khai một hạng mục đã được duyệt. |
| `implement-spec` | Triển khai đặc tả hoặc ticket được tạo bởi các kỹ năng lập kế hoạch liên quan. | Dùng sau khi chạy `to-spec` hoặc `to-tickets`. |
| `software-factory` | Mô hình hóa tác vụ và dịch vụ tích hợp trong một quy trình tự động hóa phát triển phần mềm. | Dùng khi thiết kế quy trình tự động hóa kỹ thuật. |
| `improve-codebase-architecture` | Tìm cơ hội cải thiện kiến trúc module và trình bày để chọn. | Yêu cầu phân tích codebase để tìm cơ hội cải thiện kiến trúc. |
| `handoff` | Tạo bản bàn giao ngắn gọn cho agent hoặc phiên làm việc khác. | Chạy trước khi chuyển phần việc chưa xong cho agent khác. |
| `retro` | Nhìn lại một phiên làm việc lập trình để rút kinh nghiệm. | Dùng sau một phiên làm việc để tìm cách cải thiện quy trình. |
| `wayfinder` | Lập bản đồ cho khối lượng công việc lớn bằng các ticket quyết định. | Dùng cho initiative lớn hơn khả năng xử lý của một phiên agent. |
| `wait-what` | Diễn giải lại khi phần giải thích trước chưa rõ hoặc chưa thuyết phục. | Yêu cầu giải thích lại theo cách khác. |

### Kỹ năng giao diện, thiết kế và chuyển động

| Kỹ năng | Chức năng | Ví dụ sử dụng |
|---|---|---|
| `ui-ux-pro-max` | Gợi ý mẫu giao diện, phong cách, màu sắc, kiểu chữ và hướng dẫn theo công nghệ. | Yêu cầu đề xuất design system hoặc hướng dẫn UI theo loại sản phẩm/framework. |
| `design-taste-frontend` | Định hướng giao diện web có cá tính, hình ảnh phù hợp, responsive tốt và được kiểm tra trên trình duyệt. | Dùng khi xây mới hoặc thiết kế lại website/giao diện sản phẩm. |
| `hallmark` | Thiết kế hoặc kiểm tra trang theo chủ đề thị giác và tiêu chí chất lượng. | Yêu cầu `/hallmark audit <path>` hoặc `/hallmark redesign <path>` nếu agent hỗ trợ cú pháp này. |
| `impeccable` | Cải thiện, phản biện, kiểm toán hoặc gia cố giao diện hiện có. | Trong Claude dùng `/impeccable critique <target>`; Codex có thể dùng `$impeccable`. |
| `design` | Tạo nhận diện hình ảnh, logo, banner, slide, icon và tài sản thương hiệu liên quan. | Nêu rõ loại tài sản thiết kế và nền tảng cần dùng. |
| `design-system` | Xây dựng design token, quy tắc component và nền tảng thị giác nhất quán. | Dùng khi tạo hoặc cập nhật token/spec cho design system. |
| `scroll-world` | Tạo landing page gồm các cảnh nối tiếp nhau theo thao tác cuộn. | Yêu cầu tạo trang cuộn xuyên qua nhiều cảnh; duyệt chi phí trước khi tạo tài sản. |
| `emil-design-eng` | Áp dụng tiêu chuẩn thiết kế kỹ thuật vào độ hoàn thiện giao diện và chuyển động. | Dùng để review chi tiết tương tác hoặc lựa chọn hiệu ứng. |
| `animate` | Thiết kế và triển khai một hoạt ảnh web với thuộc tính, nhịp và easing phù hợp. | Mô tả phần tử và tương tác mong muốn. |
| `animate-expo` | Tạo gesture và animation cho React Native/Expo. | Dùng cho transition, sheet, gesture hoặc haptic trong Expo. |
| `review-animations` | Review chuyển động hiện có theo tiêu chuẩn chất lượng cao. | Yêu cầu review một hoạt ảnh cụ thể. |
| `improve-animations` | Kiểm tra chuyển động trong codebase và đề xuất việc cần cải thiện theo thứ tự ưu tiên. | Dùng khi cần kế hoạch cải thiện motion, không yêu cầu sửa trực tiếp. |
| `find-animation-opportunities` | Tìm chỗ nên thêm chuyển động và loại bỏ đề xuất không cần thiết. | Hỏi chuyển động có thể cải thiện màn hình ở đâu. |
| `remove-animations` | Gỡ chuyển động gây nhiễu hoặc làm giảm khả năng sử dụng. | Dùng khi giao diện có quá nhiều animation. |
| `choreograph` | Phối hợp thời điểm và chuyển động của nhiều phần tử. | Dùng cho danh sách xuất hiện lần lượt, hero entrance hoặc transition nhiều thành phần. |
| `animation-performance` | Tìm và sửa animation bị giật hoặc không đạt tốc độ khung hình. | Dùng khi animation khựng hoặc rớt FPS. |
| `animation-vocabulary` | Tìm tên chính xác của một kiểu chuyển động để mô tả rõ hơn. | Mô tả hiệu ứng và hỏi tên chuẩn của kiểu animation đó. |
| `apple-design` | Áp dụng nguyên tắc giao diện, kiểu chữ, gesture và chuyển động theo hướng Apple. | Dùng cho gesture, sheet hoặc chuyển động có cảm giác tự nhiên. |
| `gestures` | Xây dựng thao tác kéo, vuốt và sheet bám sát ngón tay. | Dùng khi tương tác phải theo tay và có thể ngắt giữa chừng. |
| `pick-ui-library` | Chọn thư viện UI dựa trên yêu cầu và ràng buộc của dự án. | Hỏi chọn thư viện nào trước khi thêm dependency. |
| `prototype` | Tạo nhiều biến thể giao diện để so sánh. | Dùng khi cần khám phá nhiều hướng trước khi chốt thiết kế. |
| `mobile-native` | Giúp website hoạt động tự nhiên hơn trên thiết bị di động. | Dùng để sửa hành vi chạm, viewport, safe area hoặc input trên mobile. |
| `break-ui` | Thử giao diện với dữ liệu xấu nhất và các trường hợp biên. | Yêu cầu kiểm tra nhãn dài, danh sách rỗng, số lượng lớn và văn bản bất thường. |
| `fix-layout-shift` | Tìm và sửa nội dung bị dịch chuyển khi tải hoặc tương tác. | Dùng khi nội dung hoặc nút bị nhảy vị trí trên màn hình. |
| `learn-taste` | Chuyển các chỉnh sửa thiết kế thành hướng dẫn bền vững cho dự án. | Chạy gần cuối phiên thiết kế sau khi đã thực hiện các chỉnh sửa. |
| `ask-emil` | Điều hướng vấn đề thiết kế/chuyển động đến kỹ năng hoặc quy trình phù hợp. | Mô tả vấn đề giao diện và hỏi nên dùng chuỗi kỹ năng nào. |
| `ask-sonner` | Hướng dẫn cài đặt, tạo kiểu và xử lý lỗi thư viện toast Sonner. | Dùng cho vấn đề cài đặt, giao diện, vị trí hoặc lỗi toast của Sonner. |

### Kỹ năng GSAP

| Kỹ năng | Chức năng | Ví dụ sử dụng |
|---|---|---|
| `gsap-core` | Tween, easing, thời lượng, stagger và cấu hình mặc định. | Hỏi cách tạo animation GSAP cơ bản hoặc dùng API lõi. |
| `gsap-timeline` | Nối nhiều animation bằng timeline và tham số vị trí. | Dùng khi cần sắp xếp thứ tự hoặc độ chồng lấp của animation. |
| `gsap-scrolltrigger` | Tạo animation gắn với cuộn trang, pinning và scrub. | Dùng cho hiệu ứng theo cuộn hoặc section ghim cố định. |
| `gsap-plugins` | Chọn và cấu hình plugin GSAP. | Dùng cho Flip, Draggable, SplitText, ScrollTo và plugin tương tự. |
| `gsap-utils` | Dùng tiện ích GSAP như clamp, mapRange, snap và wrap. | Dùng khi cần biến đổi, giới hạn hoặc kết hợp giá trị animation. |
| `gsap-react` | Tích hợp GSAP vào React với selector có phạm vi và cleanup. | Dùng khi tạo animation trong component React/Next.js. |
| `gsap-frameworks` | Tích hợp GSAP theo vòng đời của Vue, Svelte và framework khác. | Dùng để quản lý vòng đời và cleanup ngoài React. |
| `gsap-performance` | Tối ưu cách GSAP render, tránh animation gây nhiều layout. | Dùng khi animation GSAP bị giật hoặc tốn tài nguyên. |

### Kỹ năng Backend mới trong worktree

| Kỹ năng | Chức năng | Ví dụ sử dụng |
|---|---|---|
| `api-and-interface-design` | Thiết kế API và ranh giới giao diện ổn định, dễ dùng đúng và khó dùng sai. | Dùng trước khi thiết kế endpoint, schema GraphQL, module boundary hoặc public interface. |
| `github-actions-hardening` | Review bảo mật riêng cho workflow GitHub Actions. | Yêu cầu kiểm tra hoặc gia cố tệp trong `.github/workflows/`. |
| `supabase-postgres-best-practices` | Hướng dẫn thiết kế schema, migration, RLS, index và tối ưu PostgreSQL. | Nạp trước khi sửa schema, SQL, migration hoặc điều tra hiệu năng Postgres. |

## Các công cụ không phải kỹ năng agent

| Công cụ | Bản chất | Cách sử dụng |
|---|---|---|
| UI/UX Pro Max CLI | Công cụ cài đặt vào dự án và cung cấp dữ liệu kỹ năng. | Trong dự án, cài `ui-ux-pro-max-cli`, rồi chạy `uipro init --ai claude`, `--ai codex` hoặc `--ai copilot`. Chưa xác minh CLI đã cài. |
| Trình cài Impeccable | Trình cài kỹ năng ở cấp dự án. | Chạy `npx impeccable install` trong dự án đích, sau đó khởi tạo dự án trong agent. |
| OpenDesign | Ứng dụng thiết kế có tích hợp CLI/MCP. | Cài ứng dụng trước, rồi dùng `od mcp install claude`, `od mcp install codex` hoặc `od mcp install copilot`. Chưa xác minh đã cài trên máy này. |
| Awesome DESIGN.md | Bộ sưu tập tài liệu design system mẫu. | Chọn một file `DESIGN.md` phù hợp và đưa vào dự án; không cài toàn bộ bộ sưu tập như kỹ năng. |
| Google DESIGN.md | Định dạng tài liệu thiết kế và CLI kiểm tra. | Khi dự án có file `DESIGN.md`, chạy `npx @google/design.md lint DESIGN.md`. |
| React Bits | Thư viện/registry component React. | Thêm component được chọn vào ứng dụng bằng trình cài component theo tài liệu; không phải kỹ năng toàn cục cho agent. |
| Canvas UI | Thư viện/registry component canvas cho nhiều framework. | Thêm component cần dùng vào ứng dụng, ví dụ qua shadcn; không phải kỹ năng toàn cục cho agent. |

## Kiểm tra và cập nhật

```bash
# Xem các kỹ năng cấp toàn cục bằng CLI skills
npx skills ls -g

# Kiểm tra CLI trình duyệt độc lập đã được cài chưa
command -v agent-browser

# Kiểm tra trạng thái plugin Claude Code
claude plugin list
```

Với Copilot, kiểm tra thư mục `~/.copilot/skills/`. Nếu thư mục chưa có, cài kỹ năng cần dùng bằng `npx skills add <owner/repo> --global --agent github-copilot`, rồi tải lại Copilot. Để cập nhật, dùng lệnh update của trình cài hoặc làm theo hướng dẫn cập nhật plugin của repo tương ứng.

## Tài liệu nguồn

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

## Phụ lục A: Danh sách kỹ năng toàn cục

Bảng này ghi nhận skill trong các thư mục agent toàn cục đã kiểm tra. Fingerprint nhận diện nội dung tại thời điểm rà soát, không phải số phiên bản semver. Metadata version được ghi nếu có trong `SKILL.md`. Nếu nhiều agent có các bản khác nhau, các fingerprint được liệt kê cùng nhau. Nguồn/commit chỉ ghi khi fingerprint khớp một mục có nguồn trong lockfile của dự án.

**Tổng:** 106 tên skill/entry được phát hiện trong các thư mục toàn cục.

| Skill | Agent có đường dẫn skill | Version metadata | Fingerprint bản đang có | Nguồn/commit nhận diện được |
|---|---|---|---|---|
| `academy-guide` | Codex/shared, Claude Code | Không khai báo semver | `cc7e2ace6f4953fc564189865fb5529ba557a322826bbc73f3599d6441ce741f` | Không xác định được nguồn/commit |
| `agent-browser` | Codex/shared, Claude Code | Không khai báo semver | `a0dfac7503f69bcf529b2660fc79964064c4f179eb65695904ddc45fc0d99d20` | Không xác định được nguồn/commit |
| `algorithmic-art` | Codex/shared, Claude Code | Không khai báo semver | `4a85abfeaa09f2dd2c4b76c85d57b65f61dc10d55c3cca245989cee8897c2be5` | Không xác định được nguồn/commit |
| `animate` | Codex/shared, Claude Code | Không khai báo semver | `c622e29fa956aea703dc4e2b8726d9a017d438beb284a60bc3fdb2540c602102` | Không xác định được nguồn/commit |
| `animate-expo` | Codex/shared, Claude Code | Không khai báo semver | `f221c9cfe03d9255ac3e2383bfb8b1481036142fe2fe9567403eb071d21092bb` | Không xác định được nguồn/commit |
| `animation-performance` | Codex/shared, Claude Code | Không khai báo semver | `1ff92f577fc2b7781ed622fd4eb5e514c252cf5cb95c3661743cd127ee01290a` | Không xác định được nguồn/commit |
| `animation-vocabulary` | Codex/shared, Claude Code | Không khai báo semver | `e1d19134dc63dfb09379f7b42557b63b6123becdd36d15bae991d0b6ca5b2110` | Không xác định được nguồn/commit |
| `apple-design` | Codex/shared, Claude Code | Không khai báo semver | `163ba8b42c7d9d5ccb08674266d4727c9ec610b9d876c906b1f29ce5e0d933da` | Không xác định được nguồn/commit |
| `ask-emil` | Codex/shared, Claude Code | Không khai báo semver | `bd3ff9aa4a82f760b71fff781660c6f5bb80ea43b1631cbe0f2696e30e0122f3` | Không xác định được nguồn/commit |
| `ask-matt` | Codex/shared, Claude Code | Không khai báo semver | `516f7650d0077f3f473aa21f3cdda6d7525c06c1163dfd7ce152405a8bac52e5` | Không xác định được nguồn/commit |
| `ask-sonner` | Codex/shared, Claude Code | Không khai báo semver | `9e82788679f5f71c9e0686b66200565c3f4e47037a06b9d1e94567ed42361bbc` | Không xác định được nguồn/commit |
| `banner-design` | Codex/shared, Claude Code, Cursor, Gemini CLI, Factory Droid, Continue, Roo Code, Augment | Codex/shared `1.0.0`, Claude Code `1.0.0`, Cursor `1.0.0`, Gemini CLI `1.0.0`, Factory Droid `1.0.0`, Continue `1.0.0`, Roo Code `1.0.0`, Augment `1.0.0` | `78c53d99e35bbb0140fa55e9909e78c28b9e02e46ea8ca7a2574b2906d2d9391` | Không xác định được nguồn/commit |
| `brand` | Codex/shared, Claude Code, Cursor, Gemini CLI, Factory Droid, Continue, Roo Code, Augment | Codex/shared `1.0.0`, Claude Code `1.0.0`, Cursor `1.0.0`, Gemini CLI `1.0.0`, Factory Droid `1.0.0`, Continue `1.0.0`, Roo Code `1.0.0`, Augment `1.0.0` | `b0b3a18a491d327e5655f069f0fdf85c3b60f8929e9ae98d5c03c69ed8bd8ade` | Không xác định được nguồn/commit |
| `brand-guidelines` | Codex/shared, Claude Code | Không khai báo semver | `10067cdd9be9cd5d97c741fc6e25830135afa0e11cc71e567b75763e26d08799` | Không xác định được nguồn/commit |
| `break-ui` | Codex/shared, Claude Code | Không khai báo semver | `f089f3663e197fb4e106249df70e815a96e3236520a2e1c0919d1694816baca8` | Không xác định được nguồn/commit |
| `canvas-design` | Codex/shared, Claude Code | Không khai báo semver | `1866477474e694f562261008bb6a817e53f027b6347b062fbd1e2ee2eb83f20d` | Không xác định được nguồn/commit |
| `chief-of-staff` | Codex/shared, Claude Code | Không khai báo semver | `a429ec90dfd59d2fc00d1d6ebae34a315068856b5b4b64a9e2f6a1c9c86e7e0f` | Không xác định được nguồn/commit |
| `choreograph` | Codex/shared, Claude Code | Không khai báo semver | `a33a7cf57eacff502f833778eed62244fb5a890bb25124dacde73bcf8716218c` | Không xác định được nguồn/commit |
| `claude-api` | Codex/shared, Claude Code | Không khai báo semver | `18c413ab21bf4ad8392cef7dd53c50995d913d01a9bf3e36f226ef9f8812a609` | Không xác định được nguồn/commit |
| `claude-handoff` | Codex/shared, Claude Code | Không khai báo semver | `e903af941877ac195671a1eff550ba42266f5f5a4028ebeae4cd1fec82b88dd4` | Không xác định được nguồn/commit |
| `code-review` | Codex/shared, Claude Code | Không khai báo semver | `0754aabfc90c431bd4c6136283c4f950deaec881673747d2e4ea01c5d6081e39` | `mattpocock/skills@72188b29f453b07d5759c56e303e1542cb1cea92` |
| `codebase-design` | Codex/shared, Claude Code | Không khai báo semver | `d40f025dc1b0f2020663260f38f2bcb8d6ed3523afb11e5fda624b01238677e8` | `mattpocock/skills@72188b29f453b07d5759c56e303e1542cb1cea92` |
| `create-statusline` | Codex system | Không khai báo semver | `c51d594401a88cefb49f62f435b71fb79e8485aa8481a19f0a4f80e4d7a6e949` | Không xác định được nguồn/commit |
| `design` | Codex/shared, Claude Code, Cursor, Gemini CLI, Factory Droid, Continue, Roo Code, Augment | Codex/shared `2.1.0`, Claude Code `2.1.0`, Cursor `2.1.0`, Gemini CLI `2.1.0`, Factory Droid `2.1.0`, Continue `2.1.0`, Roo Code `2.1.0`, Augment `2.1.0` | `f357dddfa742bd25ccea19556a4d7a31c3bf620bdbfe1998ebdd5cbfb9e49b7c` | Không xác định được nguồn/commit |
| `design-system` | Codex/shared, Claude Code, Cursor, Gemini CLI, Factory Droid, Continue, Roo Code, Augment | Codex/shared `1.0.0`, Claude Code `1.0.0`, Cursor `1.0.0`, Gemini CLI `1.0.0`, Factory Droid `1.0.0`, Continue `1.0.0`, Roo Code `1.0.0`, Augment `1.0.0` | `c30f4f976ec8caed7dd0074c7012b5f5e36cfd2c0a576fb04e7c10802305b86a` | Không xác định được nguồn/commit |
| `design-taste-frontend` | Codex/shared, Claude Code | Không khai báo semver | `b10eab0a9684cd09cf34c31ef04a3bf530a5f4404422f9c520d42372d670c7fc` | Không xác định được nguồn/commit |
| `diagnosing-bugs` | Codex/shared, Claude Code | Không khai báo semver | `87c78ae966e591f9ceb177789cc5cc9de69277cd26679ffd36ca5300f430d513` | `mattpocock/skills@72188b29f453b07d5759c56e303e1542cb1cea92` |
| `discernment-nudge` | Codex/shared, Claude Code | Không khai báo semver | `c3f503f343e5e32f7c8539e47853ca4d69e0cfdbd294789510c8203ae8f92e1d` | Không xác định được nguồn/commit |
| `doc-coauthoring` | Codex/shared, Claude Code | Không khai báo semver | `d32facc16a25b47a21a90e79c1e6c072d342a9e41b595b58b86f869ff33ccc26` | Không xác định được nguồn/commit |
| `docx` | Codex/shared, Claude Code | Không khai báo semver | `20881307726dc87b9a1b0b2f9770ae869c2753081faedb5f89249d89a94e30a2` | Không xác định được nguồn/commit |
| `domain-modeling` | Codex/shared, Claude Code | Không khai báo semver | `0309daaa3e5520b6a1d9c8496bb20284c478748148910730294311ee5690e364` | `mattpocock/skills@72188b29f453b07d5759c56e303e1542cb1cea92` |
| `emil-design-eng` | Codex/shared, Claude Code | Không khai báo semver | `e1b377ccde1d32743d1d3f7d8626629deb8055c9114d180c184697928cc66cc6` | Không xác định được nguồn/commit |
| `find-animation-opportunities` | Codex/shared, Claude Code | Không khai báo semver | `9ec1c8c622b2c3caf9bda1712440e25dd4f9bc6da1207db4fa80b784aa319186` | Không xác định được nguồn/commit |
| `find-skills` | Codex/shared, Claude Code | Không khai báo semver | `7bc223e2aafbdbf6e50ea243ba6ef67fe432bb069ab439fea0390795dac0bf7f` | Không xác định được nguồn/commit |
| `fix-layout-shift` | Codex/shared, Claude Code | Không khai báo semver | `793dcba8da9e496154aafad4619f16bb1aeedf563e8c0491de1574f97ca8e3ea` | Không xác định được nguồn/commit |
| `frontend-design` | Codex/shared, Claude Code | Không khai báo semver | `83485963700bcf11d5bf78118facb301676b69d918fee2e45a95e7f1a2840f6c` | Không xác định được nguồn/commit |
| `gestures` | Codex/shared, Claude Code | Không khai báo semver | `fcf2c3e744a191683ce0d47697e248ad0f7e4a36d35f640d6c1dc5c72dc7eb16` | Không xác định được nguồn/commit |
| `git-guardrails-claude-code` | Codex/shared, Claude Code | Không khai báo semver | `7aa92e9d469c6cd0b24ed8accb2e4be681c44c1524d71604c06b4055b7b56482` | Không xác định được nguồn/commit |
| `grill-me` | Codex/shared, Claude Code | Không khai báo semver | `ab1acb9fbd9eaee03da254abb8a8de228d1e7a07475fe959da4a5eefa34ea4b9` | Không xác định được nguồn/commit |
| `grill-with-docs` | Codex/shared, Claude Code | Không khai báo semver | `02e258f41d210f9b2e7cce9faf62b3c59e8fcebe5d2736369c3cd07d471324f8` | `mattpocock/skills@72188b29f453b07d5759c56e303e1542cb1cea92` |
| `grilling` | Codex/shared, Claude Code | Không khai báo semver | `2ec305e94fd9cc7fb73af2d068c70ab9afe7f9a90d5a0dfb982b00a8f8f350a3` | `mattpocock/skills@72188b29f453b07d5759c56e303e1542cb1cea92` |
| `gsap-core` | Codex/shared, Claude Code | Không khai báo semver | `dfc8ba849fa8b81c8cc60964ee2a5fa8db4b2a2611801cf549a5b267b8284fa5` | Không xác định được nguồn/commit |
| `gsap-frameworks` | Codex/shared, Claude Code | Không khai báo semver | `25f2f1f85c3d7a6431623c50e894af58213cc96d4e6660564be80ca011b883f6` | Không xác định được nguồn/commit |
| `gsap-performance` | Codex/shared, Claude Code | Không khai báo semver | `4dd4382cad329927a248fbe55c426901f2bf4f5c598db6ef5ec38c19861b829f` | Không xác định được nguồn/commit |
| `gsap-plugins` | Codex/shared, Claude Code | Không khai báo semver | `328b52a98e9704c0349ba2cee23a6a92376c06b6b1fd3e60e5c20395b55e25e8` | Không xác định được nguồn/commit |
| `gsap-react` | Codex/shared, Claude Code | Không khai báo semver | `35fd08f2cbfc945f1a8cdd39e232882a19e27781a4043ee1bc71f65432f03389` | Không xác định được nguồn/commit |
| `gsap-scrolltrigger` | Codex/shared, Claude Code | Không khai báo semver | `c29c5a0fb1506a7f577fe68282eafc6df14b8d2b8ecd24f1f05836f5a0957b67` | Không xác định được nguồn/commit |
| `gsap-timeline` | Codex/shared, Claude Code | Không khai báo semver | `622140f48b7aa6bcf2f4d4c050b8fa20effa533688a1650854f5ffc1be169a0b` | Không xác định được nguồn/commit |
| `gsap-utils` | Codex/shared, Claude Code | Không khai báo semver | `d05b56284eea0118d481b8c673aff27cae66199282995bfe78315785f561002d` | Không xác định được nguồn/commit |
| `hallmark` | Codex/shared, Claude Code | Codex/shared `2.0.0`, Claude Code `2.0.0` | `e5d4ee5cf0af2dcc81a23ef49b587fbfd71236ff9f9df9da12d3bf347e26e572` | Không xác định được nguồn/commit |
| `handoff` | Codex/shared, Claude Code | Không khai báo semver | `1b0bcb3a4fc86b2fd3ced50146d519ae7a244097b56c9ae5c806e81654fddafb` | Không xác định được nguồn/commit |
| `imagegen` | Codex system | Không khai báo semver | `92eb0dfbe444faee98b0033d009d6c62e909fe534c5a7e2a657b8e79a28c8dac` | Không xác định được nguồn/commit |
| `impeccable` | Codex/shared, Claude Code, Cursor, OpenCode, Gemini CLI, Kiro CLI | Codex/shared `4.13.2`, Claude Code `4.13.2`, Cursor `4.13.2`, OpenCode `4.13.2`, Gemini CLI `4.13.2`, Kiro CLI `4.13.2` | `DIFFERENT:2c0e11bfc4dece95af394ac792876b831f05b4ca6695e435a109a5bdaca672f1;3126dd7a9f9297eb63e6b02b36638c17eb95bda767f99b6f673b8cf14210c9af;4a8af2d8dafee4b9afcc05fcaa0b984d9cd8f25c40342311f7ec81d2a0783f67;b064d53c055e0d4417f714fb14d64a64bd1cffc4e197343381ba2b1ef903c804;d75e9a1305b4f3b0f4356d84e6c14f2025b51e4d85fb89f789e638c699838f9a;f73d98c88105cd9aa4e99477528cd8c04b03b8796aebd9a0dd58c4761bb99f2f` | Không xác định được nguồn/commit |
| `implement` | Codex/shared, Claude Code | Không khai báo semver | `317f803d6c930c75f90f332c17fa841f6484b1b4e7b533c3a18bb04e4ce488bc` | Không xác định được nguồn/commit |
| `implement-spec` | Codex/shared, Claude Code | Không khai báo semver | `e7c9931a6b11f437d035be6138870be99e924ff717b5c568e80b4252cf316a2e` | Không xác định được nguồn/commit |
| `improve-animations` | Codex/shared, Claude Code | Không khai báo semver | `5c33add82a79754bec0d7ee3376525e24e77b34575d5ae29d0c204f730356eab` | Không xác định được nguồn/commit |
| `improve-codebase-architecture` | Codex/shared, Claude Code | Không khai báo semver | `5d69191136d3a0d622ff3a4a07dfa96ec286326380946b8a5e335d5cb6f6b8bc` | Không xác định được nguồn/commit |
| `internal-comms` | Codex/shared, Claude Code | Không khai báo semver | `a864e111fed981a514102493dafd2bf426929af06cf35e8943ccbdeb4be65724` | Không xác định được nguồn/commit |
| `learn-taste` | Codex/shared, Claude Code | Không khai báo semver | `edaec540d02abdad48727b7d769574d0ee42e79304826c899a7aba90ef0197c1` | Không xác định được nguồn/commit |
| `loop-me` | Codex/shared, Claude Code | Không khai báo semver | `5dac8f9919f3e1a528a4f1f00db07c81c3e6092e706376d81c697d16422ab163` | Không xác định được nguồn/commit |
| `mcp-builder` | Codex/shared, Claude Code | Không khai báo semver | `5a699fa929d99d7e6b1ebe10f13bf960d9ad452b70bd0733efd5d1de9524e285` | Không xác định được nguồn/commit |
| `migrate-to-shoehorn` | Codex/shared, Claude Code | Không khai báo semver | `a63549df6d5b5c6595029f8c504ccf31a12f01312f03db70da4b45cb10ba5ca8` | Không xác định được nguồn/commit |
| `mobile-native` | Codex/shared, Claude Code | Không khai báo semver | `2f55a258f185314d585cb6a3514a66c15e9cfc8cd45c936284c4fb7374603d7e` | Không xác định được nguồn/commit |
| `openai-docs` | Codex system | Không khai báo semver | `aab66b3902a47c33edf93e6ff842a947d4abff7e5c1e1e6ae7502f101159d9d9` | Không xác định được nguồn/commit |
| `pdf` | Codex/shared, Claude Code | Không khai báo semver | `c9c58ce1e1c334d4beb50dfe97aee27aee1d074aed17b3aa1df03b8982028200` | Không xác định được nguồn/commit |
| `perfect-docs` | Codex/shared, Claude Code | Không khai báo semver | `6221bc87297bacbee693f46d6bb081b5e385ede64017c66a6b40dddddf4ffddf` | Không xác định được nguồn/commit |
| `pick-ui-library` | Codex/shared, Claude Code | Không khai báo semver | `088bfc6aea9057892a308b2a1d28daa91086afafbf59e60c73932c4bc6852d61` | Không xác định được nguồn/commit |
| `pptx` | Codex/shared, Claude Code | Không khai báo semver | `e3c37c284de3a271a7e135d0cea5ead7cfaf002b83719d72e958963ccc5dd52f` | Không xác định được nguồn/commit |
| `pr` | Codex/shared, Claude Code | Không khai báo semver | `a66195583d0f9323004cdd4da169f93449071f29023671f3e31a916e740f6861` | Không xác định được nguồn/commit |
| `prototype` | Codex/shared, Claude Code | Không khai báo semver | `00fb13a91dbb746e2be91ae4dd67c4cc1f9907351f2d404a0cc6c849be1ebd95` | Không xác định được nguồn/commit |
| `remove-animations` | Codex/shared, Claude Code | Không khai báo semver | `22491898575c9eed57fc1add66a072bfb5ed2cc946289c54f41c3d10b6be4204` | Không xác định được nguồn/commit |
| `research` | Codex/shared, Claude Code | Không khai báo semver | `7662666af51f8b1672ed7d88360d4b82656da21bb7b11c49e956eeb3036b85d5` | Không xác định được nguồn/commit |
| `retro` | Codex/shared, Claude Code | Không khai báo semver | `b8a9784599cae6ee8fcb214ae02ed857a1b36503ea1bc82bbe9fd8c149a87aaf` | Không xác định được nguồn/commit |
| `review-agent` | Codex system | Không khai báo semver | `2f311de4135ffebe9cbac7bd5efa9c04fce83ab99709a4c12e2676d34653f196` | Không xác định được nguồn/commit |
| `review-animations` | Codex/shared, Claude Code | Không khai báo semver | `50f1de2394b88bb3433eca1e30da6866a4e310963d872a66af20ca77fd77f07d` | Không xác định được nguồn/commit |
| `scaffold-exercises` | Codex/shared, Claude Code | Không khai báo semver | `019bbcc250992c776244aa1c818aed4015364f65bb9d1dbfd3bef9bae196b065` | Không xác định được nguồn/commit |
| `scroll-world` | Codex/shared, Claude Code | Không khai báo semver | `ca5e49b821f551c037255c106d807f4ae792da2344a8e18e49a3925f650621d9` | Không xác định được nguồn/commit |
| `setup-matt-pocock-skills` | Codex/shared, Claude Code | Không khai báo semver | `0d2b7c2a7568994b4243ed68a3c00e21997fe961907830a8a3a22e6dfa7b1a23` | Không xác định được nguồn/commit |
| `setup-pre-commit` | Codex/shared, Claude Code | Không khai báo semver | `98523a8db5977c41a095834df8697123bb845ff6ddbb9500733b161f11441a37` | Không xác định được nguồn/commit |
| `setup-ts-deep-modules` | Codex/shared, Claude Code | Không khai báo semver | `8a3136caaea8fa439521917a624496769eba40cf8c59f62b4113a0dc916288a3` | Không xác định được nguồn/commit |
| `skill-creator` | Codex/shared, Claude Code, Codex system | Không khai báo semver | `DIFFERENT:2d7f889e6ae93c6c27d699856942c336b5b8644537496987d5571043d059b1dc;de83efa965162f009b72e2b652ebd5b9fadd58cb24134af98534b868cb67fe80` | Không xác định được nguồn/commit |
| `skill-installer` | Codex system | Không khai báo semver | `c3b403636b011c8214199c1e9199d25b100d0346eb0f5f572f3e166c470bfe2e` | Không xác định được nguồn/commit |
| `slack-gif-creator` | Codex/shared, Claude Code | Không khai báo semver | `25581243f719e75121f9051ec671e810e53375fe648a6362d673d6bfbbe9d479` | Không xác định được nguồn/commit |
| `slides` | Codex/shared, Claude Code, Cursor, Gemini CLI, Factory Droid, Continue, Roo Code, Augment | Codex/shared `1.0.0`, Claude Code `1.0.0`, Cursor `1.0.0`, Gemini CLI `1.0.0`, Factory Droid `1.0.0`, Continue `1.0.0`, Roo Code `1.0.0`, Augment `1.0.0` | `8ac362d2a8be33de40b24c9be971d486898ddd4156a73ee7a59e8b33e149512e` | Không xác định được nguồn/commit |
| `software-factory` | Codex/shared, Claude Code | Không khai báo semver | `2b1ea5b8cd7d5c122f1503c71326a231791908d4f0aa107f1cec57bb6255e118` | Không xác định được nguồn/commit |
| `tdd` | Codex/shared, Claude Code | Không khai báo semver | `e3e0f78ff1c2d52ffefa0378baa1e80e129d359288cf9a56f4e59afcd2aac86c` | `mattpocock/skills@72188b29f453b07d5759c56e303e1542cb1cea92` |
| `teach` | Codex/shared, Claude Code | Không khai báo semver | `31bb3eed09dd2787e290e933def99fbf7d65044a29119c224af47c01404ab228` | Không xác định được nguồn/commit |
| `template-skill` | Codex/shared, Claude Code | Không khai báo semver | `143ecbef94ad1b41d05d13ed6a1f52a80aef7ae7114d9cfa88a3fdf2f2049754` | Không xác định được nguồn/commit |
| `theme-factory` | Codex/shared, Claude Code | Không khai báo semver | `f426a07c06316201360be19324f2689c5bd3ab2d1669848c9383c321efa4386f` | Không xác định được nguồn/commit |
| `to-questionnaire` | Codex/shared, Claude Code | Không khai báo semver | `0bcb2b31a45a3d176daa07c16d6532ee7819b802de081090c3fa856702767b13` | Không xác định được nguồn/commit |
| `to-spec` | Codex/shared, Claude Code | Không khai báo semver | `eb934b5eda9523c7853a2741544bd4721ee1bea471f5a04f8397827f67bdbdda` | `mattpocock/skills@72188b29f453b07d5759c56e303e1542cb1cea92` |
| `to-tickets` | Codex/shared, Claude Code | Không khai báo semver | `47fd8213fdeb06518742443d9acee53deeded22572a88d8528dfca523234503b` | `mattpocock/skills@72188b29f453b07d5759c56e303e1542cb1cea92` |
| `triage` | Codex/shared, Claude Code | Không khai báo semver | `4342a07c9ebe0696713ec93a883c46e56503a587a34d824fabab5ca61e3bdfbb` | Không xác định được nguồn/commit |
| `ui-styling` | Codex/shared, Claude Code, Cursor, Gemini CLI, Factory Droid, Continue, Roo Code, Augment | Codex/shared `1.0.0`, Claude Code `1.0.0`, Cursor `1.0.0`, Gemini CLI `1.0.0`, Factory Droid `1.0.0`, Continue `1.0.0`, Roo Code `1.0.0`, Augment `1.0.0` | `a7cfd22464e509ef8ea49a439ad1b9ec4a23673d5427e1d100055051df6dadc1` | Không xác định được nguồn/commit |
| `ui-ux-pro-max` | Codex/shared, Claude Code, Cursor, Gemini CLI, Factory Droid, Continue, Roo Code, Augment | Không khai báo semver | `DIFFERENT:000aaacc681831563eb8beba4b6705ed8891e6eeae63b08be621ac6feede0448;3303677ec22780805885417c20f39017a2d94bb7b4c8cdeb1018dd26eb7c05c0;9efcb51c7dc697b99ee3e88fb83576e0c1a050793c211d0834a55d558d524e78;d4e02e574fb7f275812bee0104cb1bb8b630c6e34d9d2a7d6867aca264b9829c;df51bde37352e7c3080dca701f990e9b0ecf03e0f05b776f90c7eada799aef93;e1d500caaf1260c02682c20dbc4603b6afba5f8298572c3f0195b84569c42efd;e3e4ebe009dff089ce7ba28514d536914c661fa1673167e4d9e23aabcee486d7;e5ab1b55a067eebe1bb7f5258cfda50f26e6bbc8543a931c0577afa7faf59b5c` | Không xác định được nguồn/commit |
| `wait-what` | Codex/shared, Claude Code | Không khai báo semver | `70c9bf9f5a84b6849760f9492f569d5aa12307a0310323fde5f583144730c26c` | Không xác định được nguồn/commit |
| `wayfinder` | Codex/shared, Claude Code | Không khai báo semver | `1759f6f809537f973152b04fef4f4391fae0cf488051426af68c247e1a7f3e11` | Không xác định được nguồn/commit |
| `web-artifacts-builder` | Codex/shared, Claude Code | Không khai báo semver | `7a081b86fd5068d3ca2c4d9c059956634feff65ccbf1c39c3d34a6e5d0971139` | Không xác định được nguồn/commit |
| `webapp-testing` | Codex/shared, Claude Code | Không khai báo semver | `48cd9a742a59250edec6db89cf081ef5465f365e2133f6d6c5e29c380b754b7d` | Không xác định được nguồn/commit |
| `wizard` | Codex/shared, Claude Code | Không khai báo semver | `08ebb4c1058bfc03cf75cce43c11291868d73c2b2371eaebed219d8ce45acd57` | Không xác định được nguồn/commit |
| `write-swift` | Codex/shared, Claude Code | Không khai báo semver | `8e4baab8638930f60e44545f9cc2ec61b0ee18b1b9b18aafe29ebc0bdd6972b8` | Không xác định được nguồn/commit |
| `writing-beats` | Codex/shared, Claude Code | Không khai báo semver | `5af3ce4383f995c76a4780b3d3029af8e9c69aa1a44d57a6c8bc13a820836b8a` | Không xác định được nguồn/commit |
| `writing-for-agents` | Codex/shared, Claude Code | Không khai báo semver | `e79a2476b2417b228922453478d9505a6b9af19f3a412e560728ce62ed3555ca` | Không xác định được nguồn/commit |
| `writing-fragments` | Codex/shared, Claude Code | Không khai báo semver | `00d286876c139f3f764e5021923f632c785dba1eb2fd7afdd9f44854a12772d2` | Không xác định được nguồn/commit |
| `writing-shape` | Codex/shared, Claude Code | Không khai báo semver | `7e06f4ca8a96c83b5b9a540c0279e998ba449e74586c77d44f9b8183c1bd8ef8` | Không xác định được nguồn/commit |
| `xlsx` | Codex/shared, Claude Code | Không khai báo semver | `5100b54957a73ce2cb55933b224a483793f5f71555a181f287f43f94a9c1e149` | Không xác định được nguồn/commit |

## Phụ lục B: Skill theo repo, agent và phiên bản nguồn

Mỗi dòng tương ứng một mục trong `skills-lock.json`. `Version metadata` lấy từ `SKILL.md` nếu có. `Commit cài` là SHA được ghim; `HEAD mới nhất` là commit đầu nhánh mặc định của repo nguồn tại ngày rà soát. `HEAD khác` không đồng nghĩa skill chắc chắn đã đổi nội dung. Hash trống hoặc commit thiếu được giữ nguyên trạng thái không xác định.

| Repo | Skill | Agent mirror | Version metadata | Nguồn | Commit cài | HEAD mới nhất | Đối chiếu commit | Fingerprint lock |
|---|---|---|---|---|---|---|---|---|
| `be-demo` | `api-and-interface-design` | Codex, Claude Code, Copilot | `Không khai báo semver` | `addyosmani/agent-skills` | `57d90c8b288b6d87787e6451f24af6e095ef4488` | `57d90c8b288b6d87787e6451f24af6e095ef4488` | Trùng HEAD | `f8cb4ee59fe787bf94bfe40086ca4652d3cb738e16805d10acca2da3b80a001e` |
| `be-demo` | `api-security-review` | Codex, Claude Code, Copilot | `Không khai báo semver` | `OWASP/secure-agent-playbook` | `65d4efd2cd0b081d52101e9708792b944e4ddebb` | `65d4efd2cd0b081d52101e9708792b944e4ddebb` | Trùng HEAD | `3278d70ea006ffb3c0457114fae4fa45263fefadec48d08487969aba195aa673` |
| `be-demo` | `code-review` | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills` | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `0754aabfc90c431bd4c6136283c4f950deaec881673747d2e4ea01c5d6081e39` |
| `be-demo` | `codebase-design` | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills` | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `d40f025dc1b0f2020663260f38f2bcb8d6ed3523afb11e5fda624b01238677e8` |
| `be-demo` | `diagnosing-bugs` | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills` | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `87c78ae966e591f9ceb177789cc5cc9de69277cd26679ffd36ca5300f430d513` |
| `be-demo` | `docker-compose-patterns` | Codex, Claude Code, Copilot | `Không khai báo semver` | `docker/skills` | `caeee2024f7527d890a29dd1732b62a112f56d0e` | `ce4693b88722334625780ca8e9d54201b2d96f6d` | HEAD khác; chưa so nội dung skill | `fd752b44e789bbf42f8c0edd92df89c84871d46aee92785230e5260f866e8f99` |
| `be-demo` | `domain-modeling` | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills` | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `0309daaa3e5520b6a1d9c8496bb20284c478748148910730294311ee5690e364` |
| `be-demo` | `finishing-a-development-branch` | Codex, Claude Code, Copilot | `Không khai báo semver` | `sickn33/agentic-awesome-skills` | `55d9399a4ea05dccbfccfa63ad430478c74ca1e9` | `87b76a6084fa1f194041f2bf931451a248c8a662` | HEAD khác; chưa so nội dung skill | `Không có hash trong lock` |
| `be-demo` | `github-actions-hardening` | Codex, Claude Code, Copilot | `Không khai báo semver` | `github/awesome-copilot` | `43a11657b19afaa96568f4736a14f80583b8f583` | `43a11657b19afaa96568f4736a14f80583b8f583` | Trùng HEAD | `ce7df8e90622480a41ffae4a81c78dbf4de3a6965cc21a91693efdf15fb3284c` |
| `be-demo` | `grill-with-docs` | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills` | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `02e258f41d210f9b2e7cce9faf62b3c59e8fcebe5d2736369c3cd07d471324f8` |
| `be-demo` | `grilling` | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills` | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `2ec305e94fd9cc7fb73af2d068c70ab9afe7f9a90d5a0dfb982b00a8f8f350a3` |
| `be-demo` | `implement` | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills` | `5863806dd4e15c63174bee4e7515a4256792ecfa` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `Không có hash trong lock` |
| `be-demo` | `nestjs-best-practices` | Codex, Claude Code, Copilot | `1.2.0` | `Kadajett/agent-nestjs-skills` | `3986e0cede33958e000f959031cbee0cd83c2941` | `3986e0cede33958e000f959031cbee0cd83c2941` | Trùng HEAD | `15dfabf74412bab8e6232cbe111b56048aac496d2f151a08995f305475d82fad` |
| `be-demo` | `prisma-cli` | Codex, Claude Code, Copilot | `7.9.1` | `prisma/skills` | `Không có commit` | `8bc720f16102b3acce16e789c027f19b26492e87` | Không thể so: lock thiếu commit | `Không có hash trong lock` |
| `be-demo` | `prisma-client-api` | Codex, Claude Code, Copilot | `7.9.1` | `prisma/skills` | `Không có commit` | `8bc720f16102b3acce16e789c027f19b26492e87` | Không thể so: lock thiếu commit | `Không có hash trong lock` |
| `be-demo` | `prisma-compute` | Codex, Claude Code, Copilot | `1.5.1` | `prisma/skills` | `Không có commit` | `8bc720f16102b3acce16e789c027f19b26492e87` | Không thể so: lock thiếu commit | `Không có hash trong lock` |
| `be-demo` | `prisma-database-setup` | Codex, Claude Code, Copilot | `8.0.0` | `prisma/skills` | `a6f192959cf43b08aa330fe1ffca090267215812` | `8bc720f16102b3acce16e789c027f19b26492e87` | HEAD khác; chưa so nội dung skill | `79848d903a92d69c3ee173fe26e565381b7b8a2ca66f82da156093e981087ce5` |
| `be-demo` | `prisma-driver-adapter-implementation` | Codex, Claude Code, Copilot | `7.9.1` | `prisma/skills` | `Không có commit` | `8bc720f16102b3acce16e789c027f19b26492e87` | Không thể so: lock thiếu commit | `Không có hash trong lock` |
| `be-demo` | `prisma-mongodb-upgrade` | Codex, Claude Code, Copilot | `0.1.0` | `prisma/skills` | `Không có commit` | `8bc720f16102b3acce16e789c027f19b26492e87` | Không thể so: lock thiếu commit | `Không có hash trong lock` |
| `be-demo` | `prisma-postgres` | Codex, Claude Code, Copilot | `7.9.1` | `prisma/skills` | `Không có commit` | `8bc720f16102b3acce16e789c027f19b26492e87` | Không thể so: lock thiếu commit | `Không có hash trong lock` |
| `be-demo` | `prisma-postgres-setup` | Codex, Claude Code, Copilot | `1.1.0` | `prisma/skills` | `Không có commit` | `8bc720f16102b3acce16e789c027f19b26492e87` | Không thể so: lock thiếu commit | `Không có hash trong lock` |
| `be-demo` | `prisma-upgrade-v7` | Codex, Claude Code, Copilot | `7.6.0` | `prisma/skills` | `Không có commit` | `8bc720f16102b3acce16e789c027f19b26492e87` | Không thể so: lock thiếu commit | `Không có hash trong lock` |
| `be-demo` | `subagent-driven-development` | Codex, Claude Code, Copilot | `Không khai báo semver` | `sickn33/agentic-awesome-skills` | `55d9399a4ea05dccbfccfa63ad430478c74ca1e9` | `87b76a6084fa1f194041f2bf931451a248c8a662` | HEAD khác; chưa so nội dung skill | `Không có hash trong lock` |
| `be-demo` | `supabase-postgres-best-practices` | Codex, Claude Code, Copilot | `1.1.1` | `supabase/agent-skills` | `c9be0e931b7930f7d02126d04774d904c381e7d7` | `c9be0e931b7930f7d02126d04774d904c381e7d7` | Trùng HEAD | `3eb972c2d7c818e544e35cc33ea8d7147d4d78ae08142ef40037b0fbac7a2505` |
| `be-demo` | `systematic-debugging` | Codex, Claude Code, Copilot | `Không khai báo semver` | `sickn33/agentic-awesome-skills` | `55d9399a4ea05dccbfccfa63ad430478c74ca1e9` | `87b76a6084fa1f194041f2bf931451a248c8a662` | HEAD khác; chưa so nội dung skill | `Không có hash trong lock` |
| `be-demo` | `tdd` | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills` | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `e3e0f78ff1c2d52ffefa0378baa1e80e129d359288cf9a56f4e59afcd2aac86c` |
| `be-demo` | `to-spec` | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills` | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `eb934b5eda9523c7853a2741544bd4721ee1bea471f5a04f8397827f67bdbdda` |
| `be-demo` | `to-tickets` | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills` | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `47fd8213fdeb06518742443d9acee53deeded22572a88d8528dfca523234503b` |
| `be-demo` | `verification-before-completion` | Codex, Claude Code, Copilot | `Không khai báo semver` | `sickn33/agentic-awesome-skills` | `55d9399a4ea05dccbfccfa63ad430478c74ca1e9` | `87b76a6084fa1f194041f2bf931451a248c8a662` | HEAD khác; chưa so nội dung skill | `Không có hash trong lock` |
| `be-demo` | `vitest` | Codex, Claude Code, Copilot | `2026.10.23` | `antfu/skills` | `4a6bb39e7b45e26402eb215393c51ccf5df1ca4c` | `891e3274dce6202665d6ad8bf5c5e629c102f31f` | HEAD khác; chưa so nội dung skill | `bd95e41d66d76da9008893c9bc48c30f0a68f352cd2b00017767f5e4c129501d` |
| `cms` | `api-security-review` | Codex, Claude Code, Copilot | `Không khai báo semver` | `OWASP/secure-agent-playbook` | `65d4efd2cd0b081d52101e9708792b944e4ddebb` | `65d4efd2cd0b081d52101e9708792b944e4ddebb` | Trùng HEAD | `3278d70ea006ffb3c0457114fae4fa45263fefadec48d08487969aba195aa673` |
| `cms` | `code-review` | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills` | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `0754aabfc90c431bd4c6136283c4f950deaec881673747d2e4ea01c5d6081e39` |
| `cms` | `codebase-design` | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills` | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `d40f025dc1b0f2020663260f38f2bcb8d6ed3523afb11e5fda624b01238677e8` |
| `cms` | `diagnosing-bugs` | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills` | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `87c78ae966e591f9ceb177789cc5cc9de69277cd26679ffd36ca5300f430d513` |
| `cms` | `domain-modeling` | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills` | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `0309daaa3e5520b6a1d9c8496bb20284c478748148910730294311ee5690e364` |
| `cms` | `grill-with-docs` | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills` | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `02e258f41d210f9b2e7cce9faf62b3c59e8fcebe5d2736369c3cd07d471324f8` |
| `cms` | `grilling` | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills` | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `2ec305e94fd9cc7fb73af2d068c70ab9afe7f9a90d5a0dfb982b00a8f8f350a3` |
| `cms` | `playwright-best-practices` | Codex, Claude Code, Copilot | `1.2` | `currents-dev/playwright-best-practices-skill` | `0b75b5835a87de1fdd202ba965f3bc5a27738fdf` | `0b75b5835a87de1fdd202ba965f3bc5a27738fdf` | Trùng HEAD | `111e9d3e9d63dea34814120fb6583c0b28ee45371662801d8e8d8bdf4b05dcb0` |
| `cms` | `tdd` | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills` | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `e3e0f78ff1c2d52ffefa0378baa1e80e129d359288cf9a56f4e59afcd2aac86c` |
| `cms` | `to-spec` | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills` | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `eb934b5eda9523c7853a2741544bd4721ee1bea471f5a04f8397827f67bdbdda` |
| `cms` | `to-tickets` | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills` | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `47fd8213fdeb06518742443d9acee53deeded22572a88d8528dfca523234503b` |
| `cms` | `vue-best-practices` | Codex, Claude Code, Copilot | `19.1.0` | `vuejs-ai/skills` | `198f0cd8f7f9c0a3d9b566ccc16de6677519ee78` | `198f0cd8f7f9c0a3d9b566ccc16de6677519ee78` | Trùng HEAD | `2b4ee45c8b9d77d99896c510ca1c0ecb56914b7bdda84dcbd872f3941d3b9f54` |
| `cms` | `vue-testing-best-practices` | Codex, Claude Code, Copilot | `1.0.0` | `vuejs-ai/skills` | `198f0cd8f7f9c0a3d9b566ccc16de6677519ee78` | `198f0cd8f7f9c0a3d9b566ccc16de6677519ee78` | Trùng HEAD | `f4dc766acbf3883e5840669dbc347d519b084f559db6704ea6257b8e2443cdec` |
| `fe-ecommerce-nike-style` | `animation-vocabulary` | Codex | `Không khai báo semver` | `emilkowalski/skills` | `107aeda7d9886d25bb812097a30a05bda3e5a92f` | `f2a50de0df80919bea4a498af1c7d2b38bce5ebf` | HEAD khác; chưa so nội dung skill | `9c7f01918f4bacf2378c8644155f3cfc875244afba6047feac7e1bda8b65eefd` |
| `fe-ecommerce-nike-style` | `api-security-review` | Codex, Claude Code, Copilot | `Không khai báo semver` | `OWASP/secure-agent-playbook` | `65d4efd2cd0b081d52101e9708792b944e4ddebb` | `65d4efd2cd0b081d52101e9708792b944e4ddebb` | Trùng HEAD | `3278d70ea006ffb3c0457114fae4fa45263fefadec48d08487969aba195aa673` |
| `fe-ecommerce-nike-style` | `apple-design` | Codex | `Không khai báo semver` | `emilkowalski/skills` | `56de6f5d6642f761b5e17629fccf53e303b3da9b` | `f2a50de0df80919bea4a498af1c7d2b38bce5ebf` | HEAD khác; chưa so nội dung skill | `4752d2d4207173cf812960e8c1308103aab1786a4919e571d6722653f56b9696` |
| `fe-ecommerce-nike-style` | `code-review` | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills` | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `0754aabfc90c431bd4c6136283c4f950deaec881673747d2e4ea01c5d6081e39` |
| `fe-ecommerce-nike-style` | `codebase-design` | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills` | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `d40f025dc1b0f2020663260f38f2bcb8d6ed3523afb11e5fda624b01238677e8` |
| `fe-ecommerce-nike-style` | `diagnosing-bugs` | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills` | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `87c78ae966e591f9ceb177789cc5cc9de69277cd26679ffd36ca5300f430d513` |
| `fe-ecommerce-nike-style` | `domain-modeling` | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills` | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `0309daaa3e5520b6a1d9c8496bb20284c478748148910730294311ee5690e364` |
| `fe-ecommerce-nike-style` | `emil-design-eng` | Codex | `Không khai báo semver` | `emilkowalski/skills` | `86cf9f7d91c6de0215cbb2e36fccfe6c8127a841` | `f2a50de0df80919bea4a498af1c7d2b38bce5ebf` | HEAD khác; chưa so nội dung skill | `d80dbb053bf35f3ef9f3ffe493054b76d93f4ae5e2c85a97ee1222677471a622` |
| `fe-ecommerce-nike-style` | `find-animation-opportunities` | Codex | `Không khai báo semver` | `emilkowalski/skills` | `86cf9f7d91c6de0215cbb2e36fccfe6c8127a841` | `f2a50de0df80919bea4a498af1c7d2b38bce5ebf` | HEAD khác; chưa so nội dung skill | `e62e151525e9269ab118aeeff57cc121aa2923091ff75a85c523a35a01fad20c` |
| `fe-ecommerce-nike-style` | `frontend-a11y` | Codex, Claude Code, Copilot | `Không khai báo semver` | `affaan-m/ECC` | `4adeee6732a12d1540f49a4d50a38ce8c97f9a53` | `4adeee6732a12d1540f49a4d50a38ce8c97f9a53` | Trùng HEAD | `a75b4ef44b6b14f0eef8e48238f6e8e15c44cf3d329bf517e6bbc471de74efd2` |
| `fe-ecommerce-nike-style` | `grill-with-docs` | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills` | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `02e258f41d210f9b2e7cce9faf62b3c59e8fcebe5d2736369c3cd07d471324f8` |
| `fe-ecommerce-nike-style` | `grilling` | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills` | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `2ec305e94fd9cc7fb73af2d068c70ab9afe7f9a90d5a0dfb982b00a8f8f350a3` |
| `fe-ecommerce-nike-style` | `hallmark` | Codex | `1.1.0` | `nutlope/hallmark` | `aeb42fb354ff4efa36ab475773a082315a3af2ce` | `04977e15f3dfd6ee4b74c887dac3eb52665d6c92` | HEAD khác; chưa so nội dung skill | `21dd43ff72ea3aaef39289d464fe942a9673a9138264c814b21339b67756c261` |
| `fe-ecommerce-nike-style` | `improve-animations` | Codex | `Không khai báo semver` | `emilkowalski/skills` | `86cf9f7d91c6de0215cbb2e36fccfe6c8127a841` | `f2a50de0df80919bea4a498af1c7d2b38bce5ebf` | HEAD khác; chưa so nội dung skill | `d1fd903616de3877eb28102be78a19f0585f09e073d719dae2485960317e8c87` |
| `fe-ecommerce-nike-style` | `pick-ui-library` | Codex | `Không khai báo semver` | `emilkowalski/skills` | `f6f79ca1d8e9e2d82c8b90d7481b70ca66f4adfb` | `f2a50de0df80919bea4a498af1c7d2b38bce5ebf` | HEAD khác; chưa so nội dung skill | `cbfae520514ad32123b55dc8e7fd28ab909ee1ace522744b4e4d447238e04cd9` |
| `fe-ecommerce-nike-style` | `playwright-best-practices` | Codex, Claude Code, Copilot | `1.2` | `currents-dev/playwright-best-practices-skill` | `0b75b5835a87de1fdd202ba965f3bc5a27738fdf` | `0b75b5835a87de1fdd202ba965f3bc5a27738fdf` | Trùng HEAD | `111e9d3e9d63dea34814120fb6583c0b28ee45371662801d8e8d8bdf4b05dcb0` |
| `fe-ecommerce-nike-style` | `prototype` | Codex | `Không khai báo semver` | `emilkowalski/skills` | `70744e3816f1d93eafb697161a8b880a7384c5ff` | `f2a50de0df80919bea4a498af1c7d2b38bce5ebf` | HEAD khác; chưa so nội dung skill | `77681eb9f09521896cf4246247857fd28a8fabdb89de7f865d281e05ba299196` |
| `fe-ecommerce-nike-style` | `review-animations` | Codex | `Không khai báo semver` | `emilkowalski/skills` | `86cf9f7d91c6de0215cbb2e36fccfe6c8127a841` | `f2a50de0df80919bea4a498af1c7d2b38bce5ebf` | HEAD khác; chưa so nội dung skill | `afcbbacb346bc1ac4e0098ed90cfe53df4b95abcde752fb4865adc815b6c0636` |
| `fe-ecommerce-nike-style` | `tanstack-query` | Codex, Claude Code, Copilot | `Không khai báo semver` | `tanstack-skills/tanstack-skills` | `6f5521ecbdfbfa3d54d335eba6c8b4df0b804c03` | `6f5521ecbdfbfa3d54d335eba6c8b4df0b804c03` | Trùng HEAD | `b27696896a18acff7cb9099d753effb74bdf4b4339881f941fea4cca56abb1fa` |
| `fe-ecommerce-nike-style` | `tdd` | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills` | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `e3e0f78ff1c2d52ffefa0378baa1e80e129d359288cf9a56f4e59afcd2aac86c` |
| `fe-ecommerce-nike-style` | `to-spec` | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills` | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `eb934b5eda9523c7853a2741544bd4721ee1bea471f5a04f8397827f67bdbdda` |
| `fe-ecommerce-nike-style` | `to-tickets` | Codex, Claude Code, Copilot | `Không khai báo semver` | `mattpocock/skills` | `72188b29f453b07d5759c56e303e1542cb1cea92` | `f72828b1963140a33111a18bb3c4c64ebac305bc` | HEAD khác; chưa so nội dung skill | `47fd8213fdeb06518742443d9acee53deeded22572a88d8528dfca523234503b` |
| `fe-ecommerce-nike-style` | `vercel-react-best-practices` | Codex, Claude Code, Copilot | `1.0.0` | `vercel-labs/agent-skills` | `5a37a6329fbad3666c3207392a6a7c0110e92efb` | `5a37a6329fbad3666c3207392a6a7c0110e92efb` | Trùng HEAD | `7991ed4fbecdac23f47c1a40c243e00a212a9e7f3604db93959b3ae11dffe299` |

### Lưu ý về độ mới

- Các repo nguồn được tra HEAD nhánh mặc định bằng GitHub API ngày **2026-12-06**.
- Với lock pin trùng HEAD, phiên bản nguồn của repo đúng bằng HEAD tại thời điểm kiểm tra.
- Với lock pin khác HEAD, có commit mới hơn/khác trong repo nguồn; cần so nội dung đúng thư mục skill trước khi kết luận bản skill đã cũ. Tài liệu này không đánh dấu “cần cập nhật” chỉ dựa trên việc SHA khác.
- Skill toàn cục không khớp fingerprint lockfile vẫn có thể là bản hợp lệ, nhưng không đủ bằng chứng để truy ngược nguồn/commit. Muốn có version/upstream chính xác cần cài lại từ nguồn đã xác định và dùng lockfile.
- Tại thời điểm rà soát, các mục mới trong worktree Backend đã được mirror cho cả ba agent. Chúng chưa được commit; xem trạng thái hiện tại của repo nếu đọc tài liệu sau ngày này.
