# SingFlow · Đánh giá mức sẵn sàng phát hành

**Ban đầu có 0/24 tiêu chí được xác minh.** Repo mới có tài liệu. Mỗi ô thể hiện bằng chứng đã kiểm tra cho một phiên bản cụ thể. Đây là bảng nội bộ đề xuất, không bảo đảm được Apple duyệt.

## Cách dùng cùng lộ trình

- Cuối mỗi [bước](ROADMAP.md), thử chức năng như người dùng rồi kiểm tra các mục đến hạn. Mục đến hạn chưa đạt thì ghi lý do và người sửa, giữ bản ổn định trước đó.
- Cột hạn là bước muộn nhất phải có bằng chứng. Kiểm tra trước khi giao bản tương ứng. Các mục cần thử qua TestFlight được xác minh trong bước 09 trước khi kết thúc thử kín.
- Bản miễn phí cần 22 mục đến hạn trước khi gửi duyệt ở bước 10. Hai mục TM03 và TM04 để chờ đến khi bán Pro. Trước khi đưa Pro ra thị trường, kiểm tra đủ 24 mục. Đối chiếu thêm [hướng dẫn xét duyệt hiện hành](https://developer.apple.com/app-store/review/guidelines/) và [kế hoạch phát hành](RELEASE.md).
- Mỗi lần xét bản mới, sao chép bảng vào biên bản trong docs/handoffs, ghi build, commit, ngày và tên người kiểm tra. Chỉ đánh dấu khi có liên kết bằng chứng hoặc mã hồ sơ riêng. Ghi lại kết quả thực tế, lỗi, người sửa và ngày kiểm tra lại. Không đưa thông tin cá nhân, hợp đồng hay khóa vào Git.
- Kiểm tra lại mục bị ảnh hưởng khi đổi mã, thiết bị, nội dung hoặc SDK. Chặn phân phối nếu còn lỗi thu ngoài ý muốn, mất dữ liệu, cấp sai quyền Pro, chấm nhầm lượt hoặc nội dung chưa rõ quyền, dù tổng điểm cao.

## Bảng kiểm

### Kỹ thuật

- [ ] **KT01 · Bước 01 · iOS** — Build từ bản sao sạch của commit, ghi phiên bản Xcode, cách build và kết quả chạy kiểm thử tự động.
- [ ] **KT02 · Bước 01 · iOS** — Đối chiếu Bundle ID, cấu hình ký và phiên bản hiển thị với bản cài. Không đưa khóa ký vào biên bản.
- [ ] **KT03 · Bước 01 · QA** — Cài trên iPhone thật, ngắt máy tính và chạy ngoại tuyến. Trước beta kiểm tra máy cũ nhất dự kiến hỗ trợ và máy đời mới.
- [ ] **KT04 · Bước 03 · Audio + QA** — Chạy T01–T04 và T08–T10. Bổ sung T05–T07 khi có chức năng tương ứng. Đính kèm số đo từng thiết bị.

### Bảo mật

- [ ] **BM01 · Bước 01 · Security** — Rà soát thay đổi, phụ thuộc và bản đóng gói. Ghi kết quả kiểm tra bí mật và rủi ro còn mở.
- [ ] **BM02 · Bước 03 · iOS** — Thử từ chối, thu hồi quyền mic và chuyển nền. Xác nhận dừng thu và vẫn nghe mẫu được.
- [ ] **BM03 · Bước 03 · Security** — Kiểm tra lưu trữ, mạng và log sau khi hát. Ghi kết quả kiểm tra không lưu hoặc gửi giọng.
- [ ] **BM04 · Bước 08 · QA** — Thử xóa lịch sử, khởi động lại và nâng cấp. Dữ liệu đã xóa không xuất hiện lại.

### Pháp lý và nội dung

- [ ] **PL01 · Bước 01 · Content** — Mỗi bài có mã hồ sơ quyền, phạm vi, thời hạn và người duyệt. Đối chiếu với nội dung thực sự đóng gói.
- [ ] **PL02 · Bước 09 · Security** — Lập bảng dữ liệu thực tế của app và SDK, đối chiếu chính sách riêng tư, mô tả xin mic và khai báo cửa hàng.
- [ ] **PL03 · Bước 09 · Content** — Diễn tập khiếu nại một bài. Truy ra bản bị ảnh hưởng, ngừng đưa bài vào bản mới, thử bản thay thế ngoại tuyến và ghi cách thông báo.
- [ ] **PL04 · Bước 10 · Chủ dự án** — Ghi ngày rà soát hướng dẫn Apple, điều khoản áp dụng, thị trường và vấn đề cần chuyên gia xác nhận. Kiểm tra lại khi mở Pro.

### Phát hành

- [ ] **PH01 · Bước 08 · iOS** — Từ commit cố định, chạy quy trình build và test tự động. Giữ log của một lần đạt và một lần lỗi đã chặn đóng gói.
- [ ] **PH02 · Bước 09 · Release** — Ghi số build TestFlight, danh sách thiết bị ẩn danh, kết quả cài mới và nâng cấp giữ lịch sử.
- [ ] **PH03 · Bước 10 · Release** — Đối chiếu ảnh, mô tả, URL hỗ trợ, hướng dẫn duyệt và phiên bản với đúng bản gửi.
- [ ] **PH04 · Bước 10 · Release** — Diễn tập lỗi sau phát hành. Xác định bản ổn định, người quyết định dừng triển khai và cách gửi bản sửa giữ dữ liệu.

### Thương mại

- [ ] **TM01 · Bước 04 · Product** — Tổng hợp P01, nhu cầu trả phí, lý do quay lại và quyết định tính năng nào vẫn miễn phí.
- [ ] **TM02 · Bước 10 · Chủ dự án** — Ghi chi phí duy trì, ngân sách, người chi trả và quyết định miễn phí hoặc mở Pro. Nếu bán, tính điểm hòa vốn.
- [ ] **TM03 · Bước 11 · iOS + QA** — Kiểm tra mua, hủy, gián đoạn mạng, giao dịch trùng và hết hạn nếu có thuê bao trong môi trường thử. Ghi trạng thái quyền sau từng ca.
- [ ] **TM04 · Bước 11 · QA** — Khôi phục Pro trên iPhone khác với tài khoản thử đủ quyền. Kiểm tra tài khoản không có quyền vẫn dùng được phần miễn phí.

### Vận hành

- [ ] **VH01 · Bước 09 · QA** — Chạy T11, xác định được bản dựng và tình huống gây lỗi từ báo cáo đã loại dữ liệu cá nhân.
- [ ] **VH02 · Bước 09 · Release** — Thử kênh hỗ trợ và quy trình nhận, phân loại, giao người xử lý, phản hồi và đóng một yêu cầu giả lập.
- [ ] **VH03 · Bước 10 · Chủ dự án** — Phân công người chính và dự phòng cho lỗi mic, mất dữ liệu và thanh toán. Ghi kết quả diễn tập sự cố.
- [ ] **VH04 · Bước 10 · iOS + QA** — Ghi ma trận iOS được hỗ trợ, lịch kiểm tra lại khi đổi iOS, người phụ trách và kết quả chạy hồi quy gần nhất.

## Bảy mức trưởng thành

| Mức | Bằng chứng cần thấy |
|---|---|
| 1. Thử ý tưởng | Người tập nghe, nhìn và tự sửa một chữ theo [mục tiêu](GOAL.md) ở bước 03 |
| 2. Phát triển | Người khác build lại được từ commit và chạy được các ca tự động, kiểm tra từ bước 01 |
| 3. Thử nội bộ | Bản 08 chạy trọn buổi ngoại tuyến, qua kiểm thử và giữ lịch sử sau nâng cấp |
| 4. Beta | Người ngoài nhóm tự cài và luyện qua TestFlight ở bước 09 |
| 5. Phát hành | Người dùng tải và luyện được từ App Store ở bước 10 |
| 6. Kinh doanh | Sau bước 11 có khách trả tiền thật, đối soát doanh thu, chi phí và xử lý hỗ trợ được |
| 7. Mở rộng | Thử tăng số bài và lượng yêu cầu hỗ trợ theo dự báo. Đo lại dung lượng, hiệu năng và thời gian phản hồi so với ngưỡng đã chốt trước thử nghiệm |

Các mức mô tả bằng chứng khác nhau. Một số việc kỹ thuật bắt đầu sớm hơn thời điểm chứng minh được giá trị sản phẩm.

## Khi có sự cố

1. QA ghi phiên bản, thiết bị, đường âm thanh, ảnh hưởng và cách tái hiện tối thiểu. Tránh yêu cầu bản ghi giọng.
2. Người phụ trách cô lập lỗi, báo chủ dự án và đề xuất tạm dừng phân phối nếu cần. Với dữ liệu hoặc khóa, áp dụng [quy trình bảo mật](../SECURITY.md).
3. iOS hoặc Audio bổ sung ca tái hiện, sửa lỗi, chạy lại ca đó và các luồng cũ. Release chuẩn bị bản sửa và hướng dẫn người bị ảnh hưởng.
4. Xác minh trên thiết bị bị ảnh hưởng trước khi đóng. Ghi nguyên nhân, thời gian xử lý và biện pháp phòng ngừa.
