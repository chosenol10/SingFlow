# PM04 · Báo cáo 00 · REVIEW_REQUIRED

## A. Phạm vi
Windows, Edge headless 159.0.4402.78, Node 24.19.0, Playwright 1.62.1. mic.html → mic.js → lab/pitch.cjs. Đầu vào WAV tổng hợp qua mic ảo, không dùng mic vật lý.

## B. Công việc
Lập [bảng điều phối](00.md), báo cáo này, log và ảnh trong test-results/swarm04/00/run01. Không sửa ứng dụng.

## C. Phát hiện
Mã có xử lý visibilitychange khi ẩn và pagehide. Chưa thấy xử lý blur riêng. Mất focus khi trang vẫn hiện cần REV05 kiểm, chưa kết luận lỗi. Sóng sin không cho biết khả năng phân biệt giọng với nhạc lọt vào mic.

## D. Kiểm tra
PM04-T1 · PASS, mã thoát 0. Trang file ngoại tuyến 390×844, WAV 220 Hz ở 48 kHz. Sau nghe mẫu, lần lượt chọn MIDI 57, 60, 54. Kỳ vọng sai số dưới 2 Hz và hướng đúng. Cả ba hiện 220,4 Hz, lần lượt Đúng cao độ +3, Nâng giọng −297, Hạ giọng +303 cents. Hai lần bấm dừng và một pagehide tổng hợp đều kết thúc track. Từ chối giả lập hiện đúng thông báo. Không ghi nhận HTTP(S) hay lỗi trang trong ca này.

Tái hiện từ gốc PowerShell bằng [test gốc](../../PROTOTYPE/mic.test.cjs) và thư mục mới cho từng lần.

~~~powershell
$root = $PWD.Path
$d = New-Item -ItemType Directory "test-results/swarm04/00/run-$([guid]::NewGuid())"
$env:NODE_PATH = "$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
$env:TEMP = $env:TMP = $d.FullName
Push-Location $d
try {
  node "$root/PROTOTYPE/mic.test.cjs" 2>&1 | Tee-Object -FilePath run.log
  "exit=$LASTEXITCODE"
} finally { Pop-Location }
~~~

## E. Bằng chứng
[Log và SHA-256](../../test-results/swarm04/00/run01/run.log) · [Ảnh Edge](../../test-results/swarm04/00/run01/test-results/screenshots/mic-virtual.png). git rev-parse HEAD trả 5db665c. Get-FileHash trước và sau trùng cả sáu đầu vào. [15 nhóm nền](../../test-results/swarm02/08/20261229-124312-772-fabe0623/summary.log) là kết quả trước đợt này, PM04 chỉ chạy test mic.

## F. Cải tiến
Tách thư mục chạy để test có đường dẫn ảnh cố định không ghi đè bằng chứng. Tách kiểm tra trang nốt, trang câu và hợp đồng hai lượt.

## G. Còn mở
Chưa đo giọng, loa, mic hay độ trễ vật lý. Chưa xác minh bảo mật toàn luồng, chấm hai lượt hoặc bản iOS. KT01–03, BM01 và PL01 chưa có bằng chứng mới.

## H. Tiếp theo
06 và 07 kiểm tra vòng đời và riêng tư, 09 rà độc lập. PO xác nhận thử trên máy thật và các quyết định iOS riêng theo bảng PM04.
