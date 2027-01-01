# A01 · Kiến trúc âm thanh SingFlow v0.1

Đề xuất cho iOS ngoại tuyến, chưa chọn bộ đo. Giữ [hợp đồng v1](ARCHITECTURE.md) và [quy tắc chấm](AUDIO.md). Bước 01 chỉ cần phát câu tự soạn. Đến bước 03, ưu tiên tai nghe có dây và mic đã xác minh. Loa ngoài vẫn nghe mẫu được, chỉ mở phản hồi trên cấu hình đã qua kiểm thử.

## Vì sao phải kiểm tra nguồn âm trước khi chấm

Nếu loa phát đúng 440 Hz và người tập im lặng, bộ đo có thể tìm chính xác 440 Hz nhưng cho điểm hoàn toàn sai. Ngược lại, xóa mọi tần số trùng nhạc sẽ xóa cả người hát đúng. Với một mic, hai nguồn cùng dạng sóng và đường truyền chưa biết có thể tạo cùng tín hiệu quan sát. Không cam kết nhận dạng người hát hay tách song ca.

Ưu tiên giảm âm lọt ngay từ nguồn. Khi có các phần âm thanh riêng, cho nghe giọng mẫu lúc học, tắt phần đó khi tập và giữ nhạc đệm. Khi chỉ có bản trộn, thử nghe rồi hát lại với timeline chạy và mẫu tắt. Nếu có người khác hát gần mic, hướng dẫn đổi môi trường. Không dùng nốt đích làm bằng chứng có giọng.

## Đường đi của tín hiệu

    PracticeSession → AudioController → AVAudioSession + AVAudioEngine
    Lesson → AVAudioPlayerNode → [AVAudioUnitTimePitch] → mixer → output
                                                          ↓
                                                playback reference
    input → PCM queue → FrameAssembler → SourceGate + PitchDetector
                                           ↓
                                      PitchFrame → Scorer + UI

- AudioController tuần tự hóa lệnh và thay đổi graph. Nghe mẫu dùng playback. Chỉ xin mic sau thao tác hát, chuyển sang playAndRecord khi được phép. Đọc lại đầu vào, đầu ra, sample rate và thời lượng buffer sau kích hoạt. Từ chối quyền vẫn nghe được.
- Callback chỉ sao chép vào vùng nhớ cấp sẵn kèm thời điểm mẫu đầu và mã lượt. Hai hàng đợi vòng độc lập cho mic và tham chiếu, mỗi hàng thử giới hạn 250 ms. Không khóa, cấp phát, ghi đĩa hay gọi UI. Khi đầy, bỏ block mới, đếm lỗi và báo đứt chuỗi. Worker bỏ dữ liệu quá hạn, đặt lại cửa sổ, không nối hai phía khoảng mất.
- Tham chiếu tùy chọn lấy sau đổi tốc độ, tông và gain của app, trước loa. Không nối mic trở lại mixer. Worker căn hai luồng theo host time, đổi về cùng tốc độ mẫu khi cần. Đây là tín hiệu app gửi đi, chưa bao gồm phòng, loa hay nguồn nhạc ngoài.
- [Bộ kiểm tra nguồn và F0](PITCH_DETECTION.md) chạy ngoài callback. UI chỉ lấy khung mới nhất còn hạn. Scorer xử lý từng khung theo [đặc tả](AUDIO_SPEC.md). Chỉ giữ PCM trong RAM, xóa khi dừng. Không ghi log âm thanh, gửi mạng hay lưu chuỗi giọng.
- Khi gián đoạn, chuyển nền, mất quyền hoặc đổi đường âm thanh, dừng thu và phát, tháo tap, hủy lượt và hiệu chỉnh cũ. Chỉ tiếp tục hát sau thao tác mới, xác minh quyền và lập lại mốc. Nếu thiếu mốc đáng tin, tắt chấm và cho nghe lại.

## Thứ tự quyết định

1. I01 kiểm tra phát, dừng và tiếp tục ngoại tuyến, không khởi tạo đường thu.
2. A01 so sánh các bộ đo trên cùng dữ liệu theo [kế hoạch](ALGORITHM_EVALUATION.md). I02 và Q01 kiểm tra mic, đồng bộ và tải trên máy thật trước khi bật phản hồi.
3. Với loa, thử riêng xử lý giọng hệ thống và tham chiếu phần mềm. [Apple WWDC19](https://developer.apple.com/videos/play/wwdc2019/510/) mô tả voice processing tác động cả hai đầu I/O. Dừng engine trước khi đổi chế độ, đo lại độ trễ và kiểm tra mất giọng khi hát cùng nốt. Không bật đồng thời hai bộ khử vọng trong thử nghiệm đầu.
4. Chỉ tích hợp lặp, tốc độ, tông và tổng kết theo từng bước 04–07 sau nghiệm thu bước trước. [Biên bản](BENCHMARK_REPORT.md) ghi giới hạn hiện tại.
