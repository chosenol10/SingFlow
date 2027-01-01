# SEC09 · 07 Security · PASS 2/2 ca web · REVIEW_REQUIRED

## A. Phạm vi
HEAD 5db665c. Windows, Edge headless, Playwright. [Trang luyện](../../PROTOTYPE/phrase.html) dùng [syncLoop](../../PROTOTYPE/compare.js) lập lịch phát nốt trong AudioContext. Phiên bản công cụ và SHA-256 đầu vào ghi trong log.

## B. Kiểm tra
Mở bằng file ngoại tuyến và HTTP trên 127.0.0.1. Bật lặp, nghe, tạm dừng, tiếp tục, quan sát hai lần chuyển vòng bằng tiến độ, tắt lặp và chờ hết câu. Bật lại để thử riêng nút dừng, ẩn rồi hiện trang và pagehide.

## C. Kết quả
Cả hai chế độ đều tải 6 tài nguyên ban đầu, không yêu cầu thêm khi nghe. Mỗi ca có 0 lần gọi mic, 0 lần gọi API mạng được theo dõi, 0 lỗi trang. Khi chuyển vòng không có phiên thu và nút hát bị khóa. Ba đường dừng đều đóng AudioContext, không còn phiên thu hoặc phát tại lần kiểm tra sau 300 ms.

## D. Tái hiện
PowerShell từ gốc repo, lần cuối mã thoát 0.

~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
node test-results/swarm09/07/check.cjs
~~~

## E. Bằng chứng
[Lần đạt](../../test-results/swarm09/07/1798566352594.json) có mã băm đầu và cuối trùng nhau. [Lần trước](../../test-results/swarm09/07/1798566311509.json) đạt thao tác nhưng chưa xác nhận được phiên bản ổn định nên không dùng nghiệm thu.

## F. Đối chứng
[Bài thử riêng](../../test-results/swarm09/07/check.cjs) chặn API trước tải và dùng thiết bị giả. Đối chứng độc lập chặn 5/5 lệnh thử mic, fetch, beacon, WebSocket và XHR. Không sửa mã chung.

## G. Giới hạn
Giả lập visibilitychange và pagehide. Không đo âm thanh vật lý, lưu lượng cấp hệ điều hành, hành vi sau thời gian quan sát hoặc iPhone.

## H. Tiếp theo
Không có phát hiện chặn mới về quyền riêng tư trong luồng nghe lặp. 06 và 09 đối chiếu mã băm khi tích hợp. BM02–03 iOS còn chờ bản ký và máy thật.
