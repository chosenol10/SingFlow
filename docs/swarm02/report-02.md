# UX02 · 02 UX · P0 · REVIEW_REQUIRED · 29/12/2026

## A. Sản phẩm
[Phòng tập HTML](../../PROTOTYPE/index.html) độc lập, nền 5db665c. Web Audio phát mẫu. Quyền, giọng và điểm đều mô phỏng theo [tổng quan](../PROJECT_OVERVIEW.md).

## B. Thay đổi
Trong index.html, thêm “Mô phỏng · Không dùng mic thật” trước nút hát (liên kết aria-describedby), tại màn quyền, kết quả và tiến độ. Gắn nhãn từng thẻ điểm khi cuộn. Sửa lời từ chối và thiếu dữ liệu. Giữ nút, điều hướng, DSP và cách tính điểm.

## C. Vấn đề
P0 UX02. Giải thích cũ nằm trong mục thu gọn cuối trang, còn lời hướng dẫn lại yêu cầu đưa mic gần hơn. Người xem có thể hiểu nhầm điểm minh họa là đánh giá thật.

## D. Kiểm chứng
Windows, Edge headless 159.0.4402.78, Playwright. HTML mở trực tiếp, không có bước build. Chạy từ gốc repo với PowerShell.

~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
$out='test-results/swarm02/02'
$env:SINGFLOW_SCREENSHOT="$out/practice.png"
node PROTOTYPE/check.cjs | Tee-Object "$out/check.log"
node docs/qa/ui.cjs | Tee-Object "$out/ui.log"
node "$out/notice.cjs" | Tee-Object "$out/notice.log"
~~~

| Ca | Thao tác và kỳ vọng | Kết quả |
|---|---|---|
| UX02-1 | Mở mẫu, kiểm tra chiều rộng và luồng cũ | PASS 72/72 không tràn, kiểm tra lượt và nghỉ đạt |
| UX02-2 | Nghe, dừng, tiếp tục, từ chối, quay lại, cho phép, lặp | PASS SVG dừng và chạy tiếp, bật lặp, chữ bay rồi nghỉ |
| UX02-3 | Ngoại tuyến 320×568 và 390×844, Tập từ đầu → quyền → cho phép → tua cuối ba câu → kết quả → về nhà → tiến độ → hát lại → kết thúc sớm | PASS 10/10 trạng thái có thông báo trước nút hoặc điểm, không tràn ngang. 0 lần gọi getUserMedia ở cả hai kích thước |

## E. Bằng chứng
[Ảnh và log](../../test-results/swarm02/02/) · [Chuẩn bị 320](../../test-results/swarm02/02/setup-320.png) · [Kết quả 390](../../test-results/swarm02/02/results-390.png). Đã xem hai ảnh toàn trang này. SHA-256 HTML trong [ui.log](../../test-results/swarm02/02/ui.log).

## F. Cải tiến
[notice.cjs](../../test-results/swarm02/02/notice.cjs) kiểm tra vị trí, nội dung nhãn và số lần gọi mic. Dùng chung một chuỗi thông báo.

## G. Giới hạn
Không có chặn cho thay đổi web. Màn 320×568 cần cuộn đến nút hát. Ảnh chụp trình duyệt, chưa kiểm chứng người dùng hiểu nhãn, VoiceOver hay iPhone. [Điểm dừng tự chọn chữ](../dispatch/results/02.md) thuộc việc riêng.

## H. Tiếp theo
06 rà ảnh và thử lại. Chưa có quyết định bổ sung cần PO cho UX02. Nghiệm thu iOS vẫn chờ PO chốt D02, D03, 01 và Content giao C01, 08 xác minh thiết bị. Không cập nhật tiêu chí phát hành.
