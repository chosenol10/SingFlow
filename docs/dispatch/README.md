# SingFlow · Điều phối 00–09

PO đã chọn D01 cho bản 03 trong chat nguồn: người tập tự sửa cao độ sau hai lượt hát theo docs/GOAL.md. Học mẫu là bước 01–02. Chưa suy ra phê duyệt các ngưỡng số, D02, D03 hay toàn bộ MVP.

**Trạng thái** · Giao chuẩn bị và rà soát. BLOCKED đối với triển khai iOS. Tài liệu đang có nhiều bản thảo cùng thư mục. Các phiếu dưới đây là phân công mới, không phải kết quả đã nghiệm thu.

| Chat | Phiếu | Đầu ra | Bên sử dụng |
|---|---|---|---|
| Chat 00 — Project Manager | [PM01-R](00.md) | Bảng điều phối, chủ việc, điều kiện mở khóa và thứ tự review | PO |
| Chat 01 — Product & Business Analyst | [BA01-R](01.md) | Ma trận yêu cầu, đoạn thay thế đề xuất và checklist bài mẫu | 02, 03, 06 |
| Chat 02 — UI/UX Designer | [U01-R](02.md) | Bảng màn hình, thao tác, phản hồi và tình huống lỗi | 04, 06 |
| Chat 03 — Software Architect | [ARC01-R](03.md) | Bảng quyết định D02, phương án đề xuất và điểm cần PO duyệt | 04, 05, 09 |
| Chat 04 — iOS Developer | [I01-PREP](04.md) | Kế hoạch tích hợp bản 01 và danh sách đầu vào còn thiếu | 00, 06, 08 |
| Chat 05 — Audio Engineer | [A01-PREP](05.md) | Ví dụ tính tay, ca biên và bảng đo cần thực hiện | 03, 06 |
| Chat 06 — QA & Testing Engineer | [Q01-R](06.md) | Kịch bản thao tác và bảng kết quả trống cho 5 người | 00, 09 |
| Chat 07 — Security & Compliance Engineer | [SEC01-R](07.md) | Bảng rủi ro, biện pháp, chứng cứ cần có và người kiểm tra | 00, 04, 09 |
| Chat 08 — Release & DevOps Engineer | [E01-PREP](08.md) | Ma trận thiết bị, công cụ, điều kiện cài và những thông tin PO cần cấp | 00, 04, 06 |
| Chat 09 — Independent Reviewer | [REV02](09.md) | Bảng phát hiện, mức độ, nguồn, người sửa, bằng chứng cần có và kết luận | 00 và PO |

## Trình tự thực hiện

1. Các chat chuẩn bị độc lập. Mỗi chat ghi kết quả vào results/NN.md với NN là số chat. Không sửa chung ROADMAP. 01 chịu trách nhiệm đề xuất sửa phạm vi, 03 tổng hợp đề xuất kỹ thuật từ 05 và 07. 08 xác minh thiết bị. 04 chỉ chuẩn bị tích hợp.
2. Khi có kết quả, 00 tập hợp theo mã việc để 06 kiểm tra yêu cầu và 09 rà độc lập. Hồ sơ còn thiếu giữ BLOCKED và cần lượt rà tiếp theo. 00 trình PO các điểm còn mở. Không tự coi việc gửi phiếu là đã duyệt.
3. **Mở lập trình** khi BA01 và ARC01 được rà, PO xác nhận phạm vi còn lại của D01 và D02. **Mở tích hợp I01** khi có thêm D03, E01 và C01 đủ quyền. 01 điều phối nội dung với người do PO chỉ định. 08 chuẩn bị đường cài, 04 tích hợp, 06 và 07 kiểm tra, 09 rà độc lập, PO dùng thử.
4. **01 Nghe** · Cài trên iPhone, mở ngoại tuyến, dừng, tiếp tục và phát lại ba lần không chồng âm, không xin mic. **02 Nhìn** · Sau khi 01 đạt, 02 và 04 đồng bộ lời với nốt, 05 và 06 kiểm tra đầu, giữa và cuối câu. **03 Sửa** · Sau khi 02 đạt, 05 và 04 ghép mic, 07 kiểm tra dữ liệu, 06 kiểm tra hai lượt trên cùng chữ. PO nghiệm thu từng bản trước khi chuyển bước.
5. **04–08** · 01 chốt yêu cầu với PO, 02 thiết kế, 03 rà hợp đồng, 04 và 05 lần lượt thêm lặp câu, tốc độ, tông, điểm và lưu ngoại tuyến. 06, 07 và 09 kiểm tra từng bước. **09–11** · 08 điều phối thử kín và phát hành với 00, 01, 06, 07, 09. Chỉ mở Pro khi PO quyết định bán. Theo [lộ trình](../ROADMAP.md) và [bảng kiểm](../READINESS.md).

## Đầu vào cần xác nhận

- D01 còn lại · Phạm vi MVP, ngưỡng 4/5 người, giảm ít nhất 20 cents, độ phủ 60% và khả năng tuyển người thử theo [GOAL](../GOAL.md).
- D02 · Quyết định kiến trúc, iOS tối thiểu, máy và đường âm thanh hỗ trợ sau khi xem hồ sơ 03.
- D03 · Mac/Xcode, iPhone, cấu hình ký, Bundle ID, người nhận, lịch thử, tác giả bài và người duyệt quyền. Không gửi khóa hoặc chứng chỉ riêng.
