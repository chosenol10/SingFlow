# BA08 · Chat 01 · REVIEW_REQUIRED

## A. Phạm vi
Từ [trang chính](../../PROTOTYPE/index.html) chọn **Hát cả câu · So sánh hai lượt →** để vào [Mây qua đồi](../../PROTOTYPE/phrase.html). Rà lời hướng dẫn nghe mẫu trước lượt hát đầu tiên. Không sửa mã chung.

## B. Kết luận
Điều khiển nghe, tạm dừng, tiếp tục và dừng hoạt động trong ca thử web. **0 lần gọi mic**. Cần sửa lời hướng dẫn để người mới biết khi nào vào hát và phân biệt quyền mic với lỗi phát.

## C. Phát hiện và lời thay thế đề xuất

| Ưu tiên | Quan sát | Đề xuất cho 02/04 |
|---|---|---|
| P1 · [Đang nghe](../../test-results/swarm08/01/run01/playing.png) | Chữ đã sáng, ca thử đang ở “bay”. Tiêu đề nhắc hát theo chữ sáng sau đếm, nhưng mẫu không đếm. Khung vẫn ghi “Sẵn sàng”, nút Bắt đầu hát bị khóa và lời nhắc cấp mic vẫn hiện | Hướng dẫn đầu trang “Bấm Nghe câu mẫu để nghe giai điệu và xem lời. Khi mẫu kết thúc, bấm Bắt đầu hát. Chờ đếm 2, 1 rồi hát theo chữ sáng.” Trong lúc nghe, thay “Sẵn sàng” bằng “Đang nghe mẫu”, ẩn nhắc quyền, giữ “Mic đang tắt” |
| P2 · [Tạm dừng](../../test-results/swarm08/01/run01/paused.png) | Tiếp tục mẫu và Dừng mẫu cùng hiện. Sẵn sàng vẫn hiện dù chưa thể bắt đầu hát | “Bấm Tiếp tục mẫu để nghe tiếp hoặc Dừng mẫu để chuyển sang hát.” |
| P2 · [Hết câu](../../test-results/swarm08/01/run01/ended.png) | Nút hát đã mở nhưng hướng dẫn chỉ nhắc nghe lại | “Bấm Bắt đầu hát để thử hoặc Nghe câu mẫu để nghe lại.” Chỉ khi chuẩn bị hát mới nhắc “Nếu trình duyệt hỏi, chọn Cho phép để nhận hướng chỉnh.” |
| P2 · [Phát bị từ chối](../../test-results/swarm08/01/run01/denied.png) | Mô phỏng từ chối mở âm thanh, trang hướng tới loa dù chưa rõ nguyên nhân | “Không phát được mẫu. Bấm Nghe câu mẫu để thử lại. Nếu vẫn lỗi, kiểm tra quyền phát âm thanh và thiết bị đầu ra.” Không yêu cầu cấp mic để khắc phục |

## D. Kiểm chứng
Windows, Edge headless 159.0.4402.78, Playwright 1.62.1, Node 24.19.0, ngoại tuyến 390×844. Thiết bị giả, chặn getUserMedia trước khi tải. Đọc DOM và chụp tám trạng thái. Thời gian dưới đây là vị trí thanh tiến độ.

- BA08-1 PASS thao tác · Vào từ trang chính, bấm Nghe câu mẫu, chờ chữ “bay”. Nút hát khóa đúng. Lời nhắc chưa khớp như mục C.
- BA08-2 PASS · Tạm dừng giữ 1351,33 ms qua 350 ms. Tiếp tục đến “qua” ở 2711,33 ms. Hết tự nhiên và [dừng chủ động](../../test-results/swarm08/01/run01/stopped.png) đều xóa tô sáng, về 0 và mở nút hát.
- BA08-3 PASS phục hồi giao diện · Gọi suspend giữa câu cho [thông báo gián đoạn](../../test-results/swarm08/01/run01/interrupted.png). Sau đó ép resume từ chối. Cả hai lần trang trả nút Nghe câu mẫu và hiển thị nguyên nhân chung. Chưa thử phát thành công sau lỗi.

## E. Bằng chứng
HEAD 5db665c, docs/U01-practice. [Bảy SHA-256](../../test-results/swarm08/01/run01/inputs.log) khớp tệp chung sau thử. [Kịch bản](../../test-results/swarm08/01/run01/probe.cjs) · [Nhật ký](../../test-results/swarm08/01/run01/log.txt) exit 0 · [Trang lúc mở](../../test-results/swarm08/01/run01/entry.png). Chạy lại từ gốc với bản sao riêng để giữ ảnh cũ.

~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
$d="test-results/swarm08/01/"+[guid]::NewGuid().ToString()
Copy-Item test-results/swarm08/01/run01 $d -Recurse
node "$d/probe.cjs"
~~~

## F. Hồi quy đề xuất
Khi nghe hoặc tạm dừng trước lượt 1, không hiện “Sẵn sàng” hay lời mời cấp mic. Chỉ hướng dẫn bấm nút đang dùng được. Sau dừng, hướng dẫn theo đúng lượt hiện tại.

## G. Giới hạn
Không đo âm loa, đồng bộ vật lý, hành vi người mới, giọng thật hay iPhone. Không xác nhận KT01–04 hoặc BM02–03. Không thử luồng hát.

## H. Tiếp theo
02 rà lời, 04 đồng bộ trạng thái, 06 thử lại trước lượt 1 và sau khi chọn chữ ở lượt 2. Giữ nguyên quyền nghe mẫu khi chưa cấp mic.
