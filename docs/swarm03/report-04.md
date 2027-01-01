# WEB03 · W09-2 · P1 · 04 · REVIEW_REQUIRED

## A. Mục tiêu

Kiểm tra phục hồi khi ngắt Web Audio giữa câu theo [W09-2](../swarm02/09.md). Windows, nhánh docs/U01-practice, HEAD 5db665c. HTML ngoài commit, SHA-256 trước và sau cùng bằng `0438745c8ad6d7f4461539a6ec9471aa9afd95cfeaa8d2e4f6c7176507791eeb`.

## B. Công việc

Thêm [kiểm thử Playwright](../../PROTOTYPE/interruption.test.cjs), log riêng và báo cáo này. Mỗi ca mở trang mới ở 390 × 844, chọn Tập từ đầu → Nghe mẫu, đợi qua 1.250 ms rồi gọi suspend thật. Kiểm tra Tiếp tục hiện ra, vị trí đứng yên qua hai khung hình và danh sách nguồn trống.

## C. Phát hiện

Không tái hiện lỗi giao diện vẫn chạy khi âm thanh ngừng trên bản đã đo. Không ghi nhận lỗi JavaScript chưa xử lý trong bốn ca.

## D. Kiểm chứng

Node 24.19.0, Playwright 1.62.1, Edge headless 159.0.4402.78. Chạy từ gốc repo, kiểm tra cú pháp và hồi quy trả mã 0.

~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
node --check PROTOTYPE/interruption.test.cjs
node PROTOTYPE/interruption.test.cjs
~~~

| Ca sau khi bấm Tiếp tục | Kỳ vọng | Kết quả |
|---|---|---|
| continue | Tiếp tục từ vị trí dừng | PASS · 1255 → 1371,3 ms |
| retry-reject | Từ chối, báo lỗi, Thử lại phát từ đầu | PASS · audioError, 0 nguồn, sau thử lại 116,3 ms và 5 nguồn đã lên lịch |
| back-resolve | Về Chuẩn bị trước khi thành công, không phát lại | PASS · setup, 0 nguồn dù context running |
| back-reject | Về Chuẩn bị trước khi từ chối, không mở lỗi | PASS · setup, 0 nguồn, context suspended |

## E. Bằng chứng

[Log Edge và mã băm](../../test-results/swarm03/04/20261229-123946-731.log) · 4/4 đạt.

## F. Cải tiến

Giữ yêu cầu resume kế tiếp trong trang thử để chủ động chọn thời điểm trả kết quả. Nhánh thành công gọi resume gốc, nhánh lỗi mô phỏng NotAllowedError. Kiểm tra trạng thái và nút chính, độc lập với nội dung phụ UX03. Nếu HTML đổi trong lượt chạy, test báo lỗi.

## G. Giới hạn

Không đo PCM, âm thanh vật lý, gián đoạn hệ điều hành hay iPhone. Số nguồn lấy từ danh sách của ứng dụng. Không dùng mic. Không sửa HTML.

## H. Tiếp theo

Không thiếu quyết định để chạy WEB03. 08 có thể đưa lệnh vào bộ hồi quy, 09 rà lại khi đổi HTML. 01 xác nhận hành vi Thử lại từ đầu nếu dùng làm chuẩn sản phẩm.
