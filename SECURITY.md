# Bảo mật và quyền riêng tư

Đây là yêu cầu thiết kế cho MVP. Chưa có bản dựng để xác minh.

| Rủi ro | Biện pháp | Xác minh |
|---|---|---|
| Thu ngoài ý muốn | Xin mic khi bắt đầu hát, dừng khi rời buổi tập hoặc vào nền | T04 và chỉ báo mic trên máy |
| Lộ giọng hát | Xử lý trong RAM, giải phóng bộ đệm sau lượt, không lưu âm thanh hoặc đường giọng | T07 và kiểm tra log lỗi |
| Lộ lịch sử | Chỉ lưu kết quả tối thiểu trong vùng dữ liệu ứng dụng, cho phép xóa toàn bộ | Mở lại app sau xóa |
| Dữ liệu bài hỏng | Kiểm tra phiên bản, kiểu, giới hạn kích thước và khoảng thời gian trước phát | Thử bài thiếu trường, nốt chồng và file quá lớn |
| Rò rỉ khóa | Không đưa khóa riêng, chứng chỉ ký kèm khóa hoặc token vào repo và bản dựng | Rà soát diff và bản đóng gói trước phát hành |

## Báo lỗi và ứng phó

Báo riêng cho chủ repo qua kênh đã xác minh. Khi có GitHub Private Vulnerability Reporting, ưu tiên kênh đó. Không đăng dữ liệu cá nhân hoặc khóa lên issue công khai.

Nếu phát hiện gửi âm thanh ngoài dự kiến, dừng phân phối bản bị ảnh hưởng, xác định phiên bản và phạm vi, ngắt luồng truyền, sửa và chạy lại T07. Nếu lộ khóa, thu hồi và thay khóa trước khi xử lý lịch sử Git. Ghi người phụ trách và thời gian khắc phục. Rà soát lại tài liệu này khi thêm tài khoản, phân tích sử dụng hoặc đồng bộ.
