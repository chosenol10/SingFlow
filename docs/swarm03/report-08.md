# OPS03 · W09-4 · 08 Release · REVIEW_REQUIRED · 29/12/2026

## A. Phạm vi
Windows, PowerShell 7.7.0, Node 24.19.0, Playwright 1.62.1, Edge 159.0.4402.78 headless. HEAD 5db665cea121322f712305c22a2fea2793080d69 cùng tệp đang làm. HTML 0438745C8AD6, runner 4C312752CBB5 (đầu SHA-256).

## B. Thay đổi
[Runner](../../tools/verify-prototype.ps1) giữ 9 bộ, thứ tự, html.sha256 và thư mục mặc định test-results/swarm02/08 theo thời điểm và mã ngẫu nhiên. Mỗi lượt lưu 23 tệp gồm HTML, 9 script thử, 2 module lab, module preflight, runner và 9 tài liệu QA. Không lấy các test đợt 03 đang viết.

## C. Vấn đề
Trước đây chỉ so HTML, các script và module có thể thay đổi mà không thấy trong kết quả. Preflight tạo dữ liệu thử theo vị trí script. Nay chạy các script từ bản sao riêng, kể cả preflight. Bộ 04 vẫn dùng thư mục làm việc gốc để đọc tài liệu và kiểm kê Git.

## D. Kiểm chứng
Từ gốc chạy `pwsh -NoProfile -File tools/verify-prototype.ps1`. Mỗi ca có thư mục mới.

| Ca | Cách thử và kỳ vọng | Thực tế |
|---|---|---|
| OPS03-A | Chạy thật trên đầu vào ổn định, mong mã 0 | PASS 9/9, exit 0, 23 cặp giống nhau, SHA-256 hai CSV cùng bắt đầu 8DC483AF91E6 |
| OPS03-B | Chép 23 tệp từ A vào cây riêng, chạy runner tại đó. Sau 01-playback thêm dòng trống vào nguồn index.html, ui.cjs và pitch.cjs. Mong chặn dù test xanh | PASS đối chứng, 9/9 mã 0 nhưng tổng 1 với đủ 3 HASH_CHANGED source |
| OPS03-C | Cây riêng dùng script giả lập mã thoát, bộ 01 trả 37, bộ 02 thêm khoảng trắng vào chính bản sao và trả 42, các bộ sau trả 0. Mong giữ 37 | PASS đối chứng, HASH_CHANGED snapshot cho check.cjs, tổng 37. Không dùng ca này làm bằng chứng sản phẩm |

## E. Bằng chứng
- A · [Tổng hợp](../../test-results/swarm02/08/20261229-123946-993-f2265d60/summary.log) · [trước](../../test-results/swarm02/08/20261229-123946-993-f2265d60/before.csv) · [sau](../../test-results/swarm02/08/20261229-123946-993-f2265d60/after.csv) · [ảnh](../../test-results/swarm02/08/20261229-123946-993-f2265d60/test-results/screenshots/playback.png) · [riêng tư](../../test-results/swarm02/08/20261229-123946-993-f2265d60/privacy.json).
- B · [Log thay đổi nguồn](../../test-results/swarm03/08/change-01/console.log).
- C · [Log giữ mã lỗi](../../test-results/swarm03/08/exit-01/console.log).

## F. Cải tiến
So nguồn với bản sao trước khi chạy, rồi so từng phía với mốc ban đầu khi kết thúc. Log ghi phía thay đổi, đường dẫn, dấu băm cũ và mới. Nếu chỉ có sai lệch trả 1, nếu suite lỗi giữ mã khác 0 đầu tiên.

## G. Giới hạn
So tại hai mốc không phát hiện sửa rồi hoàn nguyên giữa kỳ. Danh sách tệp khai báo tường minh, không băm runtime, node_modules hoặc trạng thái Git động. PowerShell 7.7 cảnh báo NoTypeInformation đã dư thừa, CSV vẫn đọc được. Chưa tái hiện P01 ở phiên bản lịch sử thiếu nguồn. Không dùng mic thật, không xác minh iPhone hay KT01–03.

## H. Tiếp theo
06 và 09 rà W09-4, cần bản nguồn P01 cũ từ điều phối nếu đối chiếu lịch sử. Khi tích hợp suite mới, người tích hợp thêm cả đầu vào phụ thuộc. Không cần quyết định PO cho runner này. I01 vẫn chờ PO chốt D02 và D03.
