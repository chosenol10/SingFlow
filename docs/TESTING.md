# Kế hoạch kiểm thử

Mục tiêu ban đầu, chưa có kết quả thực đo. Ghi mã bản dựng, thiết bị, hệ điều hành, đường âm thanh, cách tái hiện và kết quả cho từng ca.

| Mã | Thao tác | Kỳ vọng |
|---|---|---|
| T01 | Đưa lần lượt sóng sin 110, 220, 440 và 880 Hz, mỗi tín hiệu 3 giây | Sai số tuyệt đối trung vị dưới 15 cents từng tín hiệu sau 200 ms đầu |
| T02 | Thử 5 giây im lặng, sau đó phát mẫu bằng loa khi không hát | Không chấm thành lượt hát hợp lệ. Ghi riêng trường hợp lọt âm |
| T03 | Quay đồng thời tín hiệu thử có dấu mốc và màn hình trên máy thật, đo 30 lần | Mục tiêu độ trễ từ âm vào đến đường vẽ ở phân vị 95 dưới 150 ms |
| T04 | Từ chối mic, ngắt cuộc gọi, đổi tai nghe, chuyển nền | Không treo, không thu nền, có thể nghe mẫu và tiếp tục sau khi cấp quyền |
| T05 | Lặp 20 lần ở 0.5× và 1×, đổi tông +2 rồi −2 | Sai lệch vạch và mẫu dưới 50 ms mỗi vòng, không lẫn lượt, tốc độ không làm đổi tông |
| T06 | Dùng bộ 100 ô trong đặc tả Audio, thử lại với 59 ô có giọng và 0 ô | Lượt đầu đạt 75% chính xác, hai lượt sau ẩn điểm, không chia cho 0 |
| T07 | Chạy ngoại tuyến, kiểm tra lưu trữ, log và kết nối khi bật mạng lại, xóa lịch sử rồi mở lại | Không còn lịch sử sau xóa, không có âm thanh lưu hoặc gửi đi |
| T08 | Chạy T03 với AirPods, tháo rồi kết nối lại khi đang hát. Ghi cả nguồn mic và đầu ra thực tế | Không dùng lại độ trễ cũ. Nếu đường âm thanh không đạt mục tiêu, cảnh báo, tắt phản hồi thiếu tin cậy và vẫn cho nghe mẫu |
| T09 | So sánh cùng tín hiệu chuẩn trong phòng yên và khi có tiếng quạt, sau đó chỉ bật quạt 10 giây | Ghi sai số và độ phủ từng điều kiện. Khi độ tin cậy thấp thì ẩn hướng chỉnh. Tiếng quạt riêng không tạo lượt hợp lệ |
| T10 | Luyện liên tục 60 phút, phát lại thủ công nếu chưa có lặp. Ghi pin, trạng thái nhiệt, bộ nhớ và độ trễ mỗi 15 phút, giữ cùng độ sáng và đường âm thanh | Không văng app, không mất mic hoặc gặp cảnh báo nhiệt. Đo lại T03 cuối buổi. Dùng lần đầu làm mốc so sánh pin và bộ nhớ cho bản sau |
| T11 | Trong bản kiểm thử nội bộ, mô phỏng lỗi làm app thoát giữa buổi. Mở lại và kiểm tra báo cáo lỗi | Xác định được build và vị trí lỗi, không có dữ liệu giọng, app mở lại bình thường, lịch sử lượt đã lưu còn nguyên. Loại cơ chế gây lỗi khỏi bản phân phối |

Chạy T03–T05 trên máy cũ nhất dự kiến hỗ trợ và một máy đời mới. Ghi riêng loa, tai nghe có dây và Bluetooth. Đánh dấu chưa kiểm tra cho cấu hình thiếu thiết bị. Chặn thử kín nếu còn lỗi thu ngoài ý muốn, mất dữ liệu hoặc chấm sai lượt.

## ARC01 · Hợp đồng v1 trước tích hợp

| Mã | Đầu vào và kết quả cần kiểm tra |
|---|---|
| D01 | Đọc [JSON mẫu](DATA_SCHEMA.md) được ba nốt, hai chữ, nghỉ tại 1000 ms, sáng “lên” tại 1200 ms. Từ chối từng biến thể thiếu tempoBpm, tonic H, schemaVersion 2, text khác trong s1, nốt chồng, file quá giới hạn. Loại TEST khỏi bản phát hành |
| D02 | Mốc bài 1000, đồng hồ 5000, capture 7040, offset 40 ms, speed 0.5 cho 2000 ms. MIDI 69 +2 cho 493.88 Hz. MIDI 127 +1 bị chặn. Thử ô cuối 5 ms và hai khung cách đều tâm |
| D03 | Gửi khung epoch trước sau resume, ended cũ sau loop, cấp quyền sau leave. Không đổi điểm hoặc mở mic lại. Làm đầy hàng đợi phải hủy điểm. Gửi ended hai lần chỉ có một Attempt |
| D04 | Nâng cấp kho có Resume và Attempt, đổi version bài, thử ghi trùng, xóa rồi gửi yêu cầu ghi cũ. Không tiếp tục sai phiên bản hoặc khôi phục dữ liệu đã xóa |
