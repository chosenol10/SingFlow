# SingFlow · Tích hợp đợt 02 và phân công đợt 03

## Kết quả đã kiểm tra

Đã nhận 10/10 báo cáo ở [swarm02](../swarm02/README.md). Trạng thái REVIEW_REQUIRED cho bản web. I01 BLOCKED. Không thay đổi quyết định kiến trúc hay phát hành.

| Chat | Kết quả và quyết định tích hợp |
|---|---|
| 00 | Dùng bảng phụ thuộc WEB và iOS. Nhận định PRD còn hoãn mic đã cũ sau BA02 |
| 01 | PRD v0.2 phản ánh D01. Ngưỡng đánh giá còn là đề xuất |
| 02 | Bản HTML phân biệt nghe thật và hát mô phỏng |
| 03 | Hồ sơ D02 để PO duyệt. Chưa áp dụng thay đổi iOS |
| 04 | Thêm kiểm thử preflight vào runner. [Máy hiện tại](../../test-results/integration02/ios.json) thiếu Swift, Xcode, macOS, dự án và bài mẫu đủ điều kiện |
| 05 | 16 ca F0 tổng hợp đạt. [Bộ đánh giá](../../PROTOTYPE/lab/evaluate.cjs) nối PCM với sai lệch cents trong phòng thử |
| 06 | 27 vector chạy lại với bộ đánh giá mới, thêm 2 ca PCM ở 44,1 và 48 kHz. Mỗi ca PCM dùng một khung mỗi lượt. Chưa đo giọng người |
| 07 | Tách log theo lần chạy. [Kiểm tra riêng tư](../../test-results/swarm02/08/20261229-123650-104-f748b30e/privacy.json) không ghi nhận gọi mic, ghi âm, lưu trữ hay HTTP trong các bước đã thử |
| 08 | [Runner](../../tools/verify-prototype.ps1) mở rộng từ 4 lên 9 nhóm, so SHA-256 HTML đầu, cuối và bản sao |
| 09 | Tái hiện [lỗi P05](../../test-results/integration02/before.log). Khi đồng hồ âm thanh dừng, tick cũ vẫn để nút Tạm dừng. Bản sửa dừng nguồn và hiện Tiếp tục, P05 đạt. Còn cần kiểm tra thêm gián đoạn, độ trễ, chồng âm và lưu bằng chứng |

Chạy từ gốc bằng `pwsh -NoProfile -File tools/verify-prototype.ps1`. [9/9 nhóm đạt](../../test-results/swarm02/08/20261229-123650-104-f748b30e/summary.log) trên Edge headless Windows và Node. [Kết quả tích hợp](../../test-results/swarm02/08/20261229-123650-104-f748b30e/07-integration.log). Số đo P03 chỉ phản ánh lần lấy mẫu sau phục hồi. Không chứng minh đồng bộ vật lý. Hát trực tiếp và giọng thật chưa tích hợp. Bằng chứng áp dụng cho [HTML đã kiểm tra](../../test-results/swarm02/08/20261229-123650-104-f748b30e/PROTOTYPE/index.html).

## Đợt 03

Chạy song song, mỗi chat sở hữu riêng đầu ra. Chỉ tích hợp sau khi kiểm tra lại trên cùng phiên bản. Chat 08 kiểm tra 9 nhóm hiện tại, các nhóm mới được chạy độc lập trước khi thêm vào runner.

### 00 · PM03

Đối chiếu quyết định PO với PRD v0.2, gỡ nhận định cũ về hoãn mic trong bản tổng hợp mới, tách chặn WEB và I01. Lập phiếu tối thiểu cho PO xác nhận D02/D03 và tiêu chí rõ ràng để tích hợp đợt này.

- Tệp giao docs/swarm03/00.md
- Nghiệm thu · Đối chiếu đủ 4 W09 và 10 nhiệm vụ đợt 03, ghi ai cần duyệt, không tự phê duyệt.

### 01 · BA03

Viết tiêu chí nghiệm thu cho ngắt âm thanh giữa câu, tiếp tục bị từ chối, phát lại, rời trang và thay đường âm thanh. Đối chiếu PRD v0.2 với GOAL và ghi ngưỡng còn chờ.

- Tệp giao docs/swarm03/01.md
- Nghiệm thu · Mỗi ca có trạng thái, hành động, kết quả, không gán điểm thật cho mô phỏng.

### 02 · UX03

Bổ sung phản hồi rõ khi hệ thống ngắt âm thanh (W09-2), phân biệt tạm dừng chủ động, nút Tiếp tục chỉ phát sau thao tác. Không đổi tên nút, không chỉnh DSP. Kiểm tra Edge tại 320/390px.

- Tệp giao PROTOTYPE/index.html
- Nghiệm thu · Ảnh thật khi suspend và sau phục hồi, P05 và UI cũ đạt. Chạy playback từ thư mục bằng chứng riêng có bản sao PROTOTYPE/index.html, không ghi đè ảnh cũ.

### 03 · ARC03

Đề xuất và kiểm tra hợp đồng chuyển dữ liệu giữa pitch.cjs và evaluate.cjs. Đặc tả cách xác minh cùng bài, chữ, thiết bị, tông, tốc độ, route, loại lượt cũ và thiếu mẫu. Chưa đổi kiến trúc.

- Tệp giao docs/swarm03/03.md
- Nghiệm thu · Ví dụ đầu vào hợp lệ và bị loại, đối chiếu API hiện tại, nêu rõ phần còn thiếu để tích hợp thật.

### 04 · WEB03

Viết regression Edge cho W09-2, suspend giữa câu, tiếp tục bị từ chối, thử lại, quay về khi resume còn chờ, không để callback cũ mở lại màn hình. Dùng Playwright, không sửa app.

- Tệp giao PROTOTYPE/interruption.test.cjs
- Nghiệm thu · Chạy trên HTML hiện có, log mã băm trước/sau, không dựa vào nội dung phụ UX03. Báo lỗi thật nếu có.

### 05 · DSP03

Kiểm tra W09-3 bằng OfflineAudioContext trên lịch phát thật từ HTML qua Edge. So PCM sau phát lại với một lượt chuẩn cùng mốc. Thử dừng giữa nốt và trong khoảng nghỉ.

- Tệp giao PROTOTYPE/replay-pcm.test.cjs
- Nghiệm thu · Có đối chứng phát chồng để chứng minh phép đo phát hiện lỗi, báo sai số và kết quả. Không dùng mic.

### 06 · QA03

Viết kiểm thử Edge W09-1 đo chữ trước, trong và sau khi chặn UI qua mốc 1100ms. Đo thời gian không vẽ và phục hồi, dùng mốc kỳ vọng độc lập, không suy ra latency vật lý.

- Tệp giao docs/qa/stall.test.cjs
- Nghiệm thu · Chạy thật, ghi thời gian, DOM và hash HTML, phân biệt độ trễ trong stall và sau hồi phục.

### 07 · SEC03

Kiểm thử bổ sung quyền riêng tư trong nhánh lỗi resume, chuyển nền và thao tác lặp. Chặn API mic và mạng trước khi mở HTML thử. Không thay đổi test hiện có.

- Tệp giao docs/qa/privacy-interrupt.cjs
- Nghiệm thu · Chạy Edge cục bộ, xác nhận guard hoạt động bằng đối chứng riêng không gửi dữ liệu, log tối thiểu không PII.

### 08 · OPS03

Mở rộng runner 9 suite đã tích hợp để ghi hash trước/sau mọi đầu vào gồm HTML, script test và module lab, giữ mã thoát lỗi và bằng chứng tách biệt W09-4. Không phụ thuộc các test mới đang viết song song.

- Tệp giao tools/verify-prototype.ps1
- Nghiệm thu · Chạy thử, báo hash thay đổi thay vì PASS nếu file bị sửa. Không ghi đè lần cũ. Giữ mặc định thư mục tự sinh của runner.

### 09 · REV04

Rà độc lập bản tích hợp 02, đặc biệt pitch.cjs, evaluate.cjs và tính độc lập của 27 vector, kiểm tra giới hạn ngưỡng, sai số và dữ liệu lỗi bằng ca thử đối chứng. Đánh giá trạng thái W09-1..4, không duyệt trước việc chưa nộp.

- Tệp giao docs/swarm03/09.md, docs/qa/review-lab.test.cjs
- Nghiệm thu · Ghi ca tái hiện, mức độ, bằng chứng, giới hạn. Không sửa code sản phẩm.
