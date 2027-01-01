# BA03 · P1 · Chat 01 · REVIEW_REQUIRED

## A. Phạm vi
[PRD v0.2](../PRD.md), [GOAL](../GOAL.md), [W09](../swarm02/09.md) và Web Audio trong bản mẫu. D01 giữ mic ở 03.

## B. Đã thực hiện
[Ma trận B1–B5](01.md), hai phép thử Edge độc lập và bằng chứng riêng. Không sửa HTML dùng chung hoặc PRD.

## C. Phát hiện
B2 cần PO quyết định. Sau khi trình duyệt từ chối tiếp tục, Thử lại phát từ đầu dù thông báo chưa nêu điều này. Không coi đây là lỗi quyền mic.

## D. Kiểm tra
Windows, Edge headless 159.0.4402.78, Node 24.19.0, Playwright 1.62.1, ngoại tuyến 390×844. Từ gốc repo chạy các lệnh dưới với bản sao đã lưu. Hai lần thoát 0, không gọi mic. Chỉ kiểm trạng thái web, không build iOS, không đo tiếng loa hay giọng người.

~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
$d='test-results/swarm03/01/run01'
Get-FileHash "$d/index.html"
node "$d/probe.cjs"
node "$d/visibility2.cjs"
~~~

## E. Bằng chứng
git status -sb và git rev-parse HEAD ghi docs/U01-practice tại 5db665c. HTML thay đổi trong khi rà, chỉ kiểm [bản sao](../../test-results/swarm03/01/run01/index.html) 0438745C8AD6. [SHA-256 đầu vào](../../test-results/swarm03/01/run01/inputs.log) khớp [sau probe](../../test-results/swarm03/01/run01/after.log). [B1–B4](../../test-results/swarm03/01/run01/probe.log) và [ẩn/hiện giả lập](../../test-results/swarm03/01/run01/visibility2.log) ghi vị trí, nguồn và trạng thái. [Lần thử đầu](../../test-results/swarm03/01/run01/visibility.log) lỗi cú pháp script trước khi chạy trình duyệt, đã sửa trong visibility2.cjs.

## F. Cải tiến
Tách lỗi phát đầu tiên khỏi lỗi tiếp tục giữa câu. Lưu nguồn theo lần chạy và phân biệt trạng thái nguồn với tín hiệu PCM.

## G. BLOCKED
Chưa xác minh B5, đồng bộ vật lý, chồng âm thật, KT01–04, BM01–03 và PL01. Thiếu bản cài, thiết bị và đường âm thanh được xác nhận. Không gán điểm cho mô phỏng.

## H. Tiếp theo
PO chốt B2 và ngưỡng. 04/06 kiểm tra yêu cầu cũ trả lỗi, 05/06 đối chiếu PCM và độ trễ, 08 xác nhận thiết bị. 00 tích hợp sau khi đối chiếu cùng mã HTML.
