# Biên bản Q01 · 29/12/2026 · QA (Codex)

**Đang làm. Chưa nghiệm thu bước 01.** Mốc HEAD 1e35f67, cây làm việc có thay đổi chưa commit. Xem mã băm tài liệu trong [log chuẩn bị](Evidence/preflight.txt) và HTML trong [log Edge](Evidence/ui.txt).

| Phạm vi | Kết quả |
|---|---|
| Windows 10.0.19045, Node 24.19.0 | Không tìm thấy Swift hoặc project.pbxproj trong các file Git theo dõi và file mới không bị bỏ qua. Kiểm tra 24 mã ca duy nhất, có tham chiếu T01–T11. Ba phép quy đổi thời gian và ba tần số tham chiếu khớp kỳ vọng |
| PROTOTYPE/index.html, Edge 159.0.4402.78, 390×844 | SVG giữ nguyên sau 500 ms dừng, thay đổi sau 300 ms tiếp tục. Thao tác từ chối → quay lại → cho phép mô phỏng thành công. Nút lặp báo bật, quan sát chữ “bay” rồi “Nghỉ”. Chưa kiểm tra hết vòng |
| Bản iOS | 0 ca chạy trên app. Q01–23 chờ bản tương ứng, Q24 ngoài MVP. Chưa có số đo đồng bộ, cao độ, pin, nhiệt, bộ nhớ hay kết quả người dùng |
| Bước 01 | KT01, KT02, KT03, BM01, PL01 chưa xác minh. Chờ iOS giao bản ký, log build, Content giao bài và hồ sơ, Security rà soát gói. Chưa có bản ổn định để cài lại |
| Bước 03 | KT04, BM02, BM03 chưa đến hạn, chưa có bằng chứng iPhone. Không thay đổi READINESS |

## Tái hiện từ gốc repo

Dùng Node và Playwright có Edge. Máy này dùng thư viện có sẵn trong Codex vì Node tại repo chưa phân giải được Playwright. Lần thử script PowerShell bị chính sách máy chặn, đã chuyển kiểm tra chuẩn sang Node.

```powershell
node docs/qa/check.cjs
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
node docs/qa/ui.cjs
```

Bàn giao [kế hoạch](TEST_PLAN.md), [ca thử](TEST_CASES.md), [sổ lỗi](BUG_REPORT.md), biên bản này, hai script và [bằng chứng](Evidence/) trong docs/qa, thêm dòng Q01 vào [bảng việc](../ROADMAP.md). Không sửa chức năng. Tiếp theo chạy Q01–02 trên bản 01 đã cài và ngắt cáp, ghi biên bản theo build trước khi đề nghị người nhận thử.
