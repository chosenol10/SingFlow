# UX06 · 02 UX · REVIEW_REQUIRED

Đối chiếu [F03](../swarm05/09.md). Đã thử ba biên và reset trên Edge. Có sai biệt ở phép trừ thập phân và lỗi focus sau reset. [Log đầu](../../test-results/swarm06/02/audit.log).

## A. Phạm vi
Theo [SWARM 06](README.md), kiểm tra kết quả hai lượt và làm lại. HEAD 5db665c. Giữa hai lần chạy, phrase.html, evaluate.cjs và take-contract.cjs đổi mã băm. Dùng [lần kiểm lại](../../test-results/swarm06/02/recheck.log) làm căn cứ, 6 SHA-256 ổn định trong lần đó. compare.js d7dffb09d61b, phrase.html d161a307cf8c.

## B. Công việc
[audit.cjs](../../test-results/swarm06/02/audit.cjs) cấp ô tổng hợp vào endAttempt, chọn Mây và Hạ giọng. [virtual.cjs](../../test-results/swarm06/02/virtual.cjs) dùng hai lượt WAV 300 Hz 48 kHz qua mic ảo. Không sửa mã chung.

## C. Phát hiện
| Ca | Thực tế | Kết luận |
|---|---|---|
| 80 → 60,04 | Dưới 20, chưa đạt | PASS tiêu đề F03. Hai thẻ vẫn ghi 80,0 và 60,0 |
| 80 → 60 | Giảm 20,0, cải thiện | PASS |
| 80 → 59,96 | Giảm 20,0, cải thiện | PASS làm tròn |
| 80,1 → 60,1 | JS trả 19,999999999999993, báo dưới 20 | FAIL nếu so theo giá trị thập phân. Sai số biểu diễn ngay tại biên |
| Lượt 2 trống | Hai sai lệch là gạch ngang, độ phủ 100% và 0%, nêu thiếu lượt 2 | PASS |
| Enter làm lại từ chọn chữ hoặc kết quả | 6/6 xóa cặp, lựa chọn, chỉ số, tiêu đề, nhận xét và tiến độ, hiện Bắt đầu hát | PASS dữ liệu. FAIL focus 6/6 về BODY, Tab sang Thử một nốt |

## D. Cách chạy
Windows, Edge 159.0.4402.78 ngoại tuyến, Node 24.19.0, Playwright 1.62.1. Phép thử ô ở 320×568 chặn getUserMedia, 0 lần gọi. Mic ảo ở 390×844, cả hai lượt 237,0 cents, phủ 93% và 95%. Click reset xóa kết quả, focus về BODY.

~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
node test-results/swarm06/02/audit.cjs
node test-results/swarm06/02/virtual.cjs
~~~

## E. Bằng chứng
[19,96](../../test-results/swarm06/02/edge-SdGgJ9/below.png) · [20](../../test-results/swarm06/02/edge-SdGgJ9/exact.png) · [20,04](../../test-results/swarm06/02/edge-SdGgJ9/above.png) · [Biên thập phân](../../test-results/swarm06/02/edge-SdGgJ9/decimal.png) · [Mic ảo](../../test-results/swarm06/02/virtual.log) · [Sau reset](../../test-results/swarm06/02/edge-EVmvJJ/reset.png).

## F. Cải tiến
Đề nghị 04 đưa focus về Bắt đầu hát sau reset chủ động, hiển thị thêm độ chính xác sát biên. 05 và 06 bổ sung đối chứng thập phân cho cả tiêu đề và kết luận, thống nhất quy tắc so sánh trước khi sửa.

## G. Giới hạn
Chưa xác minh biên bằng giọng thật, VoiceOver, iPhone hay đường âm vật lý. Không dùng số đo này nghiệm thu D01. Lần chạy mic ảo không tự kiểm hash.

## H. Tiếp theo
Không bị chặn kiểm thử web. 01 và PO xác nhận quy ước độ chính xác, 04 và 05 sửa, 06 kiểm lại. Giữ ngưỡng thử nghiệm hiện tại trong lúc chờ.
