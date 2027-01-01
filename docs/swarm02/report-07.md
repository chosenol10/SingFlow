# SEC02 · 07 Security · 29/12/2026 · REVIEW_REQUIRED

## A. Phạm vi

[WEB01](../PROJECT_OVERVIEW.md) chạy trực tiếp từ [HTML](../../PROTOTYPE/index.html) trên Windows. Web Audio phát mẫu, quyền và đường giọng được mô phỏng. HEAD 5db665c, HTML ngoài commit, SHA-256 trong log.

## B. Đã làm

Thêm [kiểm thử Playwright](../qa/privacy-local.cjs), log và báo cáo này. Không sửa ứng dụng. Chạy Edge headless 390 × 844, ngữ cảnh ngoại tuyến mới, thiết bị media giả, chặn service worker và yêu cầu HTTP(S).

## C. Phát hiện

Lần đầu bộ chọn cũ không khớp tiêu đề “Mic mô phỏng đang tắt”. Đã sửa bộ chọn và chạy lại. Không phát hiện vi phạm trong các kênh đã kiểm tra.

## D. Kiểm chứng

PowerShell từ gốc repo theo [môi trường](../DEVELOPMENT_ENVIRONMENT.md). HTML không cần build.

~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
node docs/qa/privacy-local.cjs
~~~

Node 24.19.0, Playwright 1.62.1, Edge 159.0.4402.78. **PASS 6/6** khi mở, nghe tới chữ thứ hai, từ chối rồi nghe lại, cho phép mô phỏng đến câu hai, kết thúc và tải lại. Không còn nút tiếp tục sau tải lại. Ghi nhận 0 lần gọi mic, MediaRecorder, HTTP(S)/beacon, WebSocket, ghi qua API lưu trữ được theo dõi, tải xuống, mở trang khác, console và lỗi trang.

## E. Bằng chứng

[privacy.json](../../test-results/swarm02/07/privacy.json) lúc 05:36:17 UTC. Chỉ ghi phiên bản, thời gian, mã băm HTML, tên bước cố định, số đếm và kết quả. Không lưu nội dung console, đường dẫn cá nhân, URL truy cập, giọng hoặc ảnh.

## F. Cải tiến

Trang đối chứng riêng dùng nội dung trống chặn được 4/4 lệnh thử getUserMedia, MediaRecorder, setItem và sendBeacon. Tách số đếm khỏi luồng ứng dụng. Kiểm tra HTML không đổi trong lần chạy. Lỗi làm tiến trình trả mã khác 0.

## G. Giới hạn

Quan sát API trang, sự kiện Playwright, DOM Storage, cookie, danh mục IndexedDB và Cache Storage. Chặn truy cập thư mục lưu trữ qua navigator.storage.getDirectory. Không kiểm toán toàn bộ đĩa, bộ nhớ, worker, giao thông cấp hệ điều hành hay tác vụ trì hoãn ngoài phiên. Chưa thử nhánh chỉ hoạt động khi trực tuyến. Không đo chất lượng âm thanh hoặc quyền hệ điều hành. **BLOCKED** đối với BM02–03 trên iOS theo [SEC01-R](../dispatch/results/07.md).

## H. Tiếp theo

06 và 09 có thể chạy lại khi HTML đổi. Không còn quyết định chặn bài thử HTML. Để kiểm tra mic thật, PO chốt D02 và D03, 08 xác nhận thiết bị, 04 và 05 cung cấp bản 03 đã ký sau nghiệm thu các bước trước. 06 và 07 kiểm tra trên máy theo [READINESS](../READINESS.md).
