# SW10 · 00 PM · Rà tích hợp nghe chậm

30/12/2026 · REVIEW_REQUIRED · HEAD 5db665c và bản làm việc. Đối chiếu [SW10](README.md), [SW09](../swarm09/README.md) và [lộ trình 04–05](../ROADMAP.md).

| Rủi ro cần kiểm | Chủ kiểm và bằng chứng cần nộp |
|---|---|
| 1. Âm, chữ và khoảng nghỉ lệch khi giảm tốc | 05/06 đo từ đầu phát. Câu 6 giây ở 1× phải dài 8 giây ở 0,75×, giữ cao độ năm nốt. Chữ “bay” sáng xuyên hai nốt, nghỉ 4,4–4,6 giây thành khoảng 5,867–6,133 giây, sau đó sáng “đồi”. Đối chiếu PCM và mốc UI. |
| 2. Lặp vẫn dùng chu kỳ 6 giây hoặc mất đồng bộ khi bật muộn | 04/06 ghi mốc vòng ở cả hai tốc độ. Thử bật sát cuối, tạm dừng rồi tiếp tục, bỏ lặp giữa vòng. Vòng chậm kế tiếp cách 8 giây khi phát liên tục bình thường. Nếu quá hạn, âm và chữ cùng dùng mốc mới như SW09, ghi riêng khoảng hở. Tắt lặp phải kết thúc hết vòng hiện tại. |
| 3. Tốc độ nghe ảnh hưởng lượt hát hoặc thay đổi giữa vòng | 04/06 kiểm khóa tốc độ khi phát và tạm dừng, mở lại khi dừng. Sau nghe 0,75×, dùng tín hiệu tổng hợp kiểm hai lượt vẫn ở 1×, 600 ô mỗi câu, không đổi chữ mục tiêu. Nghe mẫu không xin mic. |

**Bằng chứng rà tĩnh.** Dùng git status -sb, git log -1, Get-Content và Select-String. Khi đọc, [compare.js](../../PROTOTYPE/compare.js) còn tính duration từ progress.max/1000 và đặt speed:1 khi so sánh. [phrase.js](../../PROTOTYPE/phrase.js) có mốc kết thúc 6000 ms. [Log SW09](../../test-results/swarm02/08/20261230-004711-087-c44d31c6/summary.log) ghi 24-sample-follow và overall exit=0. Các mốc chậm ở trên là kỳ vọng tính toán. Chưa chạy SW10, chưa xác minh mic thật, M04 hay iPhone. Phạm vi nghe 0,75× và 1× chưa đủ nghiệm thu toàn bước 05 có cả 0,5×.
