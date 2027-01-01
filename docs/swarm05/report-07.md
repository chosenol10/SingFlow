# SEC05 · 07 Security · REVIEW_REQUIRED · 29/12/2026

## A. Phạm vi
[Hai lượt](../../PROTOTYPE/phrase.html) trên Windows, Edge headless 159.0.4402.78, Node 24.19.0, Playwright 1.62.1. HEAD 5db665c. Sáu tệp ứng dụng ngoài commit có SHA-256 trong log.

## B. Thực hiện
Thêm [test riêng](../qa/phrase-privacy.cjs) và bằng chứng. Xác nhận cờ thiết bị giả trước khi mở trang file cục bộ. Dùng tín hiệu giả tích hợp của Edge. Không thay đổi ứng dụng.

## C. Lỗi tái hiện 2/2
**FAIL khi xóa kết quả**. Hát giả đủ lượt một, chọn chữ và hướng, hoàn tất lượt hai rồi bấm Làm lại từ lượt 1. [resetPair](../../PROTOTYPE/compare.js) xóa previous, lựa chọn và metrics, ẩn result nhưng để lại văn bản trong headline và verdict. Mã chạy trong trang vẫn đọc được chữ và nhận xét cũ. Không quan sát thấy ghi ra đĩa hay gửi các giá trị này qua các kênh theo dõi.

## D. Xác minh
Từ gốc repo trong PowerShell, không cần build.

~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
node docs/qa/phrase-privacy.cjs
~~~

Mã thoát 1 do còn 2 trường văn bản, kỳ vọng 0. Mở và nghe mẫu có 0 lần gọi mic. Hủy khi chờ rồi trả luồng muộn, ẩn, pagehide, đổi thiết bị và hai lượt hoàn tất đều dừng track, tổng 6/6 ended. Hiện lại không tự mở mic. Bộ đệm mẫu đã kiểm tra chứa toàn số 0 sau dừng. Không ghi nhận kết nối ngoài, ghi âm, lưu trữ hay console trong phạm vi thử.

## E. Bằng chứng
[Lần đầu](../../test-results/swarm05/07/run-yIB564/privacy.json) và [lần xác nhận](../../test-results/swarm05/07/run-R5XmSK/privacy.json) cùng sáu mã băm đầu vào. Lần sau kiểm tra mã băm đầu và cuối trước khi đánh giá lỗi reset.

## F. Kiểm soát
Đối chứng riêng chặn 7/7 lệnh. Theo dõi API mạng, MediaRecorder, DOM Storage, cookie, IndexedDB và Cache Storage. Chỉ lưu số đếm và metadata kỹ thuật, không ghi âm, định danh thiết bị hoặc nội dung kết quả.

## G. Giới hạn
Môi trường ngoại tuyến. Giả lập sự kiện ẩn, rời trang, đổi thiết bị và trì hoãn trả stream. Không kiểm toán toàn bộ bộ nhớ, ổ đĩa hoặc tác vụ ngoài phiên. BM02–03 iOS còn BLOCKED, chưa có phép đo trên iPhone.

## H. Tiếp theo
Đề nghị người phụ trách compare.js xóa textContent của cả hai phần tử khi reset. 07 và 06 chạy lại, yêu cầu resetResidue.text bằng 0 và giữ toàn bộ kiểm tra track. PO và 08 xác nhận thiết bị, 04 cung cấp bản iOS để thử riêng.
