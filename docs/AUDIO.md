# Đo cao độ và đồng bộ

Các ngưỡng sau là giả thuyết thử nghiệm. Cần đo trên thiết bị trước khi chốt.

## Đường tín hiệu

- Đọc tần số lấy mẫu thực tế. Thử YIN cho giọng đơn âm với cửa sổ 46 ms, bước 10 ms. Bắt đầu với vùng 80–1000 Hz.
- Gắn captureMs tại tâm cửa sổ. Khi năng lượng dưới nền nhiễu hoặc độ tin cậy dưới 0,8, trả về khung không xác định. Không kéo dài nốt trước qua khoảng lặng.
- Ưu tiên tai nghe khi thử để hạn chế mic thu lại mẫu. Kiểm tra riêng loa ngoài khi người dùng im lặng.

## Căn thời gian

Dùng cùng đồng hồ đơn điệu cho phát và thu. Với độ trễ hiệu dụng đo được theo đường âm thanh, tính thời gian bài gốc như sau.

    songMs = anchorSongMs + (captureMs - anchorClockMs - offsetMs) * speed

Đặt lại mốc sau mỗi lần tua hoặc tiếp tục. Chỉ trừ phần trễ chưa được hệ thống bù. Nếu đổi tai nghe, tạm dừng và hiệu chỉnh lại. Với tốc độ 0,5× và offset bằng 0, sau 2 giây thực bài tiến 1 giây.

## Chấm từng câu

    targetHz = 440 * 2 ^ ((midi + transpose - 69) / 12)
    cents = 1200 * log2(hz / targetHz)

Cents dương nghĩa là hát cao. Bỏ khoảng nghỉ. Chia thời gian có nốt thành ô 10 ms trên bài gốc, mỗi ô dùng khung hợp lệ gần tâm nhất trong ô. Độ phủ bằng số ô có giọng chia tổng số ô có nốt. Độ chính xác bằng số ô lệch tối đa 50 cents chia số ô có giọng.

Nếu không có nốt hoặc độ phủ dưới 60%, ẩn điểm và giải thích lý do. Ví dụ 100 ô có nốt, 80 ô có giọng và 60 ô đúng cho độ phủ 80% và độ chính xác 75%. Chưa gộp nhịp và giữ nốt vào kết quả.
