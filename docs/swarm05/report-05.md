# DSP05 · P0 · Chat 05 Audio

REVIEW_REQUIRED · Giữ nguyên bộ đo tích hợp.

## A. Phạm vi

Windows 10.0.19045, Node 24.19.0, Edge 159.0.4402.78, Playwright 1.62.1. HEAD 5db665c và bản làm việc có tiền tố SHA-256 pitch.cjs 38cd55f3f0e3, phrase.js aacff169fe12. Khung mono 2048 mẫu ở 48 kHz dài 42,67 ms.

## B. Thực hiện

[Bộ thử](../../PROTOTYPE/lab/phrase-benchmark.cjs) so hai hàm Node trên cùng Float32Array, đối chiếu hàm gốc trong phrase.html qua Edge ngoại tuyến cấu hình thiết bị giả. [Ứng viên](../../PROTOTYPE/lab/pitch-candidate.cjs) so sai số lặp ở chu kỳ đo được và chu kỳ gấp đôi bằng nội suy tuyến tính. Chỉ hạ một quãng tám nếu sai số chuẩn hóa ban đầu >0,0001 và còn dưới 10% khi nhân đôi chu kỳ.

## C. Phát hiện

Mỗi ca có 48 khung. Đúng khi lệch tối đa 50 cent so với F0 tại tâm, im lặng cần null. Khung thiếu F0 khi có tín hiệu tính sai.

| Ca | Gốc đúng | Ứng viên đúng |
|---|---:|---:|
| Ba họa âm, bội 2 mạnh 4 lần, thiếu âm cơ bản, sin cao hơn một quãng tám, im lặng | 48 mỗi ca | 48 mỗi ca |
| Rung 5 Hz ±50 cent | 48 | 48 |
| Bội 2 mạnh 40 lần | 0 | 48 |
| Như trên thêm nhiễu đều ±0,01 | 0 | 0 |
| Đổi nốt “bay” | 33 | 33 |
| Đổi nốt với bội 2 mạnh 40 lần | 0 | 7 |

Khi biên độ cơ bản 0,01 và bội 2 là 0,4, chu kỳ ngắn chi phối. p95 sai số tuyệt đối giảm từ 1200,39 xuống 0,39 cent ở ca sạch. Thêm nhiễu, cả hai sai một quãng tám trên 48 khung. Khi rung, p95 là 7,65 cent cho cả hai.

## D. Kiểm chứng

~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
node --check PROTOTYPE/lab/pitch-candidate.cjs
node --check PROTOTYPE/lab/phrase-benchmark.cjs
node PROTOTYPE/lab/phrase-benchmark.cjs
~~~

Mã thoát 0. Đã xác nhận hai nốt MIDI 63 và 65 cùng chữ ở 1100–2600 ms, đổi tại 2000 ms. Quét tâm khung 1976–2023 ms bước 1 ms, pha liên tục trong từng khung. Cả hai trả null tại 1997–2011 ms ở ca đổi nốt thường. Đây là quét tổng hợp, không mô phỏng lịch gọi 9 ms hay ô so sánh 10 ms.

## E. Bằng chứng

[JSON từng khung và mã SHA-256 trước/sau](../../test-results/swarm05/05/run-ssHv0t/results.json). 480 đầu ra gốc trong Edge khớp Node với dung sai 0,000001 Hz hoặc cùng null. Seed nhiễu 5005 cộng chỉ số khung.

## F. Cải tiến

Giữ ca sin cao làm đối chứng hạ nhầm quãng. Bộ thử báo lỗi nếu số khung đúng của ứng viên giảm ở bất kỳ nhóm nào hoặc ca âm cơ bản yếu sạch không cải thiện.

## G. Giới hạn

Chỉ PCM tổng hợp, không mở mic. Chưa đo giọng thật, tải ứng viên, điểm hai lượt, đường thu hoặc KT04. 48 vị trí chuyển nốt dùng pha khác nhau, không suy ra thời lượng mất giọng thực.

## H. Tiếp theo

Không thiếu đầu vào DSP05. Chưa đề nghị tích hợp. 05 và 06 cần kiểm tra thêm tỷ lệ họa âm, nhiễu và đổi nốt trên tập độc lập trước khi 03 rà phương án.
