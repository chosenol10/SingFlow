# BA02 · P0 · Chat 01 · REVIEW_REQUIRED

## A. Phạm vi

Đồng bộ yêu cầu nghe, nhìn, thu mic và phản hồi với [D01](../dispatch/README.md), [GOAL](../GOAL.md) và [BA01-R](../dispatch/results/01.md). [Tổng quan](../PROJECT_OVERVIEW.md) mô tả mic web mô phỏng. Không thay kiến trúc.

## B. Thay đổi

Chỉ [PRD v0.2](../PRD.md) và báo cáo này. So với bản làm việc v0.1, thay hoãn mic bằng 01–02 học mẫu, 03 tự sửa. Tách bài nhiều câu, đối chứng ba phút và quay lại khỏi nghiệm thu 03. Giữ sáu dòng M01–06 và kịch bản nghiên cứu P01.

## C. Mâu thuẫn P0

Bản cũ dùng chỉ số đọc mẫu để quyết định thành công và xếp toàn bộ N01–06 sau MVP. D01 yêu cầu đo thay đổi giọng thật ở 03. PRD đã phân biệt N01–03 với N04–06 và Hát lại thủ công với lặp tự động.

## D. Kiểm tra trên Windows PowerShell

- BA02-1 PASS · Rà thủ công GOAL mục Bàn giao, Buổi tập và Đo với PRD mục Nghiệm thu và Chỉ số. Q01–05 giữ nghe/nhìn, Q10 giữ luồng từ chối, Q06–09 và Q11–12 kiểm tra phản hồi, Q13 ghi hướng trước lượt hai, cùng chữ, độ phủ riêng và hiệu hai trung vị trị tuyệt đối. PASS chỉ áp dụng đối chiếu tài liệu.
- BA02-2 PASS · git diff --check -- docs/PRD.md không báo lỗi khoảng trắng, có cảnh báo LF/CRLF. Đọc bằng Get-Content và kiểm tra đích liên kết bằng Test-Path, đủ 10/10 liên kết PRD và sáu hàng M01–06.
- Không chạy build, check.cjs, giả lập web hay thử iPhone. Chỉ rà yêu cầu quyền mic và dữ liệu. KT01–04, BM01–03 và PL01 chưa được xác minh trong BA02.

## E. Bằng chứng

git status -sb và git rev-parse HEAD ghi nhận docs/U01-practice tại 5db665c. Get-FileHash docs/PRD.md cho tiền tố SHA-256 trước F6FBAF307F0D, sau 483756E2A1E0. git diff -U0 -- docs/PRD.md và git diff --numstat -- docs/PRD.md cho +50/−12 so với HEAD, gồm cả thay đổi P01 đã có trước BA02.

## F. Cải tiến

Gắn mã [ca QA](../qa/TEST_CASES.md) vào từng thao tác. Khi rà hồi quy, kiểm tra riêng phạm vi từng bản và từng mẫu số nghiên cứu.

## G. BLOCKED

PO chốt tuyển người, ngưỡng và MVP. PO cùng 05–06 làm rõ chữ dùng sàng lọc khác chữ tự chọn và trung vị bằng 0. Tích hợp còn phụ thuộc D02, D03, E01 và C01 đủ quyền theo [điều phối](../dispatch/README.md).

## H. Tiếp theo

06 và 09 rà PRD. 00 điều phối đồng bộ các đoạn hoãn mic còn trong PRODUCT_VISION, PRODUCT_ROADMAP, FEATURE_BACKLOG và mô tả PRD cũ ở PROJECT_OVERVIEW. Các tệp đó ngoài phạm vi BA02.
