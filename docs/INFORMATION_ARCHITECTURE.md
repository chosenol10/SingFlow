# U01 · Cấu trúc thông tin

Giữ bốn màn hình chính theo [UX](UX.md). Các đích phụ là danh sách, chi tiết hoặc vùng trong màn hình, không thêm tab vào lúc hát.

| Gốc | Thành phần và đích phụ | Điều hướng trở về |
|---|---|---|
| Trang chủ (Home) | Bài nhập môn, Tiếp tục, Thư viện (Song Library) → Chi tiết (Song Detail) → chọn câu | Chi tiết về danh sách, danh sách về nhà |
| Trang chủ | Tiến độ (Learning Progress) đọc lịch sử cục bộ, Cài đặt (User Settings) quản lý mic và xóa lịch sử | Hát lại mở đúng câu, hủy xóa về Cài đặt |
| Chuẩn bị (Practice Setup) | Câu, tốc độ, tông, nghe mẫu, quyền mic theo yêu cầu | Về nhà, đổi câu qua chi tiết |
| Luyện hát (Singing Practice) | Pitch Visualization nằm trong cùng màn hình, lời, hướng sửa, điều khiển | Về chuẩn bị dừng lượt, kết thúc mở kết quả |
| Kết quả (Practice Results) | Độ phủ, chính xác, hướng sửa, hát lại | Về nhà hoặc lượt mới |
| Ngoài MVP (Subscription) | Chỉ bản thiết kế ở UI_SPEC, không có đường vào trong MVP | Đóng về nguồn |

LessonStore cấp bài và câu. PracticeSession giữ trạng thái lượt. AudioEngine và PitchDetector cung cấp thời gian và giọng. Scorer cấp Result. ProgressStore cấp lịch sử. Theo [hợp đồng v1](ARCHITECTURE.md), không thêm trường lưu trữ. Chi tiết sửa chữ chỉ có trong phiên khi còn dữ liệu, lịch sử thật chỉ dùng số tổng hợp.
