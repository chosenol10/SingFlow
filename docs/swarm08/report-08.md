# OPS08 · 08 Release · REVIEW_REQUIRED

## A. Phạm vi
Windows, Edge headless 159.0.4402.78, 320×568, Node 24.19.0, Playwright 1.62.1. HEAD 5db665c và bản làm việc, compare.js 5a28bc7e51e3, phrase.js 1d22e768ed2d.

## B. Đối chứng
Tạo [bài thử riêng](../../test-results/swarm08/08/sample.cjs) từ sample-follow.test.cjs. Dùng server thực ở 127.0.0.1 cổng tạm, vào index rồi nhấp liên kết hát cả câu. Edge dùng thiết bị giả, chặn getUserMedia và yêu cầu ngoài origin.

## C. Phát hiện
Runner chỉ truyền --http cho nhóm 23. Nhóm 24 mở phrase.html qua file ở chế độ offline nên riêng kết quả nhóm này không kiểm chứng điều hướng từ index và phục vụ qua HTTP. Chưa thấy lỗi phát mẫu qua localhost trong các ca dưới.

## D. Kiểm chứng
PASS exit 0, cổng 56244. Bảy tài nguyên HTTP 200 khớp byte với tệp nguồn. Tạm dừng tại 151,33 ms, tiến độ giữ nguyên sau 300 ms, nút hát bị khóa. Tiếp tục qua Mây, bay, qua, khoảng nghỉ 4400–4600 ms và đồi. Hết câu bật lại nút hát. Phát lại rồi dừng thành công. Khi suspend và khi gửi pagehide, AudioContext chuyển closed, nút hát hoạt động lại. 0 lần gọi mic, không có yêu cầu ngoài origin. Server đóng sau thử.

## E. Bằng chứng
[Log và SHA-256](../../test-results/swarm08/08/run-003055739/check.log) · [Ảnh tạm dừng](../../test-results/swarm08/08/run-003055739/paused.png).

## F. Tái hiện
Chạy từ gốc repo bằng PowerShell.

~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
$env:OUT=(New-Item -ItemType Directory "test-results/swarm08/08/run-$(Get-Date -Format HHmmssfff)").FullName
node test-results/swarm08/08/sample.cjs 2>&1 | Tee-Object "$env:OUT/check.log"
~~~

## G. Giới hạn
Kiểm tra trạng thái Web Audio và DOM. Chưa đo âm ra loa, độ trễ vật lý, mic thật hay iPhone. Chỉ dùng index để điều hướng. Không chạy toàn bộ runner.

## H. Tiếp theo
Đề xuất 06 và 08 giữ ca file ngoại tuyến, bổ sung đường HTTP cho nhóm 24 khi tích hợp. Không sửa mã chung.
