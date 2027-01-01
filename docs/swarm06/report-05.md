# SWARM 06 · Chat 05 · Audio

REVIEW_REQUIRED · F01 không tái hiện trên bản hiện tại. Phát hiện P1 về tiến bộ giả do nhận sai quãng tám.

## A. Phạm vi

Đối chiếu [F01 và F02](../swarm05/09.md), [DSP05](../swarm05/report-05.md) và [quy tắc ô chung](README.md). Windows 10.0.19045, Node 24.19.0, Edge 159.0.4402.78, Playwright 1.62.1, HEAD 5db665c cùng bản làm việc. SHA-256 rút gọn của pitch.cjs là 38cd55f3f0e3, evaluate.cjs là 6e88aa8149aa.

## B. Cách đo

[Probe](../../test-results/swarm06/05/probe.cjs) gọi guidance của trang trên PCM tổng hợp 2048 mẫu, 48 kHz, tâm mỗi ô 10 ms của chữ Mây, MIDI 60. Sau đó bỏ một số ô và gọi comparePair với hướng hạ. Edge ngoại tuyến cấu hình thiết bị giả. Không gọi mic.

## C. Phát hiện P1

Hai lượt cùng F0 đúng đích 261,626 Hz, bội hai biên độ 0,4. Chỉ tăng biên độ âm cơ bản từ 0,01 lên 0,25. Kỳ vọng không đổi. Trang báo giảm 1200,0 cent và xác nhận hát sát hơn ở cả 110 và 66 ô chung. Phù hợp lỗi nhận bội hai thành F0 ở DSP05. Độ phủ chung đủ vẫn có thể chứa F0 sai.

## D. Kết quả

| Ca | Ô chung trên 110 | Thực tế |
|---|---:|---|
| Cùng đường lệch +100 rồi +10 cent, 55 ô mỗi đoạn | 110 | Không đổi |
| Giữ 66 ô đầu và 66 ô cuối, thử cả chiều đảo | 22 | Cả hai báo thiếu dữ liệu |
| +90 → +35 cent | 65 | Thiếu dữ liệu |
| +90 → +35 cent | 66 và 110 | Đều giảm đúng 55,0 cent |
| Chỉ đổi họa âm | 65 | Thiếu dữ liệu |
| Chỉ đổi họa âm | 66 và 110 | Cả hai báo tiến bộ giả |

## E. Tái hiện

~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
node test-results/swarm06/05/probe.cjs
~~~

[Kết quả 9 ca và mã đầu vào](../../test-results/swarm06/05/run-R8p3PR/results.json). Sáu tệp khớp trước và sau. Mã thoát 0 kiểm tra điều kiện phủ và đối chứng. Lỗi họa âm xác định bằng đọc kết quả. Loại lần run-zEaWV0 vì HTML thay đổi trong lúc chạy.

## F. Cải tiến

Đề nghị thêm hai ca cùng F0 đổi âm sắc vào hồi quy. Tách số ô có quan sát khỏi số ô có F0 tin cậy.

## G. Giới hạn

Mô phỏng mất ô sau DSP. Chưa đo nghẽn luồng UI F02, thời gian vật lý, mic người thật hay KT04. Không suy ra tỷ lệ lỗi ngoài thực tế.

## H. Tiếp theo

05 và 06 kiểm tra ứng viên trên nhiều tỷ lệ họa âm và nhiễu. 01 và 04 xem xét ẩn khẳng định tiến bộ khi nghi nhầm quãng tám. Chưa thay mã chung.
