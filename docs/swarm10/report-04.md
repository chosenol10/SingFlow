# SW10 · 04 · REVIEW_REQUIRED

Trong [compare.js](../../PROTOTYPE/compare.js), đọc tốc độ một lần khi mở mẫu. Một giây audio ứng với 750 hoặc 1.000 ms trên bài gốc. Lịch nốt, lời, nghỉ và lặp dùng cùng tỷ lệ. Khóa chọn tốc độ khi mở, phát và tạm dừng. Mở lại qua stopSample. Giữ nguyên tần số, thu và so sánh.

HEAD 5db665c · SHA-256 compare.js `730c4aca428b29645e34d54a5669193d9f35d95c9f31c9c25731fc95a1c9e4db`.

Kiểm tra cú pháp bằng `node --check PROTOTYPE/compare.js` và thử qua `node -` với DOM và AudioContext giả trong bộ nhớ, mã thoát 0. Cả 1× (6 giây) và 0,75× (8 giây) đạt kiểm tra đầu cuối và tần số 10 nốt qua hai vòng, nghỉ ở mốc bài 4.500 ms, tô chữ đầu sau 200 ms của vòng mới, khóa khi phát và tạm dừng, mở khi dừng, hết câu hoặc resume bị từ chối.

QA thử lại trên Edge bằng cách chọn từng tốc độ, bật lặp, nghe, tạm dừng, tiếp tục rồi dừng. Chưa đo PCM, thử mic thật, iPhone hoặc chạy toàn bộ bộ kiểm thử. M04 chưa nghiệm thu.
