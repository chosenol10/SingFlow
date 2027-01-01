# SWARM 08 · 04 · REVIEW_REQUIRED

## A. Phạm vi
Rà nghe mẫu trên phrase.html, phrase.js, compare.js và index.html. HEAD 5db665c. Mã băm bốn tệp có trong từng log.

## B. Thực hiện
Thêm [kiểm thử riêng](../../test-results/swarm08/04/replay.cjs) và log. Edge 159.0.4402.78 ngoại tuyến, 390 × 844, Windows, Node 24.19.0, Playwright 1.62.1. Tắt đầu ra âm thanh và chặn getUserMedia.

## C. Phát hiện
R08 · Mô phỏng trên phrase.html. Bấm Nghe câu mẫu → Tạm dừng mẫu → gọi sampleAudio.resume() trực tiếp ngoài nút → đợi 400 ms. Cả hai lần context đã running nhưng cờ paused vẫn true, UI báo “Đã tạm dừng mẫu” và nút “Tiếp tục mẫu”. Trong compare.js, timer bỏ qua cập nhật khi a.paused. Chưa thấy thao tác người dùng thông thường kích hoạt tình huống này.

## D. Kiểm chứng
~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
node test-results/swarm08/04/replay.cjs
~~~

| Ca | Kết quả lần cuối |
|---|---|
| P1 · Dừng khi resume chờ, mở lượt khác, trả phản hồi cũ | PASS · lượt mới tiếp tục |
| P2 · Tạm dừng, tiếp tục, hết câu | PASS · vị trí 260,7 ms giữ nguyên 300 ms, sau đó chạy đến hết |
| P3 · Nghe lại rồi dừng sớm ba lần | PASS · cả ba context đóng, tiến độ về 0 |
| P4 · suspend khi đang chạy | PASS · dừng mẫu và báo gián đoạn |
| P5 · resume ngoài nút | R08 tái hiện · trạng thái ghi ở mục C |
| I1 · Phát lại từ tạm dừng và khi đang chạy | Ba lần quan sát tại 105,7 / 113,7 / 113,7 ms, mỗi lần 5 nguồn mới, không còn tham chiếu nguồn cũ trong danh sách |
| I2 · Phát lại sau hết câu | PASS · trở lại chế độ nghe mẫu trong 500 ms đầu của câu |

## E. Bằng chứng
[Lần đầu](../../test-results/swarm08/04/20261230-003103-425.log) và [lần bổ sung P1](../../test-results/swarm08/04/20261230-003137-602.log) cùng trả 0. P5 ghi nhận trạng thái để rà thủ công. phrase.html thay đổi giữa hai lần, bốn mã băm ổn định trong mỗi lần. Không có yêu cầu mic.

## F. Đề xuất
Theo dõi statechange trên context hiện hành. Nếu người dùng vẫn muốn tạm dừng nhưng context chạy ngoài thao tác tiếp tục, dừng nguồn an toàn và báo nghe lại. Bỏ qua context cũ và tránh xử lý nhầm khi nút đang chuyển trạng thái.

## G. Giới hạn
Chưa đo PCM, âm chồng vật lý, iPhone hoặc gián đoạn hệ điều hành thật. Không sửa mã chung.

## H. Tiếp theo
04 và QA kiểm tra khả năng phát sinh R08 khi đổi đường âm trên thiết bị thật trước khi quyết định mức ưu tiên.
