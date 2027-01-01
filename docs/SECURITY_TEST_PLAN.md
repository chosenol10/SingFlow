# Kế hoạch kiểm tra bảo mật · SEC01 v0.1

Dùng bài tự soạn và tín hiệu tổng hợp. Chạy trên bản ký, ghi commit, build, ngày, người thử, thiết bị, iOS, đầu vào và đầu ra âm thanh. Lưu kết quả đã lọc và mã bằng chứng riêng. Mỗi hàng kiểm tra rủi ro cùng số trong [mô hình](THREAT_MODEL.md).

| Ca và hạn | Thao tác | Điều kiện đạt và bằng chứng |
|---|---|---|
| K1 · 01–03 | Cài mới, nghe mẫu. Từ 03 thử T04, T08, thu hồi quyền trong Cài đặt, khóa máy, dừng và thoát. Dùng kiểm thử điều phối giả lập phản hồi cấp quyền sau khi thoát | Không hỏi mic khi nghe. Đối chiếu chỉ báo iOS và bộ đếm khung được nhận vào lượt. Không mở lại do phản hồi muộn, không nhận thêm khung sau dừng, từ chối vẫn nghe được |
| K2 · 03, 08, 09 | T07 và T11. Chụp danh mục tệp trước và sau hát, dừng, lỗi và mở lại. Xem tmp, cache, cơ sở dữ liệu, log và báo cáo lỗi. Quan sát kết nối theo tiến trình cả khi có mạng từ đầu và khi nối lại | Không có PCM, chuỗi cao độ hay dữ liệu ngoài danh sách. Không có kết nối nghiệp vụ từ app hoặc SDK. Ghi đích và nguồn nếu phát hiện, phân biệt dịch vụ hệ điều hành. Thiếu khả năng quan sát thì ghi chưa xác minh |
| K3 · 01 và mỗi build | Rà diff, lịch sử, script, cấu hình ký, quyền app, khóa phiên bản, thư viện nhúng, gói cài và log build. Quét bí mật, so danh mục với commit duyệt | Không có khóa riêng hoặc token, phụ thuộc lạ hay quyền dư. Ghi phiên bản công cụ, phạm vi và số phát hiện đã xử lý, không chép giá trị |
| K4 · 08 | T07 với tiến độ giả. Thử ghi khi khóa, nâng cấp giữ dữ liệu, xóa khi còn ghi chờ, mở lại, nâng cấp lần nữa và thử phục hồi bản sao kiểm thử | Dữ liệu hợp lệ còn trước khi xóa. Không tái xuất sau xóa theo chính sách đã chốt. Kiểm tra tệp phụ, mức bảo vệ và thông báo nếu lưu thất bại |
| K5 · 01–02 | Thử bài hợp lệ, thiếu mẫu, sai phiên bản, nốt chồng, MIDI 128 và kích thước ngay dưới, bằng, vượt ngưỡng được duyệt | Ghi từng đầu vào và kết quả. Bài lỗi bị từ chối trước phát, app vẫn phát được bài hợp lệ |
| K6 · 03–07 | Gửi kết quả giả của lượt trước sau khi đổi câu, tốc độ và tông. Chạy T05–T06 khi có chức năng | Không có khung cũ trên UI, trong điểm hoặc tiến độ. Đối chiếu kết quả với lượt đối chứng |
| K7 · 01, 09 | So danh sách bài trong gói với hồ sơ. Diễn tập thay bản ghi cùng tên và khiếu nại một bài | Phát hiện sai phiên bản, loại bài, truy được build liên quan và phát được bài thay thế ngoại tuyến |

Chạy lại [các ca cũ](TESTING.md) theo từng bước. Chặn giao khi phát hiện thu ngoài ý muốn, rò dữ liệu, lộ khóa, mất lịch sử, sai lượt hoặc thiếu quyền nội dung.
