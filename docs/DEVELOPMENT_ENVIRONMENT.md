# Chạy và kiểm tra trên Windows

Mở PROTOTYPE/index.html bằng Edge. HTML độc lập, không có bước biên dịch. Môi trường kiểm thử ghi nhận Node 24.19.0, Playwright 1.62.1 và Edge 159.0.4402.78. Chạy PowerShell từ gốc repo với Playwright có sẵn trong runtime Codex của máy này.

~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules";
New-Item -ItemType Directory -Force test-results/screenshots | Out-Null
$env:SINGFLOW_SCREENSHOT='test-results/screenshots/simulation.png'
node PROTOTYPE/playback.test.cjs
node PROTOTYPE/check.cjs
node docs/qa/ui.cjs
node docs/qa/check.cjs
~~~

Trên máy khác cần điều chỉnh NODE_PATH nếu Playwright nằm ở vị trí khác. Kiểm tra exit code từng lệnh. Bộ thử ghi đè ảnh trong test-results. Không tìm thấy swift hoặc xcodebuild trên PATH. Xem [kiểm kê 08](dispatch/results/08.md) trước khi lập kế hoạch thử iOS.
