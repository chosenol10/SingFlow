# SingFlow MVP · Mô hình đe dọa

SEC01 · v0.1 · 29/12/2026 · Security → iOS, Audio, QA và Release

**Quyết định đề xuất trước khi viết mã** — Tách đường phát mẫu khỏi đường thu. Chỉ một bộ điều phối được mở mic. Không cho bộ lưu tiến độ, log hoặc SDK nhận khung giọng. Tách quyền ký khỏi mã và tác vụ build chưa duyệt. Ba quyết định này giới hạn phạm vi thiệt hại ngay cả khi giao diện hoặc một tác vụ bất đồng bộ gặp lỗi.

## Phạm vi và giả định

Theo [PRD](PRD.md) và [kiến trúc v1](ARCHITECTURE.md), bước 01–02 chỉ phát, bước 03 thêm mic, bước 04–07 thay đổi lượt và chấm, bước 08 lưu tiến độ. Tin cậy cơ chế quyền và cô lập ứng dụng của iOS trên máy thông thường. Người cầm máy đã mở khóa có thể xem lịch sử vì MVP không phân biệt người tập. Máy đã bị kiểm soát hoàn toàn nằm ngoài bảo đảm này.

Không có tài khoản, API máy chủ, đồng bộ, quảng cáo hoặc thanh toán trong thiết kế MVP. Trước khi thêm bất kỳ luồng nào trên đây, nhập bài ngoài, xuất dữ liệu, phân tích sử dụng hay SDK mới, Security phải cập nhật sơ đồ, mục đích, người nhận và ca thử. Pro chỉ xét ở bước 11.

## Tài sản và nơi dữ liệu đi qua

| Ranh giới | Luồng hợp lệ | Điều cần bảo vệ |
|---|---|---|
| B1 · Kho mã → môi trường ký → gói cài | Mã đã duyệt, phụ thuộc cố định và bài có hồ sơ → bản ký | Toàn vẹn mã và gói, bí mật ký, quyền phân phối. Người sửa mã hoặc gói phụ thuộc có thể tác động nhiều máy |
| B2 · Gói → LessonStore → bộ phát | Lời, nốt và mẫu qua kiểm tra trước khi phát | Nguồn gốc, tính nhất quán và khả năng phát an toàn kể cả khi đóng gói nhầm |
| B3 · Môi trường → iOS → AudioEngine | Mic có thể nhận cả người đứng cạnh → PCM trong hàng đợi RAM giới hạn | Quyền quyết định bắt đầu và dừng của người tập, riêng tư của người xung quanh |
| B4 · AudioEngine → PitchDetector → UI và Scorer | PitchFrame gắn takeId chỉ dùng trong lượt | Bí mật đường giọng, đúng lượt và đúng kết quả khi callback đến trễ |
| B5 · Scorer → ProgressStore → máy | Chỉ bản tóm tắt theo [quy tắc dữ liệu](PRIVACY_REQUIREMENTS.md) | Lịch sử không bị đọc ngoài ý muốn, mất hoặc xuất hiện lại sau xóa |
| B6 · Tiến trình → chẩn đoán, hỗ trợ hoặc mạng | Chỉ thông tin lỗi tối thiểu đã lọc cho hỗ trợ thủ công | SDK chạy trong tiến trình có thể đọc dữ liệu trước khi ghi log. Không có đích mạng nghiệp vụ được phép |

## Rủi ro trước kiểm soát

Đánh giá định tính theo hậu quả và khả năng gặp trong luồng bình thường. P0 cần chốt biện pháp ngay vì có thể làm lộ dữ liệu khó thu hồi hoặc ảnh hưởng cả kênh phát hành. P1 cần xử lý trước khi giao chức năng liên quan. Mọi mục đều mở. Mức ưu tiên không miễn điều kiện chặn trong [READINESS](READINESS.md).

| Mã và mức | Tình huống → hậu quả | Biện pháp chính và chủ xử lý | Bằng chứng cần có |
|---|---|---|---|
| R1 · P0 | B3 · Người dùng thoát lúc chờ cấp quyền, callback vẫn mở mic hoặc tự thu lại sau cuộc gọi → thu hội thoại riêng. Dễ gặp khi đổi trạng thái | iOS kiểm tra lại ý định, quyền, màn hình và lượt ngay trước khi mở. Dừng cả nguồn thu khi mất điều kiện | K1 · BM02 |
| R2 · P0 | B4/B6 · Gỡ lỗi ghi PCM ra tệp tạm, SDK gửi báo cáo khi có mạng lại → lộ giọng dù buổi tập ngoại tuyến | Audio giới hạn RAM. Security chặn đầu ra ngoài danh sách cho phép, kể cả khi lỗi | K2 · BM03, PL02 |
| R3 · P0 | B1 · Script phụ thuộc hoặc người có quyền đọc repo lấy khóa ký hay sửa gói → mất quyền kiểm soát bản phát hành. Cần quyền truy cập nhưng tác động rộng | Release cô lập khóa, giới hạn người ký, kiểm tra nguồn phụ thuộc và đối chiếu gói với commit | K3 · BM01, KT02 |
| R4 · P1 | B5 · Ghi trễ sau xóa, bản sao hoặc nâng cấp phục hồi lịch sử → lộ tiến độ trên máy dùng chung | iOS tuần tự hóa ghi và xóa, hủy ghi cũ, bảo vệ tệp và kiểm tra bản sao | K4 · BM04 |
| R5 · P1 | B2 · Bài quá lớn, sai mốc hoặc nhầm mẫu → treo app hoặc phát sai bài | Content và iOS kiểm tra tài nguyên trước giải mã, giới hạn dung lượng và từ chối bài lỗi | K5 · BM01 |
| R6 · P1 | B4 · Lặp, tua hoặc đổi tông khi phân tích chưa xong → chấm giọng cũ vào lượt mới | Audio loại takeId cũ cả ở UI, bộ chấm và lúc ghi kết quả | K6 · KT04 |
| R7 · P1 | B1/B2 · Mã hồ sơ đúng nhưng bản ghi thay đổi hoặc quyền hết hạn → phân phối ngoài phạm vi | Content đối chiếu riêng lời, giai điệu, bản ghi với đúng phiên bản và thị trường. Chủ dự án duyệt | K7 · PL01, PL03 |

**Rủi ro còn lại** — Không thể thu hồi tức thì bài đã cài trên máy ngoại tuyến. Không thể dựa vào quyền mic để phân biệt người hát với người cạnh bên. Giảm phơi lộ bằng chỉ báo thu rõ ràng, nút dừng ngay và quy trình thay bài. Chủ dự án xem xét các giới hạn này trước beta.

Đối chiếu [yêu cầu](SECURITY_REQUIREMENTS.md), [ca K1–K7](SECURITY_TEST_PLAN.md), [kết quả thực tế](SECURITY_REPORT.md) và [ứng phó](INCIDENT_RESPONSE.md).
