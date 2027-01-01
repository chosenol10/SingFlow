# QA07 · UI khựng và kết quả hai lượt

## A. Phạm vi
REVIEW_REQUIRED · 29/12/2026, HEAD 5db665c, Windows 10.0.19045, Edge 159.0.4402.78, Playwright 1.62.1, Node 24.19.0. SHA-256 phrase.js bắt đầu 8dda68e97811. Sáu tệp đầu vào không đổi khi chạy.

## B. Cách thử
[Script](../../test-results/swarm07/06/stall.cjs) thao tác hai lượt trên phrase.html ngoại tuyến. Thay getUserMedia bằng stream Web Audio tổng hợp 48 kHz, bật thiết bị giả. Chọn “Mây” và hạ giọng. Đếm giao các chỉ số ô 10 ms có sai lệch hữu hạn trong 110 ô đầu. Chặn luồng chính 350 ms cuối chữ lượt một và đầu chữ lượt hai.

## C. Phát hiện P1
Tín hiệu liên tục nhưng UI khựng làm mất ô ở hai đoạn khác nhau. phrase.js dùng setInterval 9 ms để đọc cửa sổ hiện tại trên luồng chính. Khi luồng bận, không có cơ chế điền lại các ô đã qua. Lượt một, đồng hồ audio từ 829,3 tới 1178,7 ms nhưng DOM vẫn tô “Mây” qua biên 1100 ms. Lần quan sát tiếp theo ở 1250,7 ms đã tô “bay”. Lượt hai vẫn hiện đếm “1” ở 320 ms, đã hiện “Mây” ở 381,3 ms. Đây là các mốc lấy mẫu, chưa đo lúc pixel đầu tiên thay đổi.

## D. Kết quả
| Cặp | Cents đầu vào | Ô lượt 1 / lượt 2 / chung | Kết quả trang |
|---|---|---|---|
| [Đối chứng](../../test-results/swarm07/06/edge-pFRc67/baseline.png) | +90 → +90 | 82 / 104 / 82 | Không đổi |
| [Chặn UI](../../test-results/swarm07/06/edge-pFRc67/shift.png) | +90 → +90 | 78 / 76 / 47 | Phủ riêng 70% và 69%, chung hiển thị 42%, ẩn cả hai sai lệch |
| [Cải thiện](../../test-results/swarm07/06/edge-pFRc67/gain.png) | +90 → +35 | 103 / 103 / 102 | Giảm 55,0 cents, đúng hướng |

## E. Bằng chứng
[Log và mã phiên bản](../../test-results/swarm07/06/edge-pFRc67/run.json). Mã thoát 0, cả 6 track chuyển từ live sang ended. Quy tắc [phủ chung](../swarm06/README.md) ngăn kết luận khi dữ liệu không đủ. Việc mất ô còn tồn tại.

## F. Tái hiện từ gốc
~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
node test-results/swarm07/06/stall.cjs
~~~

## G. Giới hạn
Mỗi cấu hình một cặp. Độ phủ thay đổi cả khi không chủ động chặn. Chưa xác định tần suất thực tế hoặc độ trễ vật lý. KT04 trên iPhone vẫn BLOCKED.

## H. Tiếp theo
04 và 05 thử tách lấy mẫu khỏi luồng UI, ghi riêng ô mất do xử lý và ô im lặng. 06 chạy lại cùng lịch chặn để so sánh số ô chung và kiểm tra không báo tiến bộ giả.
