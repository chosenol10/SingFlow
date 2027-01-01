# UX05 · 02 UX · P0 · REVIEW_REQUIRED

## A. Phạm vi
WEB05, nền 5db665c. Tiền tố SHA-256 sau chạy của phrase.html D161A307CF8C, phrase.js AACFF169FE12, compare.js 0785A54F7914.

## B. Đầu ra
[Ma trận](02.md), [CSS đề xuất](phrase-proposal.css), [script](../../test-results/swarm05/02/ux.cjs). Giữ nguyên trang.

## C. Vấn đề
Cột hẹp tách đơn vị khỏi số. Focus về BODY khi nút bị khóa hoặc ẩn.

## D. Kiểm chứng
Windows, Edge 159.0.4402.78, Node 24.19.0, Playwright 1.62.1. HTML cục bộ, không cần build. PowerShell từ gốc.

~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
node test-results/swarm05/02/ux.cjs
~~~

## E. Bằng chứng
[Log](../../test-results/swarm05/02/run.log). Mỗi bản 24/24 không tràn ngang. Nút Dừng hiện ở đầu và cuối 6/6. Kết quả 320 chữ lớn cần cuộn.

## F. Cải tiến
CSS cho thẻ tự xuống hàng, thêm viền focus. Script tạo thư mục riêng mỗi lần.

## G. Giới hạn
Chỉ mic ảo và WAV tổng hợp. Không thử giọng người, iPhone hoặc VoiceOver. Không suy ra hiệu quả luyện giọng. Không sửa logic điều hướng.

## H. Tiếp theo
Không thiếu đầu vào cho rà soát web. 00 xem xét CSS, 04 xử lý focus, 06 thử lại khi tích hợp. Không thay đổi trạng thái nghiệm thu iOS.
