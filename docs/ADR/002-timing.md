# ADR 002 · Đồng hồ, mẫu và hiển thị

Đề xuất cho D02. Đổi tốc độ phải giữ cao độ và lời phải theo đúng âm phát.

| Quyết định đề xuất | Lợi và giới hạn | Phương án còn lại |
|---|---|---|
| [AVAudioEngine](https://developer.apple.com/documentation/avfaudio/avaudioengine) và [AVAudioTime](https://developer.apple.com/documentation/avfaudio/avaudiotime) cho mốc phát và thu | Căn theo thời điểm mẫu, cần đo trễ từng đường âm | Bộ đếm UI dễ thử nhưng trễ khi giao diện bận và không biết lúc âm thực sự phát |
| Kết xuất âm mẫu từ Timeline theo câu, chia nhỏ bộ đệm dài | Tránh lệch phiên bản file, đổi thời lượng độc lập tần số. Âm nhạc cụ chưa thể hiện phát âm | File thu nghe tự nhiên hơn nhưng cần quyền, căn mốc, kiểm tra biến đổi tốc độ và tông |
| [Canvas](https://developer.apple.com/documentation/swiftui/canvas) của SwiftUI với lớp truy cập riêng | Vẽ theo vùng nhìn, cần tự mô tả chữ cho VoiceOver | Mỗi nốt một View dễ gắn nhãn nhưng nhiều đối tượng phải cập nhật khi cuộn |
| Thử YIN trước | Có thể kiểm thử độc lập, phải đo lỗi quãng tám và tải CPU | Tìm đỉnh phổ đơn giản hơn nhưng dễ chọn họa âm mạnh thay cho tần số cơ bản |

Nếu Product yêu cầu nghe phát âm, thay nguồn GuideBuffer bằng file qua bảng ánh xạ (lessonId,version) → assetId, sampleRateHz, firstSongFrame, frameCount, rightsRef. Kiểm tra frame gốc ứng với ms 0, đủ số mẫu tới cuối bài và quyền file trước đóng gói. Đo lại T05. Chưa chọn bộ đo cuối trước T01–T04 và T08–T10. Chỉ cân nhắc Metal nếu đo thấy phần vẽ là nguyên nhân vượt ngân sách trễ.
