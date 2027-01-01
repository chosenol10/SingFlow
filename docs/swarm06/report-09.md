# SWARM 06 · 09 · REVIEW_REQUIRED

**Chưa dùng kết quả để nghiệm thu D01.** Ca F01 cũ đã được chặn. Vẫn có thể đảo kết luận về hướng tự chọn chỉ bằng cách bỏ bớt dữ liệu ở lượt hai.

## A. Phạm vi

WEB05 trên Windows, Edge headless 159.0.4402.78 ngoại tuyến 390×844, Playwright 1.62.1 và Node 24.19.0. HEAD 5db665c có bản thảo. [README](README.md) quy định sai số trên ô chung. [PRD](../PRD.md) mục 3 xét hướng theo lượt đầu. Cần phân biệt hai phép đo này.

## B. Đã làm

Đối chiếu [REV06](../swarm05/09.md), [ARC06](report-03.md), chạy lại ca cũ và bổ sung đối chứng đổi độ phủ. Chỉ ghi báo cáo này và thư mục bằng chứng riêng. Lần cuối 29/12/2026 10:16 UTC, SHA-256 rút gọn phrase.html d161a307, phrase.js aacff169, compare.js d5493f63, pitch 38cd55f3, evaluate b2a87ee7, take-contract 35aeef20. Sáu tệp không đổi trong mỗi lần thử.

## C. Phát hiện

**S06-09-1 · P1 · Mở.** Chọn hạ cho chữ Mây. Lượt một gồm 40 ô đầu +100 cents và 70 ô sau −100. Trung vị có dấu toàn lượt là −100, cần nâng. Lượt hai đúng đích ở mọi ô đo được.

| Thay đổi duy nhất ở lượt hai | Trung vị lượt một trên ô chung | Kết quả quan sát |
|---|---:|---|
| Có đủ 110 ô | −100 | [Hướng chưa khớp](../../test-results/swarm06/09/run-Ti8rzz/signFull.png) |
| Chỉ còn 66 ô đầu, vừa đủ 60% | +100 | [Đúng hướng và sát nốt hơn](../../test-results/swarm06/09/run-Ti8rzz/signPartial.png) |

Cả hai giảm 100 cents thật trên ô chung. Điều bị đảo là nhận xét về hướng chọn trước lượt hai. evaluate tính cả bias và error sau sharedBins. 01 và PO cần chốt cách đánh giá hướng. Đề xuất 03 và 05 cố định hướng theo lượt một, dùng ô chung cho mức giảm, báo cần xem lại nếu hai hướng trái nhau. 06 kiểm cả trường hợp đảo dấu.

## D. Kết quả kiểm tra

| Ca | Kỳ vọng và thực tế |
|---|---|
| F01 | Hai lượt giống nhau đủ ô báo không đổi. Mỗi lượt có 66/110 ô nhưng chung 22/110 thì báo thiếu dữ liệu, không còn báo giảm 90 cents. Đạt ca cũ |
| F02 · P1 mở | Chặn UI 2350 ms sau khi mở mic ảo. tick từ −2021,33 tới +349,33 ms. 34 ô đầu rỗng. Chưa phân biệt nghẽn với thiếu giọng. 04 và 05 cần ghi khoảng mất mẫu và kiểm lại khi nghẽn giữa chữ |
| F03, F04 | 80 → 60,04 hiển thị dưới 20. Thiếu lượt 1, lượt 2 hoặc cả hai được phân biệt. Đạt các ca cũ |
| Đổi mã mic và mute | Khác mã ẩn kết quả, xóa tiêu đề và nhận xét. Mute tổng hợp trên track ảo làm track ended, không còn session hoặc lượt trước, kết quả ẩn |
| Hợp đồng | 44/44 đạt. Không suy ra mọi kịch bản UI đã đạt |

## E. Lệnh và bằng chứng

Chạy PowerShell từ gốc. [Probe](../../test-results/swarm06/09/check.cjs) tạo thư mục ảnh mới. Mã 0 xác nhận các kiểm tra tự động trong probe, hai nhãn hướng được đối chiếu riêng từ log và ảnh.

~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
node --test PROTOTYPE/lab/take-contract.test.cjs
node test-results/swarm06/09/check.cjs
~~~

[Lần đầu](../../test-results/swarm06/09/audit.log) · [Lần kiểm lại sau tích hợp](../../test-results/swarm06/09/recheck.log) · [44 ca](../../test-results/swarm06/09/contract.log).

## F. Cải tiến

Thêm kiểm thử giữ nguyên lượt đầu và lựa chọn, thay mặt nạ thiếu dữ liệu lượt hai ở đầu và cuối. Không để lượt hai tự biến một lựa chọn sai thành đúng.

## G. Giới hạn

Ca so sánh đưa ô tổng hợp trực tiếp vào comparePair. Ca nghẽn và mute dùng Edge thiết bị giả. Chưa xác minh giọng người, thay phần cứng giữ nguyên bí danh, độ trễ vật lý hay iPhone. KT04, BM02 và BM03 trên iPhone vẫn BLOCKED.

## H. Tiếp theo

PO và 01 chốt quy tắc hướng trước khi dùng kết quả cho D01. 04–06 kiểm lại hai P1 trên cùng phiên bản. PO và 08 cung cấp bản cài và đường âm để đo thật khi được phép.
