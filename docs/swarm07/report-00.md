# PM07 · 00 PM · Tiêu chí và rủi ro

REVIEW_REQUIRED · P1 F02 còn tái hiện khi mở tệp trực tiếp. Đề xuất ưu tiên localhost có AudioWorklet cho thử có kiểm soát. Chưa xác nhận giọng thật.

## A. Mục tiêu
Theo [tổng hợp 06](../swarm06/README.md), hướng dùng toàn bộ lượt đầu, mức giảm dùng ô chung. Hai lượt cùng tín hiệu cần cho kết quả không đổi nếu đủ dữ liệu. Nghẽn giao diện không được gây tiến bộ giả.

## B. Đã làm
Kiểm tra độc lập hai đường chạy của [trang câu](../../PROTOTYPE/phrase.html). Chỉ ghi báo cáo và ba lần thử riêng dưới test-results/swarm07/00. Windows 10.0.19045, HEAD 5db665c, Edge headless 159.0.4402.78, Node 24.19.0, Playwright 1.62.1. Stream Web Audio 300 Hz, 48 kHz, không dùng thiết bị thật.

## C. Phát hiện
Chọn chữ Mây và hướng hạ. Lượt đầu chạy bình thường, lượt hai chặn UI 650 ms sau mốc 150 ms. Đếm ô hữu hạn trong 110 ô của chữ, riêng đoạn 300–700 ms có 40 ô. Mỗi đường chạy một cặp trên cùng sáu tệp chung theo SHA-256.

| Đường | Ô lượt 1 → 2 | Đoạn giữa | Nhận xét |
|---|---|---|---|
| file, không worklet | 82 → 44 | 30 → 0 | UI báo 74% → 40%, thiếu dữ liệu lượt 2. Đúng khi từ chối chấm, vẫn mất quan sát kỹ thuật |
| localhost, worklet bật | 110 → 110 | 40 → 40 | 236,9 cents cả hai lượt, không đổi. Đạt ca này |

Cả bốn track ended. Khi mở file, phrase.js đọc cửa sổ mới nhất theo nhịp UI. Với localhost, worklet gửi khung có thời gian độc lập. Giữ đủ ô không chứng minh lời và hướng vẽ đúng lúc.

## D. Tái hiện từ gốc PowerShell

~~~powershell
$d=Get-Item test-results/swarm07/00
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
$env:TMP=$env:TEMP=$d.FullName
node "$d/http.cjs"
node "$d/file.cjs"
~~~

Hai lệnh trả 0. Script kiểm track và hash, số ô và nhận xét được đối chiếu thủ công. HTTP dùng serveMic trên 127.0.0.1 cổng tạm và đóng sau thử. Chạy lại sẽ thay ảnh cùng tên, nên dùng bản sao script trong thư mục mới cùng cấp.

## E. Bằng chứng
[HTTP](../../test-results/swarm07/00/http.log) · [Ảnh HTTP](../../test-results/swarm07/00/http.png) · [File](../../test-results/swarm07/00/file.log) · [Ảnh file](../../test-results/swarm07/00/file.png). Loại [lần thăm dò](../../test-results/swarm07/00/run.log) khỏi so sánh vì pitch.cjs khác phiên bản. Bản đối chiếu dùng pitch ef403f5f, phrase.js 8dda68e9, worklet 2dc643a4.

## F. Tiêu chí hồi quy đề xuất
04 và 06 kiểm nghẽn đầu, giữa, cuối câu trên mỗi đường được hỗ trợ. Với tín hiệu liên tục, đối chiếu số ô với lượt chuẩn, xác nhận track dừng và không báo cải thiện. Khi không bảo toàn mẫu, báo gián đoạn kỹ thuật và mời thử lại. 08 ghi rõ đường mở và trạng thái worklet.

## G. Rủi ro còn mở
05/06 kiểm sai quãng tám khi họa âm trội và độ trễ vật lý. 03/07 thử đổi thiết bị giữ bí danh, hủy cặp và xác minh không lưu hay gửi âm thanh. Chưa thử mất quyền, ngắt nền, tải kéo dài, giọng người hay chạy toàn bộ hồi quy. iPhone KT04, BM02, BM03 BLOCKED đến khi 04/08 có bản ký và máy thật cho 05–07 kiểm.

## H. Quyết định tiếp theo
09 rà bằng chứng theo phiên bản. 01 và 06 trình PO xác nhận ngưỡng thử nghiệm 60% ô chung, giảm ít nhất 20 cents và quy trình người tập tự chọn chữ, hướng trước lượt hai theo [PRD](../PRD.md). Chưa đủ bằng chứng nghiệm thu D01 hoặc chuyển bước.
