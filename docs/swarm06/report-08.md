# OPS06 · 08 Release · REVIEW_REQUIRED

## A. Phạm vi
Windows, Node 24.19.0, Playwright 1.62.1, Edge headless 159.0.4402.78. Bản cuối phục vụ compare.js d5493f631df9 và evaluate.cjs b2a87ee77170 (đầu SHA-256).

## B. Tái hiện
Từ gốc repo chạy PowerShell với runtime có sẵn.

~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
node --test test-results/swarm06/08/http.cjs
~~~

Để xem trang, chạy `node tools/serve-mic.cjs`, giữ nguyên địa chỉ và cổng in ra, thay /mic.html bằng /index.html rồi chọn Hát cả câu. Ctrl+C để dừng. Khởi động lại sau khi đổi mã vì server nạp tệp lúc mở.

## C. Đối chiếu lỗi
Theo [REV06](../swarm05/09.md), F01 từng báo giảm 90 cents giả. Qua HTTP, cả hai chiều mất đầu/cuối đều báo thiếu dữ liệu khi từng lượt có 66/110 ô nhưng chỉ chung 22 ô. F03 giảm 19,96 hiển thị dưới 20. F04 nêu thiếu lượt 2 khi chỉ lượt đó im lặng.

## D. Kết quả
PASS exit 0. Từ index đến phrase trên 127.0.0.1 cổng tạm 52826. Bảy tài nguyên đúng nội dung, MIME, CSP, CORP, no-store và nosniff. Hai lượt WAV 300 Hz qua mic ảo cùng origin, mỗi track live → ended. Mây 237,0 và 237,0 cents, không đổi. Đóng server xong kết nối bị từ chối.

## E. Bằng chứng
[Bài thử](../../test-results/swarm06/08/http.cjs) · [lần đầu](../../test-results/swarm06/08/run-135753389/check.log) · [bản tích hợp và hash](../../test-results/swarm06/08/run-171705075/check.log) · [hai lượt](../../test-results/swarm06/08/http-34jxlD/pair.png) · [thiếu ô chung](../../test-results/swarm06/08/http-34jxlD/gap.png).

## F. Đối chứng
Sau hai lượt mic ảo, đưa ô tổng hợp trực tiếp vào comparePair cho F01, F03, F04 và ca 80 → 20 cents. Ca cuối báo giảm đúng 60 cents. Các ca này không qua DSP.

## G. Chưa xác minh
Chưa đo nghẽn UI F02, độ trễ vật lý, mic thật hoặc iPhone. KT04, BM02–03 chưa xác minh trên iOS.

## H. Tiếp theo
04–06 kiểm tra mất mẫu khi nghẽn. PO xác nhận ngưỡng thử nghiệm và trải nghiệm máy thật. Không sửa mã chung.
