# SWARM 08 · Chat 05 · Audio

REVIEW_REQUIRED · Đạt các phép thử lịch phát và khoảng nghỉ trên Edge.

## A. Phạm vi

HEAD 5db665c, Windows 10.0.19045, Node 24.19.0, Edge 159.0.4402.78, Playwright 1.62.1. Bốn SHA-256 của index.html, phrase.html, phrase.js và compare.js giữ nguyên trong lần chạy đạt.

## B. Thực hiện

[Bộ thử](../../test-results/swarm08/05/verify.cjs) gọi schedule của index và trình xử lý Nghe câu mẫu của phrase với OfflineAudioContext, tốc độ 1× và tông gốc. Sau đó tải mới phrase với AudioContext thật trên Edge headless tắt tiếng, ngoại tuyến, không mở mic.

## C. Phát hiện

Cùng 5 nốt MIDI 60, 63, 65, 62, 64 bắt đầu ở 0, 1100, 2000, 2600, 4600 ms và kết thúc ở 1100, 2000, 2600, 4400, 6000 ms. Mốc chờ trước nốt đầu là 25 ms ở index và 30 ms ở phrase. Biên độ đỉnh lần lượt 0,070 và 0,065, thời gian tăng và giảm âm khác nhau. Căn theo mốc đầu từng trang khi đối chiếu.

## D. Kết quả

Ở cả 44,1 và 48 kHz trên hai trang, đỉnh PCM trong [4400,4600) ms và 150 ms sau câu đều bằng 0. Có tín hiệu hai phía khoảng nghỉ và trong cả 5 nốt. Sai lệch tần số đặt trên oscillator dưới 0,001 Hz so với MIDI đích.

Trên phrase, bấm tạm dừng tại tiến độ 4402 ms, không chữ sáng. Sau 300 ms đồng hồ vẫn 4,440 s và tiến độ không đổi. Sau tiếp tục, ở 4671,33 ms chỉ sáng “đồi”. Cuối câu tiến độ về 0, không còn chữ sáng.

## E. Bằng chứng

~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
node test-results/swarm08/05/verify.cjs
~~~

[Lần đạt, mã thoát 0](../../test-results/swarm08/05/run-hOF2NU/results.json). [Lần đầu](../../test-results/swarm08/05/run-ERVeh6/results.json) không đạt điều kiện thử vì lệnh bấm từ ngoài trang đến lúc 4751,33 ms, đã qua khoảng nghỉ.

## F. Cải tiến

Kích hoạt nút ngay trong trang khi tiến độ vào khoảng nghỉ và buộc xác nhận đồng hồ chạy sau tiếp tục. Giữ nguyên điều kiện dừng trong khoảng nghỉ.

## G. Giới hạn

Chưa đo âm đến loa, độ trễ vật lý, đồng bộ với mic, iPhone hoặc các tốc độ khác. PCM ngoại tuyến và giao diện được kiểm tra riêng.

## H. Tiếp theo

06 có thể chạy lại trên bản tích hợp. Chưa thấy lỗi lịch phát cần sửa trong phạm vi đã đo.
