# Danh sách ưu tiên · P01 v0.1

P0 gồm đúng sáu yêu cầu [PRD](PRD.md). Thứ tự phản ánh phụ thuộc sử dụng. Thiếu một mục thì chưa giao đủ MVP.

| Mã | Giá trị | Phụ thuộc | Bằng chứng cần có |
|---|---|---|---|
| M01 Phát bài | Nghe được đích | Bài đủ quyền | Phát và khôi phục sau dừng |
| M02 Piano Roll | Thấy hướng và độ dài | Mẫu đã đối chiếu | Đọc đúng hình |
| M03 Lời trên nốt | Gắn hướng với chữ | M02 | Đọc đúng chữ ngân |
| M04 Đồng bộ | Theo đúng vị trí | M01–03 | Đo sai lệch |
| M05 Lặp đoạn | Tập đúng câu khó | M04 | Không trôi sau nhiều lượt |
| M06 Tốc độ | Nghe rõ chỗ chuyển | M04–05 | Giữ tông và câu lặp |

## Sau MVP · tiêu chí dự thảo, chưa cam kết triển khai

| Mã | Điều kiện mở | Tiêu chí nghiệm thu tối thiểu |
|---|---|---|
| N01 Microphone Input | Người tập cần so giọng, PO duyệt riêng tư | Chỉ thu sau thao tác và cấp quyền. Từ chối vẫn dùng đủ MVP. Kết thúc, thu hồi quyền hoặc rời buổi thì dừng thu. Không lưu hay gửi âm thanh |
| N02 Pitch Detection | N01, có mẫu chuẩn | Với âm tổng hợp ổn định 440 Hz, sai số trung vị tuyệt đối đề xuất ≤10 cents ở phần ổn định. Im lặng không hiện nốt. Chạy thêm bộ [kiểm thử](TESTING.md) trước khi dùng với người |
| N03 Real-time Feedback | N02 đáng tin, cần biết hướng sửa | Khi đích 440 Hz, tín hiệu 415 Hz báo nâng, 466 Hz báo hạ ngay trong nốt đang hát, im lặng xóa gợi ý. Đo độ trễ theo [Audio](AUDIO.md) và thử [mục tiêu hai lượt](GOAL.md) |
| N04 Vocal Scoring | N02 và người dùng cần chọn câu yếu | 100 ô có 80 ô có giọng, 60 đúng thì độ phủ 80%, chính xác 75%. Dưới 60% phủ thì ẩn điểm, loại khỏi xếp hạng |
| N05 Learning Progress | N04, có nhu cầu so các lần tập | Hai lượt đủ dữ liệu cùng bài và điều kiện được phân biệt đúng sau mở lại. Lượt thiếu không hiện là giảm điểm. Xóa rồi mở lại không còn lịch sử |
| N06 Premium Subscription | PO duyệt giá, giá trị định kỳ và chi phí | Hiện giá, kỳ và quyền lợi trước xác nhận. Thử mua, hủy, mất mạng, giao dịch trùng, khôi phục và hết hạn. Quyền khớp trạng thái giao dịch, luôn giữ phần miễn phí |

Chưa xếp lịch dịch tông, kho nhạc thương mại, mạng xã hội hay đồng bộ đám mây. Không suy ra nhu cầu từ chức năng đối thủ.
