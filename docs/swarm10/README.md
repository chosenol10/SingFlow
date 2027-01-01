# SW10 · Nghe chậm câu mẫu

Ngày 30/12/2026 · Bản thử web trên nền 5db665c. Mở [Mây qua đồi](../../PROTOTYPE/phrase.html), chọn 0,5×, 0,75× hoặc 1× rồi bấm Nghe câu mẫu. Bật Lặp câu mẫu để nghe nhiều vòng. Khi đang lặp, đổi tốc độ để phát lại từ đầu câu. Tạm dừng sẽ khóa tốc độ. Hai lượt hát vẫn ở 1×.

## Tích hợp 10 báo cáo

- 00, 01 và 02 xác định rủi ro, hướng dẫn và bộ chọn trong phrase.html. Điều phối bổ sung 0,5× theo bước 05.
- 03, 04 và 05 đối chiếu lịch nốt, thời gian lời và vòng lặp trong compare.js. Phát hiện 09 ở bản HTML trước khi tích hợp đã được xử lý bằng cách đọc tốc độ mỗi phiên.
- 06 bổ sung sample-follow.test.cjs. Ca đổi tốc độ chạy qua 0,5×, 0,75× rồi về 1×. Kiểm tra 07 về quyền mic và 08 về phạm vi runner được đối chiếu trên bản tích hợp.

## Bằng chứng bổ sung

Chạy `pwsh -NoProfile -File tools/verify-prototype.ps1` đạt [24/24 nhóm](../../test-results/swarm02/08/20261230-191416-592-dbbe1e40/summary.log), mã thoát 0. [Nhóm 24](../../test-results/swarm02/08/20261230-191416-592-dbbe1e40/24-sample-follow.log) đo 12 giây, 2 × 8 giây và 6 giây. Sai lệch lớn nhất giữa chuyển chữ DOM và đồng hồ Web Audio lần lượt 10, 28,67 và 22 ms. Không gọi mic hay mạng trong ca nghe mẫu.

Windows 10 build 19045, Edge headless 159.0.4402.78, Node 24.19.0, Playwright 1.62.1. Đặt NODE_PATH trỏ đến node_modules chứa Playwright.

- Chạy `node tools/check-sample-pcm.cjs` trên OfflineAudioContext 48 kHz. [30 phép đo](../../test-results/swarm02/08/20261230-191416-592-dbbe1e40/pcm.log) qua hai vòng mỗi tốc độ, sai số lớn nhất dưới 0,014 Hz so với tần số chuẩn làm tròn. Vùng giữa khoảng nghỉ im lặng ở cả sáu vòng.
- [Ca nghe 0,75× giữa hai lượt](../../test-results/swarm02/08/20261230-191416-592-dbbe1e40/PROTOTYPE/between.test.cjs) dùng WAV tổng hợp 300 Hz qua mic ảo Edge và AudioWorklet localhost. [Kết quả](../../test-results/swarm02/08/20261230-191416-592-dbbe1e40/between.log) giữ chữ Mây, hướng hạ và 600 ô lượt đầu. Hai lượt cùng 237,0 cents, kết luận không đổi.

Chưa xác minh M04 trên thiết bị, iPhone, mic thật hay D01 với người tập. SW10b đã chạy riêng node PROTOTYPE/sample-follow.test.cjs và node tools/check-sample-pcm.cjs trên Edge, đạt cả hai. Ca đổi từ 1× sang 0,5× giữ lặp, về chữ đầu và lên lịch vòng mới sau 12 giây. Kết quả 24 nhóm phía trên thuộc SW10 trước thay đổi này. Chờ dùng thử.
