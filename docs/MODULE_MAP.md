# Các phần đang chạy trong bản thử

## WEB05 · So sánh hai lượt

- [phrase.js](../PROTOTYPE/phrase.js) thu từng lượt, lấy tâm cửa sổ 2048 mẫu ở 48 kHz trên đồng hồ audio. Mỗi lượt có 600 ô 10 ms. Khung hợp lệ cuối cùng trong ô ghi độ lệch cents. Ô bỏ lỡ là null. Ô nghỉ không dùng khi tính độ phủ.
- [compare.js](../PROTOTYPE/compare.js) chỉ so sánh cùng chữ sau hai lượt đủ câu. Cùng đầu vào được đối chiếu qua deviceId tạm trong RAM. Sự kiện đổi thiết bị hủy cặp. Không có phép đo đường âm vật lý. Không phát mẫu khi thu, không lưu PCM. Xóa lượt đầu sau so sánh, đặt lại hoặc rời trang.
- [take-contract.cjs](../PROTOTYPE/lab/take-contract.cjs) kiểm lưới mục tiêu, chữ, lượt và cấu hình. [evaluate.cjs](../PROTOTYPE/lab/evaluate.cjs) dùng trung vị có dấu cho hướng, trung vị trị tuyệt đối cho sai lệch. 60% độ phủ, 50 cents và mức giảm 20 cents là ngưỡng thử. Không coi lượt thiếu dữ liệu là tiến bộ.

## WEB01 · Mô phỏng

[Điểm vào](../PROTOTYPE/index.html) dùng JavaScript nội tuyến để chạy từ file, không cần máy chủ. Không có API từ xa hoặc cơ sở dữ liệu trong luồng này.

| Thành phần | Đầu vào và đầu ra | Kiểm tra |
|---|---|---|
| show, run | Màn hình và chế độ → DOM. Đổi màn hình hủy lịch cũ | check.cjs |
| listen, schedule, stop | Thao tác, tốc độ, tông và vị trí → Web Audio. Bỏ phản hồi cũ theo generation, cho thử lại khi mở âm thanh lỗi | P01, P02, P04 |
| position, tick, noteAt, draw | Thời gian AudioContext → vị trí bài và SVG. Dùng chung starts, ends và pitches | P02, P03 |
| voice, results, historyRows | Tình huống giả định → kết quả minh họa trong RAM | docs/qa/ui.cjs, không xác minh mic |

[Kiến trúc iOS](ARCHITECTURE.md) là đề xuất tách biệt. Không dùng điểm mô phỏng để đánh giá DSP.
