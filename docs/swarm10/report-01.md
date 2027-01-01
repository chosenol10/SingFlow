# SW10 · Chat 01 · REVIEW_REQUIRED

## Dùng thử trong bốn bước

1. Mở [Mây qua đồi](../../PROTOTYPE/phrase.html). Trong **Tốc độ nghe mẫu**, chọn **0,75× · Nghe chậm**, bấm **▷ Nghe câu mẫu**. Không cần bật mic. Theo chữ sáng, nghe “bay” qua hai nốt và nghỉ trước “đồi”.
2. Chọn **Lặp câu mẫu** nếu muốn nghe thêm. Bỏ chọn để nghe hết vòng hoặc bấm **Dừng mẫu** để dừng ngay. Muốn đổi sang **1× · Tốc độ gốc**, chờ mẫu kết thúc hoặc dừng hẳn. **Tạm dừng mẫu** vẫn khóa tốc độ. Nghe lại ở 1× để chuẩn bị hát.
3. Khi mẫu dừng, bấm **Bắt đầu hát** nếu muốn dùng mic. Cho phép khi được hỏi, chờ đếm 2, 1 rồi hát cả câu. **Cả hai lượt hát đều ở 1×.** Hết lượt một, tự chọn **Chữ cần luyện** và **Hướng chỉnh**. Nếu thấp hơn mẫu thì chọn nâng, cao hơn thì chọn hạ. Từ chối mic vẫn nghe mẫu được.
4. Bấm **Hát lượt 2**, giữ cùng mic và tai nghe, hát lại cả câu. Xem sai lệch của đúng chữ đã chọn. Số nhỏ hơn nghĩa là gần mẫu hơn. Nếu thiếu dữ liệu, kiểm tra mic và chọn **Làm lại từ lượt 1**. Lặp mẫu không tính là lượt hát.

## D01 và bằng chứng

[D01](../GOAL.md) yêu cầu tự chọn đúng hướng trước lượt hai và sửa cùng chữ trên cùng câu, tông, tốc độ và thiết bị. Nghe chậm chỉ hỗ trợ học mẫu. Ngưỡng đề xuất là 4/5 người đủ điều kiện giảm ít nhất 20 cents và chọn đúng hướng. Sàng lọc có chữ lệch trên 50 cents. Theo [quy tắc web](../swarm06/README.md), hướng dựa trên dữ liệu hợp lệ lượt đầu, mức giảm so hai trung vị sai lệch tuyệt đối trên các ô chung, cần ít nhất 60% thời gian chữ có giọng cùng vị trí ở cả hai lượt. Chưa nghiệm thu D01.

**Kiểm tra hẹp** · Windows, Edge 159.0.4402.78 ngoại tuyến, Node/Playwright qua PowerShell (node đọc từ stdin), thiết bị giả và chặn getUserMedia. HEAD 5db665c, SHA-256 rút gọn phrase.html E7276BAD89D3, compare.js 730C4ACA428B. Bản đang tích hợp đã đổi giữa lần rà, kết quả sau đây lấy từ lần chạy lại.

Ở cả hai tốc độ, chọn tốc độ → phát → tạm dừng → dừng. Thuộc tính disabled của bộ chọn lần lượt true, true, false. Phát lại không lặp, đo từ trước thao tác bấm đến khi thấy “Hết câu mẫu” được 8,527 giây ở 0,75× và 6,542 giây ở 1×, gồm thời gian điều khiển trình duyệt. Không có yêu cầu mic. Chưa đo thời lượng âm thực, cao độ, M04, vòng lặp hoặc hai lượt hát. 05/06 kiểm tra âm và đồng bộ, PO xác nhận ngưỡng và thử thật khi sẵn sàng.
