# Hợp đồng nội bộ v1 · ARC01

Ký hiệu Swift rút gọn, chưa phải mã biên dịch. Port là giao diện để thay triển khai thật bằng đối tượng giả khi thử. Kiểu giá trị theo [schema](DATA_SCHEMA.md). Các lệnh điều khiển bất đồng bộ trả lỗi [Failure](ERROR_HANDLING.md). Không có API mạng.

## 1. iOS UI ↔ Audio Engine qua PracticeSession

```swift
PracticeSession.send(_ intent: Intent) async
PracticeSession.states: AsyncStream<ViewState>
AudioPort.requestInput() async throws -> Permission
AudioPort.prepare(_ mode: Mode) async throws -> Route
AudioPort.startInput(_ token: Token) async throws
AudioPort.stopInput() async
AudioPort.events: AsyncStream<DeviceEvent>
```

Intent gồm preview, sing, pause, resume, select(phraseId), configure(Settings), loop(Bool), replay, stop, leave. ViewState gồm phase, takeId?, songMs, timeline?, trace, hint?, results và failure?. UI chỉ giữ trạng thái mới nhất. PracticeSession là actor, tức nơi bảo vệ trạng thái dùng chung bằng cách tuần tự hóa thay đổi. Sau mỗi await phải kiểm tra lại mã yêu cầu vì leave có thể xen vào.

preview chỉ chuẩn bị đầu ra. sing từ thao tác trực tiếp mới xin mic, kiểm tra quyền, đường âm và màn hình còn hoạt động rồi mở đầu vào. Token = (takeId, epoch), epoch tăng sau mỗi lần tiếp tục. pause, leave, stop, vào nền hoặc gián đoạn vô hiệu token trước khi dừng mic và phát. stopInput gọi lặp an toàn, chỉ hoàn tất sau khi ngừng chuyển mẫu. Không tự mở lại khi về foreground. DeviceEvent gồm interrupted, routeChanged và engineFailed.

## 2. Audio Engine → Pitch Detection

```swift
PCMQueue.tryWrite(_ block: PCMBlock) -> Bool
PitchDetector.consume(_ block: PCMBlock) -> [PitchFrame]
PitchDetector.reset()
```

PCM là dãy mẫu âm thanh chưa nén. PCMBlock chứa token, firstClockMs của mẫu đầu, sampleRateHz thực, frameCount, sequence và mẫu Float32 đơn kênh. Chuẩn hóa kênh theo cấu hình thiết bị. Callback chỉ sao chép vào vùng cấp sẵn trong hàng đợi vòng một bên ghi, một bên đọc. Không khóa chờ, cấp phát động, ghi log, gọi actor hoặc vẽ. Không giữ con trỏ do hệ thống cho mượn.

Đề xuất sức chứa 250 ms, đo lại bằng T03. Khi đầy, bỏ khối mới, đánh dấu mất mẫu qua bộ đếm. Worker riêng đọc theo thứ tự, trả vùng nhớ sau xử lý, xóa cửa sổ khi đứt sequence hoặc đổi token. Không ghép qua lỗ hổng. Thử YIN (tìm chu kỳ lặp của sóng) cửa sổ 46 ms, bước 10 ms quy đổi theo sampleRateHz. captureMs là tâm cửa sổ trên đồng hồ phát, không phải lúc trả kết quả. Dưới nền nhiễu hoặc confidence < 0.8 thì hz = nil. Practice nhận mọi khung hợp lệ theo thứ tự trước khi rút gọn dữ liệu cho UI.

## 3. Music Data → Piano Roll

```swift
LessonStore.load(id: String, version: Int) async throws -> Lesson
MusicData.timeline(_ lesson: Lesson, settings: Settings) throws -> Timeline
Roll.layout(_ timeline: Timeline, songMs: Double, trace: [Point], viewport: Viewport) -> Scene
```

Timeline bất biến gồm khóa bài, settings, khoảng câu, nốt đã dịch (startMs, endMs, effectiveMidi, targetHz, syllableId) và nhóm chữ. Playback và Scorer nhận chính Timeline này. Viewport gồm playheadX, baseY, baseMidi, pxPerMs, pxPerSemitone và khung nhìn. Point gồm songMs và midi thực hoặc nil để ngắt nét.

- x = playheadX + (startMs − songMs) × pxPerMs. Rộng bằng durationMs × pxPerMs. y = baseY − (effectiveMidi − baseMidi) × pxPerSemitone.
- Tra nhị phân nốt đầu giao khung nhìn, chỉ vẽ phần thấy được. Một nhãn mỗi nhóm, nối các nốt ngân. Nghỉ bỏ sáng. Giọng dùng 69 + 12 × log2(hz / 440), không dịch lần hai. VoiceOver đọc câu và trạng thái thay vì từng mẫu.

## 4. Playback Engine ↔ Practice Engine

```swift
PlaybackPort.start(_ plan: Plan) async throws -> Anchor
PlaybackPort.pause(_ token: Token) async throws -> Double
PlaybackPort.stop(_ token: Token) async
PlaybackPort.position(at clockMs: Double) -> Double?
PlaybackPort.events: AsyncStream<PlaybackEvent>
AudioPort.schedule(_ buffer: GuideBuffer, token: Token) async throws -> RenderStamp
AudioPort.halt(_ token: Token) async -> RenderStamp?
```

Plan chứa Take, token, Timeline và khoảng phát từ vị trí yêu cầu tới cuối câu. Playback dựng GuideBuffer bằng tần số đích, độ dài thực bằng độ dài gốc chia speed, chèn im lặng khi nghỉ. Đổi mốc tuyệt đối sang chỉ số mẫu rồi lấy hiệu để tránh cộng dồn sai số. RenderStamp ghép chỉ số mẫu với thời gian đơn điệu tính bằng ms. Anchor chứa token, anchorSongMs, anchorClockMs, speed và offsetMs. Dùng mốc đầu ra nghe được ước tính từ lịch phát, không dùng giờ bấm nút.

    position = anchorSongMs + (clockMs - anchorClockMs) * speed
    songMs = anchorSongMs + (captureMs - anchorClockMs - offsetMs) * speed

offsetMs chỉ bù phần trễ thu còn lại theo đường âm. Không bù hai lần. position đọc ảnh chụp mốc, đứng yên sau pause và trả nil khi chưa có mốc. pause thủ công trả vị trí bài gốc. Gián đoạn hệ thống hoặc đổi đường âm hủy lượt, chỉ giữ vị trí để nghe tiếp. Muốn chấm lại phải hát từ đầu câu với takeId mới. resume tạo mốc mới tại đó, giữ ô đã chấm, bỏ khung epoch cũ. Bỏ khung ngoài khoảng phát, trước đếm vào hoặc sai token.

PlaybackEvent gồm ended(token,endClockMs) và failed(token,Failure), chuyển theo thứ tự, không gộp như UI. Khi kết thúc tự nhiên, đóng đầu vào theo biên đã bù, xử lý hết mẫu trong khoảng rồi mới chốt một lần. Hết hạn chờ đề xuất 200 ms thì báo mất đồng bộ và bỏ điểm. Lặp hoặc phát lại tạo takeId mới, xóa nét cũ. Đổi câu, tông hoặc tốc độ hủy lượt và khởi động từ đầu câu, giữ cờ lặp. Tắt lặp đi tiếp câu sau, hết bài chuyển kết quả. Lệnh dừng thủ công hủy lượt dở.

## Chấm và lưu

Chia từng nốt thành ô 10 ms trên bài gốc, ô cuối có thể ngắn. Chọn khung hợp lệ trong ô gần tâm nhất, hòa lấy khung sớm hơn. Theo [Audio](AUDIO.md), đúng khi sai lệch tuyệt đối ≤ 50 cents, một bán cung bằng 100 cents. Độ phủ = ô có giọng / ô đích, độ chính xác = ô đúng / ô có giọng. Dưới 60% trước làm tròn trả nil cho accuracy. Không có đích trả coverage 0 và accuracy nil. Lệch dưới −50 gợi ý nâng, trên +50 gợi ý hạ. Im lặng ẩn hướng.

ProgressStore có loadResume(), saveResume(Resume), commit(Attempt, Resume), history(lessonId, version) và eraseAll(), đều async throws. Tuần tự hóa ghi ngoài luồng UI. Ghi lại cùng takeId không sinh bản sao. Xóa tăng thế hệ ghi để từ chối tác vụ cũ đến muộn.
