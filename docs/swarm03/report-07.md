# SEC03 · 07 Security · 29/12/2026 · REVIEW_REQUIRED

## A. Phạm vi
Theo [đợt 03](README.md) và [rà soát đợt 02](../swarm02/09.md), kiểm tra riêng tư của WEB01 trên Windows, Edge headless 159.0.4402.78, Node 24.19.0, Playwright 1.62.1. HEAD 5db665cea121322f712305c22a2fea2793080d69. HTML ngoài Git có SHA-256 0438745c8ad6d7f4461539a6ec9471aa9afd95cfeaa8d2e4f6c7176507791eeb.

## B. Đã làm
Thêm [privacy-interrupt.cjs](../qa/privacy-interrupt.cjs). Trước khi mở tệp cục bộ, đặt ngữ cảnh ngoại tuyến, thiết bị media giả, chặn service worker, yêu cầu ngoài tệp và các API mic, ghi âm, mạng và lưu trữ. Không sửa HTML hoặc test cũ.

## C. Phát hiện
Ba lần đầu dừng ở đối chứng. Chờ bộ đếm không khắc phục được lỗi. Định tuyến WebSocket của Playwright xung đột với hàm chặn trong trang. Giữ hàm chặn, thay định tuyến socket bằng quan sát sự kiện. Không phát hiện vi phạm của ứng dụng trong các ca đã chạy.

## D. Kiểm chứng
Chạy hai lần từ gốc repo bằng PowerShell. HTML độc lập không cần build.

~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
node docs/qa/privacy-interrupt.cjs
~~~

Cả hai lần mã thoát 0. Trang trống riêng chặn 7/7 lệnh gồm mic, ghi âm, fetch, beacon, XHR, WebSocket và ghi localStorage. Không dùng đích mạng thật. Ứng dụng đạt 5/5 điểm kiểm tra gồm từ chối resume, thử lại và chuyển nền khi nghe, phát lại rồi dừng và tiếp tục ba vòng, chuyển nền khi hát mô phỏng và lặp trọn một câu rồi kết thúc, tải lại. Mỗi lần có 0 sự kiện mic, ghi âm, mạng, lưu trữ và bất thường.

## E. Bằng chứng
[Chạy lần một](../../test-results/swarm03/07/run-FtP2XP/privacy.json) và [lần hai](../../test-results/swarm03/07/run-DtUcD2/privacy.json) cùng mã băm HTML và script. Giữ các lần đối chứng lỗi trong thư mục riêng. Log chỉ chứa phiên bản, thời gian, mã băm, tên bước, bộ đếm và trạng thái, kèm số dòng nếu lỗi. Không ghi nội dung console, URL, tên người dùng hoặc giọng.

## F. Cải tiến
Mỗi lần tạo thư mục mới. Đối chứng phải đạt trước khi mở ứng dụng. Kiểm tra mã băm HTML đầu và cuối, cookie, DOM Storage, danh mục IndexedDB và Cache Storage.

## G. Giới hạn
Giả lập lỗi AudioContext.resume và sự kiện visibilitychange bằng document.hidden. Chưa thử chuyển nền cấp hệ điều hành, đường âm vật lý, nhánh trực tuyến, toàn bộ ổ đĩa hoặc tác vụ ngoài phiên. Không chạy lại chín nhóm tích hợp. BM02–03 iOS vẫn BLOCKED.

## H. Tiếp theo
Không cần quyết định bổ sung để chạy SEC03. 08 và 09 đối chiếu phiên bản trước khi tích hợp. PO chốt D02, D03, 08 xác nhận thiết bị, 04 và 05 chuẩn bị bản iOS đúng bước để 06 và 07 kiểm tra trên iPhone.
