# SEC06 · 07 Security · PASS web · REVIEW_REQUIRED

## A. Phạm vi
[Đợt 06](README.md), Windows, Edge headless 159.0.4402.78, Node 24.19.0, Playwright 1.62.1. HEAD 5db665c, sáu SHA-256 đầu vào trong log không đổi suốt lần đạt.

## B. Thực hiện
[Bản thử độc lập](../../test-results/swarm06/07/phrase-privacy.cjs) dùng mic ảo ngoại tuyến. Kiểm tra có tiêu đề, nhận xét và hai thẻ số liệu trước khi bấm Làm lại từ lượt 1. Không sửa mã chung.

## C. Kết quả
[Đợt 05](../../test-results/swarm05/07/run-R5XmSK/privacy.json) còn hai trường văn bản ẩn. Nay cả hai trống, không còn cặp, lựa chọn hay thẻ số liệu. Không gọi mic khi mở hoặc nghe. Sáu track đầu kết thúc qua hủy chờ, ẩn, pagehide mô phỏng, đổi thiết bị và hai lượt. Tải lại thật khi track thứ bảy đang hoạt động cho kết quả 0 track sống, phiên đã đóng và bộ đệm mẫu toàn số 0 tại pagehide.

## D. Chạy lại từ gốc repo
~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
node test-results/swarm06/07/phrase-privacy.cjs
~~~

## E. Bằng chứng
[Log đạt](../../test-results/swarm06/07/run-woVzo3/privacy.json) ngày 29/12/2026 lúc 10:19 UTC, mã thoát 0. Ba lần trước không chuyển được số đo qua điều hướng bằng callback, CDP hoặc window.name. Giữ log riêng.

## F. Cách đo
Bộ thử ghi tạm bốn số đếm vào sessionStorage.sec06Exit khi pagehide và xóa sau khi đọc lại. Chỉ loại trừ bản ghi thử đúng định dạng. Không log âm thanh hoặc định danh. Không ghi nhận ứng dụng gửi mạng, ghi âm hoặc ghi lưu trữ qua kênh theo dõi.

## G. Giới hạn
Chưa xác minh rời sang miền khác, đóng trình duyệt, xóa vật lý mọi vùng RAM, mic thật hoặc iPhone. Không đánh giá lại F01–04 trong [rà soát 09](../swarm05/09.md).

## H. Tiếp theo
06 và 09 đối chiếu log khi tích hợp. BM02–03 iOS còn chờ bản ký và máy thật do 04 và 08 chuẩn bị.
