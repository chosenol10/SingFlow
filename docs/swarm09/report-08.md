# OPS09 · 08 Release · REVIEW_REQUIRED

## A. Phạm vi
Windows, Edge 159.0.4402.78 headless 320×568, Node 24.19.0, Playwright 1.62.1. HEAD 5db665c và tệp cục bộ. Kiểm tra từ index qua phrase trên 127.0.0.1.

## B. Tái hiện
Chạy tại gốc repo bằng PowerShell.

~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
$env:OUT=(New-Item -ItemType Directory "test-results/swarm09/08/run-$(Get-Date -Format HHmmssfff)").FullName
node test-results/swarm09/08/loop.cjs 2>&1 | Tee-Object "$env:OUT/check.log"
~~~

## C. Phát hiện
Mã thay đổi giữa hai lần chạy. Nghi vấn ban đầu về việc cộng cố định 6 giây khi bật muộn không còn trên compare.js da439e7c2408. Bản này dùng next.at làm mốc mới. Hash HTTP khớp tệp sau kiểm tra.

## D. Kết quả
PASS exit 0. Bảy tài nguyên trả 200 và khớp nguồn. Bật lặp, hai mốc phát đầu cách nhau 6 giây, chữ trở về Mây. Tạm dừng tại 90 ms vòng hai, tiến độ đứng yên 300 ms và nút hát bị khóa. Tắt lặp lúc tạm dừng rồi tiếp tục, hết câu và nút hát mở lại. Dừng thủ công khi bật lặp giải phóng sampleAudio. Không gọi mic, không lỗi trang, server đã đóng.

## E. Bằng chứng
[Bài thử](../../test-results/swarm09/08/loop.cjs) · [log bản cuối](../../test-results/swarm09/08/run-004523629/check.log) · [ảnh](../../test-results/swarm09/08/run-004523629/loop.png) · [lượt trước trên mã khác](../../test-results/swarm09/08/run-004425774/check.log).

## F. Ca biên
Chặn luồng giao diện rồi kích hoạt checkbox bằng JS tại 6,1813 s, sau biên 6,03 s. Nốt mới được hẹn lúc 6,1963 s. Tại một mẫu sau phục hồi, tiến độ 334,3 ms và đồng hồ Web Audio tính từ mốc mới 345 ms. Chênh 10,7 ms. Khoảng 166,3 ms từ biên cũ đến lịch mới do chủ động bật muộn.

## G. Giới hạn
Ca biên là phép quan sát, chưa đặt ngưỡng nghiệm thu. Không đo âm vật lý, chồng âm PCM, iPhone hoặc 20 vòng. Không sửa mã chung.

## H. Tiếp theo
06 kiểm tra nhiều vòng và PCM tại điểm nối trước khi kết luận về độ liền tiếng.
