# Quyền riêng tư · SEC01 v0.1

| Dữ liệu | Mục đích và vòng đời đề xuất |
|---|---|
| PCM, thời gian thu, cao độ, độ tin cậy, đường giọng | Phân tích và hiển thị tại máy. Hàng đợi RAM có giới hạn, bỏ dữ liệu khi dùng xong, xóa tham chiếu còn lại khi hủy hoặc hết lượt |
| Mã bài, phiên bản, câu, tông, tốc độ, độ phủ và độ chính xác tổng hợp | Tiếp tục luyện từ bước 08. Đề xuất chỉ giữ tiến độ gần nhất mỗi bài đến khi thay thế hoặc người dùng xóa. Không lưu từng khung hoặc định danh người tập |
| Chẩn đoán | Chỉ cho phép mã lỗi, phiên bản và tên thành phần. Không ghi nội dung giọng, điểm, đường dẫn cá nhân, định danh thiết bị, khóa hoặc đối tượng phiên. Không tự gửi. Hỗ trợ chỉ nhận thông tin đã lọc do người dùng chủ động cung cấp |

Bước 01–02 không xin mic. Từ bước 03 giải thích trước khi hát và khai báo NSMicrophoneUsageDescription theo [hướng dẫn xin quyền của Apple](https://developer.apple.com/documentation/avfaudio/avaudioapplication/requestrecordpermission%28completionhandler%3A%29). Câu đề xuất “SingFlow dùng mic khi bạn hát để hiển thị cao độ trên máy. Ứng dụng không lưu hoặc gửi bản thu.” Chỉ dùng khi đã kiểm chứng. Cho từ chối và nghe mẫu, hiển thị trạng thái thu và nút dừng trong suốt lượt.

Đề xuất loại tiến độ khỏi sao lưu để giảm nguy cơ khôi phục dữ liệu đã xóa. Chủ dự án cần chốt đánh đổi mất tiến độ khi đổi máy và thông báo cho người dùng. Kiểm tra cả tệp phụ và khôi phục trước khi cam kết. Không hứa xóa được bản sao bên ngoài quyền kiểm soát.

Mọi đề xuất thu thập mới cần mục đích, căn cứ và sự đồng ý phù hợp, bên nhận, thời hạn, cách rút lại và xóa, chủ dự án phê duyệt trước tích hợp. Đối chiếu [khai báo Apple](https://developer.apple.com/app-store/app-privacy-details/) với hành vi thực của app và SDK.
