# SW10 · 07 Security · Rà tĩnh ngày 30/12/2026

**REVIEW_REQUIRED cho 1×. BLOCKED cho 0,75×.** Bản đang đọc chưa có bộ chọn tốc độ trong [phrase.html](../../PROTOTYPE/phrase.html) dòng 28–32. [compare.js](../../PROTOTYPE/compare.js) dòng 140–145 dùng trực tiếp mốc gốc. Chưa thể xác nhận khóa tốc độ khi nghe hoặc tạm dừng theo [SW10](README.md).

- **Nghe mẫu** · compare.js 126–149 từ chối phát khi có phiên hát, khóa nút hát trước khi chờ mở âm thanh, phát nốt tổng hợp qua loa. Dòng 154–221 điều khiển lặp và tạm dừng. Không thấy lời gọi mic, ghi âm, gửi mạng hoặc lưu bền trong các nhánh này. phrase.html 5 đặt connect-src 'none'.
- **Xin quyền** · phrase.html 47 tách nút hát. [phrase.js](../../PROTOTYPE/phrase.js) 80–99 gọi getUserMedia khi bắt đầu hát, dừng track nếu kết quả về sau hủy. Dòng 26–33 và 155–159 dọn phiên khi rời trang. Dòng 132 xóa khung PCM đã nhận.
- **Dữ liệu giữa hai lượt** · phrase.js 58, 99 và compare.js 95–109 giữ độ lệch và deviceId của lượt một trong previous để so sánh, kể cả khi nghe mẫu giữa lượt. Ẩn trang dừng âm thanh nhưng không xóa cặp. Đặt lại, pagehide hoặc đổi thiết bị bỏ tham chiếu theo compare.js 26–36 và phrase.js 155–159. So sánh đặt speed bằng 1 tại compare.js 58.

**Bằng chứng** · HEAD 5db665c. Chạy git hash-object PROTOTYPE/phrase.html PROTOTYPE/phrase.js PROTOTYPE/compare.js hai lần, cùng tiền tố lần lượt e2c4c5f34a49, 4d007dfb941b, dcb10e0db956. Chỉ đọc mã, chưa chạy trình duyệt hoặc mic. BM02–03 chưa nghiệm thu. Khi bên tích hợp có bản 0,75×, 06 và 07 cần kiểm lại phát, lặp, tạm dừng và tiếp tục không xin mic, không ghi hay gửi dữ liệu và không đổi tốc độ thu.
