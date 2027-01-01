# SingFlow · Kiến trúc MVP

ARC01 v0.2 · Đề xuất cho quyết định D02, chờ review và chủ dự án duyệt.

Phần chạy được trên Windows hiện là [bản thử HTML](MODULE_MAP.md). Chế độ nghe lập lịch nốt theo AudioContext và lấy vị trí từ cùng đồng hồ để vẽ. Chế độ hát vẫn mô phỏng. Kiến trúc iOS dưới đây chưa được triển khai.

**Chọn một ứng dụng iOS bằng Swift và SwiftUI, chạy trọn buổi ngoại tuyến.** Một gói Swift chứa logic có thể thử bằng đồng hồ giả. App kết nối gói đó với AVAudioEngine, màn hình và kho cục bộ. Mục tiêu đầu là [tự sửa một chữ sau hai lượt](GOAL.md). Rủi ro lớn nhất là hiển thị đúng nốt nhưng ghép giọng vào sai thời điểm hoặc chấm chính tiếng loa.

## Luồng một buổi

1. Trang chủ lấy danh mục đóng gói hoặc Resume. LessonStore kiểm tra bài. Music Data tạo một Timeline, tức danh sách nốt và chữ trên cùng trục thời gian gốc, dùng chung cho phát, vẽ và chấm.
2. Chuẩn bị → Nghe mẫu. Playback dựng âm mẫu nhạc cụ từ nốt theo cấu hình, Audio trả mốc phát. Không xin mic. Renderer lấy vị trí từ mốc này mỗi lần vẽ.
3. Bắt đầu hát → xin quyền → kiểm tra đường âm → đếm vào nếu bật → đang hát. Chỉ mở phản hồi trên đường âm đã xác minh. Mic chuyển mẫu qua hàng đợi giới hạn sang bộ đo. Kiểm tra nguồn theo [A01](AUDIO_ARCHITECTURE.md) trước khi cho chấm. Im lặng ngắt nét. Không đưa mic trở lại loa.
4. PracticeSession ghép từng khung với nốt theo thời điểm thu. Tạm dừng giữ vị trí. Hát lại, lặp hoặc đổi cấu hình dùng mã lượt mới. Lỗi thiết bị hủy điểm dở. Hết câu chốt một lần, lặp hoặc chuyển câu.
5. Kết quả → chạm câu yếu → tập lại với cùng tốc độ và tông. Lưu tổng hợp từ bước 08. Xóa lịch sử bao gồm vị trí tiếp tục. Không có tài khoản, backend, SDK theo dõi hay giao dịch trong MVP.

## Các quyết định cần duyệt

| Vấn đề | Đề xuất và phương án so sánh |
|---|---|
| Nền tảng, module, build | [ADR 001](ADR/001-platform.md) · SwiftUI, iOS 17 đề xuất, Xcode và tự động hóa |
| Phát mẫu, đo và vẽ | [ADR 002](ADR/002-timing.md) · xác nhận mẫu nhạc cụ có đủ cho bước 01, chọn iPhone chuẩn và tai nghe có dây để đo trước |
| Nội dung, dữ liệu cá nhân và thương mại | [ADR 003](ADR/003-storage.md) · JSON và SwiftData cục bộ |

ADR là biên bản ghi lý do chọn, chi phí và điều kiện xem lại quyết định. Xem [trách nhiệm 12 module](MODULE_DESIGN.md), [chiều phụ thuộc](DEPENDENCY_MAP.md), [hợp đồng dữ liệu v1](DATA_SCHEMA.md), [bốn giao diện](API_SPEC.md) và [xử lý lỗi](ERROR_HANDLING.md).

## Thứ tự kiểm chứng

- 01 chỉ tích hợp một câu tự soạn đủ quyền, phát, dừng và phát lại ngoại tuyến. 02 thêm lời chạy, đo lệch dưới 50 ms. 03 mới thêm mic, đo sai số trung vị dưới 15 cents từng tín hiệu và độ trễ phân vị 95 dưới 150 ms, tức ít nhất khoảng 95% lần đo nằm dưới ngưỡng.
- Sau xác nhận từng bước, 04–06 kiểm tra lặp 20 lượt, ba tốc độ và bảy mức dịch tông. 07 kiểm tra hai tỷ lệ độc lập. 08 kiểm tra ngoại tuyến, nâng cấp và xóa. 09–11 theo [lộ trình](ROADMAP.md).
- Đây là mục tiêu, chưa có số đo iPhone. Xem [ca kiểm thử](TESTING.md) và [biên bản ARC01](handoffs/ARC01-v0.2.md).
