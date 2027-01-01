# U01 · Quy cách thành phần SwiftUI

Kế thừa [token](DESIGN_SYSTEM.md). Số đo pt ở cỡ mặc định, chiều cao là tối thiểu. Mặc định chữ ink trên canvas, khe 8, focus viền ink 2, disabled bỏ thao tác và đọc lý do. Thành phần ghép dùng quy cách con bên dưới.

| Thành phần | Kích thước và khoảng cách | Màu và chữ | Trạng thái, tác động | Khi lỗi |
|---|---|---|---|---|
| Header | ngang toàn cột, cao 44, đệm 6 | target headline, ink body | quay lại, số câu tĩnh | luôn cho thoát |
| LessonCard | toàn cột, đệm 16, khe 12, xem trước 128 | panel, title2, secondary subheadline | mới / tiếp tục, mở chuẩn bị | bỏ xem trước lỗi và thử lại |
| ActionButton | cao 52, đệm 11 × 14 | target trên nền tối hoặc canvas trên target, headline | thường, nhấn, chờ, khóa, thực thi một lần | mở khóa và báo lỗi cạnh nút |
| ListRow | cao 52, đệm 14, khe 8 | panel, ink headline, border 1 | chọn bài / câu / mở cài đặt | bỏ đích thiếu, về danh sách |
| SpeedPicker | ba ô ≥74 × 52, khe 8 | panel, chọn target, headline | 0.5×, 0.75×, 1× kèm ✓, chọn lại đặt đầu lượt | giữ giá trị hợp lệ cuối |
| KeyStepper | hai nút 52, khe 8, reset dưới 12 | panel, title2 và headline | −3…+3 từng đơn vị, khóa ở biên | trả cả mẫu và đích về giá trị cũ |
| Roll | rộng thẻ trừ đệm, cao 214, lưới 1 | canvas, grid, chú thích subheadline | nghe / hát / đứng khi dừng, chỉ xem | không có nốt báo lỗi bài |
| TargetBar | cao 12, dài theo thời gian, nối 1 | target, viền ink 2 khi hoạt động, subheadline | nhiều nốt cùng chữ nối nhau | chữ không vừa chuyển xuống lời |
| Playhead | rộng 2, tam giác 14 × 12, đầu cách 4 | ink, không chữ | cố định, chạy qua nghỉ, dừng cùng phát | mất đồng hồ thì tạm dừng |
| VoiceTrace | nét 3, lót canvas 6, chấm 12 | voice, không chữ | đoạn liên tục, không tương tác | ngắt nét, bỏ chấm khi thiếu khung |
| LyricLine | toàn ngang, cách đồ thị 12 | title2 ink, target gạch chân | tô đúng âm tiết, nghỉ bỏ tô | thiếu lời báo lỗi tài nguyên |
| Cue | cao 32, cách thẻ 16 | voice title3 | ↑ Nâng, ↓ Hạ, ✓ Đúng, Nghỉ, đếm | chưa nghe rõ thì bỏ hướng |
| Transport | nút chính 52, hàng dưới cách 12, khe 8 | ActionButton headline | dừng, tiếp tục, lặp bật/tắt, kết thúc | ngắt thu, giữ vị trí, chờ tiếp tục |
| ResultCard | toàn cột, đệm 16, khe 12 | panel title2, body, target headline | đủ / thiếu, bấm hát lại | ẩn điểm rỗng, giữ độ phủ nếu có |
| StatusPanel | đệm 16, khe 12, spinner 24 | panel body, warning khi lỗi | tải / trống / lỗi, quay về hoặc thử lại | không tự lặp yêu cầu |
| DecisionSheet | toàn ngang, đệm 20, khe 16 | canvas title2, body, nút chuẩn | giải thích mic / xác nhận xóa / gói dự kiến | hủy an toàn, giữ dữ liệu |

## Hình học và dữ liệu

Dùng Canvas với [v1](ARCHITECTURE.md) và [Audio](AUDIO.md). W là chiều rộng đồ thị. x(t) = 0.35W + (t − songMs) × W / 4750. Thanh từ x(startMs) đến x(endMs), cắt theo khung nhìn. Không nhân tốc độ lần hai. Vạch tại 35%, hiện khoảng 1,66 giây quá khứ và 3,09 giây sắp tới theo bài gốc.

Trục y tăng xuống. Đặt mid là trung điểm MIDI thấp và cao nhất sau dịch tông. Với span là hiệu hai biên, step = min(23, 136 / max(1, span)). y(p) = 98 − (p − mid) × step. Giọng p = 69 + 12 log₂(hz/440), dùng songMs đã bù trễ tại captureMs, bỏ takeId cũ. Ngoài khung chỉ hướng về đích ở mép. Giữ tỉ lệ trong cả câu.

Tô nốt khi startMs ≤ songMs < endMs. Nhãn căn giữa dưới thanh tại y 198, chỉ ghi đầu nhóm syllableId. Đo chữ cộng 6 pt, nếu chạm nhãn bên hoặc bị cắt thì bỏ nhãn phụ, giữ lời chính. Khi nốt dày không kéo dài thanh. Hướng sửa theo cents >50 hạ, <−50 nâng, còn lại đúng. Không hướng khi nghỉ hoặc thiếu giọng. Chấm bằng Scorer, không đếm khung hình UI.
