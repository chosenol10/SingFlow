# OPS02 · 08 Release · REVIEW_REQUIRED · 29/12/2026

## A. Phạm vi
WEB01 trên Windows, HTML độc lập và Web Audio. HEAD 5db665c cùng bản thảo HTML SHA-256 bắt đầu 2c61f4f14aec. Không cần biên dịch web.

## B. Thay đổi
Thêm [script](../../tools/verify-prototype.ps1), bằng chứng riêng và báo cáo này. Từ gốc repo chạy `pwsh -NoProfile -File tools/verify-prototype.ps1`.

## C. Vấn đề
Playback ghi ảnh theo thư mục hiện hành, còn check.cjs mặc định ghi vào practice.png. Chạy trực tiếp dễ ghi đè bằng chứng. Script sao chép HTML và check.cjs vào thư mục mới, đặt SINGFLOW_SCREENSHOT riêng và chỉ chạy kiểm tra tài liệu từ gốc repo.

## D. Kiểm chứng
PowerShell 7.7.0, Node 24.19.0, Playwright 1.62.1, Edge 159.0.4402.78 headless. Chạy tuần tự theo [hướng dẫn](../DEVELOPMENT_ENVIRONMENT.md), kỳ vọng mỗi bộ trả 0.

| ID và log | Kết quả |
|---|---|
| [01 playback](../../test-results/swarm02/08/20261229-123518-201-6773ba30/01-playback.log) | PASS 0 · P01–04, thử lại, phát lại ba lần, tạm dừng, PCM, không gọi mic hay HTTP trong ca thử |
| [02 mô phỏng](../../test-results/swarm02/08/20261229-123518-201-6773ba30/02-simulation.log) | PASS 0 · 72 kiểm tra chiều rộng và luồng |
| [03 UI](../../test-results/swarm02/08/20261229-123518-201-6773ba30/03-ui.log) | PASS 0 · phát mẫu, quyền mô phỏng và lặp |
| [04 QA](../../test-results/swarm02/08/20261229-123518-201-6773ba30/04-references.log) | PASS 0 · phép tính tham chiếu, 24 mã duy nhất, có tham chiếu T01–11, chưa chạy T01–11 trên thiết bị |
| [05 thiếu Playwright](../../test-results/swarm02/08/20261229-123534-163-18910e5d/error.log) | PASS · trong phiên riêng đặt `$env:NODE_PATH="$PWD/test-results/swarm02/08/missing"` rồi chạy lệnh B. Kỳ vọng và thực tế đều báo không tải được Playwright, exit 1 |

## E. Bằng chứng
[Tổng hợp](../../test-results/swarm02/08/20261229-123518-201-6773ba30/summary.log) · [ảnh phát mẫu](../../test-results/swarm02/08/20261229-123518-201-6773ba30/test-results/screenshots/playback.png) · [ảnh mô phỏng](../../test-results/swarm02/08/20261229-123518-201-6773ba30/test-results/screenshots/simulation.png) · [mã lỗi ca âm](../../test-results/swarm02/08/20261229-123534-163-18910e5d/summary.log). SHA-256 trước và sau trùng nhau cho PROTOTYPE/practice.png và hai ảnh cũ trong test-results/screenshots.

## F. Cải tiến
Mỗi lần chạy có thư mục riêng, log từng bộ và mã thoát tổng là mã khác 0 đầu tiên nếu bộ thử lỗi. Không cài dependency, không cần khóa ký.

## G. Giới hạn
Chưa thử thiếu Edge hoặc lỗi giữa bốn bộ. Không xác minh mic thật, âm thanh vật lý hay KT01–03. I01 vẫn BLOCKED theo [E01](../dispatch/results/08.md).

## H. Tiếp theo
06 và 09 rà bằng chứng WEB01. Không còn quyết định PO chặn lệnh Windows. PO và 00 chốt D02, D03, thiết bị, người ký và lịch thử trước tích hợp iOS.
