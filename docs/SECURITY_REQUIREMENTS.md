# Yêu cầu bảo mật MVP · SEC01 v0.1

Các yêu cầu đề xuất theo nhóm [OWASP MASVS](https://mas.owasp.org/MASVS/). Mã R tham chiếu [mô hình đe dọa](THREAT_MODEL.md). Chưa đánh giá sự phù hợp toàn bộ tiêu chuẩn.

| Rủi ro · nhóm MASVS | Điều kiện triển khai |
|---|---|
| R1 · PLATFORM, PRIVACY | Chỉ mở đầu vào sau thao tác hát, quyền hợp lệ và màn hình tập đang hoạt động. Hủy yêu cầu cũ khi thoát. Khi dừng, tạm dừng, vào nền, bị ngắt hoặc mất quyền, vô hiệu hóa lượt, tháo đầu thu, giải phóng bộ đệm và tắt chỉ báo. Chỉ thu lại sau thao tác mới. Không bật thu nền |
| R2 · STORAGE, NETWORK, PRIVACY | Không ghi PCM hoặc PitchFrame ra đĩa, log, báo cáo lỗi hoặc hàng đợi gửi. Không tích hợp telemetry, không mở cổng, không thêm ngoại lệ ATS. Đánh giá lại TLS, xác thực và phân quyền từng tài nguyên trước khi thiết kế API |
| R3 · CODE, RESILIENCE | Hạn chế quyền sửa cấu hình và ký, duyệt thay đổi script, cố định phiên bản và nguồn thư viện, rà cảnh báo, giấy phép và hành vi truyền dữ liệu. Tác vụ chạy mã chưa duyệt không được đọc bí mật. Không nhúng khóa riêng vào app |
| R4 · STORAGE, CRYPTO | Dùng vùng riêng của app, đề xuất [FileProtectionType.complete](https://developer.apple.com/documentation/foundation/fileprotectiontype/complete) cho tệp tiến độ và tệp phụ. Khi bị khóa, báo chưa lưu nếu ghi lỗi, không hạ mức bảo vệ. Không tự thiết kế mã hóa |
| R5 · CODE | Chốt ngưỡng byte, số câu và nốt theo gói mẫu trước tích hợp. Kiểm tra phiên bản, trường bắt buộc, tài nguyên khớp bài và giới hạn mốc theo hợp đồng v1. Lỗi phải dừng phát bài đó và cho chọn lại |
| R6 · CODE | PracticeSession quản lý takeId. Kiểm tra lại trước từng lần cập nhật, kể cả kết quả bất đồng bộ sau khi kết thúc |
| R7 · kiểm soát nội dung bổ sung | Không đóng gói tài nguyên thiếu hồ sơ được duyệt. Lưu hồ sơ riêng, chỉ dùng mã tham chiếu trong repo |

**AUTH và Keychain** — MVP không có đăng nhập, token hoặc vai trò người dùng. Không tạo thông tin đăng nhập giả. Nếu sau này cần bí mật riêng của người dùng, đánh giá Keychain, thời hạn, thu hồi và xóa khi đăng xuất. Khóa ký phát hành thuộc môi trường ký. Quyền Pro tương lai cần dựa vào giao dịch StoreKit đã xác minh, không tin cờ cục bộ.
