# BA05 · P0 · Chat 01 · REVIEW_REQUIRED

## A. Phạm vi
[Nhiệm vụ](README.md) · Hát cả câu trên web, chọn một chữ và hướng, so hai lượt theo [PRD](../PRD.md).

## B. Bàn giao
[Hướng dẫn tại nhà](01.md), báo cáo và bằng chứng riêng. Không sửa trang chung.

## C. Điểm dễ hiểu nhầm
Phân biệt phản hồi tức thời, độ phủ và cải thiện. Có giọng 100% vẫn có thể lệch nốt. Các ngưỡng hiện thực thi trong bản thử chưa phải xác nhận hiệu quả của PO.

## D. Kiểm tra
Windows · Edge headless 159.0.4402.78 · Node 24.19.0 · Playwright 1.62.1 · 390×844 ngoại tuyến. Từ gốc repo, chạy trên bản sao với cờ thiết bị giả trong ba.cjs.

~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
Set-Location test-results/swarm05/01/run01
$env:TEMP=(Get-Location).Path
$env:TMP=$env:TEMP
node ba.cjs
node edgecases.cjs
~~~

- BA05-1 PASS · Edge, sin 300 Hz 48 kHz. Bật rồi dừng mẫu, đếm 2–1, đối chiếu chữ, hai nốt của bay và khoảng nghỉ. Chọn Mây và Hạ giọng. Hai lượt cùng tín hiệu cho kết quả Không đổi như dự kiến, 237,0 ¢ và 100% mỗi lượt. Track kết thúc sau mỗi lượt, dừng tay, pagehide và ẩn trang giả lập. Từ chối giả lập hiện Mic chưa được phép. Không ghi nhận lỗi trang hoặc HTTP(S) trong luồng thử.
- BA05-2 PASS · Node, 100 ô tổng hợp, sai lệch +90 xuống +70. Lượt hai phủ 59% thiếu dữ liệu, 60% chọn hạ đạt cải thiện, 100% chọn nâng báo sai hướng. Chỉ thử bộ so sánh, chưa tái hiện màn thiếu giọng trên Edge.

## E. Bằng chứng
HEAD 5db665c trên docs/U01-practice. [SHA-256 tám đầu vào](../../test-results/swarm05/01/run01/inputs.log) trùng tệp chung khi đối chiếu sau chạy. [Log Edge](../../test-results/swarm05/01/run01/run.log) · [Ảnh khi hát](../../test-results/swarm05/01/run01/evidence/edge-uvn2MY/phrase.png) · [Ảnh kết quả](../../test-results/swarm05/01/run01/evidence/edge-uvn2MY/pair.png) · [Log ca biên](../../test-results/swarm05/01/run01/edgecases.log).

## F. Cải tiến
[Bản kiểm tra riêng](../../test-results/swarm05/01/run01/ba.cjs) dựa trên phrase.test.cjs, chuyển nơi ghi ảnh, bổ sung thử nút mẫu và ghi nhãn. [Ca biên](../../test-results/swarm05/01/run01/edgecases.cjs) giữ cùng chữ và chỉ thay độ phủ hoặc hướng.

## G. BLOCKED
Chưa xác minh giọng thật, quyền hệ điều hành, thiết bị vật lý, khả năng tự dùng của người mới hoặc iPhone. Không nghiệm thu Q13, KT04, BM02–03 bằng tín hiệu giả.

## H. Tiếp theo
00 đối chiếu phiên bản khi tích hợp. PO quyết định ngưỡng và thời điểm thử người thật. 06 và 07 kiểm tra thiết bị và quyền khi được phép.
