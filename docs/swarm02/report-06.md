# QA02 · Chat 06 · P0 · REVIEW_REQUIRED

## A. Phạm vi
29/12/2026, HEAD 5db665c, Windows 10.0.19045, Node 24.19.0. Kiểm chứng quy tắc đề xuất cho một chữ trong [GOAL](../GOAL.md) và [Q13](../dispatch/results/06.md). Hai lượt giả định cùng cấu hình và câu. Mỗi ô có nốt 10 ms nhận số cents có dấu hoặc null khi thiếu giọng.

## B. Đã thực hiện
[Bộ thử Node](../qa/two-takes.test.cjs) dùng 27 đáp án tính tay và hàm đối chiếu riêng, không nhập mã 05. Khóa chữ gồm bài, phiên bản, câu và vị trí âm tiết. Hướng dựa vào trung vị có dấu lượt đầu. Mức giảm tính từ hai trung vị trị tuyệt đối riêng, không làm tròn.

## C. Phát hiện
Chưa có lỗi ứng dụng được xác minh. Ca 16 từ −90 sang +80 chỉ giảm 10 cents dù thay đổi 170 cents. Ca 21 có trung vị bằng 0 nhưng sai số tuyệt đối 90 cents, cần tách ra để rà soát.

## D. Xác minh
Chạy từ gốc repo bằng PowerShell.

~~~powershell
$env:SINGFLOW_SCREENSHOT='test-results/swarm02/06/qa02.png'
node --check docs/qa/two-takes.test.cjs
node --test --test-reporter=tap docs/qa/two-takes.test.cjs
node docs/qa/check.cjs
~~~

Cú pháp hợp lệ. 27/27 ca khớp, 0 lỗi, 0 bỏ qua. Kiểm tra cũ nhận đủ 24 mã ca riêng và tham chiếu T01–T11. Chỉ dùng dữ liệu tổng hợp trong bộ nhớ. Không chạy UI, build iOS, kiểm tra bảo mật ứng dụng hay đo mic.

## E. Bằng chứng
[TAP ghi kỳ vọng và kết quả](../../test-results/swarm02/06/node.tap) · [Đầu vào và đáp án JSON](../../test-results/swarm02/06/vectors.json) · [Môi trường và hồi quy](../../test-results/swarm02/06/check.txt). Đã đọc lại JSON, so sánh sâu với dữ liệu xuất từ tệp thử và xác nhận 27 ID riêng.

## F. Tái sử dụng
Đưa first, second và direction của từng ca JSON vào bộ đo cần kiểm tra, so kết quả với expected. Ca 01–05 kiểm hướng, 06–10 kiểm phủ, 11–12 và 27 kiểm vị trí, 13–18 kiểm mức giảm và vượt đích, 19–26 kiểm sàng lọc và trung vị. Chỉ improved biểu thị tự sửa thành công theo đề xuất. Một ca thử khớp có thể mô tả lượt hát chưa đạt.

## G. Còn chặn
BLOCKED nghiệm thu D01 và KT04. PO cùng 01 cần chốt ngưỡng trên 50 cents, phủ từng lượt ≥60%, giảm ≥20 cents, cách xử lý chữ đổi dấu và mục tiêu 4/5. Bộ thử không kết luận tư cách cả người từ một chữ. Chưa có kết quả thử người thật hoặc T01–T04, T08–T10 trên iPhone trong đợt này.

## H. Tiếp theo
04 và 05 đối chiếu module tích hợp với JSON sau khi thống nhất quy tắc. PO xác nhận quyền mời, D02 và D03, 08 xác minh thiết bị, 01 giao C01 đủ quyền. 06 kiểm tra trên bản ký theo thứ tự 01–03 trước khi thử hai lượt với người.
