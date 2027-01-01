# Trách nhiệm module · ARC01

Module là nhóm mã có một trách nhiệm và giao diện công khai nhỏ. Chỉ tạo phần cần dùng ở từng bước.

| Module | Sở hữu và đầu ra | Ranh giới và phép thử |
|---|---|---|
| App Core | Ghép thành phần, điều hướng, vòng đời và trạng thái UI trên MainActor, nơi tuần tự hóa cập nhật màn hình | Không tự tính giờ. Thử rời màn hình khi xin quyền |
| Song Library | LessonStore đọc danh mục đóng gói, tìm bài theo mã và phiên bản | Chỉ trả bài qua Music Data. Thử thiếu bài |
| Music Data | Giải mã, kiểm tra và lập chỉ mục nốt, âm tiết, tạo Timeline đã dịch tông | Không đọc thiết bị. Thử chữ ngân và nghỉ |
| Piano Roll Renderer | Từ Timeline và trạng thái phát tính vị trí chữ, nốt và đường giọng | Không chấm. So hình học tại thời điểm cố định |
| Playback Engine | Tạo lịch mẫu, quản lý mốc phát, báo vị trí và hết câu | Không quyết định lặp. Thử đồng hồ giả |
| Audio Engine | Chủ duy nhất của phiên âm thanh, thiết bị, quyền mic, phát và thu mẫu | Không tự bắt đầu thu. Thử đổi tai nghe |
| Pitch Detection Engine | Ước lượng tần số và độ tin cậy | Không biết nốt đích. Thử sin và im lặng |
| Practice Engine | PracticeSession quản lý lượt, lặp, hủy, ghép thời gian và Scorer tính điểm | Không phụ thuộc UI. Thử sự kiện đến muộn |
| Progress Tracking | Giữ kết quả mỗi vòng, xếp kết quả mới nhất từng câu đủ dữ liệu trong buổi theo accuracy tăng dần, hòa theo thứ tự bài | Không đọc file. Thử 59% và 60% |
| Persistence | Đọc, ghi, nâng cấp và xóa qua ProgressStore | Không nhận giọng. Thử ghi trùng và hết dung lượng |
| Subscription | Hoãn tới R02 nếu quyết định bán, cung cấp quyền cho bộ lọc danh mục | Thử hết hạn vẫn nghe bài miễn phí |
| Analytics | Hoãn tới khi duyệt mục đích và trường dữ liệu | MVP chỉ đo tại máy khi QA, không SDK hay gửi sự kiện |

Khi số bài tăng, đọc danh mục trước và nạp chi tiết bài được chọn. Khi thay thuật toán, chạy cùng tín hiệu và so sai số, độ trễ, nhiệt. Chỉ tách thêm gói khi cần kiểm soát phụ thuộc bằng trình biên dịch hoặc phát hành riêng.
