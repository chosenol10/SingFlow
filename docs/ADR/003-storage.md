# ADR 003 · Bài học và lịch sử

Đề xuất cho D02. Buổi tập phải chạy khi bật chế độ máy bay và người tập có thể xóa lịch sử.

- Chọn JSON đóng gói vì dễ kiểm tra thay đổi lời và quyền cùng phiên bản. MIDI tiện trao đổi nốt với công cụ soạn nhưng cần thêm quy ước về âm tiết và quyền. Nếu nhập MIDI sau này, chuyển đổi trước khi đóng gói.
- Chọn [SwiftData](https://developer.apple.com/documentation/swiftdata/modelconfiguration) cục bộ, không CloudKit, để truy vấn từng câu và ghi kết quả cùng vị trí tiếp tục. Phải kiểm thử nâng cấp kho. File JSON thay nguyên tử dễ dựng cho một bản ghi nhưng phải tự quản lý ghi đồng thời và ghi lại lịch sử lớn. Nếu phải hạ iOS tối thiểu, thử Core Data sau cùng ProgressStore.
- Backend thuận tiện đồng bộ nhiều máy nhưng tăng phạm vi dữ liệu, vận hành và yêu cầu xử lý mất mạng. MVP chỉ dùng vùng riêng trên máy, đề xuất loại kho khỏi sao lưu đám mây và kiểm tra trên thiết bị. Đổi máy sẽ không mang theo lịch sử.
- Keychain dành cho bí mật nhỏ nếu sau này có thông tin xác thực. MVP không có tài khoản hoặc khóa cần lưu. Giữ lịch sử trong một kho để xóa nhất quán. Hoãn StoreKit 2 tới R02 vì chưa có sản phẩm bán. Tích hợp sớm giúp thử quyền mua nhưng tăng trạng thái lỗi và công việc kiểm thử ngoài phạm vi miễn phí.
