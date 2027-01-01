# SEC08 · 07 Security · PASS 4/4 ca web · REVIEW_REQUIRED

## A. Phạm vi
29/12/2026, HEAD 5db665c. Windows, Edge headless 159.0.4402.78, Node 24.19.0 và Playwright 1.62.1. Bảy tệp ứng dụng có SHA-256 không đổi khi chạy.

## B. Luồng đã thử
[index.html](../../PROTOTYPE/index.html) phát qua listen. [phrase.html](../../PROTOTYPE/phrase.html) dùng AudioContext trong [compare.js](../../PROTOTYPE/compare.js). [phrase.js](../../PROTOTYPE/phrase.js) gọi getUserMedia trong luồng hát. Với mỗi trang, mở tệp ngoại tuyến và mở qua máy chủ 127.0.0.1. Nghe, tạm dừng, tiếp tục đến hết câu, phát lại và dừng hoặc rời màn hình.

## C. Phát hiện
Không phát hiện gọi mic hoặc mạng khi nghe. Bản HTTP cục bộ cần tải tài nguyên ban đầu. Số liệu mỗi dòng giống nhau ở hai chế độ.

| Trang | Tài nguyên lúc mở | Yêu cầu sau tải | Gọi mic | Lệnh khởi động bộ tạo âm |
|---|---:|---:|---:|---:|
| index.html | 1 | 0 | 0 | 15 |
| phrase.html | 6 | 0 | 0 | 10 |

## D. Tái hiện
PowerShell từ gốc repo, mã thoát 0.

~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
node test-results/swarm08/07/check.cjs
~~~

## E. Bằng chứng
[Log 17:30 UTC](../../test-results/swarm08/07/1798565461713.json) và [bài thử độc lập](../../test-results/swarm08/07/check.cjs). Không sửa mã chung.

## F. Đối chứng
Chặn API trước khi tải, dùng thiết bị giả. Ngữ cảnh riêng ghi nhận và chặn 5/5 lệnh thử gồm getUserMedia, fetch, beacon, WebSocket và XHR. Chỉ cho phép GET tài nguyên đã liệt kê trong giai đoạn tải ban đầu.

## G. Giới hạn
Quan sát API trong trang và sự kiện request của Playwright. Không kiểm toán lưu lượng toàn máy, tác vụ trì hoãn ngoài phiên, âm thanh từ loa, luồng hát hoặc iOS. Không sử dụng mic vật lý.

## H. Tiếp theo
06 và 09 có thể chạy lại khi đổi mã phát hoặc tài nguyên. Không có chặn mới cho kiểm tra nghe mẫu web. BM02–03 iOS vẫn cần bản ký và thiết bị thật.
