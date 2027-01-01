# UX08 · 02 UX · REVIEW_REQUIRED

## A. Phạm vi
HEAD 5db665c. Windows, Edge headless 159.0.4402.78 ngoại tuyến 320×568, Node 24.19.0 và Playwright 1.62.1. SHA-256 của phrase.html, phrase.js, compare.js và index.html ổn định trong [lần kiểm lại](../../test-results/swarm08/02/recheck.log).

## B. Thực hiện
Đọc luồng tô chữ và phát mẫu. Thử nghe, dừng, tiếp tục nếu có, ngắt AudioContext giữa câu, phát lại và đợi hết. Chặn getUserMedia trước khi mở trang. Chỉ ghi báo cáo và thư mục bằng chứng.

## C. Phát hiện
- P1 · phrase.html. Bấm Nghe câu mẫu, gọi suspend khi chữ “bay” đang sáng. Sau 450 ms, trang xóa tiến độ và bỏ sáng, hiện “Sẵn sàng” và hướng dẫn cấp mic giống lúc dừng tay và hết câu. compare.js gọi stopSample cho cả ba trường hợp. Người tập không thấy lý do mẫu bị cắt hay biết phải nghe lại từ đầu.
- P2 · Trong lúc phát, nút ghi “Dừng mẫu” nhưng cue vẫn ghi “Sẵn sàng” và status nói về mic. Khi thử lại sau lỗi resume, lời chạy đúng nhưng cue vẫn như cũ. Dừng mẫu đặt lại từ đầu, không có tạm dừng giữ vị trí trên trang này.

## D. Kết quả
| Ca | Kỳ vọng và quan sát |
|---|---|
| Lời ở cả hai trang | PASS 12/12 điểm lấy mẫu. 250 ms Mây, 1300 và 2200 bay, 2900 qua, 4450 không tô, 4900 đồi |
| Dừng chủ động | PASS theo chức năng nút. phrase bỏ sáng và về 0. index giữ “bay”, hiện Tiếp tục và không còn nguồn trong danh sách |
| Ngắt giữa câu | FAIL phản hồi trên phrase. index báo gián đoạn và cách tiếp tục, giữ chữ |
| Lỗi mở âm thanh trên phrase | Từ chối resume lần đầu bằng script, thấy thông báo lỗi, bấm nghe lại thì tiến độ qua 500 ms với chữ Mây |
| Quyền và lỗi trang | 0 lần gọi mic và 0 lỗi trang trong cả hai luồng |

## E. Bằng chứng
[Đang phát](../../test-results/swarm08/02/edge-GcTby6/phrase-playing.png) · [Dừng tay](../../test-results/swarm08/02/edge-GcTby6/phrase-manual.png) · [Ngắt](../../test-results/swarm08/02/edge-GcTby6/phrase-interrupt.png) · [Hết câu](../../test-results/swarm08/02/edge-GcTby6/phrase-end.png) · [Ngắt trên index](../../test-results/swarm08/02/edge-GcTby6/index-interrupt.png).

## F. Tái hiện
~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
node test-results/swarm08/02/check.cjs
~~~
[Lần đầu](../../test-results/swarm08/02/run.log) đọc t cũ khi index đang mở lại âm thanh. [Script](../../test-results/swarm08/02/check.cjs) đã chờ đồng hồ running và vị trí dưới 1 giây trước kiểm chữ đầu. Không kết luận lỗi lời từ lần đầu.

## G. Giới hạn
Đo DOM theo đồng hồ trang, không đo đồng bộ vật lý, âm chồng, mic thật hay iPhone. Chưa thử trạng thái đang chọn chữ sau lượt hát.

## H. Đề xuất
04 phân biệt đang nghe, dừng tay, hết câu và gián đoạn tại cue. Khi mất âm thanh báo “Mẫu bị ngắt. Bấm Nghe câu mẫu để nghe lại từ đầu.” Chỉ hiện chỉ dẫn mic ở bước hát. 06 kiểm tra lại bốn trạng thái bằng thao tác và trình đọc màn hình.
