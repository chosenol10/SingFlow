# Phân công AI

Một người có thể điều phối các vai trò trong nhiều phiên làm việc. Không cần mua riêng một dịch vụ cho từng vai trò.

| Vai trò | Phạm vi sở hữu | Bàn giao cho |
|---|---|---|
| Product / điều phối | PRD, ưu tiên, phỏng vấn, bảng việc | UX và QA nhận tiêu chí |
| Content | Bài gốc, lời, mốc thời gian, nguồn quyền | Audio và UX nhận cùng phiên bản bài |
| UX | Luồng màn hình, trạng thái lỗi, khả năng tiếp cận | iOS nhận giao diện và dữ liệu giả |
| iOS | Dự án Xcode, điều phối buổi tập, lưu cục bộ | QA nhận bản dựng |
| Audio | Phát mẫu, thu mic, đo cao độ, đồng bộ, tính điểm | iOS nhận luồng dữ liệu và kết quả đo |
| QA | Ca kiểm thử, thiết bị, tái hiện lỗi | Điều phối nhận báo cáo đạt hoặc chặn |
| Security | Quyền, nhật ký, lưu trữ, phụ thuộc | Release nhận danh sách rủi ro |
| Release | Hồ sơ cửa hàng, chi phí, hỗ trợ | Chủ dự án duyệt phát hành |

## Cách giao việc

### Năng lực cần có theo thời điểm

| Ưu tiên | Người phụ trách | Đầu ra cần kiểm tra |
|---|---|---|
| P0 · Từ bước 01 | Product, iOS, Audio, Security, QA | Mục tiêu người dùng, kiến trúc, bản iOS chạy thật, kiểm thử tự động cho logic đã có, rà soát dữ liệu và các mục đến hạn trong [bảng phát hành](READINESS.md) |
| P1 · Trước beta và phát hành | iOS, QA, Release, Content, Security | Rà soát code, build và test tự động, phân phối, hồ sơ quyền, khai báo riêng tư. Chủ dự án duyệt ngân sách và kiểm tra thanh toán trước khi bán |
| P2 · Duy trì sau phát hành | Product, Release, QA, Audio | So sánh lỗi, hiệu năng, chi phí và phản hồi theo từng phiên bản. Chỉ dùng dữ liệu được phép. Kênh hỗ trợ và quy trình sự cố tối thiểu phải có từ beta |

Chủ dự án quyết định vấn đề pháp lý, quyền sử dụng và thương mại sau khi xem hồ sơ, tham vấn chuyên gia khi cần. AI tổng hợp bằng chứng và nêu phần chưa xác minh.

Giao theo từng bước trong [lộ trình](ROADMAP.md). Bước 01 ghép C01 và I01 thành một bản nghe được trên iPhone. P01 chạy song song. Đến bước 03, ghép A01 với I02 và Q01 để người tập nhìn thấy giọng thật. iOS phụ trách tích hợp và cài bản dùng thử, QA kiểm tra lại các bước trước. Điều phối ghi nhận phản hồi trước khi chuyển bước.

### Mẫu giao A01

> Đọc AGENTS.md, docs/AUDIO.md và docs/TESTING.md. Nhận A01. Xây bộ đo cao độ độc lập với UI, kiểm tra tín hiệu tổng hợp và im lặng. Ghi sai số, môi trường và lệnh kiểm thử. Không sửa dự án Xcode. Nếu chưa chạy được, nêu rõ phần chưa xác minh.

### Mẫu bàn giao

| Mã việc | Phiên bản | Đầu ra | Kiểm thử đã chạy | Rủi ro | Người nhận |
|---|---|---|---|---|---|
| … | … | … | … | … | … |

AI chuẩn bị phương án. Chủ dự án quyết định quyền sử dụng nội dung, chi tiền, chính sách thu thập dữ liệu và gửi bản phát hành.
