# SWARM 08 · 09 · REVIEW_REQUIRED

## A–B. Phạm vi

Kiểm tra độc lập luồng nghe mẫu từ index.html sang phrase.html trên Windows, Edge headless 159.0.4402.78 ngoại tuyến 390×844, Node 24.19.0. HEAD 5db665c kèm bản thảo. SHA-256 hai lần chạy cùng tiền tố index e265322f, phrase.html 7f3fdcf6, phrase.js 1d22e768, compare.js 5a28bc7e. Chỉ ghi báo cáo và thư mục bằng chứng 09.

## C. S08-09-1 · P1 · Tạm dừng giữ sai chữ khi luồng giao diện bị chặn

Hai lần tái hiện. Tại trang hát cả câu, nghe mẫu, tạm dừng rồi tiếp tục. Sau 900 ms bài, chặn xử lý giao diện đến khi đồng hồ Web Audio vượt 1150 ms tính từ lịch bắt đầu oscillator đầu tiên. Kích hoạt nút tạm dừng trong cùng tác vụ trước khi bộ hẹn giờ cập nhật. Sau 300 ms, đồng hồ đã dừng tại 1151,33 ms, tương ứng “bay” theo biên 1100 ms trong phrase.js. Giao diện vẫn giữ “Mây” tại 930 ms, lệch nội bộ 221,33 ms. Tiếp tục thì chữ bắt kịp. Người học có thể xác định sai chữ cần tập khi dừng nghe.

Trong compare.js, bộ hẹn giờ 25 ms bỏ qua cập nhật khi paused. Nút tạm dừng đặt cờ trước suspend và không đồng bộ lại chữ hay tiến độ theo mốc đã dừng. Đây là ca gây tải có chủ đích, không đo tần suất gặp khi thao tác thông thường hoặc độ trễ loa.

## D. Kiểm tra hồi quy

| Ca | Kỳ vọng và kết quả |
|---|---|
| Index | Nghe mẫu, giữ vị trí khi dừng 200 ms và tiếp tục tiến hơn 100 ms. Đạt |
| Phrase | Dừng thông thường 250 ms giữ vị trí, trạng thái suspended và khóa nút hát. Đạt. Ca qua biên dưới tải không đạt |
| Khôi phục | Dừng trả tiến độ về 0. Giả lập ngắt AudioContext và từ chối resume đều có thông báo. Bấm nghe lại chuyển running. Đạt |
| Rời trang | Sự kiện pagehide giả lập xóa trạng thái phát. Không ghi nhận gọi getUserMedia trong luồng kiểm tra, API bị chặn trước khi mở trang |

## E. Bằng chứng và lệnh

[Lần đầu](../../test-results/swarm08/09/check.log) · [Log đo đồng hồ sau khi dừng](../../test-results/swarm08/09/repeat.log) · [Ảnh](../../test-results/swarm08/09/repeat.png) · [Mã thử](../../test-results/swarm08/09/repeat.cjs). Từ gốc repo chạy PowerShell. Mã thoát chỉ phản ánh các kiểm tra tự động, kết luận sai chữ dựa trên đối chiếu log với lịch nốt. Chạy lại sẽ thay ảnh cùng tên.

~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
node test-results/swarm08/09/check.cjs
node test-results/swarm08/09/repeat.cjs
~~~

## F–H. Đề xuất và giới hạn

04 cập nhật một lần tiến độ và chữ bằng mốc currentTime sau khi suspend hoàn tất, kiểm tra phiên còn hiệu lực. 06 bổ sung kiểm tự động ngay hai phía biên chữ và khoảng nghỉ 4400–4600 ms, so với đồng hồ đã dừng. Chưa xác minh loa vật lý, chồng âm thực, iPhone, mic hoặc kết quả hát. Không sửa mã chung hay phê duyệt bản phát hành.
