# A01 · Đặc tả Audio Engine v0.1

Dùng trường và đơn vị của [kiến trúc v1](ARCHITECTURE.md). Các tên lệnh dưới đây là giao diện đề xuất.

| Lệnh | Hành vi và ca kiểm tra |
|---|---|
| prepare / play | Đọc tài nguyên cục bộ đúng phiên bản bài. Thiếu file hoặc khoảng vượt file thì báo lỗi, không phát. Nhấn phát hai lần không tạo hai player. |
| pause / resume | Lưu vị trí bài đang nghe, ngừng nhận mic, tiếp tục từ vị trí đó với mốc mới. Bỏ kết quả callback cũ bằng mã thế hệ nội bộ. |
| seek / loop | Lập lịch lại đoạn [startMs, endMs) theo frame của file gốc. Từ chối đoạn rỗng. Mỗi lần tua hoặc sang vòng tạo takeId mới, xóa lịch sử lọc. Khung vòng trước đến muộn phải bị bỏ. |
| setRate / setTranspose | Thử 0,5×, 0,75×, 1× và −3…+3 bán cung. Đổi tại vị trí hiện tại, tạo lượt và mốc mới. |
| stop | Dừng thu, gỡ tap, xóa buffer và đường vẽ. Gọi lại an toàn. |

## Đồng hồ

Lấy anchorClockMs từ mốc render trên đồng hồ đơn điệu, không lấy lúc chạm nút. anchorSongMs là vị trí nguồn tương ứng. Quy đổi timestamp mẫu đầu cửa sổ sang cùng đồng hồ rồi cộng (N−1) × 500 / sampleRate để được captureMs tại tâm N mẫu. Tính theo chỉ số mẫu tích lũy để tránh trôi do làm tròn.

    songMs = anchorSongMs + (captureMs - anchorClockMs - offsetMs) * speed

Đo offsetMs còn dư bằng xung tổng hợp phát và thu lại qua đường thử đã biết, lấy trung vị chênh lệch mốc thu và render sau các bù có sẵn. Tách thời gian truyền của bộ gá nếu có. Không trừ thêm độ trễ UI. Hiệu chỉnh riêng theo thiết bị, iOS, route, cấu hình DSP và tốc độ. Ví dụ mốc bài 300 ms, thời gian trôi 2040 ms, offset 40 ms và tốc độ 0,5× cho 1300 ms. Đo T03 độc lập.

## So sánh

Với hz hữu hạn dương, MIDI liên tục bằng 69 + 12 log₂(hz / 440). Làm tròn để hiển thị tên nốt, giữ giá trị liên tục để tính cents = 100 × (MIDI liên tục − midi đích − transpose). 440 Hz so với A4 cho 0 cent, tăng đích một bán cung cho −100 cent. Trên +50 thì gợi ý hạ, dưới −50 thì gợi ý nâng. Không gập quãng tám.

Bỏ khoảng nghỉ, áp dụng ô 10 ms, ngưỡng phủ 60% và T06 theo [AUDIO](AUDIO.md). Khung không xác định không tăng tử số độ phủ. Thử đo giữ nốt riêng bằng đoạn liên tiếp dài nhất có giọng đúng trong một nốt, ngắt khi mất dữ liệu. Ba ô đúng, một ô trống rồi hai ô đúng cho 30 ms trên bài gốc, tương ứng 60 ms thực ở 0,5×. Chưa đưa vào điểm.

## Tốc độ

Thử [AVAudioUnitTimePitch](https://developer.apple.com/documentation/avfaudio/avaudiounittimepitch/pitch) với rate theo tốc độ và pitch bằng 100 × transpose cent. So với đường phát trực tiếp tại 1×, đo dịch F0, thời lượng, trễ đầu và độ lệch mỗi vòng. Không áp dụng hiệu ứng này cho mic.
