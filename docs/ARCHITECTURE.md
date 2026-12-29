# Kiến trúc đề xuất

Ưu tiên iOS với SwiftUI và AVAudioEngine. Dùng máy Mac có Xcode để build và iPhone thật để đo mic. MVP chạy cục bộ, chưa cần backend.

## Luồng dữ liệu

1. LessonStore đọc bài tập đã đóng gói và kiểm tra dữ liệu.
2. PracticeSession điều phối trạng thái sẵn sàng → đếm vào → đang hát → tạm dừng hoặc kết thúc.
3. AudioEngine phát mẫu và chuyển khung mic có dấu thời gian sang hàng đợi giới hạn. Tránh ghi file, vẽ UI hay phân tích nặng trong callback âm thanh.
4. PitchDetector gửi kết quả cho Scorer và màn hình. UI đọc dữ liệu mới nhất, bộ chấm dùng thời gian thu.
5. ProgressStore lưu mã bài, phiên bản, câu, cài đặt và điểm tổng hợp khi kết thúc lượt. Không lưu PCM.

## Hợp đồng dữ liệu phiên bản 1

| Kiểu | Trường | Quy ước |
|---|---|---|
| Lesson | id, version, title, rightsRef, phrases | rightsRef trỏ tới hồ sơ nội dung |
| Phrase | id, startMs, endMs, notes | Thời gian tuyệt đối trên bài gốc |
| Note | startMs, endMs, midi, syllableId, text | Nhiều nốt có thể cùng một âm tiết |
| PitchFrame | takeId, captureMs, hz, confidence | Đồng hồ đơn điệu, hz rỗng khi không xác định, confidence từ 0 đến 1 |
| Result | takeId, phraseId, coverage, accuracy | Tỷ lệ từ 0 đến 1, accuracy có thể rỗng |

Khoảng thời gian gồm đầu và loại cuối. Từ chối khoảng âm, nốt chồng nhau trong bài đơn âm, MIDI ngoài 0–127 hoặc nốt vượt câu. Khoảng trống là nghỉ. Tạo takeId mới khi tua, đổi cấu hình hoặc lặp để loại khung đến muộn.
