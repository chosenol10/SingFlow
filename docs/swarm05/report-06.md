# QA05 · Chat 06 · P0

## A. Phạm vi
REVIEW_REQUIRED · 29/12/2026, HEAD 5db665c. [QA05](README.md) kiểm tra trang phrase.html qua Web Audio, bộ đo F0, so sánh và UI. Windows 10.0.19045, Edge headless 159.0.4402.78, Node 24.19.0, Playwright 1.62.1.

## B. Đã thực hiện
[Bộ E2E](../../PROTOTYPE/phrase-variants.test.cjs) bấm hát, chờ hết câu, chọn chữ và hướng rồi hát lượt hai. Edge ngoại tuyến, thiết bị giả, thay getUserMedia bằng stream dao động 48 kHz cùng mã thiết bị giả. Không truy cập mic thật. Mỗi trang chạy một cặp, tối đa ba trang đồng thời.

## C. Kết quả UI
Không phát hiện sai khác với đáp án ở lần chạy này. Độ lệch đầu vào có dấu theo cents. Hai cột cuối là kết quả thực tế.

| Ca | Đầu vào và hướng | Kỳ vọng | UI | Phủ hai lượt |
|---|---|---|---|---|
| bay | −90 → −35, nâng | Giảm 55, đúng hướng | Giảm 55,0, đạt | 72% / 81% |
| rest | đồi +90 → +35, hạ | Giảm 55, đúng hướng | Giảm 55,0, đạt | 70% / 75% |
| wrong | bay −90 → −35, hạ | Giảm 55 nhưng sai hướng | Giảm 55,0, báo sai hướng | 70% / 81% |
| worse | đồi +80 → +115, hạ | Tăng 35 | Tăng 35,0, chưa đạt | 72% / 75% |
| below | đồi +90 → +71, hạ | Giảm 19 | Giảm 19,0, chưa đạt | 72% / 71% |
| above | đồi +90 → +69, hạ | Giảm 21 | Giảm 21,0, đạt | 72% / 75% |
| partial | bay −90 → −35, lượt hai chỉ nốt sau | Thiếu phủ | Ẩn số lượt hai và báo thiếu dữ liệu | 96% / 30% |

## D. Kiểm chứng
Chạy từ gốc bằng PowerShell. Cú pháp hợp lệ, **7/7 PASS**, mã thoát 0. Cả 14 track đều live khi hát và ended sau lượt, không có lỗi trang hoặc yêu cầu ngoài file được ghi nhận.

~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
node --check PROTOTYPE/phrase-variants.test.cjs
node PROTOTYPE/phrase-variants.test.cjs
~~~

## E. Bằng chứng
[Log, lịch tín hiệu, DOM, track và SHA-256](../../test-results/swarm05/06/edge-89AYl2/run.json). Bảy tệp đầu vào giữ nguyên hash trước và sau. [Ảnh từng ca](../../test-results/swarm05/06/edge-89AYl2/).

## F. Đáp án độc lập
Dùng tần số chuẩn nhân 2^(cents/1200), không gọi mã chấm để tính kỳ vọng. Cùng độ lệch trên cả hai nốt “bay” tại 1,1–2 và 2–2,6 giây. Kiểm chữ vẫn sáng ở cả hai nốt. Kiểm nghỉ không tô chữ rồi “đồi” ở 4,6–6 giây. Mức giảm bằng trị tuyệt đối đầu trừ trị tuyệt đối sau, kiểm sai số UI dưới 1 cent. Nốt thứ hai riêng lẻ chỉ chiếm 600/1500 ms, dưới 60% ngay cả khi thu đủ.

## G. Giới hạn
Phủ đo được thay đổi theo lịch xử lý. Chưa xác định nguyên nhân mất ô. Ca sát ngưỡng dùng 19 và 21 cents, chưa xác minh đúng 20 qua DSP. BLOCKED nghiệm thu KT04, BM02–03 và D01 trên người thật. Không chạy toàn bộ runner.

## H. Tiếp theo
04 và 05 rà độ phủ trên tín hiệu liên tục. PO chốt ngưỡng, quyền mời và máy, 08 xác minh cấu hình. 06 và 07 thử lại trên thiết bị được duyệt trước khi nghiệm thu.
