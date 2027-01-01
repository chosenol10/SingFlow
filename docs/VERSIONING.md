# Quản lý phiên bản

Đề xuất dùng MARKETING_VERSION = MAJOR.MINOR.PATCH cho CFBundleShortVersionString. Tăng phần lớn khi thay đổi không tương thích, phần giữa khi thêm tính năng, phần cuối khi sửa lỗi. CURRENT_PROJECT_VERSION là số nguyên dương tăng toàn ứng dụng cho CFBundleVersion. Số bước lộ trình độc lập với hai giá trị này.

Release giữ một sổ cấp số riêng có lịch sử thay đổi. Mỗi lần chỉ một người cấp số. Đối chiếu sổ và App Store Connect, lấy số lớn nhất cộng một, ghi giữ chỗ trước khi archive. Không tái sử dụng số đã hủy. Ghi cả hai giá trị vào cấu hình Release qua PR trước khi chốt SHA. Đồng bộ extension nếu có. Không cho Organizer tự đổi số lúc tải lên.

Ví dụ giả định, 1.0.0 (41) lỗi beta thay bằng 1.0.0 (42). Nếu 42 đạt, chọn chính build 42 cho App Review. Sau khi công khai, sửa lỗi bằng 1.0.1 (43).

| Phiên bản (build) | SHA đầy đủ và tag | Xcode, SDK, macOS, khóa phụ thuộc | Bundle ID, kênh, trạng thái | Biên bản, mã duyệt, archive và dSYM |
|---|---|---|---|---|
| … | … | … | … | … |

Sau khi xác minh archive, Release tạo tag có chú thích dạng ios/1.0.0-42 tại SHA đã thử. Không di chuyển tag. Ghi trạng thái ổn định riêng sau nghiệm thu. Giữ archive, dSYM và mã kiểm tra SHA-256 của gói lưu trữ ngoài Git trong kho hạn chế truy cập, sao lưu và thử khôi phục trong thời gian hỗ trợ. Đối chiếu UUID dSYM với binary khi đọc crash.
