# PM08 · 00 PM · Nghe mẫu

REVIEW_REQUIRED · Các ca nghe mẫu đã chạy đạt trên Edge. Còn khác biệt khi hệ thống ngắt phát. Chưa nghiệm thu iPhone.

## A. Phạm vi

Theo [PRD](../PRD.md), kiểm luồng nghe ở [trang chính](../../PROTOTYPE/index.html) và [trang hát câu](../../PROTOTYPE/phrase.html). Trang chính và [phrase.js](../../PROTOTYPE/phrase.js) cùng đặt năm nốt ở 0, 1100, 2000, 2600, 4600 ms và kết thúc ở 6000 ms. [compare.js](../../PROTOTYPE/compare.js) điều khiển phát mẫu trên trang câu.

## B. Công việc

00 PM chỉ ghi báo cáo này và [test độc lập](../../test-results/swarm08/00/listen.cjs) cùng log riêng. Mở từng trang trực tiếp qua file, chặn getUserMedia trước khi tải, bật thiết bị giả, không dùng mic thật.

## C. Phát hiện

PM08-01 · P2 · Khi ép AudioContext.suspend() trong lúc phát, trang chính cho bấm Tiếp tục và đồng hồ chạy qua 659 ms. Trang câu đóng context, trả về 0 và báo nghe lại từ đầu. Khi người dùng chủ động tạm dừng, trang câu vẫn tiếp tục đúng vị trí. Đây là khác biệt hành vi, chưa có căn cứ coi là vi phạm PRD. Đề xuất 01 và 02 ghi rõ kỳ vọng khi bị ngắt, 04 và 06 giữ ca hồi quy theo quyết định.

## D. Kết quả đo

| Ca | Kỳ vọng và quan sát | Trạng thái |
|---|---|---|
| Mở âm thanh lỗi | Từ chối resume một lần trên trang câu. Trang báo lỗi, bấm nghe lại phát được | PASS |
| Tạm dừng | Vị trí 1351,3 ms và chữ bay đứng yên trong 300 ms. Nút hát bị khóa. Sau tiếp tục, nốt thứ hai của bay vẫn sáng chữ bay ở 2180,7 ms | PASS |
| Chữ và nghỉ | Qua ở 2810 ms, không sáng chữ ở 4431,3 ms, đồi ở 4831,3 ms. Hết câu trở về 0, mở lại nút hát | PASS |
| Phát lại | Ba lần khởi động lại từ Mây. Dừng bằng nút, ngắt hệ thống và pagehide tổng hợp lần lượt đóng context cũ, bỏ sáng và mở nút hát | PASS |
| Quyền | Không ghi nhận gọi mic, HTTP(S) hoặc lỗi trang trong hai luồng thử | PASS |

## E. Tái hiện và bằng chứng

Windows, nhánh docs/U01-practice, HEAD 5db665c. Edge headless 159.0.4402.78 ngoại tuyến 390×844, Node 24.19.0, Playwright 1.62.1. [Log gốc](../../test-results/swarm08/00/run.log) có SHA-256 bốn tệp không đổi trước và sau, mã thoát 0. Chạy từ gốc bằng PowerShell.

~~~powershell
$d=Get-Item test-results/swarm08/00
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
$env:TMP=$env:TEMP=$d.FullName
node "$d/listen.cjs"
~~~

## F. Đề xuất kiểm thử

Giữ riêng ca tạm dừng chủ động và ngắt hệ thống. Kiểm đồng thời trạng thái nút hát, chữ đang sáng, đồng hồ và context cũ. Các mốc lấy mẫu trên giao diện không đo được sai lệch âm thanh vật lý.

## G. Chưa xác minh

Chỉ nghe hết một câu trên trang câu rồi khởi động lại ba lần và ngắt sớm. Chưa đo chồng tiếng bằng PCM, loa, Bluetooth, trễ vật lý, chuyển nền thật hay chạy toàn bộ hồi quy. Không suy ra đạt KT01–03, BM01, PL01 trên iPhone.

## H. Tiếp theo

05 và 06 đối chiếu PCM khi phát lại và đồng bộ bằng dấu ngoài trên thiết bị. 09 rà đúng phiên bản. PO dùng thử và xác nhận trước khi chuyển bước.
