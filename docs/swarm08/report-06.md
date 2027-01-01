# QA08 · Nghe mẫu và biên lời

## A. Phạm vi
REVIEW_REQUIRED · 29/12/2026, HEAD 5db665c, Windows 10.0.19045, Edge headless 159.0.4402.78, Node 24.19.0 và Playwright 1.62.1. Hai trang ngoại tuyến, màn hình 390×844, câu đầu ở tốc độ gốc. Thiết bị giả, chặn getUserMedia trước khi mở trang.

## B. Ca thử
[Script](../../test-results/swarm08/06/check.cjs) bấm nghe mẫu, quan sát lệnh start/stop của oscillator và thay đổi DOM so với lịch nốt đầu. Sau khi phát hết, phát lại và dừng ở phrase, tạm dừng 300 ms rồi tiếp tục ở index. Kiểm riêng biên bằng đồng hồ giả cho callback mẫu của phrase và gọi draw tại mốc cố định cho index.

## C. Phát hiện QA08-01 · LOW · Mở
Mở index → Tập từ đầu → Nghe mẫu. Nếu lấy đầu nốt làm chuẩn, kỳ vọng chưa tô trước mốc 0. Trong cả ba lần chạy, “Mây” sáng sớm 25 ms theo đồng hồ Web Audio. index đặt anchor trước 25 ms tính từ lúc lập lịch nhưng position chặn giá trị âm về 0, nên lần vẽ đầu đã kích hoạt chữ. Mức này vẫn trong mục tiêu thử nghiệm dưới 50 ms. Đề nghị 02 và 04 xác nhận có chủ ý báo trước hay cần đồng nhất hai trang.

## D. Kết quả lần cuối
Mã thoát 0. Cả hai lịch có đủ 5 nốt, khớp tần số và thời gian đã đặt. Không gọi mic. Dừng mẫu trả tiến độ về 0, bỏ tô, đóng AudioContext và mở lại nút hát. Khi tạm dừng ở index, SVG đứng yên rồi tiếp tục tới “bay”.

| Chuyển chữ | Mốc ms | Δ phrase ms | Δ index ms |
|---|---:|---:|---:|
| Mây | 0 | 10 | −25 |
| bay | 1100 | 11,33 | 5,67 |
| qua | 2600 | 10 | 7 |
| nghỉ | 4400 | 20,67 | 7 |
| đồi | 4600 | 10 | 7 |
| hết | 6000 | 10 | 7 |

Δ là thời điểm quan sát DOM trừ mốc dự kiến. 14/14 mốc điều khiển mỗi trang khớp, gồm −1, 0 và cặp ngay trước/tại 1100, 2000, 2600, 4400, 4600, 6000 ms. “bay” giữ qua đổi nốt 2000 ms. Khoảng [4400,4600) không tô chữ.

## E. Bằng chứng
[Log cuối và SHA-256](../../test-results/swarm08/06/edge-BFkp44/run.json) · [ảnh phrase](../../test-results/swarm08/06/edge-BFkp44/phrase.png) · [ảnh index](../../test-results/swarm08/06/edge-BFkp44/index.png). [Lần đầu](../../test-results/swarm08/06/edge-ozXh5L/run.json) chưa có kiểm biên giả cho phrase. [Lần hai](../../test-results/swarm08/06/edge-SI4mm6/run.json) trả 1 do phrase.html thay đổi trong lúc chạy. Đã chạy lại với bốn hash ổn định.

## F. Tái hiện từ gốc
~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
node test-results/swarm08/06/check.cjs
~~~

## G. Giới hạn
Kiểm lịch Web Audio và DOM. Chưa đo PCM ra loa, thời điểm điểm ảnh xuất hiện, độ trễ vật lý hoặc iPhone. Các giá trị Δ dùng để quan sát, chưa áp ngưỡng tự động.

## H. Tiếp theo
Sau khi 02 và 04 xác nhận quy tắc trước nốt đầu, bổ sung ca hồi quy theo quyết định đó. 05 và 06 đo lại bằng dấu hình và âm đồng thời khi có bản cài và máy.
