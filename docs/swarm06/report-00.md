# PM06 · 00 PM · Tổng hợp tiêu chí

REVIEW_REQUIRED · F02 còn mở. Chưa dùng kết quả web làm bằng chứng người tập đạt D01.

## A. Phạm vi và phiên bản

Theo [phiếu 06](README.md), [REV06](../swarm05/09.md) và [ARC06](report-03.md). Windows, nhánh docs/U01-practice, HEAD 5db665c và tệp làm việc ngoài commit. Edge headless 159.0.4402.78 ngoại tuyến 390×844, Node 24.19.0, Playwright 1.62.1. So với bản PM05, compare.js, evaluate.cjs và take-contract.cjs thay đổi. Sáu SHA-256 ổn định trong [lần chạy cuối](../../test-results/swarm06/00/current.log).

## B. Đã thực hiện

00 viết [kiểm tra độc lập](../../test-results/swarm06/00/check.cjs) và chạy lại bộ hợp đồng. Chỉ ghi báo cáo này và bằng chứng riêng. Không thay đổi mã chung.

## C. Tiêu chí và kết quả

| Mục | Kỳ vọng và quan sát trên bản cuối | Kết luận |
|---|---|---|
| F01 · so cùng thời điểm | Mây có 66/110 ô mỗi lượt nhưng chỉ chung 22 ô. Cả hai chiều mất đầu/cuối đều báo thiếu, không báo tiến bộ. Chung 65/110 bị loại, 66/110 cho mức giảm đúng 60 cents ở đối chứng. Hai lượt giống nhau hiện Không đổi | Đạt các ca tổng hợp. Ngưỡng chung 60% vẫn thử nghiệm |
| F02 · mất quan sát | Chặn UI 2350 ms sau khi có stream ảo. Đồng hồ từ −2010,67 tới +349,33 ms. Cả 34 ô trọn đầu đều rỗng. Track ended sau dừng. tick chỉ đọc cửa sổ mới nhất, chưa tách mất quan sát khỏi không có giọng | Tái hiện P1. Không chứng minh phát sinh tiến bộ giả trong lần này |
| F03 · sát biên | Giảm 19,96 hiển thị dưới 20. Giảm 20 và 20,04 hiển thị 20,0 và nhận đúng hướng | Đạt ba ca |
| F04 · thiếu giọng | Thiếu lượt 1, lượt 2 hoặc cả hai đều chỉ đúng lượt | Đạt ba ca. Chưa phân loại nguyên nhân kỹ thuật |
| Đổi mic | Hai mã đầu vào khác nhau yêu cầu hát lại | Đạt ca giả lập. Bí danh không đổi chưa chứng minh cùng thiết bị |

## D. Cách chạy từ gốc bằng PowerShell

~~~powershell
$d = Get-Item test-results/swarm06/00
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
$env:TMP=$env:TEMP=$d.FullName
node --test PROTOTYPE/lab/take-contract.test.cjs
node "$d/check.cjs"
~~~

## E. Bằng chứng

[Hợp đồng](../../test-results/swarm06/00/contract.log) đạt 43/43. [Edge](../../test-results/swarm06/00/current.log) đạt 12 kiểm tra văn bản kết quả bằng ô tổng hợp đưa thẳng vào comparePair, không qua DSP. F02 dùng thiết bị giả và ghi quan sát riêng, không tính vào 12 ca. Mã thoát 0 không đóng F02.

## F. Kiểm soát phiên bản

Loại [lần đầu](../../test-results/swarm06/00/check.log) do HTML đổi giữa lúc chạy. [Lần kế](../../test-results/swarm06/00/recheck.log) có 33 ô rỗng nhưng hai module sau đó thay đổi. Đã chạy lại và đối chiếu hash với bản kiểm hợp đồng. Chỉ dùng current.log cho kết luận hiện tại.

## G. Chưa xác minh

Chưa chạy toàn bộ runner, chưa kiểm lại reset, quyền riêng tư trọn luồng, đổi thiết bị thật, giọng người, sai số DSP hoặc độ trễ vật lý. Không mở mic vật lý. KT04, BM02, BM03 trên iPhone BLOCKED, cần 08 và 04 cung cấp thiết bị và bản ký để 05–07 đo theo [READINESS](../READINESS.md).

## H. Điều kiện nghiệm thu tiếp theo

04 và 05 phân biệt mất mẫu kỹ thuật với im lặng. 06 thử nghẽn đầu, giữa và cuối chữ bằng tín hiệu ổn định, đối chiếu với lượt không nghẽn và kiểm không kết luận tiến bộ khi dữ liệu không đáng tin. 07 kiểm dừng, hủy và xóa dữ liệu trên bản ghép. 09 rà lại theo hash. 01 và 06 trình PO chốt cách tính trên ô chung, ngưỡng và quy trình thử người theo [PRD](../PRD.md). Chỉ đánh giá D01 khi người tập tự chọn chữ và hướng trước lượt hai, giữ nguyên cấu hình, có số đo thật và PO xác nhận.
