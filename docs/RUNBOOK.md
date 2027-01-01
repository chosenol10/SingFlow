# Vận hành từ beta

PO chỉ định đầu mối Release và người thay thế, QA tiếp nhận, iOS xử lý crash và dữ liệu, Audio phụ trách mic và đồng bộ, Security xử lý riêng tư và khóa. Ghi lịch trực và liên hệ trong sổ riêng trước khi phân phối. Khi mở Pro bổ sung người phụ trách thanh toán và dự phòng.

| Thời điểm đề xuất | Thao tác |
|---|---|
| Sau mỗi bản, sau 1 giờ, 24 giờ và 72 giờ | Release kiểm tra tình trạng phân phối, phản hồi TestFlight, crash trong Xcode Organizer và số liệu có sẵn trong App Store Connect. QA thử mở, nghe, mic, lặp, điểm và lịch sử trên máy thật |
| Hằng tuần | QA nhóm lỗi theo build, iOS, máy và đường âm thanh. So sánh số crash và số phiên cùng khoảng thời gian với bản ổn định nếu có cùng nguồn và mẫu số. Product ưu tiên lỗi tái hiện được |
| Hằng tháng | Release kiểm tra hạn chứng chỉ, profile, thành viên, quyền truy cập, hạn beta, sao lưu, runner và chi phí. Content kiểm tra quyền bài. Giao người gia hạn trước khi hết hạn |
| Khi đổi iOS, Xcode, SDK hoặc phụ thuộc | iOS cập nhật ma trận máy cũ nhất và mới, Audio đo lại độ trễ, QA chạy lại các bước đã giao và ghi mã bằng chứng trước khi đổi môi trường chuẩn |

Dữ liệu chẩn đoán có thể thiếu hoặc đến muộn. Ghi “chưa có dữ liệu” khi chưa đủ mẫu. Không cài SDK theo dõi hoặc yêu cầu bản thu. Khi cần đọc crash, đối chiếu UUID với dSYM lưu riêng của build.

## Phiếu hỗ trợ VH02

QA thử URL hỗ trợ từ thiết bị ngoài nhóm, gửi yêu cầu giả lập theo kênh đã được phép, xác nhận nhận được, cấp mã, phân loại theo [quy trình sự cố](INCIDENT_ROLLBACK.md), giao người xử lý, thử lại, trả lời và ghi giờ đóng. Dùng T11 kiểm tra truy ra build từ báo cáo đã ẩn danh.

Mẫu ghi riêng gồm mã phiếu, giờ nhận, version/build, thiết bị, iOS, đường âm thanh, thao tác tối thiểu, mong đợi, thực tế, mức ảnh hưởng, người xử lý, lần cập nhật tiếp theo, bản sửa và xác nhận. Chỉ đưa mã tham chiếu cùng kết quả ẩn danh vào Git.
