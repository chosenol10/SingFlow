# OPS07 · 08 Release · REVIEW_REQUIRED

## A. Phạm vi
Windows, Edge headless 159.0.4402.78, Node 24.19.0, HEAD 5db665c và tệp cục bộ. SHA-256 của capture-worklet.js bắt đầu 2dc643a4843d.

## B. Tái hiện
Tại gốc repo chạy PowerShell với Playwright sẵn có.

~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
node test-results/swarm07/08/modules.cjs
~~~

## C. Phát hiện
Server hiện đã khai báo capture-worklet.js. Gọi đúng đường dẫn trả 200 text/javascript. Tên ngoài danh sách và lab/pitch.cjs?v=1 trả 404. Không thêm chuỗi truy vấn khi tải module.

## D. Kiểm tra
PASS exit 0. Edge mở index, mic, phrase. Các script ngoài khai báo trong HTML khớp byte nguồn. Trang phrase tải module qua audioWorklet.addModule rồi tạo phrase-capture. OfflineAudioContext 48 kHz, startFrame 4800, dao động 220 Hz. Nhận done và đủ 600 cửa sổ từ 5 đến 5995 ms cách nhau 10 ms. Cửa sổ thứ 100 đo 220,0001 Hz. Server đã đóng.

## E. Bằng chứng
[Test độc lập](../../test-results/swarm07/08/modules.cjs) · [log và SHA-256](../../test-results/swarm07/08/173455126.log). [Thử nghiệm blob ban đầu](../../test-results/swarm07/08/173334344.log) lỗi AbortError chưa rõ nguyên nhân. Đối chứng qua chặn yêu cầu cũng không kết luận được. Bài cuối dùng tệp thật qua HTTP.

## F. Vận hành
Chạy node tools/serve-mic.cjs rồi mở /phrase.html trên cùng cổng 127.0.0.1 được in ra. Khởi động lại sau đổi mã vì server nạp tệp khi mở. Dừng bằng Ctrl+C.

## G. Giới hạn
Chặn getUserMedia. Không thử nút hát, nghẽn UI thời gian thực, mic vật lý hoặc iPhone. Chưa đủ bằng chứng đóng F02 hay KT04.

## H. Tiếp theo
04 và 06 đối chiếu luồng thu thời gian thực khi chặn UI. Không sửa mã chung.
