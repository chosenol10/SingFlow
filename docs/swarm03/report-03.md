# ARC03 · Chat 03 · P1 · REVIEW_REQUIRED

## A. Hiểu dự án
[Đợt 03](README.md) kiểm tra cầu nối giữa bộ đo F0 và quyết định cải thiện hai lượt. PRD v0.2 đã giữ mục tiêu tự sửa ở 03. [Rà web trước](../swarm02/09.md) không chứng minh đồng bộ âm thanh vật lý.

## B. Đã làm
Viết [đề xuất hợp đồng](03.md), [probe độc lập](../../test-results/swarm03/03/contract.cjs), hai log và báo cáo này. Chỉ dùng PCM tổng hợp trong RAM.

## C. Phát hiện
Rủi ro cao trước khi tích hợp. measureTake tạo một phần tử cho mỗi khung được gửi, evaluate lấy độ dài mảng làm mẫu số. Bỏ 5 ô thiếu làm 5/10 thành 5/5. API hiện giao trách nhiệm này cho bên gọi. Không kết luận đã xảy ra trên iPhone.

## D. Kiểm chứng
Windows, Node v24.19.0, HEAD 5db665cea121322f712305c22a2fea2793080d69 trên docs/U01-practice. Chạy từ gốc bằng PowerShell. Lệnh dưới chỉ in kết quả để giữ nguyên log đã giao.

~~~powershell
node test-results/swarm03/03/contract.cjs
node --test PROTOTYPE/lab/pitch.test.cjs PROTOTYPE/lab/integration.test.cjs
~~~

- ARC03-C · PASS 22/22 kiểm tra gồm đường hợp lệ, dữ liệu bị loại và đối chứng tái hiện rủi ro. PASS của raw-omission-risk nghĩa là đã tái hiện thiếu kiểm tra. Các quy tắc bổ sung nằm trong probe.
- ARC03-R · PASS 45/45 hồi quy, 0 lỗi, 0 bỏ qua. Không chạy toàn bộ 9 nhóm web.
- ARC03-N · BLOCKED. Chưa thử UI, mic, iPhone, đồng hồ vật lý, quyền, xóa RAM hay build iOS. Không đánh dấu KT04, BM02–03.

## E. Bằng chứng
[Log probe và SHA-256 nguồn trước/sau](../../test-results/swarm03/03/probe.log) và [log hồi quy](../../test-results/swarm03/03/regression.log). Đầu vào ngoài HEAD gồm pitch.cjs ddbbc9593270, evaluate.cjs ac12d7fb96ba và integration.test.cjs 652e7a9d7b00. Phiên bản đọc ban đầu theo tiền tố SHA-256 của README đợt 03 là BD61A7F74642, rà 09 đợt 02 D1B7898CEE63, môi trường EF853184DE8D.

## F. Cải tiến
Dùng cấu hình tham chiếu độc lập với đối tượng đang kiểm tra, giữ cả ô null và xác minh kết quả qua API thật của phòng thử.

## G. Còn thiếu
Probe giả lập token và chỉ số ô đã chọn. Chưa tự thu, phân ô từ timestamp, xác minh thiết bị thật hay xử lý cạnh tranh khi dừng. Không thay kiến trúc.

## H. Tiếp theo
03, 04, 05, 06 thống nhất hợp đồng trước khi ghép vào luồng thực. 07 và 08 kiểm tra điều kiện dữ liệu và thiết bị. 00 trình PO các quyết định ở [ARC03](03.md).
