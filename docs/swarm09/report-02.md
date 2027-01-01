# UX09 · 02 UX · REVIEW_REQUIRED

## A. Phạm vi
Windows, Edge 159.0.4402.78 ngoại tuyến, Node 24.19.0, Playwright 1.62.1. HEAD 5db665c. Ba SHA-256 đầu và cuối bài thử chính khớp trong [log](../../test-results/swarm09/02/run.log).

## B. Thực hiện
Đọc phrase.html và compare.js, thử phát mẫu tổng hợp, vòng lặp, bàn phím và gián đoạn. Chặn getUserMedia trước khi mở trang. Không sửa mã chung.

## C. Phát hiện
- P1 · Từ nút nghe nhấn Enter, Tab, Space để bật lặp, Tab, Enter để dừng tạm, Enter để tiếp tục. Focus về BODY, Tab sang liên kết. Người dùng không thể nhấn Enter lần nữa để dừng ngay. Nút bị disabled trong thao tác bất đồng bộ. [Log phím](../../test-results/swarm09/02/keys.log).
- P2 · Checkbox phản ánh đúng trạng thái nhưng thông báo nghe giống nhau khi bật và tắt. Sau bỏ chọn, mẫu tiếp tục đến cuối câu. Người muốn dừng ngay cần dùng Dừng mẫu. Vùng cue vẫn hiện “Sẵn sàng” khi nghe.
- P2 · 320×568, nhân đôi cỡ chữ CSS rồi căn giữa lời, cả ba điều khiển ở trên màn hình, đáy nút tạm dừng tại −39 px. Cần cuộn lên để dừng. [Ảnh chữ lớn](../../test-results/swarm09/02/keys-qm7W9J/large.png).

## D. Kiểm chứng
| Ca | Quan sát |
|---|---|
| Bật trước phát, tạm dừng khi ngân | PASS tại 320×568. “bay” giữ mốc 1522 ms trong 350 ms |
| Tiếp tục qua biên | PASS từ “đồi” ở 5421 ms sang “Mây” ở 42 ms vòng kế |
| Đổi sang 390×844, bỏ lặp | PASS vẫn phát ở 191 ms, tự hết câu, không tô chữ và trả tiến độ về 0 |
| Bật lặp giữa lượt, Dừng mẫu | PASS trả tiến độ 0, bỏ tô, mở lại nút hát và giữ lựa chọn lặp |
| Mở lại rồi suspend | PASS giải thích gián đoạn và mời nghe lại từ đầu. Không gọi mic hoặc phát sinh lỗi trang trong bài chính |

## E. Bằng chứng
[Cuối vòng](../../test-results/swarm09/02/edge-0Y69sq/last.png) · [Vòng mới](../../test-results/swarm09/02/edge-0Y69sq/next.png) · [Bỏ chọn](../../test-results/swarm09/02/edge-0Y69sq/unchecked390.png) · [Hết câu](../../test-results/swarm09/02/edge-0Y69sq/finished.png) · [Ngắt](../../test-results/swarm09/02/edge-0Y69sq/interrupted.png).

## F. Chạy lại
~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
node test-results/swarm09/02/loop.cjs
node test-results/swarm09/02/keys.cjs
~~~

## G. Giới hạn
Kiểm tra DOM và đồng hồ trình duyệt qua một biên vòng. Chưa đo khe âm, chồng âm, lặp dài, VoiceOver hoặc iPhone.

## H. Đề xuất
04 giữ focus khi tiếp tục bằng bàn phím nếu người dùng chưa chủ động chuyển đi. Khi bỏ chọn đang phát, báo “Sẽ dừng khi hết câu. Chọn Dừng mẫu để dừng ngay.” Giữ nút dừng trong tầm nhìn khi chữ lớn. 06 thử chuỗi Enter liên tiếp và xác nhận không tự chuyển focus.
