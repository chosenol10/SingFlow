# PM09 · 00 PM · Lặp câu mẫu

REVIEW_REQUIRED · Vòng thường đạt trong ca thử. Sau nghẽn dài, mẫu tiếp tục nhưng lịch phát bị giãn.

## A. Phạm vi
Đánh giá nghe lặp trên [trang câu](../../PROTOTYPE/phrase.html), không nghiệm thu lặp lượt hát hoặc iPhone. Windows, HEAD 5db665c, Edge headless 159.0.4402.78 ngoại tuyến 390×844, Node 24.19.0, Playwright 1.62.1.

## B. Công việc
00 lưu mã kiểm tra, bản sao trang và log dưới test-results/swarm09/00. Chặn getUserMedia trước khi tải và bật cờ thiết bị giả. Quan sát thời điểm gọi oscillator.start và đồng hồ âm thanh.

## C. Phát hiện PM09-01 · P2
Chặn UI 6900 ms từ giây 5,632 đến 12,531. Khi phục hồi, ô lặp vẫn chọn, phiên đang phát và nốt đầu vòng ba được lên lịch ở giây 12,546. So với mốc danh định 12,030 (0,030 + 2 × 6), lịch trễ khoảng 516 ms. Bản mới phục hồi phát thay vì kết thúc. Chỉ ghi nhận sai lệch lịch trong ca tải cực đoan, chưa đo khoảng im trên loa.

## D. Tiêu chí và kết quả
Mặc định không lặp. Bật trước phát, tạm dừng ở 4162 ms, vị trí giữ nguyên qua 550 ms. Tiếp tục sang chữ Mây, nút hát khóa, hai mốc đầu cách nhau 6 giây. Tắt lặp ở vòng hai, cuối phiên về 0, nút hát mở lại. Không gọi mic hoặc phát sinh lỗi trang. Ca nghẽn ghi quan sát riêng, mã thoát 0 không chứng minh liền âm.

## E. Bằng chứng và tái hiện
Loại [lần đầu](../../test-results/swarm09/00/run.log) do compare.js đổi trong lúc chạy. [Lần cố định](../../test-results/swarm09/00/fixed.log) có ba SHA-256 ổn định. compare.js da439e7c khớp bản chung khi kết thúc. Chạy [test](../../test-results/swarm09/00/fixed.cjs) từ gốc bằng PowerShell.

~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
Push-Location test-results/swarm09/00
try { node fixed.cjs } finally { Pop-Location }
~~~

## F. Cải tiến
Tách tiêu chí tiếp tục đúng chữ sau quá tải khỏi tiêu chí giữ nhịp liên tục. Kiểm tra trên bản sao để tránh thay đổi song song.

## G. Chưa xác minh
Chưa đo PCM tại biên, 20 vòng liên tiếp, tắt ngay sát biên, chuyển nền thật, thiết bị vật lý hay hồi quy toàn bộ. Không đánh dấu đạt bước 04 theo [lộ trình](../ROADMAP.md).

## H. Tiếp theo
01 và PO xác định có cần giữ nhịp khi nghẽn dài. 04/05 đánh giá lịch phát, 06 đo mốc và PCM qua nhiều vòng, 09 kiểm lại đúng phiên bản.
