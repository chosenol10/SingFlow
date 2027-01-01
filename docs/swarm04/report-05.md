# DSP04 · P0 · 05 Audio · REVIEW_REQUIRED

## A. Phạm vi

Windows 10.0.19045, i7-10850H, Node 24.19.0, Edge 159.0.4402.78, Playwright 1.62.1. HEAD 5db665c và bản làm việc pitch.cjs SHA-256 38cd55f3f0e32446a5c2a7ff25f22ce3e95a3f032d5d00bd53ee03bb651f74d4. Không sửa bộ đo hoặc trang mic.

## B. Thực hiện

[Bộ thử](../../PROTOTYPE/lab/voice-benchmark.cjs) chạy 16 ca × 40 khung × 2 tốc độ mẫu mỗi lần, seed 42005, mono Float32 4096 mẫu. Nguồn chuẩn 220 Hz có bốn bội biên độ 0,25 / 0,125 / 0,075 / 0,05. Nhiễu đều được chỉnh theo RMS từng khung. Rung 5 Hz ±50 cent. Đổi quãng liên tục pha ở 40 vị trí chia đều trong khung. Nhãn tại tâm khung. Đúng khi sai số tuyệt đối ≤50 cent trên toàn bộ 40 khung, kể cả khung bỏ sót trong mẫu số. Với im lặng, nhiễu riêng và ngoài dải, kỳ vọng null.

## C. Phát hiện

**Rủi ro cao khi hướng dẫn hát.** Với biên độ 0,01 ở 220 Hz và 0,4 ở 440 Hz, cả 80 khung bị nhận cao hơn một quãng tám. Mã dừng tìm khi đỉnh tương quan đầu ≥0,99, phù hợp với hiện tượng chu kỳ ngắn chi phối. Chưa đo riêng đóng góp của điều kiện này. Ngược lại, khi bỏ âm cơ bản nhưng còn bội 2, 3, 4, bộ đo đúng cả 80 khung.

| Ca | Đúng /40 tại 44,1 kHz | Đúng /40 tại 48 kHz |
|---|---:|---:|
| Họa âm chuẩn | 40 | 40 |
| Rung giọng | 40 | 40 |
| SNR +20 / +10 / 0 dB | 40 / 40 / 0 | 40 / 40 / 0 |
| 220 → 440 Hz | 21 | 22 |
| 440 → 220 Hz | 26 | 27 |
| Sin biên 80 / 1000 Hz | 18 / 11 | 12 / 21 |
| Sin ngoài dải 65 / 1100 / 2400 Hz | 40 / 40 / 40 | 40 / 40 / 40 |
| Im lặng / chỉ nhiễu | 40 / 40 | 40 / 40 |

Ở 0 dB và các ca sai tại biên, bộ đo trả null. Với đổi quãng, 64/160 khung lệch gần 1200 cent so với tâm. Khung chứa hai nốt nên kết quả phụ thuộc quy ước gán nhãn. p95 sai số tuyệt đối khi rung là 13,88 / 11,72 cent, khi SNR +10 dB là 9,54 / 14,12 cent theo thứ tự hai cột.

## D. Kiểm chứng

~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
node --check PROTOTYPE/lab/voice-benchmark.cjs
node PROTOTYPE/lab/voice-benchmark.cjs
~~~

Chạy hai lần thành công. Đối chiếu bằng deepEqual cho 1280 giá trị Hz hoặc null trùng nhau. Mã thoát 0 xác nhận phép thử chạy được và ca mic ảo đạt, không chứng nhận mọi ca F0 đúng. Dùng hrtime.bigint quanh từng lời gọi estimatePitch sau 64 lần làm nóng mỗi tốc độ, 640 lần đo mỗi dòng. p95 lấy hạng làm tròn lên.

| Lần · kHz | Trung vị ms | p95 ms | Max ms |
|---|---:|---:|---:|
| 1 · 44,1 | 3,49 | 9,97 | 30,15 |
| 1 · 48 | 2,94 | 8,63 | 10,25 |
| 2 · 44,1 | 2,88 | 7,96 | 9,20 |
| 2 · 48 | 4,41 | 14,52 | 39,27 |

Edge ngoại tuyến dùng thiết bị ảo với WAV tổng hợp 220 Hz có họa âm. Cả hai lần trang báo 220,0 Hz, 0 cent, 48 kHz, 4096 mẫu. Track đã kết thúc sau thao tác dừng. Không mở mic thật.

## E. Bằng chứng

[JSON lần 1](../../test-results/swarm04/05/run-9JxB3b/results.json) · [Ảnh 1](../../test-results/swarm04/05/run-9JxB3b/virtual.png) · [JSON lần 2](../../test-results/swarm04/05/run-IsVHZl/results.json) · [Ảnh 2](../../test-results/swarm04/05/run-IsVHZl/virtual.png). Mỗi JSON gồm số đo từng khung và SHA-256 đầu vào trước, sau.

## F. Cải tiến

Giữ riêng thống kê mất F0 và lệch quãng. Mỗi lần chạy tự tạo thư mục bằng chứng mới. Dùng cùng seed để so lần sửa sau.

## G. Giới hạn

Ma trận chạy trực tiếp trên Node. Edge chỉ xác minh một nốt ảo tại lúc hiện đúng. Thời gian xử lý chưa gồm thu, ngưỡng RMS của trang, lịch cập nhật 50 ms và vẽ. Bản thân 4096 mẫu trải dài 92,88 hoặc 85,33 ms. Chưa đo độ trễ vật lý, giọng thật, lọt đệm hay KT04.

## H. Tiếp theo

Không có chặn DSP04. Đề nghị 05 và 06 ưu tiên kiểm thử hồi quy âm cơ bản yếu, chuyển nốt và biên dải trước khi đổi thuật toán. PO và 01 cần chốt mức chấp nhận bỏ sót và gợi ý sai, 08 xác nhận máy và đường âm trước thử thật.
