# SWARM 07 · Thu mẫu khi giao diện khựng và sai quãng tám

## Rà soát trước khi thử mic thật

- [Chat 00, 01, 03, 04 và 06](report-00.md) phân biệt mất khung kỹ thuật với khung có mặt nhưng im lặng. Bản localhost kiểm đủ 600 mốc thu trước khi chấp nhận lượt. Ca hồi quy cố tình bỏ một khung phải báo gián đoạn, dừng mic và không tạo kết quả.
- [Chat 02](report-02.md) phát hiện thông báo ngắt dễ khuất trên màn hình thấp. Khi dừng giữa lượt, trang đưa tiêu điểm về nút thử lại và cuộn đến thông báo nguyên nhân.
- [Chat 05 và 09](report-09.md) tìm được ca âm sắc thay đổi dù nốt không đổi. Đường hát theo câu bỏ các khung có dấu hiệu quãng tám nhập nhằng. Ca kiểm tra giữ đối chứng 440 Hz thuần và 220 Hz có thành phần cơ bản rõ hơn.
- [Chat 07](report-07.md) kiểm tra xóa khung và dừng mic khi lỗi. [Chat 08](report-08.md) kiểm tra tải AudioWorklet qua localhost.

Mức thay đổi chỉ có ý nghĩa trên các ô có giọng ở cả hai lượt. Chưa suy rộng sang toàn chữ khi một phần giọng không đo được. Âm nền chồng đúng nửa tần số, độ trễ thiết bị và giọng thật vẫn cần kiểm chứng. Dùng localhost cho lần thử này vì mở file trực tiếp vẫn dùng đường thu cũ.

[Nhật ký kiểm thử cuối](../../test-results/swarm02/08/20261229-174818-005-b5a86b8e/summary.log)

Đã giao việc và nhận tệp bàn giao từ cả 10 chat. Các báo cáo đang hoàn thiện được giữ nguyên trạng thái.

| Chat | Kết quả đã đối chiếu |
|---|---|
| 00 | Tổng hợp tiêu chí và giới hạn nghiệm thu |
| 01 | Chỉ ra thông báo độ phủ chưa phân biệt im lặng với lỗi kỹ thuật |
| 02 | Kiểm tra thao tác khi mic ngắt và kích thước màn hình |
| 03 | Kiểm tra dấu thời gian trên luồng âm thanh |
| 04 | Đối chiếu mẫu thu khi chặn luồng giao diện |
| 05 | Tái hiện nhận sai quãng tám khi họa âm trội kèm nhiễu |
| 06 | Kiểm tra độ phủ trong hai lượt với giao diện bị chặn |
| 07 | Tái hiện lỗi dọn mic và mẫu vượt biên câu, đã sửa và thử lại |
| 08 | Xác minh tải module localhost và 600 cửa sổ thu |
| 09 | Rà độc lập rủi ro về mất mẫu và sai quãng tám |

[AudioWorklet](../../PROTOTYPE/capture-worklet.js) thu mẫu trên luồng âm thanh và gắn thời gian theo đồng hồ audio. Giao diện vẫn có thể khựng, nhưng các khung thu trong câu được chuyển theo thứ tự và xử lý khi luồng giao diện rảnh. Đường này áp dụng cho localhost. Mở file trực tiếp vẫn dùng AnalyserNode.

Bộ đo kiểm tra độ lặp ở hai chu kỳ, sau đó tìm thành phần có pha nhất quán ở nửa tần số trong cửa sổ 2048 mẫu. Các ca thử kiểm cả nốt thật cao hơn một quãng tám và tín hiệu có âm cơ bản yếu. Âm khác lọt vào đúng nửa tần số vẫn có thể làm sai kết quả.

Chạy `pwsh -NoProfile -File tools/verify-prototype.ps1` để tái hiện. [Nhật ký](../../test-results/swarm02/08/20261229-173540-490-baf64a71/summary.log) · [Ca chặn UI qua localhost](../../test-results/swarm02/08/20261229-173540-490-baf64a71/23-worklet-stall.log). [Kiểm tra dọn dữ liệu](../../test-results/swarm07/07/check.cjs) xác minh nguồn tổng hợp ngoài biên được bỏ, buồng đệm về 0 khi kết thúc và track dừng khi gặp lỗi hoặc ẩn trang.
