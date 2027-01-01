# OPS10 · 08 Release · REVIEW_REQUIRED

**A–B · Phạm vi.** Rà tĩnh lúc 19:12 ngày 30/12/2026 giờ Việt Nam. HEAD 5db665c và bản làm việc. Chỉ ghi báo cáo này.

**C–D · Phát hiện.** [Runner](../../tools/verify-prototype.ps1#L59) khai báo 24 nhóm. Nhóm 24 lấy [sample-follow.test.cjs](../../PROTOTYPE/sample-follow.test.cjs), đưa vào danh sách sao chép và băm qua suites.Values, chạy bản sao bằng Node. Chỉ nhóm 23 nhận --http. Nhóm 24 mở phrase.html qua file ngoại tuyến trên Edge 320×568, kiểm tra tạm dừng, tiếp tục, lời, nghỉ, phát lại, bật/tắt lặp và không gọi mic.

**E · Bằng chứng.** Tiền tố SHA-256 của runner DC17793B5D72, sample-follow 5BDB5286E4FA, server E24069E7877A. Đối chiếu runner dòng 35–66, 100–106 và test dòng 9–60.

**F · Mở localhost.** Tại gốc repo chạy `node tools/serve-mic.cjs`. Giữ nguyên 127.0.0.1 và cổng tự cấp, thay /mic.html trong URL in ra bằng /phrase.html, hoặc mở /index.html rồi chọn Hát cả câu. Chọn tốc độ trước khi nghe mẫu. Ctrl+C để dừng. Khởi động lại sau khi đổi tệp vì [server](../../tools/serve-mic.cjs#L10) đọc tài nguyên khi mở.

**G–H · Giới hạn và đề xuất.** Bản test đã đọc chưa chọn 0,75× hoặc kiểm tra khóa tốc độ khi phát và tạm dừng. Không dùng kết quả nhóm 24 để kết luận SW10 đạt. Đề nghị 06 bổ sung đối chứng 8 giây và 6 giây, cao độ, lời, nghỉ và vòng lặp ở cả hai tốc độ. Không chạy runner, server, trình duyệt hoặc mic trong lượt rà này.
