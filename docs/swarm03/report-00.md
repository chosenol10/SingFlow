# PM03 · REVIEW_REQUIRED

## A. Phạm vi
PRD v0.2 khớp D01. Mic thuộc bản 03 sau thao tác chủ động. WEB dùng âm thanh mẫu và mô phỏng phần hát.

## B. Công việc
00 lập [bảng tích hợp và phiếu D02/D03](00.md), báo cáo này và log riêng dưới test-results/swarm03/00.

## C. Phát hiện
PM02 dựa trên PRD cũ. Đã sửa kết luận trong tổng hợp mới. P05 đạt một nhánh ngắt âm thanh. Còn bốn W09 cần kiểm theo phạm vi từng ca.

## D. Xác minh
Windows PowerShell, docs/U01-practice, HEAD 5db665c. PM03-T1 dùng git status -sb, git rev-parse HEAD, Get-FileHash và Get-Content trên summary.log, 01-playback.log. PASS khi đối chiếu 9/9 exit=0, P05 PASS và SHA-256 HTML trùng bản lưu tại lúc đọc. PM03-T2 dùng Select-String và regex đối chiếu mã nguồn phiếu với bảng PM03. Kết quả ở log kiểm bảng.

## E. Bằng chứng
[Đầu vào](../../test-results/swarm03/00/inputs.log) · [Kiểm bảng](../../test-results/swarm03/00/check.log) · [Chín nhóm đợt 02](../../test-results/swarm02/08/20261229-123650-104-f748b30e/summary.log). PM03 kiểm tệp và log, không chạy lại Edge, build iOS, mic hay đo thiết bị.

## F. Cải tiến
Tách bộ hồi quy cũ khỏi test mới. Chỉ so kết quả trên đầu vào chung cùng phiên bản.

## G. Còn mở
WEB chờ bằng chứng tích hợp mới. I01 BLOCKED theo G, D03, E01, C01. Chưa có xác nhận KT01–03, BM01, PL01.

## H. Tiếp theo
08 kiểm phiên bản, các chủ chạy ca độc lập, 09 rà và 00 tổng hợp. PO quyết định phần D01 còn lại, D02 và D03.
