# DSP03 · W09-3 · Chat 05 · P1 · REVIEW_REQUIRED

## A. Phạm vi

Kiểm tra [W09-3](../swarm02/09.md) trên Windows, HEAD 5db665c, HTML làm việc SHA-256 0438745c8ad6d7f4461539a6ec9471aa9afd95cfeaa8d2e4f6c7176507791eeb. Edge headless 159.0.4402.78, Node 24.19.0, Playwright 1.62.1.

## B. Thực hiện

[Bộ thử](../../PROTOTYPE/replay-pcm.test.cjs) chạy listen(), run(), stop(), schedule() của HTML và toggle() khi tạm dừng. Mỗi ca dùng một OfflineAudioContext mono chung cho nguồn cũ và mới, tốc độ 1×, tông gốc. Lượt chuẩn trên đồ thị riêng chỉ phát một lần tại cùng mốc kết xuất. Dừng ở 550 ms trong nốt đầu hoặc 4500 ms trong khoảng nghỉ 4400–4600 ms. Kiểm tra có âm ban đầu và mức 40 ms ngay trước khi dừng.

## C. Đối chứng

Chủ động làm mất danh sách nguồn trước khi gọi phát lại trong ca lỗi. Nguồn cũ vẫn nối tới đầu ra. Cả bốn cấu hình phát hiện chồng âm. Khi dừng trong khoảng nghỉ, 25 ms đầu vẫn im nhưng nốt cũ kế tiếp phát ra. Chỉ đo khoảng chờ sẽ bỏ sót lỗi này. Không tái hiện lỗi trên đường phát lại bình thường.

## D. Xác minh

~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
node --check PROTOTYPE/replay-pcm.test.cjs
node --test --test-reporter=tap PROTOTYPE/replay-pcm.test.cjs
~~~

PASS, mã thoát 0, 1 bài thử gồm 16 lượt kết xuất. Đo biên độ PCM tuyến tính. So từng mẫu từ mốc phát mới tới hết bản kết xuất với lượt chuẩn, riêng tạm dừng so với 0. Kiểm tra riêng khoảng chờ từ lúc ngắt tới mốc mới. Ngưỡng thử cho đỉnh và RMS là 0,000001. Đối chứng phải vượt 0,05 đỉnh và 0,01 RMS.

| Hz | Mốc yêu cầu (ms) | Mẫu ngắt → phát mới | RMS sai số phát lại | Đỉnh sau tạm dừng | RMS sai số đối chứng |
|---|---:|---|---:|---:|---:|
| 44100 | 550 | 25472 → 26575 | 0 | 0 | 0,045048 |
| 44100 | 4500 | 199552 → 200655 | 0 | 0 | 0,023337 |
| 48000 | 550 | 27648 → 28848 | 0 | 0 | 0,045049 |
| 48000 | 4500 | 217216 → 218416 | 0 | 0 | 0,023338 |

Đỉnh sai số phát lại và đỉnh khoảng chờ bình thường đều bằng 0. Đỉnh sai số đối chứng xấp xỉ 0,07. Mốc ngắt thực theo khối kết xuất, kiểm tra lệch tối đa 128 mẫu so với mốc yêu cầu cộng 25 ms chờ ban đầu.

## E. Bằng chứng

[Log TAP và SHA-256](../../test-results/swarm03/05/20261229-123954-684/replay.tap) · [HTML](../../test-results/swarm03/05/20261229-123954-684/index.html) · [Mã thử](../../test-results/swarm03/05/20261229-123954-684/replay-pcm.test.cjs). Hai bản sao khớp mã đầu vào. Chạy lại lệnh trên với hai tệp cạnh nhau trong thư mục bằng chứng để cố định phiên bản.

## F. Cải tiến

So toàn bộ phần đuôi thay vì đếm nguồn. Kiểm tra mã HTML trước và sau chạy để phát hiện thay đổi song song.

## G. Giới hạn

Trang chạy ngoại tuyến, không dùng mic. Bộ thử thay state và resume để giữ lịch phát khi tạm ngưng kết xuất, hủy khung vẽ và gọi trực tiếp hàm của trang. Chưa kiểm tra thao tác UI, gián đoạn thật, thời gian đến loa hoặc iPhone. Không nghiệm thu KT04.

## H. Tiếp theo

Không thiếu quyết định cho phép đo độc lập. 06 và 08 chạy lại trên HTML tích hợp, 09 rà W09-3. Kiểm tra iPhone riêng còn BLOCKED theo D02/D03, cần PO và 08 xác nhận thiết bị và 04 cung cấp bản cài.
