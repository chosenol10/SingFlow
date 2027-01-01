# Nội dung, phát hành và vận hành

Xem [quy trình từ mã nguồn đến App Store](RELEASE_PLAN.md), [phiếu duyệt](RELEASE_CHECKLIST.md) và [xử lý sự cố](INCIDENT_ROLLBACK.md).

## Hồ sơ từng bài

Lưu mã rightsRef, tác giả, nguồn, chủ quyền, bằng chứng, phạm vi sử dụng, lãnh thổ, thời hạn và người duyệt trong sổ nội dung riêng. Kiểm tra riêng phần nhạc, lời hiển thị, bản thu và quyền chỉnh sửa. Chỉ đóng gói bài đã được duyệt. Không đưa hợp đồng riêng tư vào repo.

## Từ thử kín đến App Store

- [ ] Chuẩn bị Mac, iPhone thử nghiệm, tài khoản phát hành, mã ứng dụng và cấu hình ký. Xác nhận quyền truy cập của từng thành viên.
- [ ] Chạy [bộ kiểm thử](TESTING.md) và [rà soát bảo mật](../SECURITY.md). Phân phối thử qua TestFlight và thu phản hồi không kèm giọng hát.
- [ ] Chuẩn bị biểu tượng, ảnh màn hình thật, mô tả tiếng Việt, hướng dẫn duyệt, địa chỉ hỗ trợ, chính sách riêng tư và khai báo dữ liệu khớp với bản dựng.
- [ ] Đề xuất Free có bài nhập môn và luyện lặp. Chỉ thử Pro khi có nội dung đủ giá trị. Nếu bán qua StoreKit, thử mua, hủy, khôi phục, hết hạn và mất mạng trong môi trường thử.
- [ ] Đối chiếu hướng dẫn hiện hành của Apple trước khi gửi. Chủ dự án duyệt giá, thị trường, hồ sơ quyền và bản dựng cuối.

## Chi phí và bảo trì

Chưa có báo giá. Tách chi phí một lần cho thiết bị, thiết kế và sản xuất bài khỏi chi phí định kỳ cho tài khoản, quyền nội dung, hỗ trợ và hạ tầng nếu có.

Số người trả phí để hòa vốn tháng bằng chi phí cố định tháng chia cho số tiền thực nhận mỗi người sau chi phí biến đổi, làm tròn lên. Nếu phần thực nhận sau chi phí không dương, cần xem lại giá hoặc chi phí trước khi mở rộng.

| Chu kỳ | Người phụ trách | Công việc |
|---|---|---|
| Sau bản mới | iOS và QA | Theo dõi lỗi mở app, mic, sai điểm và giao dịch. Tạm dừng triển khai nếu có lỗi nghiêm trọng |
| Hằng tuần | Product | Nhóm phản hồi theo câu khó, thiết bị và khả năng tự luyện. Ưu tiên lỗi tái hiện được |
| Hằng tháng | Content và Release | Kiểm tra quyền sắp hết hạn, chi phí, doanh thu thực nhận và yêu cầu hỗ trợ |
| Khi iOS thay đổi | Audio và QA | Đo lại độ trễ và chạy hồi quy trên các đường âm thanh hỗ trợ |
