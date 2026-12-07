# Hoàn tất kiến trúc monorepo

**Trạng thái:** Đã duyệt; phạm vi cập nhật sau PR #88  
**Ngày:** 2026-12-07

## Mục đích

Hoàn tất phần dọn dẹp còn lại để Fashion Store có một nguồn sự thật cho những gì thực sự dùng chung: API Contract, dependency graph và CI, quy trình repo, tài liệu cấp workspace, skills và Dependabot. Nx, `packages/api-contract` và CI affected đã được merge trong PR #88; phần này không làm lại các thay đổi đó. Mỗi ứng dụng vẫn giữ implementation và cấu hình riêng phù hợp với stack của nó.

Thành công nghĩa là giữ nguyên contract và affected CI đã có, đồng thời không còn phải đồng bộ bản sao polyrepo của quy trình, cấu hình Git và tài liệu workspace.

## Hiện trạng và căn cứ

- `pnpm-workspace.yaml` đã gom ba ứng dụng và `e2e/` dưới một workspace và lockfile.
- ADR 0009 đã quyết định dùng Nx dạng package-based, Nx local cache, `packages/api-contract`, CI `nx affected` và dọn tooling polyrepo.
- Việc chuyển các repository ứng dụng thành `apps/*` đã xong; phạm vi hiện tại là hoàn tất monorepo trong checkout này, không làm một lần merge repository mới.
- Ticket 17 đã `done` trong PR #88; ticket 18 (dọn polyrepo) vẫn `ready-for-agent`.
- Nx, `packages/api-contract`, project `openapi`, E2E Nx target và workflow CI root đã có. CI ứng dụng còn lại chỉ cho các kiểm tra cần môi trường/chế độ riêng.
- CMS và Storefront hiện tiêu thụ package API Contract workspace, không còn generator pin tag riêng.
- `shared/`, `scripts/sync.sh` và tài liệu/quy trình polyrepo vẫn còn.
- Backend, CMS và Storefront có stack cùng quy ước khác nhau; vì vậy “gom chung” không đồng nghĩa với chuyển code nghiệp vụ, UI, hay mọi cấu hình về một package.

## Mục tiêu

1. Hoàn thành ticket 18, phần dọn dẹp cuối của ADR 0009.
2. Giữ nguyên package `packages/api-contract` và dependency `workspace:*` của CMS/Storefront.
3. Giữ nguyên Nx dependency graph, target caching và CI affected đã được merge trong PR #88.
4. Chuyển chính sách và quy trình chỉ thuộc toàn workspace sang root; cài skills dùng chung một lần và duy trì một cấu hình Dependabot cấp root.
5. Giữ nguyên quyền sở hữu domain của Backend và các quyết định kiến trúc riêng của từng ứng dụng.

## Không nằm trong phạm vi

- Chuyển business logic, UI, database model, hoặc app-specific helper giữa các ứng dụng chỉ để giảm số lượng file.
- Ép ba ứng dụng dùng chung TypeScript, ESLint, formatter, test runner hoặc phiên bản dependency khi các khác biệt hiện tại là do stack.
- Thay đổi hành vi sản phẩm, API ngoài yêu cầu tích hợp API Contract, hoặc cách deploy.
- Archive ba repository cũ, sửa README trên các repository đó, hoặc thao tác GitHub ở các repository khác. ADR 0009 giao việc archive cho người dùng.
- Xóa lịch sử/commit, đổi branch protection, hay tạo PR/commit.

## Các hướng đã cân nhắc

1. **Hoàn tất ADR 0009 — hướng đề xuất.** Thực hiện ticket 17 rồi ticket 18: Nx, API Contract duy nhất, affected CI, sau đó bỏ bản sao/polyrepo tooling và chuyển quy trình về root. Đây là đường ngắn nhất để đưa checkout khớp với quyết định và trạng thái task hiện có; đổi lại, phạm vi chạm CI, docs và tooling khá rộng.
2. **Gom từng phần.** Chỉ đưa API Contract và một số cấu hình chung vào workspace, để Nx, các CI riêng và `shared/` lại sau. Ít thay đổi trước mắt, nhưng tạo thêm trạng thái chuyển tiếp và chưa giải quyết nguồn sự thật trùng lặp.
3. **Gom sâu code dùng chung giữa các app.** Tạo thêm package runtime/UI/config tổng quát cho Backend, CMS và Storefront. Cách này có vẻ giảm trùng lặp, nhưng ba stack và chủ quyền domain khác nhau; nó dễ tạo module nông, coupling ngược và interface mà không có hai implementation thực sự khác nhau.

**Hướng được đề xuất:** hoàn tất ADR 0009. Lời nhắn “pull code nhánh dev về lần nữa rồi tiếp tục” được hiểu là tiếp tục với hướng đã đề xuất; đây chưa phải là phê duyệt thiết kế này.

## Thiết kế

### Package API Contract (đã có, không làm lại)

PR #88 đã tạo `packages/api-contract`, lấy types từ `apps/backend/docs/openapi/openapi.json`, và chuyển CMS/Storefront sang `workspace:*`. Package build ra `dist/index.d.ts` cục bộ; không duy trì generator hoặc API types độc lập trong từng app. Nx graph và contract diff warning cũng đã được thêm. Ticket 18 chỉ được xóa tooling/tag/workflow cũ sau khi xác nhận không còn consumer trong checkout phụ thuộc vào chúng.

### Nx và kiểm thử (đã có, chỉ sửa khi ticket 18 yêu cầu)

Giữ cách triển khai trong `nx.json`, `packages/api-contract/package.json`, `e2e/package.json` và `.github/workflows/ci.yml`. Ticket 18 chỉ được chạm CI nếu cần chuyển các kiểm tra còn sót khỏi workflows dưới `apps/*/.github/`, đồng thời phải giữ specialized checks hiện có. Không thêm plugin/Jest, đổi target, hay viết lại workflow CI root ngoài phần cần để dọn tooling polyrepo.

### Nguồn sự thật của workspace

- Chuyển nội dung `shared/agents/` thành hướng dẫn cấp workspace dưới `docs/agents/`; cập nhật `AGENTS.md`, task tracker và audit script theo mô hình một repo.
- Chuyển skills dùng chung về root theo ticket 18; giữ bản agent-specific ở đúng định dạng native và không đồng bộ file cục bộ/chứa quyền riêng giữa các ứng dụng.
- Hợp nhất cấu hình Dependabot ở root, bao gồm cả cập nhật GitHub Actions; không để app workflows, `shared/` hoặc `scripts/sync.sh` làm nguồn sự thật song song.
- Giữ tài liệu nghiệp vụ/kiến trúc thuộc Backend hoặc Storefront ở app đó. Chỉ tài liệu nói về toàn workspace chuyển lên root.
- Xóa workflow bump/release API Contract và bản sao GitHub polyrepo sau khi consumer đã dùng package và root checks thay thế chúng.

### Ranh giới module

- `packages/api-contract` là module chia sẻ có interface hẹp: types được sinh từ OpenAPI và entrypoint package. Nó không sở hữu luật nghiệp vụ, client HTTP, hoặc runtime behavior.
- Backend tiếp tục sở hữu API Contract và các quyết định dữ liệu/nghiệp vụ; CMS và Storefront chỉ là consumer.
- Không tạo package chung cho mã chỉ được dùng bởi một app, hoặc seam mới chỉ để có thể mock. Mỗi package bổ sung phải có consumer thực và giảm kiến thức/logic lặp lại tại call sites.

## Trình tự

1. **Ticket 17 — đã xong, PR #88:** Nx, package API Contract, dependency graph, affected CI.
2. **Ticket 18 — còn lại:** loại bỏ tooling polyrepo; hợp nhất tài liệu, skills, Dependabot, ticket flow và audit theo root workspace.
3. **Phần chỉ người dùng làm:** archive ba repository nguồn cũ sau khi đã thêm hướng dẫn trỏ về monorepo. Không tự thực hiện bằng agent.

## Tiêu chí xác nhận

- Ticket 17 vẫn đạt các tiêu chí đã ghi trong kết quả PR #88: affected selection, contract typecheck và local build cache.
- Không còn app nào pin Contract Version hoặc sinh API types từ remote tag.
- Workflow giữ các checks đặc thù hiện tại; required CI checks không bị bỏ qua vì affected set rỗng.
- Kiểm tra docs, audit và test cho các script được ticket 18 nêu đều qua.
- Các tìm kiếm trong acceptance criteria ticket 18 không còn phát hiện thuật ngữ/công cụ polyrepo ngoài ADR và báo cáo có ngày được cho phép.

## Quyết định còn để người triển khai

- Phiên bản Nx/plugins tương thích với pnpm và Node đang pin, dựa trên lockfile và package manifests hiện tại.
- Cách thể hiện từng target Nx bằng script/package metadata hiện có và những target nào cần khai báo tường minh.
- Chi tiết path/export của generated contract package, miễn là public interface nhỏ và hai consumer không còn bản types độc lập.
- Cách duy trì các job chuyên biệt cần môi trường khác Nx target, miễn required checks, trigger và acceptance criteria được giữ nguyên.
- Bố cục cụ thể của tài liệu root sau khi chuyển; không đổi ý nghĩa các quy tắc domain hoặc quyền hạn trong tracker.
