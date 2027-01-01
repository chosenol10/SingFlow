# Ứng phó sự cố · SEC01 v0.1

Theo [kênh báo riêng](../SECURITY.md). Trước beta, Release thử kênh tiếp nhận và ghi người trực, người dự phòng cùng liên hệ chủ dự án trong hồ sơ nội bộ. Không đưa bằng chứng nhạy cảm lên issue công khai.

1. **Tiếp nhận** — QA cấp mã vụ việc, ghi thời điểm phát hiện và múi giờ, build, phạm vi, thiết bị, iOS, đường âm thanh và cách tái hiện tối thiểu. Không yêu cầu giọng thật hoặc khóa. Security giữ bằng chứng đã lọc, hạn chế người đọc và ghi ai truy cập.
2. **Phân loại** — Khi nghi thu trái ý, lộ dữ liệu, mất khóa hoặc gói bị sửa, báo ngay chủ dự án và Release, tạm dừng phân phối bản liên quan trong khả năng của kênh. Lỗi mất dữ liệu, sai lượt hoặc tranh chấp quyền cũng chặn giao bản liên quan. Ghi mốc cập nhật tiếp theo và người xử lý.
3. **Cô lập** — Với mic, hướng dẫn dừng tập và tắt quyền trong Cài đặt. iOS vô hiệu hóa đường thu hoặc truyền lỗi trong bản sửa. Với khóa, Release ngừng ký, thu hồi và thay khóa trước khi xử lý lịch sử Git, rà các gói đã ký. Với lịch sử, dừng nâng cấp gây lỗi, tránh yêu cầu gỡ app làm mất dữ liệu. Với nội dung, truy mã quyền và thay bài. Không giả định có thể tắt từ xa bản ngoại tuyến.
4. **Đánh giá và thông báo** — Security lập dòng thời gian, loại dữ liệu, bên nhận, build và số người có thể bị ảnh hưởng, tách điều đã biết và chưa rõ. Chủ dự án cùng chuyên gia xác định ngay nghĩa vụ, hạn và kênh thông báo theo thị trường. Release chuẩn bị hướng dẫn giảm thiệt hại và ghi quyết định.
5. **Khôi phục** — Dùng bản ổn định đã kiểm tra tương thích dữ liệu hoặc bản sửa ký lại. QA tái hiện bằng dữ liệu giả, chạy lại ca K liên quan và hồi quy trên cấu hình bị ảnh hưởng. Chủ dự án duyệt mở phân phối sau khi xem bằng chứng.
6. **Đóng** — Ghi nguyên nhân, thời gian cô lập và khắc phục, rủi ro còn lại, người và hạn phòng ngừa, lịch xóa bằng chứng. Diễn tập trước phát hành với tình huống cấp quyền muộn và lộ khóa giả, lưu biên bản VH02, VH03 và PH04.
