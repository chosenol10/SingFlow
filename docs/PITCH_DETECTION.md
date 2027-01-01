# A01 · Phân biệt giọng và nhạc đệm v0.1

## Quyết định cho từng khung

1. Ghép PCM mono theo sample rate thực, thử cửa sổ 46 ms, bước 10 ms, vùng 80–1000 Hz theo [AUDIO](AUDIO.md). Ở 80 Hz chỉ có 3,68 chu kỳ trong cửa sổ. Đo riêng giọng trầm và thử cửa sổ dài hơn nếu cần, tính cả chi phí trễ.
2. Đo nền khi chưa hát và mẫu tắt. Thử thêm khoảng chỉ phát đệm để đo mức lọt. Không tự học nền từ đoạn hát kéo dài. Thiếu mẫu, mất đồng bộ, bão hòa nghiêm trọng hoặc năng lượng sát nền thì trả hz rỗng.
3. Ước lượng các ứng viên F0 và độ tuần hoàn. Kiểm tra cả bội và ước của ứng viên để phát hiện lỗi quãng tám khi họa âm thứ hai mạnh. Chưa đọc nốt đích ở bước này.
4. Trên đường có tham chiếu, thử căn độ trễ rò bằng tương quan chéo trong đoạn chỉ có đệm. So mức năng lượng mic giải thích được bằng bản phát đã căn và phần còn dư. Nếu phần dư không đủ bằng chứng tuần hoàn độc lập, bỏ khung. Không cập nhật hệ số rò khi có thể đang hát. Thử riêng trường hợp loa méo, dội phòng và thay đổi khoảng cách. Không dùng tương quan cao làm lý do duy nhất để loại giọng.
5. Chỉ xuất hz khi nguồn đủ tin cậy và confidence đạt ngưỡng thử 0,8. Điểm tuần hoàn thô của từng thuật toán không tương đương xác suất đúng. Hiệu chỉnh trên tập phát triển, khóa ánh xạ trước khi đo. Khung bị loại trả PitchFrame với hz rỗng, confidence 0 và đúng captureMs, takeId.
6. So sánh không lọc với trung vị ba khung hợp lệ gần nhất theo cent. Xóa bộ lọc ngay khi mất giọng, không nội suy qua khoảng nghỉ. Đo thêm trễ khi chuyển nốt và mức mất rung giọng.

## Giới hạn

Tham chiếu không chứa tiếng TV hoặc người khác. Một giọng ngoài hát rõ vẫn có thể được nhận. Nếu cấu hình không vượt ca chỉ có nhạc, khóa phản hồi trực tiếp trên cấu hình đó, giải thích lý do và đề nghị dùng tai nghe hoặc hát sau khi nghe mẫu. Thử nghiệm phải đo cả tỷ lệ bỏ sót giọng thật để tránh chọn bộ lọc luôn im lặng.
