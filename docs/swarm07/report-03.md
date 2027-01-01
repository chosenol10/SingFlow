# ARC07 · AudioWorklet và mốc thời gian · REVIEW_REQUIRED

## A. Phạm vi
Theo [đợt 06](../swarm06/README.md), cần phân biệt mất quan sát do UI nghẽn với thiếu giọng. [phrase.js](../../PROTOTYPE/phrase.js) lấy cửa sổ mới nhất qua bộ hẹn giờ 9 ms. Mẫu cũ không tự quay lại khi UI phục hồi.

## B. Nguyên mẫu
[Probe độc lập](../../test-results/swarm07/03/probe.cjs) chạy Edge headless ngoại tuyến. Playwright trả [trang cục bộ](../../test-results/swarm07/03/probe.html) tại địa chỉ localhost giả lập, không mở máy chủ. Oscillator 220 Hz đi vào AudioWorklet, đầu ra im lặng. Chỉ gửi mốc, số thứ tự, đỉnh tín hiệu và số lần đứt khối. Không dùng mic, không lưu PCM.

## C. Phát hiện
Chặn luồng giao diện khoảng 650 ms sau khi bắt đầu 350 ms. Worklet vẫn tạo mốc liên tục theo chỉ số mẫu. Toàn bộ thông báo có tâm cửa sổ trong đoạn nghẽn đến UI sau khi hết nghẽn. Dùng giờ nhận để chấm sẽ gán sai thời điểm. Việc giữ được mốc chưa chứng minh giữ đủ PCM hay tính được F0.

## D. Kiểm chứng
Windows, Node v24.19.0, Edge 159.0.4402.78, HEAD 5db665c. Chạy một lần mỗi tần số trong bản cuối.

| Tần số | Khoảng cách lớn nhất giữa hai lần hẹn giờ theo đồng hồ audio | Tổng mốc | Mốc trong đoạn nghẽn đến muộn | Đứt khối / sai thứ tự hoặc bước |
|---|---|---|---|---|
| 48 kHz | 648 ms | 119 | 64/64 | 0 / 0 |
| 44,1 kHz | 650,16 ms | 109 | 65/65 | 0 / 0 |

PASS cho tính liên tục mốc tổng hợp. Khoảng cách hẹn giờ không phải độ trễ mic.

## E. Tái hiện và bằng chứng
Từ gốc repo bằng PowerShell.

~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
node test-results/swarm07/03/probe.cjs
~~~

[Log cuối](../../test-results/swarm07/03/final.log) · SHA-256 probe 1B1D80E250D1D6A09FE2CF419B5FA20F1EB869A4CF5D6E99E81C45332DD0146F. Lần đầu nạp blob từ file thất bại. Khi chuyển sang localhost giả lập, phát hiện lỗi đặt lại base khi chưa có cửa sổ đầu. Đã sửa để chỉ khởi tạo một lần. Các log run, results và debug trong cùng thư mục là thử nghiệm trước sửa.

## F. Hợp đồng đề xuất
Worklet đọc currentFrame ở đầu khối và độ dài thật L. Mốc kế tiếp kỳ vọng bằng currentFrame + L. Với Fs là tần số AudioContext, N = round(0,046 × Fs), cửa sổ k bắt đầu tại base + round(k × Fs / 100), tâm C = đầu + (N−1)/2. Chỉ phát mốc khi đủ N mẫu. Dùng chỉ số tuyệt đối tránh tích lũy sai số.

Đề xuất chốt anchorFrame cùng AudioContext tại đầu câu sau đếm vào. songMs = anchorSongMs + ((C − anchorFrame) × 1000 / Fs − offsetMs) × speed. Chỉ trừ trễ dư đã đo. currentFrame là mốc xử lý trong đồ thị, không phải giờ thu vật lý. Không lấy giờ nhận thông báo làm mốc.

Để tính F0, đề xuất chuyển khối qua hàng đợi RAM giới hạn sang Worker riêng, không phụ thuộc UI chuyển tiếp. Gắn token lượt, epoch, sequence, firstFrame, Fs và L. Khi đứt chuỗi hoặc tràn, đánh dấu mất quan sát, đặt lại cửa sổ và không chấm đoạn lỗi như im lặng. Hủy token khi dừng hoặc đổi thiết bị. Chỉ UI được bỏ qua nét quá hạn. Trước chốt cần xác nhận đã xử lý tới biên cuối, không mở mic thêm. Giữ hướng chỉnh từ lượt đầu và mức giảm trên ô chung theo đợt 06.

## G. Giới hạn
Chưa tích hợp queue, Worker, F0, đồng bộ hai lượt hoặc đo tải dài. Chưa kiểm tra mic thật, thiết bị iOS, KT04, BM02–03. Không suy ra đã khắc phục mất mẫu trong phòng tập hiện hành.

## H. Tiếp theo
04 và 05 thử bộ đệm giới hạn với sin đổi nốt, chặn UI đầu, giữa và cuối câu rồi so ô với lần không chặn. 06 thử tràn và sự kiện muộn, 07 kiểm tra dọn bộ nhớ. Chưa thay mã chung.
