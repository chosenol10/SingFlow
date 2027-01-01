# SWARM 06 · Độ tin cậy của kết quả hai lượt

## Bản web đang thử

[Mở phòng tập](../../PROTOTYPE/phrase.html). Dùng `node tools/serve-mic.cjs` từ gốc repo nếu trình duyệt yêu cầu localhost.

- Mỗi chữ được so sánh trên cùng các ô thời gian có giọng ở cả hai lượt. Nếu số ô chung dưới 60% lưới gốc, trang báo thiếu dữ liệu và không hiển thị sai lệch so sánh. Đây là ngưỡng thử nghiệm.
- Biểu đồ kết quả giữ độ phủ riêng của từng lượt. Sai lệch là trung vị trị tuyệt đối trên các ô chung. Mức giảm ngay dưới 20 cents được hiển thị dưới ngưỡng để tránh mâu thuẫn do làm tròn.
- Đặt lại xóa cả kết quả và nhận xét cũ. Sự kiện đổi thiết bị hủy cặp. Trình duyệt có thể giữ cùng bí danh khi thiết bị vật lý thay đổi.

## Kiểm chứng

[Rà soát của Chat 03](report-03.md) tái hiện 66/110 ô có giọng mỗi lượt nhưng chỉ 22 ô chung. Bản web từ chối so sánh. Sau rà soát, quy tắc ghép ô được áp dụng trong hàm đánh giá để các bên gọi trực tiếp cũng từ chối. Bài kiểm thử hồi quy nằm trong [take-contract.test.cjs](../../PROTOTYPE/lab/take-contract.test.cjs).

Sau lần giao lại, cả 10 chat đã có tệp báo cáo. Một số tệp vẫn ghi đang kiểm tra. Đã tích hợp phát hiện của 02 về sai số ở ngưỡng 20 cents và tiêu điểm sau đặt lại. Phát hiện của 09 được xử lý bằng cách xác định hướng chỉnh từ toàn bộ dữ liệu hợp lệ của lượt đầu. Mức thay đổi vẫn tính trên các ô chung.

Các bài thử bảo vệ gồm dữ liệu lệch thời điểm, làm tròn sát ngưỡng, hướng chỉnh khi lượt hai thiếu ô và tiêu điểm khi đặt lại. Xem [nhật ký bản tích hợp](../../test-results/swarm02/08/20261229-171755-669-2f3ae8e6/summary.log). Các phần mất mẫu khi luồng giao diện nghẽn, sai quãng tám khi họa âm mạnh, nhận diện thiết bị vật lý và thử iPhone vẫn cần kiểm chứng.
