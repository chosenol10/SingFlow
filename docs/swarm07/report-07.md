# SEC07 · 07 Security · REVIEW_REQUIRED · 29/12/2026

## A. Phạm vi
HEAD 5db665c. [Đợt 06](../swarm06/README.md) dùng trang hai lượt. Mở file trực tiếp dùng AnalyserNode. Đã chạy AudioWorklet qua máy chủ 127.0.0.1 của dự án, Edge 159.0.4402.78 với mic giả, Node 24.19.0 và Playwright 1.62.1.

## B. Thực hiện
[Bài thử riêng](../../test-results/swarm07/07/check.cjs) chạy bộ xử lý thật trong Node với mẫu đánh dấu trước và sau câu, bên trong câu toàn số 0. Edge kiểm tra có phản hồi từ worklet rồi gọi trực tiếp hàm nhận thông điệp với PCM tổng hợp. Không sửa mã ứng dụng.

## C. Phát hiện
- **P1 · Lỗi đo không dừng mic ngay.** Khi ép estimatePitch ném ngoại lệ trong hàm nhận PCM ở [phrase.js](../../PROTOTYPE/phrase.js), sau 200 ms track còn live, bộ nhận vẫn gắn, khung thử còn dữ liệu. Bài thử gọi finish để dọn và xác nhận track ended. Đây là lỗi chủ động tạo, chưa xác định tần suất thực tế.
- **P1 · Dữ liệu vượt biên câu.** Trong 600 cửa sổ tại 48 kHz, tối đa 784 mẫu trước đầu câu và 784 mẫu sau cuối câu lọt vào các cửa sổ gửi nội bộ, tương đương 16,33 ms mỗi phía. [Bộ xử lý](../../PROTOTYPE/capture-worklet.js) kiểm tra tâm cửa sổ, chưa cắt hai mép. Vòng đệm còn 1.264 mẫu khác 0 khi process trả false trong phép thử Node. Chưa chứng minh dữ liệu tồn tại sau khi trình duyệt giải phóng bộ nhớ.

## D. Tái hiện
Từ gốc repo, PowerShell trả mã 1 do hai phát hiện trên.

~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
node test-results/swarm07/07/check.cjs
~~~

## E. Bằng chứng
[Log](../../test-results/swarm07/07/1798540445272.json) có SHA-256 của bảy tệp không đổi trong lần chạy. Khi xử lý thành công rồi giả lập ẩn trang, khung thử được xóa, track ended và bộ nhận đã tháo. Không ghi nhận yêu cầu ngoài danh sách tài nguyên cục bộ trong bộ chặn Playwright.

## F. Khuyến nghị
04 bọc xử lý PCM bằng try/catch/finally, xóa khung kể cả khi sai phiên hoặc lỗi và gọi finish cho phiên lỗi. 05 thay mẫu ngoài giới hạn bằng 0 trước khi đưa vào vòng đệm, xóa vòng đệm khi kết thúc. Kiểm tra lại ảnh hưởng tới độ chính xác ở hai mép.

## G. Giới hạn
Không kiểm toán toàn bộ mạng, bộ nhớ, hàng đợi khi UI nghẽn hoặc lưu trữ. Không dùng mic vật lý. BM02–03 iOS chưa xác minh.

## H. Tiếp theo
06 và 07 chạy lại sau sửa. Yêu cầu khi lỗi phải dừng track, tháo bộ nhận và xóa PCM. Không còn dấu thử ngoài câu trong khung hoặc vòng đệm cuối.
