# SingFlow · Tổng hợp đợt 03 và nhiệm vụ đợt 04

[Hát thử bằng mic](../../PROTOTYPE/mic.html) · [15 nhóm kiểm tra](../../test-results/swarm02/08/20261229-124312-772-fabe0623/summary.log) · [Nhật ký mic ảo](../../test-results/swarm02/08/20261229-124312-772-fabe0623/15-mic.log)

## Dùng thử

Mở mic.html bằng Edge hoặc Chrome trên Windows, chọn nốt vừa giọng, bấm Nghe nốt. Khi mẫu dừng, bấm Bắt đầu hát và cho phép truy cập mic. Ngân “a”, xem hướng chỉnh, bấm Dừng mic trước khi đổi nốt. Đo một nốt tại chỗ, không gửi hoặc ghi âm. Tránh để nhạc nền lọt vào mic. Muốn thử lại sau khi từ chối, kiểm tra quyền của trình duyệt và Windows.

## Kết quả 03 · REVIEW_REQUIRED

- [Chat 00](../swarm03/report-00.md) · Đã tách điều kiện WEB và iOS. Chưa có bản Xcode.
- [Chat 01](../swarm03/report-01.md) · Có tiêu chí kiểm tra ngắt âm thanh và quyền sử dụng.
- [Chat 02](../swarm03/report-02.md) · Tích hợp giao diện phân biệt tạm dừng và hệ thống ngắt.
- [Chat 03](../swarm03/report-03.md) · Từ chối hai lượt khác độ dài, cần kiểm đủ ô so với bài gốc.
- [Chat 04](../swarm03/report-04.md) · Đạt kiểm tra tiếp tục, thử lại, rời trang khi chờ.
- [Chat 05](../swarm03/report-05.md) · Đạt kiểm tra PCM phát lại và tạm dừng so với mẫu chuẩn.
- [Chat 06](../swarm03/report-06.md) · Khi chặn UI 350 ms, chữ có thể trễ hơn 100 ms rồi bắt kịp. Chưa đo trễ vật lý.
- [Chat 07](../swarm03/report-07.md) · Các luồng mô phỏng qua kiểm tra riêng tư. Cần kiểm tra độc lập luồng mic thật.
- [Chat 08](../swarm03/report-08.md) · Tích hợp snapshot và hash đầu vào, mở rộng 9 lên 15 nhóm.
- [Chat 09](../swarm03/report-09.md) · Sửa G01–04 về định danh, độ dài, dữ liệu hỏng và tỷ lệ không hữu hạn. Sửa trường hợp 1100 Hz bị nhận 550 Hz.

Bản thử bổ sung mic.js dùng Web Audio và bộ đo F0 cục bộ, không đưa tín hiệu thu ra loa. Lần chạy bằng Edge với nguồn WAV tổng hợp qua mic ảo xác minh hướng chỉnh và dừng track. Chưa xác minh giọng thật, độ trễ phần cứng, chấm một câu hay cải thiện hai lượt. Chưa phát hành.

## Đợt 04

### 00 · PM04

Tổng hợp điều kiện dùng thử mic thật trên Windows và kế hoạch tích hợp 04. Tách phép thử 1 nốt, 1 câu, 2 lượt, iOS. Lập bảng phụ thuộc các chat.

- Đầu ra · docs/swarm04/00.md
- Kiểm tra · Đối chiếu PRD và phân công, không tự xác nhận thiết bị.

### 01 · BA04

Viết kịch bản thử tại nhà cho người mới với mic.html, cách chọn nốt vừa giọng, kiểm tra quyền, tự nhận biết lỗi và mẫu ghi phản hồi không cần thu giọng.

- Đầu ra · docs/swarm04/01.md
- Kiểm tra · Thao tác khớp nhãn thật, phân biệt đúng nốt với cải thiện 2 lượt.

### 02 · UX04

Thử màn hình mic.html trên Edge 320,390,430 px và desktop, cỡ chữ 100/200%, bàn phím và hiển thị khi im lặng, bị từ chối. Đề xuất bản vá CSS riêng nếu cần.

- Đầu ra · docs/swarm04/02.md, docs/swarm04/mic-proposal.css
- Kiểm tra · Ảnh thật từ Edge giả lập mic, báo tràn ngang và khả năng thấy nút Dừng. Không sửa trang đang dùng.

### 03 · ARC04

Hiện thực module JS độc lập kiểm tra cùng định danh bài/câu/chữ/route/thiết bị/tông/tốc độ, từ chối thiếu ô mục tiêu theo timeline gốc kể cả khi 2 lượt cùng thiếu. Không lưu ID thiết bị thật.

- Đầu ra · PROTOTYPE/lab/take-contract.cjs, PROTOTYPE/lab/take-contract.test.cjs
- Kiểm tra · node --test có đối chứng từng lỗi và cặp hợp lệ, chỉ chuyển dữ liệu hợp lệ sang evaluate.cjs.

### 04 · WEB04

Tạo bản thử riêng hát theo một câu với mic dùng lại pitch.cjs và dữ liệu câu đầu index.html. Không phát mẫu khi mic bật. Đếm vào, tô từng chữ, hướng chỉnh, tự tắt cuối câu và khi ẩn/rời trang. Không thay mic.html.

- Đầu ra · PROTOTYPE/phrase.html, PROTOTYPE/phrase.js, PROTOTYPE/phrase.test.cjs
- Kiểm tra · Chạy Edge mic ảo đủ câu, từ chối và dừng, kiểm track ended. Không tự ghi điểm hai lượt, không lưu PCM.

### 05 · DSP04

Đánh giá độ tin cậy bộ đo hiện tại với giọng tổng hợp có họa âm, rung giọng, nhiễu, đổi quãng, ngoài dải. Đo thời gian xử lý 4096 mẫu trên Windows.

- Đầu ra · PROTOTYPE/lab/voice-benchmark.cjs
- Kiểm tra · Số đo tái lập, seed cố định, nêu rõ lỗi và giới hạn, không sửa pitch.cjs.

### 06 · QA04

Viết test Edge độc lập cho mic.html ở trường hợp im lặng, nốt đổi, hủy khi đang chờ quyền, đổi thiết bị, mic bị thu hồi.

- Đầu ra · PROTOTYPE/mic-edge.test.cjs
- Kiểm tra · Xác nhận không còn track khi dừng, không vẽ nốt khi im lặng. Chỉ thiết bị ảo.

### 07 · SEC04

Kiểm tra riêng tư trang mic thật bằng Edge với thiết bị giả. Xác minh không gọi getUserMedia lúc mở hoặc nghe nốt, không truyền mạng/lưu trữ/ghi âm, dừng track khi ẩn và rời, quyền bị từ chối.

- Đầu ra · docs/qa/mic-privacy.cjs
- Kiểm tra · Đối chứng guard riêng, chỉ ghi đếm không log âm thanh, không dùng mic vật lý.

### 08 · OPS04

Tạo công cụ chạy mic.html qua HTTP localhost dự phòng nếu trình duyệt chặn file. Node thuần, chỉ bind 127.0.0.1 cổng tự chọn, allowlist đúng mic.html, mic.js, lab/pitch.cjs với MIME JS, index.html và đường dẫn gốc. Không mở trình duyệt tự động.

- Đầu ra · tools/serve-mic.cjs, tools/serve-mic.test.cjs
- Kiểm tra · Test bằng HTTP local, xác minh ngoài danh sách trả 404, chỉ GET/HEAD, dừng server sau thử.

### 09 · REV05

Rà độc lập mic.html, mic.js và pitch.cjs, trạng thái chờ cấp quyền, bật/tắt, dừng mic khi mất focus, CPU, giới hạn DSP. Rà G01–04 và runner 15 nhóm.

- Đầu ra · docs/swarm04/09.md
- Kiểm tra · Tái hiện bằng test độc lập khi được, nêu mức độ, dẫn chứng và rủi ro. Không tự xác nhận mic vật lý.
