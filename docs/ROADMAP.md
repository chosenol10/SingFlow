# SingFlow · Lộ trình theo từng bản dùng được

**Mỗi bước kết thúc bằng một bản anh có thể mở và dùng ngay.** Nếu dừng phát triển sau bất kỳ bước nào, bản vừa nhận vẫn thực hiện trọn vẹn các thao tác đã bàn giao. Các việc như dựng giao diện, viết thuật toán hoặc chuẩn bị dữ liệu là việc nội bộ trong bước.

**Hiện tại** repo mới có tài liệu. Chưa có bản cài. Bắt đầu từ bước 01.

| Việc điều phối | Phụ trách | Trạng thái | Bằng chứng |
|---|---|---|---|
| SW10 · Nghe chậm câu mẫu theo lời | Điều phối và Chat 00–09 | Đang làm, mic thật hoãn | [Biên bản](swarm10/README.md) |
| SW10b · Đổi tốc độ khi lặp | Điều phối, 04 và 06 | Đang làm | [Kiểm thử](swarm10/README.md) |
| REV01 · Kiểm toán kế hoạch ARC01 và PM01 | 09 · Reviewer độc lập (Codex) | Đang làm | [Đánh giá v0.1](../INDEPENDENT_REVIEW.md) |
| SEC01 · Mô hình đe dọa MVP | 07 · Security (Codex) | Đang làm | [Phân tích v0.1](THREAT_MODEL.md) · [Biên bản](SECURITY_REPORT.md) |
| CI01 · Thiết kế quy trình phát hành | 08 Release (Codex) | Đang làm | [Biên bản v0.1](handoffs/CI01-design.md) |
| Q01 · Chiến lược và kiểm thử độc lập MVP | QA (Codex) | Đang làm | [Kế hoạch](qa/TEST_PLAN.md) · [Biên bản](qa/TEST_REPORT.md) |
| A01 · Nghiên cứu kiến trúc âm thanh | Audio (Codex) | Đang làm | [Đề xuất v0.1](AUDIO_ARCHITECTURE.md) · [Biên bản](BENCHMARK_REPORT.md) |
| ARC01 · Kiến trúc MVP | Principal Software Architect (Codex) | Đang làm | [Đề xuất v0.2](ARCHITECTURE.md) |
| U01 · Thiết kế luồng luyện và Piano Roll | UX (Codex) | Đang làm | [Biên bản thiết kế v0.1](handoffs/U01-ux-01.md) |
| PM01 · Đánh giá, lập điều lệ và kế hoạch MVP | 00 · PM (Codex) | REVIEW | [Điều lệ và bảng việc](PROJECT.md) |
| P01 · Định nghĩa sản phẩm và chuẩn bị phỏng vấn | Product / BA (Codex) | Đang làm | [Đề xuất v0.1](PRODUCT_VISION.md) · Chưa phỏng vấn |

**Mục tiêu bước 01–03** · [Người tập tự sửa một chữ sau hai lượt hát](GOAL.md). Bàn giao riêng từng bước và kiểm tra kết quả học hát ở cuối bước 03.

## Cách nhận và kiểm tra mỗi bản

Đối chiếu [bảng sẵn sàng phát hành](READINESS.md) theo số bước. Ghi các mã đến hạn và bằng chứng vào biên bản. Khi công việc liên quan đến bước sau, chỉ kiểm tra phạm vi đã triển khai và ghi rõ phần cần thử lại.

1. **Trước bước 01**, chuẩn bị Mac có Xcode, cấu hình ký và iPhone thử nghiệm theo hướng iOS đã chọn. Nếu chưa có thiết bị hoặc chưa cài được, ghi rõ vướng mắc. Không dùng ảnh mô phỏng để nghiệm thu.
2. **Bước 01–08**, cài trực tiếp bản đã ký lên iPhone của người nhận qua Xcode hoặc phân phối qua TestFlight nếu đã có. Người nhận phải mở được app từ màn hình chính sau khi ngắt máy tính. Ghi thời hạn bản thử nếu có. Không đợi đến bước 09 mới cho dùng.
3. **Mỗi lần nâng cấp**, chạy thử thao tác mới, thử trường hợp lỗi bên dưới và lặp lại thao tác chính của tất cả bước trước. Từ bước 08 phải thử cả nâng cấp giữ lịch sử và cài mới. Ẩn chức năng chưa chạy được.
4. **Chỉ chuyển bước khi đạt**. Nếu lỗi, giữ bản ổn định gần nhất, ghi cách cài lại và sửa ngay tại bước đang làm. Lưu mã nguồn theo phiên bản để có thể ký và cài lại khi bản thử hết hạn.

## Bảng theo dõi

Cập nhật trạng thái theo thứ tự Chưa làm → Đang làm → Chờ anh thử → Đạt. Dùng Bị chặn kèm nguyên nhân khi không thể tiếp tục. Mỗi dòng cần người nhận việc cụ thể khi bắt đầu. Cột cuối liên kết đến biên bản bàn giao.

| Bước | Chức năng dùng được | Phụ trách dự kiến | Trạng thái | Bản và bằng chứng |
|---|---|---|---|---|
| 01 | Nghe và tập theo một câu | iOS + Content | Chưa làm | — |
| 02 | Nhìn lời chạy theo nốt | UX + iOS | Chưa làm | — |
| 03 | Hát và thấy giọng thật | Audio + iOS + QA | Chưa làm | — |
| WEB05 | Hát cả câu và so sánh hai lượt trên trình duyệt | Điều phối SingFlow | REVIEW_REQUIRED | [Kết quả và giới hạn](swarm05/README.md) |
| 04 | Luyện lặp câu khó | iOS + UX | Chưa làm | — |
| 05 | Tập chậm mà giữ tông | Audio + iOS | Chưa làm | — |
| 06 | Chỉnh tông vừa giọng | Audio + UX | Chưa làm | — |
| 07 | Biết câu nào cần luyện lại | Audio + iOS + UX | Chưa làm | — |
| 08 | Tiếp tục buổi tập ngoại tuyến | iOS + Security | Chưa làm | — |
| 09 | Người khác tự cài và tự luyện | QA + Product | Chưa làm | — |
| 10 | Cài bản công khai và luyện miễn phí | Release + QA | Chưa làm | — |
| 11 | Mở khóa Pro nếu đã quyết định bán | Release + iOS + QA | Chưa làm | — |

**Việc song song P01** · Product phỏng vấn 5 người từ bước 01, tổng hợp khó khăn và nhu cầu trả phí ẩn danh trước bước 04. Dùng kết quả để điều chỉnh thứ tự ưu tiên nếu cần. Không trì hoãn việc cho dùng bản 01 để chờ phỏng vấn.

## Chi tiết nghiệm thu

### 01 · Nghe và tập theo một câu

**Anh dùng thử** — Mở app → Nghe mẫu → hát theo → Phát lại.

- [ ] **Triển khai (C01, I01)** — Đóng gói một câu tự soạn có lời, nốt và hồ sơ quyền. Tạo dự án SwiftUI, phát mẫu cục bộ, thêm tạm dừng và phát lại.
- [ ] **Kiểm tra** — Bật chế độ máy bay trước khi mở. Nghe hết câu, phát lại 3 lần, tạm dừng giữa câu rồi tiếp tục. Âm thanh không chồng, lời vẫn đọc được, app không xin mic.
- [ ] **Tình huống cần xử lý** — Nếu tài nguyên lỗi, hiện thông báo và nút thử lại. Kiểm tra bản cài mới có đủ bài trước khi giao.
- [ ] **Bàn giao** — Ghi cách cài lại, giao bản đầu tiên và xác nhận mở được khi ngắt máy tính.

### 02 · Nhìn lời chạy theo nốt

**Anh dùng thử** — Bấm Nghe mẫu và nhìn từng chữ sáng lên theo giai điệu.

- [ ] **Triển khai (U01)** — Ánh xạ âm tiết vào nốt, vẽ vạch phát và xử lý chữ ngân. Dùng đồng hồ phát làm mốc cho giao diện.
- [ ] **Kiểm tra** — Dừng giữa chữ ngân rồi tiếp tục. Vạch đứng khi dừng, chữ ngân không lặp, phát lại bắt đầu ở chữ đầu. Kiểm tra đầu, giữa và cuối câu với mục tiêu lệch dưới 50 ms.
- [ ] **Tình huống cần xử lý** — Khi không có nốt trong khoảng nghỉ, bỏ tô sáng và giữ vạch chạy.
- [ ] **Bàn giao** — Thử lại các bước 01 đến 01 còn áp dụng, ghi kết quả và giao bản mới.

### 03 · Hát và thấy giọng thật

- [ ] **Kết quả luyện tập** — Thử hai lượt theo [tiêu chí mục tiêu](GOAL.md). Ghi số người tự xác định đúng hướng và giảm sai lệch ít nhất 20 cents, mục tiêu đề xuất là 4/5 người.

**Anh dùng thử** — Đeo tai nghe → Bắt đầu hát → cho phép mic → hát thấp rồi nâng giọng.

- [ ] **Triển khai (A01, I02, Q01)** — Tích hợp bộ đo với màn hình đang dùng. Hiện đường giọng, hướng nâng hoặc hạ và nút kết thúc. Dừng thu khi rời màn hình.
- [ ] **Kiểm tra** — Đường giọng đi lên khi nâng giọng, biến mất khi im lặng. Kiểm tra bằng tín hiệu chuẩn và chạy T01–T04, T08–T10 trên máy thật theo KT04. Ghi độ trễ và đường âm thanh.
- [ ] **Tình huống cần xử lý** — Từ chối quyền vẫn nghe và xem lời được. Nếu lọt âm hoặc trễ vượt mục tiêu, giữ bản 02 làm bản ổn định đến khi sửa xong.
- [ ] **Bàn giao** — Thử lại các bước 01 đến 02 còn áp dụng, ghi kết quả và giao bản mới.

### 04 · Luyện lặp câu khó

**Anh dùng thử** — Chọn câu thứ hai → bật Lặp câu → hát nhiều lượt → tắt lặp để đi tiếp.

- [ ] **Triển khai (M01a)** — Mở rộng bài gốc thành ít nhất ba câu có hồ sơ quyền. Thêm chọn câu, chuyển câu và đặt lại đường giọng khi đổi lượt.
- [ ] **Kiểm tra** — Lặp câu giữa 20 lần ở 1×. Mỗi lượt bắt đầu đúng chữ, không dính giọng cũ. Khi tắt lặp, nghe được câu cuối rồi kết thúc.
- [ ] **Tình huống cần xử lý** — Đổi câu giữa lượt phải hủy lượt cũ. Dừng ở câu cuối không gây phát lặp ngoài ý muốn.
- [ ] **Bàn giao** — Thử lại các bước 01 đến 03 còn áp dụng, ghi kết quả và giao bản mới.

### 05 · Tập chậm mà giữ tông

**Anh dùng thử** — Chọn câu khó → 0.5× → 0.75× → trở lại 1×.

- [ ] **Triển khai (M01b)** — Thêm bộ chọn tốc độ, đồng bộ lại lời và đích theo đồng hồ phát. Khi đổi tốc độ, bắt đầu lượt mới ở đầu câu đã chọn.
- [ ] **Kiểm tra** — Câu dài 6 giây ở 1× kéo dài 12 giây và 8 giây ở hai tốc độ chậm, không tính đếm vào. Đo lại nốt mẫu, kiểm tra lặp ở cả ba tốc độ.
- [ ] **Tình huống cần xử lý** — Đổi tốc độ khi đang lặp vẫn giữ đúng câu và trạng thái lặp.
- [ ] **Bàn giao** — Thử lại các bước 01 đến 04 còn áp dụng, ghi kết quả và giao bản mới.

### 06 · Chỉnh tông vừa giọng

**Anh dùng thử** — Hạ 2 bán cung, nghe mẫu, hát theo rồi bấm Về tông gốc.

- [ ] **Triển khai (M01c)** — Cho chọn từ −3 đến +3 bán cung. Dịch đồng thời mẫu, nốt đích và tham chiếu đo giọng. Giữ nguyên tốc độ.
- [ ] **Kiểm tra** — Chạy T05. Với nốt kiểm thử 440 Hz, tăng 2 bán cung đạt khoảng 493,88 Hz. Trả về 0 khôi phục 440 Hz. Kiểm tra cả ở 0.5×.
- [ ] **Tình huống cần xử lý** — Chặn thao tác vượt giới hạn. Không tính khung giọng trước khi đổi tông vào lượt mới.
- [ ] **Bàn giao** — Thử lại các bước 01 đến 05 còn áp dụng, ghi kết quả và giao bản mới.

### 07 · Biết câu nào cần luyện lại

**Anh dùng thử** — Hát hết bài → xem kết quả từng câu → chọn câu yếu → hát lại.

- [ ] **Triển khai (M02)** — Hiện độ phủ và độ chính xác riêng theo đặc tả Audio. Xếp câu đủ dữ liệu theo độ chính xác tăng dần. Giữ tốc độ và tông khi luyện lại.
- [ ] **Kiểm tra** — Chạy T06. Với 100 ô, 80 ô có giọng, 60 ô đúng, màn hình phải hiện độ phủ 80% và chính xác 75%. Chạm câu đó phải phát đúng câu.
- [ ] **Tình huống cần xử lý** — Dưới 60% độ phủ thì ẩn điểm và mời thử lại. Không xếp câu thiếu dữ liệu thành câu hát sai nhất.
- [ ] **Bàn giao** — Thử lại các bước 01 đến 06 còn áp dụng, ghi kết quả và giao bản mới.

### 08 · Tiếp tục buổi tập ngoại tuyến

**Anh dùng thử** — Chọn bài từ trang chủ → luyện → đóng app → mở lại → Tiếp tục → xóa lịch sử.

- [ ] **Triển khai (M01d, S01)** — Bổ sung bài gốc thứ hai đủ quyền. Lưu bài, câu, tông, tốc độ và điểm tổng hợp trên máy. Hoàn thiện bốn màn hình và thao tác xóa.
- [ ] **Kiểm tra** — Chạy T07. Khởi động lại ngoại tuyến phải về đúng bài, câu và cấu hình. Sau khi xóa và mở lại không còn dữ liệu cũ. Chạy lại toàn bộ T01–T07 trước khi mời thử.
- [ ] **Tình huống cần xử lý** — Nếu bài đã bị gỡ, quay về thư viện. Nếu lưu thất bại, cho tập tiếp và báo chưa lưu.
- [ ] **Bàn giao** — Thử lại các bước 01 đến 07 còn áp dụng, ghi kết quả và giao bản mới.

### 09 · Người khác tự cài và tự luyện

**Anh dùng thử** — Người thử cài qua TestFlight, hoàn thành buổi đầu và tự luyện lại một câu.

- [ ] **Triển khai (B01)** — Chuẩn bị bản thử, hướng dẫn cài, kênh phản hồi và thiết bị kiểm thử. Kiểm tra hồ sơ nội dung, quyền mic và thông tin riêng tư trước khi phân phối.
- [ ] **Kiểm tra** — Mời 5 người mới. Ít nhất 4 người tự tìm câu cần sửa, hiểu hướng chỉnh và lặp lại không cần nhắc. Ghi kết quả ẩn danh, mã build và lỗi còn mở.
- [ ] **Tình huống cần xử lý** — Nếu chưa đạt, sửa điểm gây vướng và thử lại. Chặn phát hành nếu còn lỗi thu ngoài ý muốn, mất dữ liệu hoặc chấm nhầm lượt.
- [ ] **Bàn giao** — Thử lại các bước 01 đến 08 còn áp dụng, ghi kết quả và giao bản mới.

### 10 · Cài bản công khai và luyện miễn phí

**Anh dùng thử** — Tải SingFlow từ App Store trên máy mới và hoàn thành buổi tập đầu.

- [ ] **Triển khai (R01)** — Chủ dự án xác nhận phạm vi phát hành, quyền nội dung và chi phí. Hoàn thành checklist Release, gửi duyệt khi được phép và theo dõi kết quả.
- [ ] **Kiểm tra** — Chỉ đạt khi có liên kết cửa hàng khả dụng tại thị trường đã chọn, cài được bản công khai và luyện lại được một câu. Ghi phiên bản và kênh hỗ trợ.
- [ ] **Tình huống cần xử lý** — Nếu còn chờ duyệt, giữ trạng thái chờ và tiếp tục dùng bản thử còn hiệu lực. Nếu có lỗi nghiêm trọng, dừng triển khai theo khả năng và chuẩn bị bản sửa.
- [ ] **Bàn giao** — Thử lại các bước 01 đến 09 còn áp dụng, ghi kết quả và giao bản mới.

### 11 · Mở khóa Pro nếu đã quyết định bán

**Anh dùng thử** — Xem quyền lợi và giá → mua → cài lại → khôi phục quyền lợi.

- [ ] **Triển khai (R02)** — Chỉ triển khai khi chủ dự án chốt nội dung, mô hình bán và giá. Tích hợp StoreKit, kiểm tra giao dịch và trạng thái quyền truy cập.
- [ ] **Kiểm tra** — Thử mua thành công, hủy, mất mạng, khôi phục và hết hạn nếu bán thuê bao trong môi trường thử. Khi được duyệt, xác minh gói hiển thị trên bản công khai. Không tự thực hiện giao dịch thật.
- [ ] **Tình huống cần xử lý** — Nếu giao dịch lỗi, giải thích cách thử lại và giữ bài miễn phí dùng được. Nếu chưa bán, dừng ở bước 10.
- [ ] **Bàn giao** — Thử lại các bước 01 đến 10 còn áp dụng, ghi kết quả và giao bản mới.

## Mẫu biên bản cho từng lần giao

Tạo file trong thư mục docs/handoffs theo mẫu 01-build-001.md rồi gắn liên kết vào bảng. Không đưa khóa ký, bản ghi giọng hoặc thông tin riêng của người thử vào Git.

| Nội dung | Cần ghi |
|---|---|
| Nhận diện | Bước, ngày, người phụ trách, phiên bản, số build và commit |
| Cách dùng ngay | Đã cài trên máy nào hoặc liên kết nhận bản, thời hạn, đường dẫn thao tác từ màn hình chính |
| Kiểm tra | Thiết bị, iOS, đường âm thanh, kết quả mong đợi và thực tế, số đo nếu có |
| Hồi quy | Bước cũ đã thử, kết quả từng bước, phần chưa thử và lý do |
| Khôi phục | Bản ổn định trước đó, cách cài lại, ảnh hưởng đến dữ liệu |
| Quyết định | Người thử xác nhận, lỗi còn lại, đạt hoặc cần sửa, việc tiếp theo |

## Tài liệu đối chiếu

- [Phân công AI](AI_TEAM.md) và [quy ước bàn giao](../AGENTS.md)
- [Luồng màn hình](UX.md), [kiến trúc](ARCHITECTURE.md) và [cách tính điểm](AUDIO.md)
- [Ca kiểm thử T01–T07](TESTING.md), [bảo mật](../SECURITY.md) và [phát hành](RELEASE.md)
