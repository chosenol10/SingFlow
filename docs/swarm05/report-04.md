# WEB05-R · P0 · 04 · REVIEW_REQUIRED

## A. Mục tiêu

Kiểm tra vòng đời mic và dữ liệu hai lượt khi hủy giữa câu trên trang phrase.html. Nhánh docs/U01-practice, HEAD 5db665c. Log ghi SHA-256 của sáu tệp đầu vào trong workspace, đối chiếu trước và sau trùng nhau.

## B. Công việc

Thêm [test Playwright](../../PROTOTYPE/phrase-retry.test.cjs), báo cáo này và bằng chứng mục E. Không sửa ứng dụng.

## C. Phát hiện

Không phát hiện lỗi chặn trong kịch bản đã chạy. Sau khi hủy, trang giữ đúng mã lượt đầu, chữ “bay” và hướng nâng giọng, chưa hiện kết quả.

## D. Kiểm chứng

Windows, Edge headless 159.0.4402.78 ngoại tuyến, Node 24.19.0, Playwright 1.62.1. Mic ảo dùng sóng sin 300 Hz, 48 kHz. Chạy tại gốc repo, mã thoát 0.

~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
node --check PROTOTYPE/phrase-retry.test.cjs
node PROTOTYPE/phrase-retry.test.cjs
~~~

| Ca | Thao tác và kỳ vọng | Thực tế |
|---|---|---|
| R1 | Nghe hết mẫu, chưa mở mic | PASS · 0 track |
| R2 | Hát hết lượt 1, khóa lượt 2 đến khi chọn đủ chữ và hướng | PASS · 1 track ended |
| R3 | Chọn bay, nâng giọng, dừng sau 1.500 ms trong câu thứ hai, giữ lựa chọn | PASS · 2 track ended |
| R4 | Thử lại trọn lượt 2, chỉ một track mới live, hiện hai số đo cho bay | PASS · 3 track ended, cả hai lượt 63,1 cents, độ phủ 98% và 100% |
| R5 | Làm lại từ lượt 1, xóa lựa chọn và số đo, ẩn kết quả, mở nút bắt đầu | PASS · 3 track vẫn ended |

## E. Bằng chứng

[Log chạy](../../test-results/swarm05/04/20261229-130216-859.log) · [Ảnh sau thử lại](../../test-results/swarm05/04/edge-R6GV7S/retry.png)

## F. Cải tiến

Test giữ tham chiếu các track do trình duyệt trả về để kiểm tra cả track cũ sau khi trang bỏ phiên. Mỗi lần chạy có thư mục ảnh riêng.

## G. Giới hạn

Không dùng mic thật, không đo giọng người hoặc xác minh iPhone. Tín hiệu giống nhau giữa các lượt nên chưa phân biệt được việc trộn dữ liệu bằng số đo. Chỉ chạy ca được giao.

## H. Tiếp theo

Không thiếu đầu vào cho WEB05-R. Đề nghị 06 rà thêm với tín hiệu khác nhau giữa lượt bị hủy và lượt thử lại.
