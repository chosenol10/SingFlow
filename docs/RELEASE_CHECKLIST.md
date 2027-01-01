# Phiếu duyệt từng bản

Sao chép vào docs/handoffs theo [mẫu bàn giao](ROADMAP.md), kèm toàn bộ [bảng tiêu chí](READINESS.md). Mỗi mục ghi người kiểm, ngày, kết quả và mã bằng chứng riêng. Mục chưa đến hạn ghi rõ lý do.

Bước ___ · kênh ___ · version (build) ___ · SHA/tag ___ · Bundle ID ___ · Xcode/SDK ___ · thiết bị/iOS/đường âm thanh ___ · bản ổn định và cách phục hồi ___

- [ ] 01 · KT01–03, BM01, PL01. Build sạch, test, ký, thử iPhone ngoại tuyến, kiểm tra bí mật và quyền từng tài nguyên.
- [ ] 03–08 · KT04, BM02–03 từ 03, TM01 từ 04, BM04 và PH01 từ 08. Ghi hồi quy từng bước, số đo, xóa dữ liệu, nâng cấp và log chặn build lỗi.
- [ ] 09 · PL02–03, PH02, VH01–02. Kiểm kê SDK, dữ liệu, mic, chính sách riêng tư, diễn tập gỡ bài, T11 và hỗ trợ. Ghi nhóm thử ẩn danh, hạn beta, máy cũ/mới, cài mới/nâng cấp và kết quả 4/5 thực tế hoặc lý do chưa đạt.
- [ ] 10 · PL04, PH03–04, TM02, VH03–04. Đủ 22 mục, dự toán, người trực chính/dự phòng, ma trận iOS và biên bản diễn tập.
- [ ] Đúng build beta, icon, ảnh thật, mô tả, danh mục, độ tuổi, URL hỗ trợ và riêng tư truy cập được, khai báo dữ liệu và mã hóa, hướng dẫn duyệt ngoại tuyến, liên hệ, giá, thị trường và chế độ thủ công.
- [ ] 11 nếu bán · TM03–04 và kiểm tra lại đủ 24 mục.
- [ ] Không còn lỗi chặn theo READINESS. Ghi lỗi còn lại, người sửa, hạn kiểm tra và xác nhận của người nhận trước khi chuyển bước.

## Quyết định riêng cho từng thao tác

Ghi người có thẩm quyền, thời gian, phạm vi và mã quyết định. Ô trống là chưa được phép. Đổi build hoặc phạm vi phải xin duyệt lại. Không lưu thông tin tài khoản.

| Thao tác | Quyết định PO và mã hồ sơ | Người thực hiện, thời điểm, kết quả |
|---|---|---|
| Tải lên Apple | | |
| Phân phối nội bộ | | |
| Gửi xét beta và mời nhóm ngoài | | |
| Gửi App Review | | |
| Mở công khai theo thị trường | | |

Sau mở công khai ghi link, thời điểm khả dụng, kết quả cài và luyện lại, người theo dõi, lịch kiểm tra kế tiếp. Nếu lỗi áp dụng [quy trình sự cố](INCIDENT_ROLLBACK.md).
