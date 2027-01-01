# SWARM 07 · Chat 05 · Audio

REVIEW_REQUIRED · Chưa đề nghị tích hợp. Còn tiến bộ giả do bội hai khi có nhiễu.

## A. Phiên bản

Windows 10.0.19045, Node 24.19.0, HEAD 5db665c. Khi chuẩn bị thấy pitch.cjs 38cd55f3 như [đợt 06](../swarm06/report-05.md). Khi chạy, mã chung đã chuyển sang ef403f5f1cdb, có kiểm tra sai số ở hai chu kỳ. SHA-256 trước và sau phép đo trùng nhau. Kết luận dưới đây dùng phiên bản lúc chạy.

## B. Nguyên mẫu

[probe.cjs](../../test-results/swarm07/05/probe.cjs) giữ nguyên mã chung. Trên cùng PCM 2048 mẫu 48 kHz, base là pitch.cjs hiện tại, old là pitch-candidate.cjs gọi lại base nên không đại diện phiên bản cũ. candidate kiểm tra thêm thành phần nửa tần số qua cửa sổ Hann. Nếu biên độ tương đối vượt 1,5% và F0 đo được ≥160 Hz thì chia đôi. Không đọc nốt đích để chọn F0.

## C. Phát hiện

Với F0 261,626 Hz, biên độ cơ bản 0,01, bội hai 0,4 và nhiễu đều ±0,01, sau đó chỉ đổi sang âm sắc chuẩn không nhiễu cùng F0, base báo improved dù không tiến bộ. Ứng viên trả not-eligible-word. Khi thật sự hạ từ 523,251 Hz về đích, cả hai trả improved. Kết quả này áp dụng ở 110 và 66 ô chung, ứng viên từ chối ở 65 ô.

## D. Đo độc lập

Chạy từ gốc bằng `node test-results/swarm07/05/probe.cjs`. Seed 705, 110 khung mỗi ca, bước 10 ms. Số khung đúng trong ±50 cent tính theo F0 nguồn được chỉ định.

| Ca | base | candidate |
|---|---:|---:|
| Bội hai mạnh 40 lần, sạch | 110 | 110 |
| Bội hai mạnh 40 lần, có nhiễu, từng F0 82,41 / 261,626 / 392 Hz | 0 mỗi ca | 110 mỗi ca |
| Hát cao thật có nhiễu, từng F0 164,82 / 523,251 / 784 Hz | 110 mỗi ca | 110 mỗi ca |
| Bội hai mạnh 100 lần và có nhiễu | 0 | 0 |
| Hát cao thật kèm âm lọt đúng nửa tần số | 0 | 0 |

## E. Bằng chứng

[JSON từng khung, 15 cặp và mã phiên bản](../../test-results/swarm07/05/run-ZQ6wVV/results.json). Mã thoát 0 cho kiểm tra phiên bản, cặp đối chứng và đầu ra trùng nhau ở ca nhập nhằng. Các dòng 0/110 vẫn là lỗi đo.

## F. Đối chứng quan trọng

Một người có bội hai mạnh và một người hát cao gấp đôi kèm âm lọt thấp hơn một quãng tám tạo cùng tổng hai sin trong ca này. Cả ba phương pháp cho đầu ra giống nhau giữa hai cách gán nguồn. Không thể dùng riêng PCM này để quyết định ai đang hát nốt nào.

## G. Giới hạn

Chỉ thử tổng hợp trực tiếp trên Node. Không mở mic. Chưa kiểm tra rung giọng, chuyển nốt, tải xử lý, phòng thật hoặc KT04. Ngưỡng 1,5% là giả thuyết.

## H. Tiếp theo

Đề nghị 05 và 06 thử tập độc lập gồm nhạc lọt lệch pha, rung và nhiễu màu. 01 cùng 04 cân nhắc ẩn kết luận tiến bộ nếu nguồn âm nhập nhằng.
