# A01 · Kế hoạch so sánh v0.1

Chốt trước khi viết DSP. Các ngưỡng mới dưới đây là đề xuất sàng lọc, chưa phải kết quả.

| Phương án | Điều cần kiểm chứng |
|---|---|
| Tự tương quan chuẩn hóa | Mốc so sánh miền thời gian. Đo lỗi chọn bội chu kỳ và nhận nhầm tiếng quạt. |
| FFT và tổng năng lượng họa âm | So với chọn đỉnh phổ mạnh nhất khi thiếu âm cơ bản. Đo lỗi nốt trầm và hợp âm. Thử Accelerate/vDSP sau khi có mốc CPU, đối chiếu đầu ra cùng PCM. |
| [YIN](https://pubmed.ncbi.nlm.nih.gov/12002874/) | Thử hàm sai phân chuẩn hóa với nhiều ngưỡng trên tập phát triển. Kiểm tra lỗi quãng tám và giọng nhỏ. |
| [pYIN](https://webspace.eecs.qmul.ac.uk/s.e.dixon/pub/2014/MauchDixon-PYIN-ICASSP2014.pdf) | Nhiều ứng viên và giải mã chuỗi. Dùng bản toàn câu làm đối chứng ngoại tuyến. Chỉ xét bản trực tiếp nếu giới hạn số khung nhìn trước và tính đủ trễ. |

Giữ nguyên PCM, mốc và quy tắc loại khung khi so bộ đo. Sau đó cố định bộ đo, lần lượt thử chỉ ngưỡng nền, thêm tham chiếu, hoặc voice processing trên máy. Cuối cùng thay riêng bộ lọc làm mượt. Không suy kết quả iOS từ thử ngoại tuyến.

## Bộ ca tái hiện đề xuất

PCM float mono 44,1 và 48 kHz. Dùng pha đầu 0, giọng giả gồm các bội 1–4 với biên độ tương đối [1, 0,5, 0,3, 0,2]. Thử thêm [0, 1, 0,6, 0,4]. Mỗi ca hỗn hợp 10 giây, đệm xuyên suốt, giọng từ giây 2 đến trước giây 7. Nhãn lấy từ bộ sinh giọng, không lấy từ bản nhạc. Đặt tỷ lệ RMS giọng/đệm trên đoạn có giọng ở +10, 0, −10 dB, chuẩn hóa chung đỉnh 0,9. Tách tập chỉnh 220 Hz và tập kiểm tra 196, 330 Hz. Không chỉnh lại theo kết quả tập kiểm tra.

| Ca | Đầu vào | Quan sát cần ghi |
|---|---|---|
| D01 | T01 và hai cấu hình họa âm không đệm | Sai số từng tần số, độ phủ, lỗi quãng tám |
| D02 | Chỉ đệm bằng sóng sin ở nốt đích, rồi hợp âm tỷ lệ 1, 1,25, 1,5 đều biên độ | Không tạo lượt hợp lệ, đo cả đoạn vẽ nhầm dài nhất |
| D03 | Đệm ở đích, giọng thấp hoặc cao hơn 100 cent | Phải theo giọng, đếm khung bám nhạc trong ±25 cent |
| D04 | Trùng nốt, sau đó giọng ngừng còn đệm | Đo bỏ sót và thời gian ngừng vẽ. Thử thêm hai nguồn sin giống hệt để ghi giới hạn phân biệt |
| D05 | Lặp D02–04 với đệm trễ 30 ms và bản vọng thêm 60 ms biên độ 0,35 | Đo suy giảm so với không vọng, thử mất tham chiếu |
| D06 | T09, thêm giọng giả khác cao hơn 300 cent không có trong tham chiếu | Báo riêng lỗi theo nguồn ngoài, không tuyên bố nhận dạng người |
| D07 | Xung cách nhau 1 giây và âm 440 Hz ở ba tốc độ, tông 0 và ±3 | Đo khoảng xung so với 1000 / speed ms và cent so với đích đã dịch. Nghe mù, ghi tiếng rung, nhòe và tiếng bật tại vòng |

## Cách chọn

- Trên khung có giọng theo nhãn, báo tỷ lệ xuất F0 và tỷ lệ đúng ±50 cent trên **toàn bộ** khung có giọng. Báo trung vị và p95 sai số tuyệt đối trên khung có F0, lỗi gần ±1200 cent trong biên 50 cent. Không có dự đoán thì sai số để trống. Báo riêng 200 ms đầu và vùng chuyển tiếp.
- Trên khung không giọng, tỷ lệ báo nhầm bằng số khung xuất F0 chia số khung không giọng. Đề xuất ≤1% ở D02 và không lượt giả ở T02/T09. Đề xuất ≥95% khung đúng D01 sạch và ≥90% D03 ở +10 dB. Công bố riêng 0 và −10 dB, D04–06 kể cả khi thất bại. Không gộp route hay loại bỏ ca khó.
- Giữ nguyên [T01–T10](TESTING.md) theo hạn. T03 p95 dưới 150 ms trên 30 lần, tính từ âm vào đến màn hình. Ghi thêm p95 thời gian xử lý mỗi bước, số block mất và độ sâu hàng đợi. Với D07 thử mục tiêu trung vị dưới 15 cent trên đoạn ổn định và T05 dưới 50 ms mỗi vòng.
- Trong T10 đo CPU tiến trình trung bình và đỉnh, bộ nhớ thực dùng và đỉnh, pin giảm theo điểm phần trăm mỗi giờ, trạng thái nhiệt mỗi 15 phút. So với chỉ phát trên cùng máy, độ sáng, âm lượng, route và mức pin ban đầu tương đương, không sạc. Lặp ba buổi mỗi cấu hình, báo từng lần. Chưa đặt trần tài nguyên trước khi có mốc.
- Loại cấu hình vi phạm điều kiện bắt buộc. Trong số còn lại ưu tiên ít bám đệm và ít bỏ giọng, sau đó trễ, CPU và pin. Nếu chưa có phương án đạt thì giữ chế độ nghe. Giọng tổng hợp không đủ để kết luận về người hát thật.
