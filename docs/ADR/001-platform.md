# ADR 001 · Nền tảng và cách chia mã

Đề xuất cho D02. Một nhóm cần đưa câu đầu lên iPhone sớm và kiểm thử logic không cần mic.

| Phương án | Lợi | Giá phải trả |
|---|---|---|
| Swift, SwiftUI và một gói logic dùng chung trong app | Ít lớp cầu nối âm thanh, thay thiết bị bằng đối tượng giả khi test | Cần Mac, phần giao diện chỉ phục vụ nền tảng Apple |
| Flutter và cầu nối iOS | Tái dùng màn hình khi có Android | Phải đồng bộ trạng thái và dấu thời gian qua hai môi trường |
| Mỗi module một gói Swift riêng | Trình biên dịch kiểm soát ranh giới tốt | Nhiều cấu hình và hợp đồng phải duy trì ngay từ câu đầu |

Chọn phương án đầu, một ứng dụng chia module nội bộ. Đề xuất iOS 17 trở lên để dùng SwiftData, phải đối chiếu máy người thử trước khi chốt. Nếu cần hỗ trợ máy cũ, đánh giá lại kho lưu trữ trước khi loại thiết bị.

Dùng Xcode và xcodebuild trên Mac từ bước 01. Chạy cục bộ dễ bắt đầu nhưng khó tái lập giữa máy. Đề xuất GitHub Actions trên macOS khi đã xác nhận quyền repo và ngân sách, dùng cùng lệnh build/test từ commit cố định, chặn đóng gói nếu test lỗi. Nếu chưa dùng dịch vụ, tự động hóa trên Mac hiện có. Giữ ký phát hành riêng, không cấp khóa cho kiểm tra pull request. PH01 cần cả log đạt và log lỗi.
