# OPS05 · 08 Release · REVIEW_REQUIRED

## A. Phạm vi
Windows, Node 24.19.0, Playwright 1.62.1, Edge headless 159.0.4402.78. HEAD 5db665c và bản làm việc. SHA-256 rút gọn của server 3FD4953BA7B1, test 29D3B0B276B7.

## B. Thực hiện
Thêm [test HTTP](../../tools/phrase-http.test.cjs). Dùng serveMic hiện có, mở index.html, nhấp liên kết sang phrase.html rồi hát hai lượt với WAV tổng hợp 300 Hz, 48 kHz qua mic ảo.

## C. Lỗi đã sửa
[Lần đầu](../../test-results/swarm05/08/run-130259461/test.log) test đọc nội dung index sau điều hướng nên Edge không còn trả dữ liệu. Đã đọc trước khi nhấp liên kết. Server đóng cả khi lỗi.

## D. Kiểm chứng
Từ gốc repo chạy PowerShell với runtime sẵn có.

~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
node --test tools/phrase-http.test.cjs
~~~

PASS 1/1, exit 0. Cùng origin 127.0.0.1 cổng tạm 55736. Hai HTML và năm script đều HTTP 200, đúng MIME và khớp byte nguồn. Kiểm tra secure context, nosniff, no-store, CORP same-origin và CSP chặn nhúng trang cùng kết nối. Hai track đều live → ended. Chọn Mây và hạ giọng, kỳ vọng mỗi lượt cách 237 cents dưới 12 cents sai số. Đo 237,0 và 237,0 cents. Đóng server xong kết nối trả ECONNREFUSED.

## E. Bằng chứng
[Log và SHA-256 tài nguyên](../../test-results/swarm05/08/run-130308104/test.log) · [Ảnh hai lượt](../../test-results/swarm05/08/http-TYDFWq/pair.png).

## F. Bảo trì
Tách ảnh và WAV theo thư mục tự sinh, chặn yêu cầu ngoài origin trong bài thử. Không sửa server hay runner.

## G. Giới hạn
Hai tín hiệu giống nhau không chứng minh người tập tiến bộ. Chưa thử giọng thật, iPhone hoặc toàn bộ runner.

## H. Tiếp theo
Không có đầu vào chặn OPS05. 06 và 09 rà kết quả trước tích hợp. PO xác nhận riêng trải nghiệm trên thiết bị thật.
