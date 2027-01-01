# SWARM 07 · 04 · REVIEW_REQUIRED

## A. Vấn đề
phrase.js dùng đồng hồ AudioContext nhưng chỉ đọc cửa sổ mới nhất khi UI gọi setInterval 9 ms. Khoảng mất quan sát có thể làm giảm số ô chung của hai lượt.

## B. Nguyên mẫu
[probe.cjs](../../test-results/swarm07/04/probe.cjs) dùng sóng sin 300 Hz → AudioWorklet → MessageChannel trực tiếp tới Worker chạy pitch.cjs. Đầu ra loa im lặng. Không xin mic, không ghi PCM. Không sửa mã chung.

## C. Phát hiện
Khi chặn UI 2.350 ms, Worker vẫn đo đủ 600 ô trong câu 6 giây. Bộ đếm trên UI chỉ thấy 349 ô. Đây là đối chứng đếm chỉ số thời gian bằng timer 9 ms, chưa chạy toàn bộ phrase.js để so sánh.

## D. Kiểm chứng
Windows, Edge headless 159.0.4402.78 ngoại tuyến, Node 24.19.0, Playwright 1.62.1. Từ gốc repo chạy

~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
node test-results/swarm07/04/probe.cjs
~~~

| Ca | Ô UI quan sát | Ô liên tục | Sai số dưới 2 Hz |
|---|---:|---:|---:|
| Không chặn | 568 | 600 | 600/600 PASS |
| Chặn 2.350 ms | 349 | 600 | 600/600 PASS |

## E. Bằng chứng
HEAD 5db665c, SHA-256 nguồn trong [log đạt, mã 0](../../test-results/swarm07/04/20261229-173352-371.log). [Lần đầu](../../test-results/swarm07/04/20261229-173333-469.log) tải module blob từ file bị AbortError. Lần đạt dùng origin HTTPS giả lập, Playwright trả HTML tại chỗ.

## F. Đề xuất tích hợp
Giữ lưới 10 ms, 48 kHz. Thay nguồn sin bằng MediaStreamAudioSourceNode. Worklet gom 480 mẫu mỗi khối, kiểm tra currentFrame liên tục. Worker dùng cửa sổ 2.048 mẫu đặt tâm tại 5 + 10i ms. Thu dư 25 ms mỗi đầu, chỉ trả cao độ và chỉ số ô về UI. Giữ nguyên ghép ô chung. Chỉ chốt lượt sau khi nhận đủ ô hoặc báo mất quan sát riêng với im lặng.

## G. Giới hạn
Một lần mỗi ca. Chưa đo độ trễ phản hồi, ngắt thiết bị, giọng thật, Safari hay iPhone. UI vẫn có thể đứng hình. Nguyên mẫu hữu hạn 605 khối, chưa giới hạn hàng đợi theo tốc độ Worker. Chưa xác minh localhost hay chính sách tải module của trang thật.

## H. Tiếp theo
04 và 05 thử module tĩnh trên localhost, dùng bộ đệm giới hạn và mã lượt để bỏ phản hồi cũ. Khi hủy, đổi mic hoặc rời trang, dừng track và đóng cổng. 06 thử quá tải Worker, mất khối và hủy giữa lượt trước khi tích hợp.
