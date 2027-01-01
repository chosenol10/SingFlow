# DSP02 · Chat 05 Audio · P0 · REVIEW_REQUIRED

## A. Bối cảnh

[Phòng thử web](../PROJECT_OVERVIEW.md), mô-đun CommonJS độc lập. Áp dụng phần sin T01 của [phiếu đo](../dispatch/results/05.md). Không thay đổi iOS hoặc trang web.

## B. Đã làm

[pitch.cjs](../../PROTOTYPE/lab/pitch.cjs) xuất hàm có tên estimatePitch(samples, sampleRate). Nhận Float32Array mono chuẩn hóa và Hz, trả F0 80–1000 Hz hoặc null. Trừ DC, kiểm tra năng lượng, tự tương quan chuẩn hóa và nội suy parabol. Ngưỡng thử gồm khung tối thiểu 35 ms, RMS 0,001 và đỉnh 0,9. [Bộ thử](../../PROTOTYPE/lab/pitch.test.cjs) dùng thư viện chuẩn Node.

## C. Lỗi phát hiện

Lỗi quãng tám ảnh hưởng trực tiếp hướng chỉnh. Khi cộng sin 220 Hz biên độ 0,1 và 440 Hz biên độ 0,8, đỉnh mạnh đầu tiên cho khoảng 440,59 Hz. Đã xét thêm đỉnh gần gấp đôi chu kỳ nếu đỉnh đầu dưới 0,99 và tương quan cải thiện trên 0,01. Ca hồi quy sau sửa cho 219,99977 và 219,99951 Hz ở hai tốc độ mẫu tương ứng.

## D. Xác minh

Windows, Node v24.19.0, nền Git 5db665c và tệp đang làm. Từ gốc repo chạy PowerShell.

~~~powershell
node --check PROTOTYPE/lab/pitch.cjs
node --check PROTOTYPE/lab/pitch.test.cjs
node --test --test-reporter=tap PROTOTYPE/lab/pitch.test.cjs | Tee-Object -FilePath test-results/swarm02/05/pitch.tap
~~~

Kiểm tra cú pháp không báo lỗi. 16/16 ca PASS. Mỗi sin biên độ 0,5 dài 3 s, bỏ 200 ms đầu, cửa sổ 46 ms bước 10 ms. Mỗi cấu hình có F0 ở 276/276 khung. Trung vị và cực đại của trị tuyệt đối 1200 × log₂(F0 / Hz chuẩn) đều dưới 15 cent.

| Trung vị tuyệt đối (cent) | 110 Hz | 220 Hz | 440 Hz | 880 Hz |
|---|---:|---:|---:|---:|
| 44100 mẫu/s | 0,001777 | 0,001243 | 0,007221 | 0,003740 |
| 48000 mẫu/s | 0,000914 | 0,002443 | 0,006763 | 0,003293 |

Mỗi tốc độ mẫu trả null như kỳ vọng cho im lặng, DC, 100 khung nhiễu đều giả ngẫu nhiên hạt giống 42, khung ngắn, mẫu NaN và tốc độ mẫu lỗi. Kiểm tra mã cho thấy không gọi mic, mạng hay lưu PCM.

## E. Bằng chứng

[Nhật ký TAP](../../test-results/swarm02/05/pitch.tap) gồm số khung, trung vị, cực đại và kết quả từng ca. Chỉ chạy Node trên dữ liệu tổng hợp.

## F. Cải tiến

Giữ ca họa âm và kiểm tra đủ khung để phát hiện cả lỗi quãng tám lẫn bỏ sót. Không cần cài thêm gói.

## G. Giới hạn

Nguồn tuần hoàn như nhạc đệm vẫn có thể cho F0. Chưa đánh giá giọng thật, nhiễu phòng, tách nguồn, UI, trễ hay tải máy. Quy tắc họa âm mới kiểm tra trên một tỷ lệ biên độ. Chưa nghiệm thu KT04.

## H. Tiếp theo

Phần độc lập không bị chặn. 06 rà kết quả. Đo iPhone BLOCKED đến khi PO và 08 xác nhận máy, iOS, mic và đầu ra, 04 có bản cài. 05 và 06 đo theo [TESTING](../TESTING.md) trước khi chọn thuật toán.
