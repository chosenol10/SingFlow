# SW10 · 05 Audio · Mốc chuẩn 0,75× · REVIEW_REQUIRED

**A. Đầu vào** · HEAD 5db665c, bản làm việc [phrase.js](../../PROTOTYPE/phrase.js) SHA-256 bắt đầu 1d22e768ed2d, câu “Mây bay qua đồi”. Tính độc lập từ starts, ends, pitches và syllables.

**B. Mốc kỳ vọng** · Tính từ đầu nốt đầu tiên, không tạm dừng. Khoảng gồm đầu, loại cuối. Thời gian thực tính bằng ms, chỉ làm tròn khi trình bày.

| Chữ | MIDI | Hz cả hai vòng | Vòng 1 (ms) | Vòng 2 (ms) |
|---|---:|---:|---:|---:|
| Mây | 60 | 261,6256 | 0–1466,667 | 8000–9466,667 |
| bay | 63 | 311,1270 | 1466,667–2666,667 | 9466,667–10666,667 |
| bay | 65 | 349,2282 | 2666,667–3466,667 | 10666,667–11466,667 |
| qua | 62 | 293,6648 | 3466,667–5866,667 | 11466,667–13866,667 |
| Nghỉ | — | Im lặng | 5866,667–6133,333 | 13866,667–14133,333 |
| đồi | 64 | 329,6276 | 6133,333–8000 | 14133,333–16000 |

**C. Chênh lệch** · [compare.js](../../PROTOTYPE/compare.js) tại SHA-256 0015c5402e17 còn lập lịch 6 s/vòng và nghỉ 200 ms ở 1×. Công thức tần số khớp bảng. Nếu giữ mốc chờ 30 ms, hai vòng phải bắt đầu sau 30 và 8030 ms tính từ lúc lấy đồng hồ lập lịch.

**D. Kiểm tra** · Windows, Node v24.19.0, chạy riêng bằng node -e. Với vòng r = 0, 1 và t là ms gốc, chỉ số mẫu = r × 8 × Fs + t × Fs / 750. Tạo sin 440 × 2^((MIDI−69)/12) trong từng khoảng trên Float32Array dài 16 × Fs. Kiểm tra độ dài và từng mẫu nghỉ bằng assert.

**E. Kết quả** · Hai khoảng nghỉ đều toàn số 0 trên PCM tham chiếu. Mỗi khoảng dài 4/15 s, tương ứng 11 760 mẫu tại 44,1 kHz và 12 800 mẫu tại 48 kHz. Ở 48 kHz, hai khoảng là [281600,294400) và [665600,678400). Vòng hai bắt đầu mẫu 384000, hết tại 768000.

**F. Hồi quy** · Giữ sáng cùng chữ “bay” khi đổi nốt, bỏ sáng khi nghỉ. Không cộng dồn thời lượng đã làm tròn.

**G. Giới hạn** · Chưa đo PCM trình duyệt 0,75×, loa hoặc iPhone. Không dùng mic, không chạy toàn bộ bộ thử.

**H. Tiếp theo** · 04 và 06 đối chiếu bản tích hợp với bảng trên trước khi nghiệm thu.
