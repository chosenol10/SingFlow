# PM05 · 00 PM · P0

REVIEW_REQUIRED · HEAD 5db665c trên docs/U01-practice.

## A. Phạm vi
Windows, Edge headless 159.0.4402.78, Playwright 1.62.1, Node 24.19.0. Trang file ngoại tuyến 390×844. Test thay getUserMedia bằng stream Web Audio tổng hợp, bật cờ thiết bị giả.

## B. Công việc
Đối chiếu [10 đầu ra](00.md), cập nhật báo cáo và lưu bản sao đầu vào, ảnh, log riêng trong test-results/swarm05/00/run01.

## C. Phát hiện
Thiếu báo cáo 04, 06, 07, 09 đợt 04. Cờ định danh tổng hợp chưa chứng minh cùng mic hoặc đường âm vật lý. Chưa thấy lỗi ở hai ca đã chạy.

## D. Kiểm tra
PM05-T1 PASS. Nghe mẫu không tạo track, chọn Mây và Hạ giọng. 300 → 261,63 Hz cho đúng hướng, giảm 236,9 cents, phủ 94% mỗi lượt. PM05-T2 PASS. 300 Hz → im lặng cho phủ 94% → 0%, hiện Thiếu dữ liệu và ẩn sai lệch lượt hai. Cả bốn track ended sau câu, không ghi nhận yêu cầu ngoài file hoặc lỗi trang. Exit 0.

Tái hiện từ gốc bằng PowerShell trong thư mục mới. Chỉ chạy test cặp.

~~~powershell
$d = New-Item -ItemType Directory "test-results/swarm05/00/run-$([guid]::NewGuid())"
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
$env:TMP=$env:TEMP=$d.FullName
Copy-Item test-results/swarm05/00/run01/PROTOTYPE $d.FullName -Recurse
Push-Location $d
try {
  New-Item -ItemType Directory test-results
  node PROTOTYPE/pair-scenarios.test.cjs 2>&1 | Tee-Object -FilePath run.log
  "exit=$LASTEXITCODE"
} finally { Pop-Location }
~~~

## E. Bằng chứng
[Log và SHA-256](../../test-results/swarm05/00/run01/run.log) · [Giảm sai lệch](../../test-results/swarm05/00/run01/test-results/pair-OwPgdw/better.png) · [Im lặng](../../test-results/swarm05/00/run01/test-results/pair-OwPgdw/silent.png). Get-FileHash khớp 7 tệp trước, sau, bản sao và cột snapshot của [before.csv](../../test-results/swarm02/08/20261229-125743-362-3da93f35/before.csv).

## F. Cải tiến
Phân biệt bằng chứng dùng thử thao tác, kiểm quyền và đo tiến bộ. Giữ ảnh theo lần chạy riêng.

## G. Giới hạn
Không chạy toàn bộ runner. Không dùng mic vật lý, chưa đo người hát, độ trễ thiết bị hay iPhone. Chưa xác minh KT04, BM02, BM03.

## H. Tiếp theo
Ưu tiên kiểm quyền và dừng mic trên trang câu. 09 rà bằng chứng, PO quyết định phạm vi thử theo bảng PM05.
