# OPS04 · 08 Release · REVIEW_REQUIRED · 29/12/2026

## A. Phạm vi
Máy chủ dự phòng khi mở file trực tiếp bị chặn. Windows, Node 24.19.0, Edge 159.0.4402.78 headless. HEAD 5db665c và tệp trong workspace.

## B. Cách dùng
Chạy `node tools/serve-mic.cjs` từ gốc repo. Tự mở URL in ra trong Edge trên cùng máy. Dùng Ctrl+C để dừng. Mỗi lần chạy hệ điều hành chọn cổng trống. [Máy chủ](../../tools/serve-mic.cjs) chỉ dùng Node tích hợp, không tự mở trình duyệt.

## C. Giới hạn truy cập
Chỉ nghe 127.0.0.1. / và /mic.html trả cùng trang. Ba đường còn lại là /mic.js, /lab/pitch.cjs và /index.html. So khớp nguyên đường dẫn, kể cả truy vấn. Hai script có MIME text/javascript. Chỉ đọc bốn tệp cố định khi khởi động, không nhận bản thu.

## D. Kiểm chứng
Chạy [bộ thử](../../tools/serve-mic.test.cjs) với Playwright có sẵn theo DEVELOPMENT_ENVIRONMENT.

```powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
node --test tools/serve-mic.test.cjs
```

- HTTP01 PASS · GET và HEAD đúng nội dung hoặc thân rỗng, kích thước và MIME cho 5 đường dẫn.
- HTTP02 PASS · 6 đường ngoài danh sách và Host khác trả 404. POST, PUT, PATCH, DELETE, OPTIONS trả 405 với Allow đúng.
- HTTP03 PASS · Edge trong ngữ cảnh an toàn, mic ảo WAV tổng hợp 48 kHz, mục tiêu 220 Hz, đo 220 Hz trong sai số cho phép dưới 2 Hz. Track ended khi dừng. Không có lỗi trang.
- HTTP04 PASS · sau đóng server, kết nối bị từ chối. Thử riêng lệnh CLI trả 200 cho /mic.html rồi dừng tiến trình và xác nhận không kết nối lại được.

## E. Bằng chứng
[SHA-256](../../test-results/swarm04/08/run-20261229-124706-012/inputs.csv) · [Node test exit 0](../../test-results/swarm04/08/run-20261229-124706-012/test.log) · [CLI](../../test-results/swarm04/08/run-20261229-124706-012/cli.log) · [ảnh mic ảo](../../test-results/swarm04/08/edge-jCwc0I/virtual.png).

## F. Bảo trì
Khởi động lại sau khi sửa tài nguyên vì máy chủ giữ bản sao trong bộ nhớ. Test tạo thư mục riêng cho ảnh và tín hiệu tổng hợp. Không thêm phụ thuộc.

## G. Chưa xác minh
Chưa thử giọng người, quyền mic vật lý, độ trễ thiết bị hoặc iPhone. Không chạy lại 15 nhóm chung. Không sửa trang mic hay mở rộng sang trang hát theo câu.

## H. Tiếp theo
Không thiếu quyết định để chạy localhost. 06 và 09 có thể rà chứng cứ. PO chủ động chọn thời điểm thử giọng thật và cấp quyền trên máy của mình.
