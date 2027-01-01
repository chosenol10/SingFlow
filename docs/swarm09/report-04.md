# SWARM 09 · 04 · REVIEW_REQUIRED

## A. Phạm vi
Vòng đời nghe lặp trên phrase.html, compare.js và phrase.js. HEAD 5db665c. Ô lặp được bổ sung sau lần đọc đầu, đã kiểm tra bản có ô lặp.

## B. Thực hiện
Thêm [kiểm thử độc lập](../../test-results/swarm09/04/lifecycle.cjs) và log riêng. Edge 159.0.4402.78 ngoại tuyến, Windows, Node 24.19.0, Playwright 1.62.1. Tắt đầu ra, chặn getUserMedia.

## C. Phát hiện
Không thấy phiên phát còn chạy sau dừng. Cả 6 AudioContext đã đóng, không có yêu cầu mic. Nút bắt đầu hát khả dụng trở lại và tiến độ về 0 sau mỗi lần kết thúc.

## D. Tái hiện
~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
node test-results/swarm09/04/lifecycle.cjs
~~~

| Ca | Kết quả |
|---|---|
| L1 · Không lặp | PASS · hết câu sau lịch 5 nốt |
| L2 · Bật lặp, tạm dừng sau 5.500 ms, đợi 650 ms, tiếp tục | PASS · vị trí giữ nguyên, vòng 2 ở 60,7 ms với một context chạy |
| L3 · Bỏ lặp ở vòng 2 | PASS · hết câu, context đóng |
| L4 · Dừng khi đang tạm dừng | PASS · đóng, không tự mở trong 350 ms quan sát |
| L5 · Phát sự kiện pagehide và visibilitychange ẩn ở hai phiên riêng | PASS · cả hai đóng |
| L6 · Chặn UI 7.350 ms sau mốc 5.300 ms | Sau phục hồi thấy tiến độ 243,7 ms, không ghi nhận lệnh start đặt mốc quá khứ trên 100 ms. Rời trang đóng phiên |

## E. Bằng chứng
[Log cuối](../../test-results/swarm09/04/20261230-004549-215.log) mã 0, ba SHA-256 ổn định, compare.js bắt đầu bằng da439e7c2408. [Lượt trước](../../test-results/swarm09/04/20261230-004455-495.log) mã 1 do compare.js đổi giữa lượt.

## F. Kiểm tra hồi quy
Đếm context và nguồn tạo mới, theo dõi trạng thái đóng, tiến độ, khóa nút hát và yêu cầu mic.

## G. Giới hạn
L6 chỉ đo lịch và giao diện. Chưa xác minh khoảng im, âm chồng, thiết bị thật hoặc iPhone. Không sửa mã chung.

## H. Tiếp theo
05 và 06 đối chiếu PCM ở ranh giới vòng khi UI nghẽn trước khi kết luận âm thanh liền mạch.
