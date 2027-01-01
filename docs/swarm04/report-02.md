# UX04 · 02 UX · P0 · REVIEW_REQUIRED · 29/12/2026

## A. Phạm vi
Trang mic một nốt, Web Audio và pitch.cjs. HEAD 5db665c. [SHA-256](../../test-results/swarm04/02/hashes.log) của bốn đầu vào khớp trước và sau kiểm tra. HTML bắt đầu 6E09D05DC74C.

## B. Thực hiện
[Ma trận và ảnh](02.md), [CSS đề xuất](mic-proposal.css) nạp trong trang thử bằng Playwright, [kiểm thử](../../test-results/swarm04/02/ux.cjs). Giữ nguyên trang và DSP.

## C. Vấn đề
Ưu tiên cao cho Dừng mic khuất khi cuộn do nút nằm sau biểu đồ. Ô chọn thiếu chỗ do hàng không xuống dòng, dù trang không tràn ngang.

## D. Kiểm chứng
Windows, Node 24.19.0, Playwright 1.62.1, Edge 159.0.4402.78. Không cần build. PowerShell từ gốc, đổi tên thư mục và log cho lần chạy mới.

~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
$d='test-results/swarm04/02'
node "$d/ux.cjs" original2 | Tee-Object "$d/original2.log"
node "$d/ux.cjs" css2 docs/swarm04/mic-proposal.css | Tee-Object "$d/css2.log"
$root=$PWD.Path
Push-Location $d
$env:TEMP=$PWD.Path
$env:TMP=$PWD.Path
node "$root/PROTOTYPE/mic.test.cjs" | Tee-Object mic.log
Pop-Location
~~~

PASS bàn phím, im lặng, từ chối, dừng track trên 8 cấu hình mỗi bản. Không tràn ngang. Thấy nút Dừng ở đầu trang 3/8 gốc và 8/8 CSS. Bộ mic ảo 220 Hz đạt ba hướng, dừng, pagehide, từ chối và ngoại tuyến.

## E. Bằng chứng
[Gốc](../../test-results/swarm04/02/original2.log) · [CSS](../../test-results/swarm04/02/css2.log) · [Mic ảo](../../test-results/swarm04/02/mic.log). Dùng original2 và css2 cho kết luận vì đã thêm ca cuộn cuối và ảnh thông báo.

## F. Cải tiến
Script lưu ảnh viewport và JSON nhận diện nút, vị trí, focus, độ tràn, thông báo. Thư mục mới cho mỗi lượt.

## G. Giới hạn
Mic ảo và lỗi quyền tổng hợp, không mở mic vật lý hay ghi giọng người. Chưa kiểm tra iPhone, trình đọc màn hình hoặc cỡ chữ hệ điều hành. CSS có thể che một phần nhãn gần mép khi cuộn. Chưa tích hợp.

## H. Tiếp theo
Không có đầu vào thiếu cho UX04. 00 và 04 xem xét vùng đặt nút, 06 kiểm lại cuộn và focus trước khi nhận CSS. Kiểm chứng giọng thật cần PO cho phép và thiết bị do 08 xác nhận.
