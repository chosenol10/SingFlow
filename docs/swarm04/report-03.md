# ARC04 · P0 · REVIEW_REQUIRED

## A. Phạm vi
[Đợt 04](README.md) yêu cầu kiểm tra hai lượt trước [evaluate](../../PROTOTYPE/lab/evaluate.cjs). Hai mảng cùng độ dài vẫn có thể cùng thiếu ô. Bản mic hiện theo dõi một nốt.

## B. Đã thực hiện
[Module](../../PROTOTYPE/lab/take-contract.cjs) và [42 ca kiểm thử](../../PROTOTYPE/lab/take-contract.test.cjs). Gọi createTakeContract(lesson, selection) với Lesson v1 đã xác thực và cấu hình độc lập trước khi thu. Hàm trả về nhận {first, second, direction}. direction là raise hoặc lower. Lỗi hợp đồng ném RangeError chỉ nêu tên trường. Cặp hợp lệ trả kết quả của evaluate.

- selection gồm phraseId, syllableId, transpose, speed, deviceToken, routeToken, firstToken, secondToken. Chủ phiên cấp bốn Symbol() vô danh khác nhau, dùng lại đúng tham chiếu trong RAM. Đổi thiết bị hoặc đường vào/ra thì thay token. Không truyền ID phần cứng.
- Mỗi lượt gồm lessonId, version, phraseId, syllableId, transpose, speed, deviceToken, routeToken, takeToken tương ứng và bins theo thứ tự {startMs, cents}. startMs tuyệt đối trên bài gốc. cents hữu hạn hoặc null khi không có giọng. Chỉ key, mảng cents và hướng được chuyển sang evaluate.

## C. Nguyên nhân và đối chứng
Tạo lưới 10 ms riêng cho từng nốt cùng chữ, giữ ô cuối ngắn và bỏ nghỉ. Ví dụ [1050,1073) và [1073,1090) cho các mốc 1050, 1060, 1070, 1073, 1083 kể cả ở 0,5×. Xóa cùng ô ở cả hai lượt gây lỗi binCount. Dời cùng mốc gây lỗi startMs. Cả hai đều không gọi evaluate. Giữ đủ ô với 3/5 có giọng trả improved ở cặp thử, 2/5 trả insufficient.

## D. Kiểm chứng
Windows, Node v24.19.0, Edge 159.0.4402.78, HEAD 5db665c trên docs/U01-practice. Chạy từ gốc với NODE_PATH theo [môi trường](../DEVELOPMENT_ENVIRONMENT.md).

~~~powershell
node --test PROTOTYPE/lab/take-contract.test.cjs PROTOTYPE/lab/integration.test.cjs PROTOTYPE/lab/pitch.test.cjs
node test-results/swarm04/03/virtual.cjs
~~~

- ARC04-N PASS 87/87 gồm 42 ca mới và 45 hồi quy. Theo dõi số lần gọi evaluate trên ca lỗi và kiểm tra dữ liệu thực nhận trên cặp hợp lệ.
- ARC04-E PASS Edge ngoại tuyến với mic ảo sin 220 Hz. Đo lần lượt 220,4 / 220,0 / 220,4 Hz. Đúng hướng, dừng, ẩn trang và từ chối quyền. Bản sao mic.test.cjs đổi đường dẫn HTML, vùng tạm và ảnh, thêm phiên bản Edge. Đây là kiểm tra riêng của màn hình mic, chưa gọi module mới.

## E. Bằng chứng
[SHA-256](../../test-results/swarm04/03/inputs.log) · [Node](../../test-results/swarm04/03/node.log) · [Edge](../../test-results/swarm04/03/edge.log) · [Ảnh](../../test-results/swarm04/03/mic-virtual.png) · [Kịch bản ảo](../../test-results/swarm04/03/virtual.cjs).

## F. Cải tiến
Chốt lưới và cấu hình trước khi nhận lượt. Kiểm từng lượt với nguồn độc lập, kể cả khi hai lượt cùng sai. Không ghi dữ liệu thiết bị hoặc PCM trong module.

## G. Giới hạn
BLOCKED cho kiểm chứng hai lượt thực. Chưa ghép giao diện, chưa xác minh mic thật, iPhone hoặc độ trễ. Module nhận cents đã phân ô, không tự phát hiện nguồn âm, xác minh phần cứng, lọc epoch hay ngăn gọi lại cả cặp. Không nghiệm thu KT04 hoặc BM02–03.

## H. Tiếp theo
04 và 05 cần nối chủ phiên, hủy khung cũ trước khi ghép ô, tính cents theo đích và chốt cặp một lần. 06 kiểm lại luồng tích hợp, 07 rà quyền riêng tư. PO còn chốt ngưỡng và cấu hình thử.
