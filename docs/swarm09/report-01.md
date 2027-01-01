# BA09 · Chat 01 · REVIEW_REQUIRED

## A. Phạm vi
Rà hướng dẫn [Lặp câu mẫu](../../PROTOTYPE/phrase.html) trước lượt hát đầu, đối chiếu [điều khiển phát](../../PROTOTYPE/compare.js). Không thay mã chung.

## B. Kết luận
Điều khiển lặp hoạt động trong luồng web đã thử. **P1 · Hướng dẫn người tập bấm nút bị khóa.** Khi lặp, mẫu tự quay lại đầu câu nên chờ hết câu cũng không mở nút hát. Người mới cần biết cách thoát vòng lặp.

## C. Lời đề xuất theo trạng thái

| Khi nào | Quan sát | Lời hướng dẫn đề xuất |
|---|---|---|
| [Đã chọn lặp](../../test-results/swarm09/01/run01/ready.png) | Chọn ô chưa tự phát | “Bấm Nghe câu mẫu để nghe lặp. Nghe mẫu không tính vào hai lượt hát.” |
| [Đang lặp](../../test-results/swarm09/01/run01/loop.png) | Vẫn hiện “Sẵn sàng” và “Khi muốn luyện hát, chọn Bắt đầu hát.” dù nút bị khóa | “Đang lặp câu mẫu. Bỏ chọn Lặp câu mẫu để nghe hết câu này hoặc bấm Dừng mẫu để chuyển sang hát ngay.” |
| [Tạm dừng](../../test-results/swarm09/01/run01/paused.png) | Tạm dừng chưa mở nút hát | “Bấm Tiếp tục mẫu để nghe tiếp hoặc Dừng mẫu để chuyển sang hát.” |
| [Bỏ lặp khi đang dừng](../../test-results/swarm09/01/run01/unchecked.png) | Thông báo không đổi | “Đã tắt lặp. Bấm Tiếp tục mẫu để nghe hết câu này.” |
| [Dừng khi còn chọn lặp](../../test-results/swarm09/01/run01/stopped.png) | Ô vẫn được chọn nhưng lời nhắc chỉ nói nghe lại | “Đã dừng mẫu. Bấm Bắt đầu hát để luyện. Nếu nghe lại, mẫu vẫn lặp.” |

## D. Kiểm tra
Windows · Edge headless 159.0.4402.78 · Node 24.19.0 · Playwright 1.62.1 · ngoại tuyến 390×844. Thiết bị giả, chặn getUserMedia. Các mốc dưới là vị trí trên thanh tiến độ.

- BA09-1 PASS · Mặc định tắt. Bật lặp rồi phát, [đồi](../../test-results/swarm09/01/run01/endWord.png) ở 4711 ms về Mây ở 10 ms vòng kế. Vẫn LƯỢT 1 / 2.
- BA09-2 PASS · Tạm dừng rồi bỏ chọn giữ mốc 170 ms. Tiếp tục đến [bay](../../test-results/swarm09/01/run01/last.png) ở 1402 ms, [hết câu](../../test-results/swarm09/01/run01/ended.png) trả về 0 và mở nút hát.
- BA09-3 PASS · Phát lại, bật lặp giữa câu và bấm Dừng mẫu. Về 0, ô lặp vẫn chọn, nút hát mở. Không ghi nhận gọi mic.
- BA09-4 FAIL khi rà lời · Trong lúc lặp và tạm dừng, lời mời bấm Bắt đầu hát không khớp trạng thái nút. Exit 0 của script chỉ xác nhận các kiểm tra tự động.

## E. Bằng chứng
HEAD 5db665c. [Sáu SHA-256](../../test-results/swarm09/01/run01/inputs.log) khớp nguồn chung sau chạy. [Log](../../test-results/swarm09/01/run01/log.txt) · [Kịch bản](../../test-results/swarm09/01/run01/check.cjs). Tái hiện từ gốc trên bản sao mới để giữ ảnh cũ.

~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
$d="test-results/swarm09/01/"+[guid]::NewGuid().ToString()
Copy-Item test-results/swarm09/01/run01 $d -Recurse
node "$d/check.cjs"
~~~

## F. Hồi quy
Chỉ mời bấm nút hát khi nút khả dụng. Phân biệt lượt hát với số vòng nghe. Không tự xóa lựa chọn lặp chỉ để khớp lời cũ.

## G. Giới hạn
Chưa đo âm chồng, độ trễ vật lý, 20 vòng, hành vi người mới, lượt hát thứ hai hoặc iPhone. Chưa nghiệm thu M05.

## H. Tiếp theo
02 rà câu chữ, 04 đồng bộ trạng thái, 06 thử lại khi bật và tắt lặp trước cả hai lượt hát.
