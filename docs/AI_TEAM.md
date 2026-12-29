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

Đợt đầu có thể giao P01, C01, I01 và A01 độc lập. Để iOS sở hữu file dự án Xcode. Audio bàn giao module riêng. Khi có xung đột hợp đồng, điều phối chốt một phiên bản trong [kiến trúc](ARCHITECTURE.md) trước khi tích hợp.

### Mẫu giao A01

> Đọc AGENTS.md, docs/AUDIO.md và docs/TESTING.md. Nhận A01. Xây bộ đo cao độ độc lập với UI, kiểm tra tín hiệu tổng hợp và im lặng. Ghi sai số, môi trường và lệnh kiểm thử. Không sửa dự án Xcode. Nếu chưa chạy được, nêu rõ phần chưa xác minh.

### Mẫu bàn giao

| Mã việc | Phiên bản | Đầu ra | Kiểm thử đã chạy | Rủi ro | Người nhận |
|---|---|---|---|---|---|
| … | … | … | … | … | … |

AI chuẩn bị phương án. Chủ dự án quyết định quyền sử dụng nội dung, chi tiền, chính sách thu thập dữ liệu và gửi bản phát hành.
