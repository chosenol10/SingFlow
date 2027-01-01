# SWARM 09 · Rà độc lập nghe lặp · REVIEW_REQUIRED

## A–B. Phạm vi

Windows, Edge headless 159.0.4402.78, Node 24.19.0, ngoại tuyến 390×844. HEAD 5db665c có bản thảo. Bản kiểm lại có SHA-256 phrase.html 73f5a04a, phrase.js 1d22e768, compare.js da439e7c. Cả hai lần cuối đều giữ nguyên ba mã trong khi chạy. Chỉ ghi báo cáo và bằng chứng 09. Chặn getUserMedia trước khi mở trang.

## C. Phát hiện

Không thấy lỗi chặn trong các ca đã chạy trên da439e7c. **S09-09-1 · P1 tiềm ẩn khi bật lặp muộn, không tái hiện trên bản kiểm lại.** Trong [lần thăm dò](../../test-results/swarm09/09/late.log), bật khi đồng hồ tới 6,480 giây tạo lịch ở 6,030 giây, có nguy cơ hụt đầu câu. Mã nguồn đổi giữa lần thử nên loại kết quả này khỏi kết luận phiên bản. [Kiểm lại](../../test-results/swarm09/09/repeat.log) ở 6,480 giây lập lịch tại 6,495 giây, trước giờ phát 15 ms. Sau khoảng 100 ms giao diện ở 75,67 ms. 04 và 06 giữ ca này để phát hiện hồi quy.

## D. Kiểm chứng

| Thao tác và kỳ vọng | Kết quả trên da439e7c |
|---|---|
| Bật lặp trước khi nghe, tạm dừng qua biên chữ 1100 ms dưới tải | Đúng “bay” ở 1151,33 ms, khớp đồng hồ. S08-09-1 không tái hiện |
| Tiếp tục và đợi qua vòng đầu | Đang phát vòng hai, “Mây” ở 631,33 ms |
| Tắt lặp ở vòng hai, đợi 6,3 giây | Trở về trạng thái nghỉ, tiến độ 0, không tô chữ |
| Nghe lại thủ công rồi dừng | “Mây” ở 122 ms, dừng về 0. Không có yêu cầu mic trong luồng |
| Không bật lặp ban đầu, chặn UI từ sau 5700 ms tới 6450 ms rồi bật trước khi timer chạy lại | Lịch mới ở tương lai, không lấy mốc đã trôi qua |

## E. Tái hiện

Từ gốc repo, dùng tên ảnh mới. Các script ghi quan sát, cần đối chiếu log thay vì dựa vào mã thoát.

~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
node test-results/swarm09/09/check.cjs recheck
node test-results/swarm09/09/late.cjs
~~~

[Log vòng lặp](../../test-results/swarm09/09/run2.log) · [Ảnh vòng hai](../../test-results/swarm09/09/run2.png) · [Script chính](../../test-results/swarm09/09/check.cjs) · [Bật muộn](../../test-results/swarm09/09/late.cjs).

## F–H. Giới hạn và tiếp theo

Quan sát lịch gọi oscillator và giao diện không chứng minh PCM liền mạch. Lịch vòng ba có thể đã được tạo trước khi tắt. 05 kiểm PCM ngay sau cuối vòng hai để loại trừ rò âm, 06 kiểm thêm 20 vòng. Chưa đo loa, độ trễ vật lý, iPhone hoặc nghiệm thu thay PO.
