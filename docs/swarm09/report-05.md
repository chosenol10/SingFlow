# SWARM 09 · Chat 05 · Audio

REVIEW_REQUIRED · Đạt các ca lặp đã thử trên Edge.

## A. Phiên bản

Windows 10.0.19045, Node 24.19.0, Edge 159.0.4402.78, HEAD 5db665c. Tính năng lặp xuất hiện trong lúc rà. Dùng hai lần chạy cùng tiền tố SHA-256 compare.js da439e7c2408, phrase.html 73f5a04aca09, phrase.js 1d22e768ed2d. Từng lần kiểm tra mã trước và sau.

## B. Thực hiện

Edge ngoại tuyến tắt tiếng, không gọi mic. Chọn lặp, nghe sang vòng hai, dừng, nghe lại và dừng. Đo riêng lịch thật trong compare.js bằng OfflineAudioContext mono tại 1×. Dùng rào kết xuất để gọi renderPosition ngay sau mỗi biên vòng, bỏ chọn lặp khi vào vòng 20.

## C. Phát hiện

Không phát hiện âm chồng hoặc mất nốt ở điểm nối trong phép đo. Lịch đầu mỗi vòng cách nhau 6 giây. Nốt đầu bắt đầu tại 0,03 s và 6,03 s. Trên UI, sau khi đồng hồ vượt 6,25 s, tiến độ hiện 220,67 ms của vòng hai. Dừng trả về 0 và giải phóng biến sampleAudio.

## D. Kết quả

| Tần số mẫu | Vòng | Đỉnh sai khác tuyệt đối so vòng 1 | Đỉnh trong nghỉ 4,4–4,6 s | Đỉnh sau vòng 20 |
|---|---:|---:|---:|---:|
| 44,1 kHz | 20 | 1,95 × 10⁻⁷ | 0 | 0 |
| 48 kHz | 20 | 4,94 × 10⁻⁸ | 0 | 0 |

So từng mẫu trên lưới cố định không căn lại từng vòng, ngưỡng 10⁻⁶. Đầu và cuối 100 ms mỗi vòng đều có đỉnh trên 0,05. Kiểm tra cả khoảng vòng 21 đã lên lịch.

## E. Tái hiện

~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
node test-results/swarm09/05/check.cjs
node test-results/swarm09/05/pcm.cjs
~~~

[Giao diện](../../test-results/swarm09/05/run-gcMQda/results.json) · [Kết xuất PCM](../../test-results/swarm09/05/pcm-pLhYXs/results.json).

## F. Cải tiến

Đợi mốc đồng hồ âm thanh thay cho chờ cố định 6,6 giây. Lần chờ cố định có lúc tiến độ mới đạt 5610 ms.

## G. Giới hạn

20 vòng là kết xuất ngoại tuyến, không chứng minh UI cập nhật đủ khi nghẽn. Chưa thử bỏ chọn sát biên, đo loa, iPhone hoặc nghiệm thu T05.

## H. Tiếp theo

Đề nghị 06 thử ngắt, tạm dừng và bật tắt lặp sát biên khi giao diện chịu tải. Không sửa mã chung.
