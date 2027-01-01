# QA09 · Lặp câu mẫu

## A. Phạm vi
REVIEW_REQUIRED · 29/12/2026 · HEAD 5db665c. Edge headless 159.0.4402.78, Windows 10.0.19045, Node 24.19.0, Playwright 1.62.1. Trang phrase.html ngoại tuyến, thiết bị giả, chặn getUserMedia.

## B. Thao tác
Bật lặp trước khi nghe. Tạm dừng ở “bay” 400 ms, tiếp tục, tắt lặp ở “Mây” vòng hai và chờ hết câu. Bật lặp lại, phát và dừng thủ công. Mở lại trang, nghe không lặp, chặn luồng chính 400 ms từ khoảng 5,8 giây rồi kích hoạt checkbox ngay trước khi bộ hẹn giờ xử lý cuối câu.

## C. Phát hiện
Trong lúc chuẩn bị, compare.js được cập nhật từ cộng cố định thời lượng sang dùng next.at. Không tái hiện lệch lịch trên bản chạy cuối (SHA-256 compare.js da439e7c2408…). Khi bật muộn, vòng đầu kết thúc theo lịch ở 6,030 s, vòng hai bắt đầu 6,255 s. Khoảng trống 225 ms xảy ra khi thao tác bật lặp tới sau cuối câu. Vòng ba được đặt lịch 12,255 s, cách vòng hai đúng 6 s. Chữ “bay” vòng hai hiện ở 7,360 s, sau mốc âm dự kiến 5 ms.

## D. Xác minh
Luồng thường đi thẳng từ “đồi” sang “Mây”, có nghỉ trước “đồi” mỗi lần. Tiến độ đứng khi tạm dừng. Tắt lặp cho chạy hết vòng hai rồi đóng AudioContext, xóa tô lời và trả tiến độ về 0. Dừng thủ công cũng đóng context. Không có yêu cầu mic hoặc lỗi trang trong log cuối.

## E. Bằng chứng
[Log cuối, mã thoát 0 và hash ổn định](../../test-results/swarm09/06/edge-gPQAVk/run.json) · [Ảnh bật muộn](../../test-results/swarm09/06/edge-gPQAVk/late.png). Hai lần trước lỗi ở script QA gồm [thiếu import](../../test-results/swarm09/06/edge-rZ3G2y/run.json) và [kỳ vọng sai có khoảng trống ở biên vòng](../../test-results/swarm09/06/edge-OMz12K/run.json). Đã sửa cả hai trong script riêng.

## F. Chạy lại
Từ gốc repo, [script](../../test-results/swarm09/06/loop.cjs) tạo thư mục mới mỗi lần.

~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
node test-results/swarm09/06/loop.cjs
~~~

## G. Giới hạn
Đo DOM và lịch oscillator, chưa đo PCM hoặc tiếng thực. Chỉ thử hai vòng đầy đủ của một câu mẫu. Không nghiệm thu 20 vòng câu giữa bước 04, mic hay iPhone.

## H. Tiếp theo
Khi tích hợp bài nhiều câu, 04 và 06 kiểm tra 20 vòng ở câu giữa, tắt lặp để đi tiếp và đo sai lệch theo từng vòng trên thiết bị đã chọn.
