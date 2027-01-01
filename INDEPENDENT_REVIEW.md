# SingFlow · Đánh giá độc lập kế hoạch MVP

REV01 · v0.1 · 29/12/2026 · 09 Reviewer độc lập · **REJECTED** đối với việc chốt kế hoạch chung để triển khai.

Hai phương án đang chờ duyệt đo hai kết quả khác nhau. Một người có thể đọc đúng đường giai điệu mà vẫn hát sai. Thử nghiệm đọc mẫu không chứng minh người đó tự sửa được cao độ. Cần quyết định D01 trước khi khóa kiến trúc D02 và giao việc theo PM01. Đây là kết luận về khả năng dùng chung các bản thảo, không kết luận sản phẩm thất bại.

## Đối chiếu A–G

**Cập nhật trong phiên**. PRD dự thảo 6d18d259 và PRODUCT_ROADMAP f34afae9 đã tách học mẫu A–D khỏi đo giọng sau MVP. P01 thừa nhận cần đồng bộ lại lộ trình. Khuyến nghị PO duyệt A–D nếu ưu tiên kiểm chứng cách đọc, giữ thử đối chứng tại D và chỉ đánh giá tự sửa khi có N03. R01 còn mở vì PROJECT và ROADMAP vẫn dùng thứ tự cũ. API_SPEC 830c8518 quy định về đầu câu, củng cố cách giải quyết R03. Đã đối chiếu thêm Q06 trong qa/TEST_CASES 8e64aaa7 và chỉ số trong ALGORITHM_EVALUATION a6e875c5.

| Phạm vi | Nhận định và bằng chứng cần bổ sung |
|---|---|
| A · Sản phẩm | PRD và GOAL tại HEAD gắn phản hồi với chữ hát sai. P01 D3 đề xuất chỉ học mẫu. Ưu tiên giữ mục tiêu GOAL nếu PO vẫn muốn kiểm chứng tự sửa. Tách thử nghiệm đọc mẫu thành nghiên cứu trước đó. Chưa có kết quả người dùng. Xem R01, R02. |
| B · Kiến trúc | Xử lý cục bộ phù hợp yêu cầu ngoại tuyến. Đồ thị DEPENDENCY_MAP tách Practice khỏi AVFAudio qua Contracts và không thể hiện chu trình. Cần kiểm trên mã thật và thống nhất quyền điều phối theo D01a. |
| C · Mã | BLOCKED. Chưa có Swift để kiểm tra logic trùng, vòng giữ tham chiếu, hủy tác vụ hay an toàn luồng. Khi có I01, kiểm đường kết thúc phát và callback cũ. Đến I02 đo bộ nhớ qua nhiều lần vào/thoát và T10. Xem D02a. |
| D · Audio | Chưa có số đo pitch, lệch lời hoặc độ trễ. Tách sai số F0, căn thời gian bài và thời gian đến màn hình. R03–R04 và D03a–D04a nêu ca phân biệt. |
| E · Bảo mật | Thiết kế giới hạn PCM trong RAM và hoãn mic đến thao tác hát là hợp lý. Quyền thực tế, SDK, log và lưu trữ chưa kiểm được. Xem D05a và R06. |
| F · QA | T01–T11 là kế hoạch. PROTOTYPE/index.html ghi “Mô phỏng UX · Không thu âm”. docs/qa/check.cjs kiểm số học và tham chiếu, không chạy app. Không tính các tệp này là kết quả iPhone. Xem R02, D03a. |
| G · Phát hành | BLOCKED. Bảng nội bộ còn 24 ô trống. Chưa xác minh được bản ký hoặc quyền từng tài sản. Xem R05–R06. |

## Phạm vi bằng chứng

Mốc gốc `1e35f6727e9ddb795de8e3312fb790ec023c1307` trên docs/U01-practice. Dùng `git show 1e35f67:docs/PRD.md` và tương tự cho GOAL, ARCHITECTURE, AUDIO, TESTING, UX, READINESS, RELEASE và SECURITY.md ở gốc. Cây làm việc đang đổi đồng thời. Các bản bổ sung dưới đây được nhận diện bằng tiền tố kết quả `git hash-object docs/<tệp>.md` lúc đọc. Tệp chưa commit có thể không khôi phục được chỉ từ mã này.

| Bản thảo | Dấu nhận diện |
|---|---|
| ROADMAP sau ghi REV01, PROJECT, PRODUCT_VISION | f1991f80, f1e3f29b, 6175d0b8 |
| AUDIO_SPEC, AUDIO_ARCHITECTURE | 53528759, 3ca8ff58 |
| DATA_SCHEMA, MODULE_DESIGN, DEPENDENCY_MAP | 2c00c08c, 1c297d99, 79598778 |

Đã kiểm kê bằng Git, đọc tài liệu, kiểm đếm bảng và tính ví dụ biên trên Windows. Không chạy build, test ứng dụng, script QA hay thử người dùng. Không suy diễn về thiết bị ngoài repo. Khi tài liệu thay đổi, đối chiếu lại từng bằng chứng trước khi áp dụng kết luận.

## Bàn giao

REV01 thêm bốn báo cáo tại gốc và một dòng nhận việc trong docs/ROADMAP.md. Không đổi code, hợp đồng, trạng thái bản cài hay ô nghiệm thu. PM tập hợp một phiên bản đã duyệt rồi giao 09 kiểm lại [các điểm chặn](CRITICAL_FINDINGS.md), [nợ kỹ thuật](TECHNICAL_DEBT.md) và [điều kiện phát hành](RELEASE_READINESS_REPORT.md). Chưa chuyển bước.
