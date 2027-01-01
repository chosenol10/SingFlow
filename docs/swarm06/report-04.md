# SWARM 06 · 04 · REVIEW_REQUIRED

## A. Mục tiêu
Rà hủy và hát lại khi đổi mic trên trang hai lượt theo [SWARM 06](README.md).

## B. Phạm vi
Chỉ thêm báo cáo, [kiểm thử độc lập](../../test-results/swarm06/04/audit.cjs) và bằng chứng riêng. HEAD 5db665c, sáu SHA-256 trong log xác định bản thực chạy.

## C. Phát hiện
Không tái hiện lỗi giữ track cũ. Hai lần chạy trực tiếp trả 1 do tệp chung đổi giữa lượt ở [lần một](../../test-results/swarm06/04/20261229-171640-865.log) và [lần hai](../../test-results/swarm06/04/20261229-171743-447.log).

## D. Kiểm chứng
Windows NT 10.0.19045, Edge 159.0.4402.78 ngoại tuyến 390×844, Node 24.19.0, Playwright 1.62.1. Mic ảo nhận sóng sin 300 Hz, 48 kHz. Giả lập deviceId và sự kiện devicechange. Chạy từ gốc repo.

~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
node test-results/swarm06/04/audit.cjs
~~~

| Ca | Thao tác và kỳ vọng | Thực tế |
|---|---|---|
| M1 | Đổi A sang B giữa lượt 2, hủy cặp | PASS · về trạng thái đầu, 2 track ended |
| M2 | Hát mới trên B, hủy lượt 2, giữ lượt 1 | PASS · giữ mã lượt, chữ bay và hướng nâng, 4 track ended |
| M3 | Thử lại trên B, so đúng chữ | PASS · hai số đo cho bay, 5 track ended |
| M4 | Đổi sau kết quả, xóa dữ liệu | PASS · xóa số đo, tiêu đề, nhận xét và lựa chọn |
| M5 | Đổi khi đang chờ stream, bỏ phản hồi muộn | PASS · 6 track ended, không mở lại phiên |
| M6 | Khác ID giữa hai lượt dù không có sự kiện, chặn so sánh | PASS · báo không xác minh được cùng mic, 8 track ended |

## E. Bằng chứng
[Log cuối](../../test-results/swarm06/04/20261229-171850-784.log) · mã thoát 0, [bản cố định](../../test-results/swarm06/04/edge-9wBF4i/phrase.html) và nguồn chung giữ nguyên mã băm trong lần này.

## F. Cải tiến
Giữ từng track để kiểm tra sau khi hủy. Sao chép sáu tệp đầu vào vào thư mục riêng trước khi mở Edge và kiểm lại mã băm sau khi chạy.

## G. Giới hạn
Không xác minh đổi thiết bị vật lý khi trình duyệt giữ cùng bí danh và không báo sự kiện. Chưa thử giọng người, độ trễ hoặc iPhone. KT04, BM02, BM03 trên iPhone vẫn BLOCKED.

## H. Tiếp theo
PO và 08 cung cấp thiết bị và bản cài để QA xác minh chuyển đường âm thật.
