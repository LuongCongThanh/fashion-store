# Đề xuất cập nhật Sản phẩm và phương thức bán

**Trạng thái:** Bản nháp để xem xét. Đây chưa phải Phase, Work Item hay Ticket đã được duyệt để triển khai.

## Mục tiêu

Cập nhật quy trình tạo Sản phẩm và hành trình khách hàng cho Bộ vest, áo vest, quần âu, sơ mi và gile nam/nữ. Mỗi Sản phẩm có thể bán Hàng có sẵn, nhận tư vấn May đo hoặc bật cả hai phương thức.

## Các quyết định nghiệp vụ đã chốt

- Tách Sản phẩm theo giới tính và phom.
- Có thể dùng chung nhãn size, nhưng bảng số đo tham chiếu theo loại trang phục và giới tính.
- Một Sản phẩm có thể bật Hàng có sẵn, May đo hoặc cả hai.
- Sản phẩm được đăng khi có ít nhất một phương thức bán hợp lệ:
  - Hàng có sẵn cần ít nhất một Biến thể active.
  - May đo cần offer tư vấn active.
- Bộ vest gồm áo vest và quần cùng vải; gile là tùy chọn. Từng món cũng có thể bán riêng.
- Bộ vest Hàng có sẵn chọn size độc lập cho từng món và trừ tồn kho theo Biến thể thành phần.
- Giá Bộ vest Hàng có sẵn bằng tổng giá các Biến thể thành phần được chọn.
- May đo theo hình thức tư vấn: trang web hiển thị giá từ và thu thập lựa chọn vải/màu, phom, kiểu ve cùng thông tin yêu cầu. Giá cuối được chốt khi tư vấn.
- Khách vãng lai có thể gửi yêu cầu tư vấn gắn với Sản phẩm hoặc Bộ vest và các lựa chọn đã chọn.
- Chưa thu thập Số đo, nhận đặt cọc hay hoàn tất thanh toán trực tuyến cho May đo.
- Hồ sơ Số đo số hóa và snapshot Số đo cho đơn hàng thuộc giai đoạn sau.

## Phạm vi đề xuất

### Tài liệu nghiệp vụ và miền dữ liệu

- Rà soát glossary, quy tắc Sản phẩm và user story tại Backend.
- Thay quy tắc hiện tại yêu cầu mọi Sản phẩm phải có Biến thể bằng quy tắc đăng bán dựa trên offer.
- Mô tả ranh giới giữa Sản phẩm, offer Hàng có sẵn, offer May đo, Biến thể, Bộ vest, lựa chọn vải và Yêu cầu tư vấn.
- Theo dõi hành trình tư vấn May đo thành Feature riêng, không gộp vào Feature catalog Hàng có sẵn.

### Backend

- Mô hình hóa loại trang phục, giới tính/phom, các phương thức bán, bảng size tham chiếu, lựa chọn May đo và cấu tạo Bộ vest.
- Bổ sung API tạo Yêu cầu tư vấn, hỗ trợ khách vãng lai và kiểm tra các lựa chọn đã gửi.
- Enforce quy tắc offer và đăng bán tại Backend, không chỉ dựa vào validate của CMS.
- Bổ sung migration an toàn và quy trình phân loại Sản phẩm hiện có có kiểm soát.
- Phát hành OpenAPI Contract đã cập nhật trước khi CMS hoặc Storefront tích hợp.

### CMS

- Mở rộng form tạo/sửa Sản phẩm với loại trang phục, giới tính/phom và điều khiển bật/tắt từng phương thức bán.
- Chỉ hiện trường cấu hình tương ứng với phương thức bán đã bật.
- Hỗ trợ cấu hình Bộ vest, gile tùy chọn, ràng buộc cùng vải và Biến thể cho từng món.
- Đồng bộ validate trạng thái với quy tắc Backend và hiển thị lỗi API có hướng xử lý.

### Storefront

- Trình bày lựa chọn mua Hàng có sẵn hoặc gửi yêu cầu tư vấn May đo trên trang phù hợp.
- Hiển thị bảng size và lựa chọn Biến thể đúng theo loại trang phục.
- Bổ sung form tư vấn cho khách vãng lai, gửi kèm Sản phẩm/Bộ vest và các lựa chọn đã chọn.
- Không hiển thị May đo như một luồng checkout hoặc thu thập Số đo trực tuyến.
- Giữ Add to Cart ở trạng thái chưa hoạt động cho tới khi đáp ứng yêu cầu về server cart và tính khả dụng.

### Chuyển đổi dữ liệu và kiểm thử

- Kiểm kê Sản phẩm hiện có, tìm thuộc tính còn thiếu hoặc mâu thuẫn trước khi chuyển đổi.
- Tạo báo cáo phân loại chạy thử; không tự hạ trạng thái Sản phẩm đang bán và không suy đoán thuộc tính nghiệp vụ từ tên.
- Chuyển các bản ghi chưa rõ nghĩa cho nhân viên xác nhận.
- Bổ sung unit test Backend, integration test với database và API test cho điều kiện offer, đăng bán, cấu tạo Bộ vest và Yêu cầu tư vấn.
- Bổ sung test CMS/Storefront cho form điều kiện, trạng thái tải/lỗi và gửi yêu cầu vãng lai.
- Bổ sung hoặc cập nhật hành trình full-stack cho tư vấn May đo; chỉ dùng database E2E riêng, không dùng database dev.

## Thứ tự thực hiện đề xuất

1. **Cổng lập kế hoạch:** chạy audit workspace và tuân thủ thứ tự Phase hiện tại. Xử lý hoặc chuyển trạng thái rõ ràng các Ticket carry-over ở Phase trước trước khi tạo Work Item hoặc Ticket mới.
2. **Đặc tả nghiệp vụ:** cập nhật quy tắc nghiệp vụ và user story làm nguồn sự thật; xác định Feature tư vấn May đo và tiêu chí nghiệm thu.
3. **Backend:** triển khai mô hình dữ liệu, migration, quy tắc nghiệp vụ, API và test. Rà soát OpenAPI diff rồi phát hành Contract Version.
4. **Tích hợp ứng dụng tiêu thụ:** cập nhật CMS và Storefront theo Contract Version đã phát hành. Không merge ứng dụng tiêu thụ nếu vẫn phụ thuộc contract local chưa phát hành.
5. **Diễn tập chuyển đổi và nghiệm thu:** phân loại dữ liệu trong môi trường test an toàn, chạy test liên quan và hành trình full-stack; ghi bằng chứng trong Ticket của từng repository.

## Đề xuất phân Phase

Luồng tạo Sản phẩm Hàng có sẵn tiếp tục thuộc Feature catalog hiện tại (F02). Tư vấn May đo nên là Feature riêng để có tiêu chí nghiệm thu riêng cho việc thu thập lựa chọn và gửi yêu cầu.

Phase cụ thể và mã Feature cần được xác nhận trong roadmap sau khi qua cổng lập kế hoạch. Cho tới khi roadmap được cập nhật, giữ luồng catalog Phase 1 hiện tại làm baseline.

## Tiêu chí nghiệm thu

- Backend từ chối đăng Sản phẩm nếu không có phương thức bán hợp lệ; chấp nhận từng phương thức hợp lệ độc lập.
- Sản phẩm bật cả hai phương thức có thể hiển thị cả hai mà không bắt buộc offer May đo phải có Biến thể Hàng có sẵn.
- Cấu tạo Bộ vest yêu cầu áo vest và quần cùng vải, cho phép gile tùy chọn, size độc lập cho từng món và giá bằng tổng giá các Biến thể được chọn.
- Yêu cầu tư vấn hỗ trợ khách vãng lai, lưu Sản phẩm/Bộ vest cùng lựa chọn, không lưu Số đo và không tạo đơn/thanh toán.
- Dữ liệu Sản phẩm hiện tại được đối chiếu bằng báo cáo migration; bản ghi chưa rõ không bị thay đổi âm thầm.
- CMS và Storefront dùng kiểu dữ liệu sinh từ Contract Version đã phát hành.
- Hành trình tư vấn full-stack chạy thành công trên database E2E riêng.

## Ngoài phạm vi

- Checkout, đặt cọc hoặc thanh toán trực tuyến cho May đo.
- Hồ sơ Số đo số hóa hoặc snapshot Số đo.
- Bật Add to Cart trước khi server cart và tính khả dụng được hỗ trợ.
- Tự động phân loại dữ liệu Sản phẩm cũ khi chưa có mapping được duyệt.
