# ARC09 · Rà lặp câu mẫu · REVIEW_REQUIRED

## A. Vai trò đồng hồ
[phrase.html](../../PROTOTYPE/phrase.html) có loop-sample và progress.max 6000 ms. [compare.js](../../PROTOTYPE/compare.js) dùng AudioContext.currentTime tính bằng giây, vòng đầu bắt đầu sau 30 ms. Mỗi vòng được lập lịch trước một vòng. next.at là mốc chung cho nốt và lời. Bộ hẹn giờ 25 ms cập nhật giao diện và chuẩn bị vòng kế tiếp. Khi luồng giao diện nghẽn dài, lịch có thể cạn.

## B. Phạm vi
Nạp phrase.js và compare.js trong Node VM, thay đồng hồ, oscillator và DOM bằng đối tượng giả. Gọi đúng hàm xử lý của trang, ghi thời điểm yêu cầu bắt đầu và dừng. Không mở mic hay phát âm thật.

## C. Phát hiện
- Bản đang sửa lúc đầu có hai mốc khác nhau. Bản chốt kiểm tra dùng next.at nhất quán. Không tái hiện lệch ở thao tác bật lặp trước biên 5 ms.
- P1 · Khi chưa bật lặp và callback kết thúc còn chờ, bật ở 6,080 s cho vòng có biên 6,030 s. Lệnh yêu cầu bắt đầu trong quá khứ 50 ms. Sau thao tác 10 ms, tiến độ hiển thị 60 ms. Đây là tình huống mô phỏng callback trễ, chưa xác nhận mất âm đầu trên loa.
- P2 · Nếu không chạy callback nào đến 12,200 s, mã chỉ chuyển một vòng, lập lịch vòng ba ở 12,030 s rồi đóng context vì tiến độ đã vượt 6000 ms. Không chứng minh bộ hẹn giờ bình thường bị nghẽn như vậy.

## D. Kiểm chứng
Windows, Node v24.19.0, HEAD 5db665c. Chạy từ gốc repo bằng lệnh dưới đây.

~~~powershell
node test-results/swarm09/03/final.cjs
~~~

20 lần qua biên đúng lịch và hiển thị 12 ms khi đọc sau biên 12 ms. Tắt lặp ở giây 3 hủy đủ năm nguồn tương lai và kết thúc sau câu hiện tại. Tạm dừng rồi tiếp tục gần biên giữ lịch. Bật lặp ở 5,950 và 6,025 s đều đặt mốc 6,030 s. Hai ca callback trễ là quan sát chẩn đoán, không phải ca đạt.

## E. Bằng chứng
[Kịch bản cuối](../../test-results/swarm09/03/final.cjs) và [log cuối](../../test-results/swarm09/03/final.log) gồm SHA-256 ba tệp không đổi trong lần chạy. Bỏ kết quả thăm dò clock.log vì đồng hồ giả của lần đầu đi ngược trong ca bật muộn. Bản cuối chỉ tiến thời gian.

## F. Đề xuất
Khi bật lặp, nếu chưa hẹn vòng tiếp và biên đã qua, kết thúc câu hoặc lập mốc tương lai mới cho cả nốt và lời. Không đặt lịch vào quá khứ. Khi cạn lịch, báo gián đoạn thay vì báo hết câu bình thường. Giữ next.at cho trường hợp bình thường để tránh tích lũy trễ.

## G. Giới hạn
Chưa đo âm thanh thực, độ trễ vật lý, giao diện Edge hoặc iPhone. Không xác nhận nghiệm thu trên thiết bị.

## H. Tiếp theo
04 và 06 kiểm tra thao tác ngay trước và sau biên trên trình duyệt có tải, so lịch với âm tổng hợp thực kết xuất. 01 chốt cách xử lý khi yêu cầu lặp đến sau cuối câu.
