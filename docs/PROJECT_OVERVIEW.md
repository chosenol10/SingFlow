# SingFlow · Trạng thái triển khai

Người mới tập hát cần nghe mẫu, theo dõi từng chữ rồi tự sửa cao độ sau hai lượt. [PRD v0.2](PRD.md) đã ghi nhận mục tiêu D01.

**Thử giọng trên Windows** · Mở [Hát cả câu](../PROTOTYPE/phrase.html) trong Edge hoặc Chrome. Bấm Nghe câu mẫu. Khi mẫu kết thúc, bấm Bắt đầu hát và cho phép mic. Hát “Mây bay qua đồi” sau hai nhịp đếm. Chọn chữ muốn sửa và hướng nâng hoặc hạ rồi bấm Hát lượt 2. Hát lại trọn câu, giữ nguyên mic. Màn hình so sánh chữ đã chọn. Nếu trang cục bộ bị chặn quyền, chạy `node tools/serve-mic.cjs` rồi mở liên kết được in và chọn Hát cả câu. Dừng máy chủ bằng Ctrl+C.

Chọn [Thử một nốt](../PROTOTYPE/mic.html) để kiểm tra đầu vào. Trong [bản mô phỏng](../PROTOTYPE/index.html), luồng Tập từ đầu vẫn dùng giọng giả. Chỉ hai trang mic và phrase có đường thu thật.

## SingFlow → Luyện ngoại tuyến → Nghe mẫu

| Mã và ưu tiên | Mục tiêu, phạm vi, đầu vào | Kế hoạch và phụ thuộc | Điều kiện, kiểm thử và đầu ra | Trạng thái |
|---|---|---|---|---|
| WEB01 · P1 | Sửa phát mẫu 6 giây hiện có trong HTML | Dùng Web Audio, xử lý lỗi mở âm thanh, lập lịch nốt và đồng bộ lời | Thử lại được, không chồng khi phát lại, không mic, khoảng nghỉ im lặng. [Kết quả](../test-results/summary.md) và HTML | REVIEW |
| I01 · P0 | Nghe bài C01 ngoại tuyến trên iPhone | Chốt D02, D03, thiết bị và quyền bài. Tích hợp, ký, cài | Phát lại ba lần, kiểm tra KT01–03, BM01, PL01 và bàn giao bản cài theo [04](dispatch/results/04.md) | BLOCKED |

Theo [bảng việc](PROJECT.md) cho các bước sau. WEB01 là cải tiến bản thử riêng, chưa nghiệm thu I01.
