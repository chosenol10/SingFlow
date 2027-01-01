# UX03 · P1 · 02 UX · REVIEW_REQUIRED · 29/12/2026

## A. Phạm vi
[W09-2](../swarm02/09.md), nghe mẫu Web Audio trong [HTML](../../PROTOTYPE/index.html). HEAD 5db665c, đầu vào SHA-256 5CA532549B382D94A3085701981D0DDEA271BF54727C918B84110D97A0144F06.

## B. Thực hiện
Khi đồng hồ bị ngắt, vùng trạng thái hiện “Âm thanh bị gián đoạn. Nhấn ‘Tiếp tục’ để nghe tiếp.” Dừng thủ công vẫn hiện “Tạm dừng”. Rời trang khi nghe có lý do riêng. Giữ tên nút, cơ chế dừng nguồn, lịch phát và DSP.

## C. Nguyên nhân
Bản tích hợp đã dừng nguồn khi suspend nhưng dùng cùng thông báo với thao tác chủ động. Truyền lý do vào toggle và chỉ dùng role=status trong lúc báo ngắt để tránh đọc từng khung hình.

## D. Kiểm chứng
Windows, Edge headless 159.0.4402.78, Node 24.19.0. HTML độc lập. Chạy từ gốc, dùng thư mục mới khi thử lại.

~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
$d='test-results/swarm03/02'
$r="$d/run1"
$root=$PWD.Path
New-Item -ItemType Directory "$r/PROTOTYPE" -ErrorAction Stop
Copy-Item PROTOTYPE/index.html "$r/PROTOTYPE"
Push-Location $r
node ../ux03.cjs | Tee-Object ux.log
node "$root/PROTOTYPE/playback.test.cjs" | Tee-Object playback.log
Pop-Location
$env:SINGFLOW_SCREENSHOT="$r/simulation.png"
node PROTOTYPE/check.cjs | Tee-Object "$r/check.log"
node docs/qa/ui.cjs | Tee-Object "$r/ui.log"
~~~

| Ca | Thao tác và kỳ vọng | Kết quả |
|---|---|---|
| UX03-1 | Tập từ đầu → Nghe mẫu → Tạm dừng → Tiếp tục. Không báo ngắt khi dừng tay | PASS cả hai chiều rộng, hiện Tạm dừng và nút Tiếp tục |
| UX03-2 | Giữa câu gọi suspend, phục hồi context bằng script, chờ 800 ms. Không tự chạy | PASS thông báo riêng, 0 nguồn, giữ 1200,67 ms ở 320×568 và 1203,33 ms ở 390×844 |
| UX03-3 | Bấm Tiếp tục, chờ tiến hơn 200 ms. Trở về Nghe mẫu | PASS lần lượt 1463,67 và 1479,67 ms, 4 nguồn theo lịch. Không tràn ngang |
| P01–05 | Chạy nguyên bộ playback trên bản sao, gồm P05 tiếp tục sau suspend | PASS cả 5, P03 không ghi nhận gọi mic, HTTP hoặc lỗi trang |
| UI | check.cjs và ui.cjs, giữ bố cục và thao tác cũ | PASS 72 tổ hợp, luồng mô phỏng, dừng/tiếp tục SVG, quyền, lặp, ngân và nghỉ |

## E. Bằng chứng
[Bản sao và ảnh](../../test-results/swarm03/02/run1/) · [320 ngắt](../../test-results/swarm03/02/run1/suspended-320.png) · [320 tiếp tục](../../test-results/swarm03/02/run1/resumed-320.png) · [390 ngắt](../../test-results/swarm03/02/run1/suspended-390.png) · [390 tiếp tục](../../test-results/swarm03/02/run1/resumed-390.png). [UX](../../test-results/swarm03/02/run1/ux.log) · [Playback](../../test-results/swarm03/02/run1/playback.log) · [Bố cục](../../test-results/swarm03/02/run1/check.log) · [UI](../../test-results/swarm03/02/run1/ui.log). [SHA-256](../../test-results/swarm03/02/run1/hash.log) gốc trước và sau kiểm hồi quy khớp bản sao 0438745C8AD6D7F4461539A6EC9471AA9AFD95CFEAA8D2E4F6C7176507791EEB.

## F. Cải tiến
[ux03.cjs](../../test-results/swarm03/02/ux03.cjs) tách phục hồi đồng hồ khỏi thao tác người dùng, kiểm riêng vị trí và số nguồn, chụp bốn trạng thái mỗi kích thước.

## G. Giới hạn
Ngắt tổng hợp bằng AudioContext, chưa đo loa, cuộc gọi, đổi thiết bị, trình đọc màn hình hoặc iPhone. Nhánh ẩn trang đã sửa nhãn, chưa kích hoạt trong bộ UX03. Không suy ra độ trễ vật lý từ P03.

## H. Tiếp theo
Không thiếu quyết định cho UX03. 00 đối chiếu cùng mã HTML với WEB03 của 04 và SEC03 của 07 khi tích hợp. I01 vẫn chờ PO chốt D02/D03, 08 xác minh thiết bị và 01 phối hợp Content giao C01.
