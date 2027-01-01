# A01 · Biên bản nghiên cứu v0.1

Đang làm · Audio (Codex) · Mốc Git khi khảo sát 1e35f67, Windows, tài liệu chưa commit. Chưa có build iOS để đo. Chưa nghiệm thu bước nào.

| Phạm vi | Bằng chứng hiện có | Kết quả |
|---|---|---|
| Bước 01 · KT01–03, BM01, PL01 | Chưa có build, hồ sơ kiểm tra và biên bản cài trong lần khảo sát | Chưa xác minh |
| Bước 03 · KT04, BM02–03 | T01–04, T08–10, quyền mic và kiểm tra lưu trữ, mạng, log | Chưa chạy |
| A01 · D01–07 và T05–07 khi đến hạn | Chưa có bộ sinh, engine hay dữ liệu đo | Chưa chọn thuật toán |

## Tái hiện và ghi kết quả

Đọc [kiến trúc](AUDIO_ARCHITECTURE.md), [đặc tả](AUDIO_SPEC.md), [quy tắc nhận giọng](PITCH_DETECTION.md) và [ma trận ca thử](ALGORITHM_EVALUATION.md). Đây là bốn tài liệu mới cùng biên bản này và mục A01 trong [lộ trình](ROADMAP.md). Chạy từng ca theo ma trận và [kế hoạch QA](TESTING.md) khi có bản tương ứng.

Mỗi dòng kết quả cần có commit, build, phiên bản bộ sinh và tham số, thiết bị, iOS, mic, đầu ra, sample rate, buffer, chế độ xử lý, mã ca, số lần, số khung, chỉ số và đơn vị, kỳ vọng, thực tế và liên kết bằng chứng không chứa giọng. Tách riêng máy cũ, máy mới, dây, loa và Bluetooth. Chưa có số đo độ chính xác, nhiễu, độ trễ, CPU, bộ nhớ hay pin.

Việc kế tiếp là thống nhất ngưỡng đề xuất D01–03 và chuẩn bị phát câu ngoại tuyến I01 với C01. Chỉ triển khai bộ đo theo lịch A01 sau khi các bước trước được dùng thử và xác nhận.
