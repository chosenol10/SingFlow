# SW10 · 06 QA · REVIEW_REQUIRED

30/12/2026 · [sample-follow.test.cjs](../../PROTOTYPE/sample-follow.test.cjs) · Edge headless ngoại tuyến 320×568, Windows, Node 24.19.0, Playwright 1.62.1. HEAD 5db665c. Tiền tố SHA-256 trước và sau trùng nhau cho phrase.html E7276BAD89D3, compare.js 730C4ACA428B và script 8A721B506884.

Chạy riêng từ gốc repo, mã thoát 0.

~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
node PROTOTYPE/sample-follow.test.cjs
~~~

| Ca | Kết quả thực đo |
|---|---|
| 0,75× | PASS. Hai vòng 16.000 ms theo lịch Web Audio, mỗi vòng 8 giây. 11 lần chuyển trạng thái lời, gồm nghỉ và hết câu. Độ lệch DOM lớn nhất 23,33 ms |
| Điều khiển | PASS. Khóa tốc độ lúc phát, tạm dừng và sau tiếp tục. Chữ “bay” và tiến độ đứng yên 300 ms. Tắt lặp trong vòng hai. Mở khóa khi hết câu và khi dừng thủ công |
| Về 1× | PASS. Một vòng 6.000 ms, lệch DOM lớn nhất 11,33 ms. Hồi quy luồng cũ đạt, không gọi mic hay mạng |

Kiểm tra đầu và cuối cả năm nốt từng vòng, tần số oscillator sai khác dưới 0,01 Hz so với bảng chuẩn. Mốc lời tính độc lập theo thời lượng gốc chia tốc độ. Chỉ đo lịch phát và DOM. Chưa đo PCM, độ trễ vật lý, thu giọng hay iPhone. Chờ điều phối tích hợp.
