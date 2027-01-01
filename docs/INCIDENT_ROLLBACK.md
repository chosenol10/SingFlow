# Sự cố và khôi phục

## Phân loại và chỉ huy

- P0 gồm thu hoặc truyền giọng ngoài ý muốn, mất dữ liệu, lộ khóa, crash diện rộng khi mở. Release dừng ngay các lần giao mới, báo riêng PO và Security, chỉ định người điều phối và ghi mốc thời gian. Áp dụng [SECURITY](../SECURITY.md), thu hồi và thay khóa bị lộ trước khi xử lý lịch sử.
- P1 gồm lỗi luồng tập, chấm nhầm lượt, sai quyền Pro hoặc nghi vấn quyền nội dung. Chặn phân phối bản liên quan, giao iOS, Audio hoặc Content xác minh trong ngày. Nâng lên P0 nếu lan rộng hoặc ảnh hưởng dữ liệu.
- P2 gồm lỗi hiển thị nhẹ có cách tránh. QA ghi vào đợt bảo trì, theo dõi tái diễn.

Release xác định build đầu tiên lỗi, bản ổn định cuối, phạm vi thiết bị và người bị ảnh hưởng. PO quyết định thay đổi phân phối trên Apple và thông báo bên ngoài. Người được ủy quyền ghi kết quả từng thao tác.

## Xử lý theo kênh

| Kênh | Hành động sau phê duyệt |
|---|---|
| Cài trực tiếp | Dừng giao. Chỉ ký lại từ tag ổn định nếu tương thích dữ liệu. Ưu tiên bản sửa cài đè, không yêu cầu xóa app |
| TestFlight | Dừng mời, gỡ build khỏi nhóm và cân nhắc kết thúc hiệu lực build lỗi. Chỉ dùng bản trước còn hạn nếu an toàn. Nếu không, thử bản sửa số mới |
| Chờ duyệt hoặc chờ mở | Giữ phát hành thủ công, rút bản gửi nếu trạng thái cho phép, đối chiếu lại trạng thái và thay build |
| App Store | Nếu là [cập nhật theo giai đoạn](https://developer.apple.com/help/app-store-connect/update-your-app/release-a-version-update-in-phases/), tạm dừng cập nhật tự động. Người dùng vẫn có thể tải thủ công. Với bản đầu hoặc lỗi nghiêm trọng, PO cân nhắc ngừng cung cấp tại thị trường bị ảnh hưởng |

Không thể ép máy đã cài quay về binary cũ. Ngừng phân phối không sửa được máy ngoại tuyến. Hướng dẫn tránh thao tác gây lỗi, giữ dữ liệu và cập nhật khi có [phiên bản mới](https://developer.apple.com/help/app-store-connect/update-your-app/create-a-new-version/).

## Bản sửa và diễn tập PH04

1. Giả lập bản mới làm mất lịch sử khi nâng cấp bằng dữ liệu tổng hợp. QA ghi thời điểm phát hiện, người trực chính và dự phòng, SHA bị lỗi và tag ổn định. Diễn tập quyết định dừng trên giấy, không đổi trạng thái thật.
2. Tạo nhánh sửa khẩn, thêm test tái hiện. Nếu cấu trúc lưu đã đổi, giữ khả năng đọc dữ liệu mới và sửa chuyển đổi theo chiều tiến. Thử nâng cấp từ cả bản ổn định và bản lỗi, kiểm tra lịch sử còn nguyên và mục đã xóa không trở lại.
3. Chạy CI, hồi quy, thử trên thiết bị bị ảnh hưởng, cấp version và build mới, lặp [phiếu duyệt](RELEASE_CHECKLIST.md). Không tự mở lại phân phối.
4. QA xác nhận bản sửa, Release theo dõi theo [lịch trực](RUNBOOK.md). Ghi giờ phát hiện, cô lập, phục hồi, nguyên nhân, tác động, hành động phòng ngừa, người phụ trách và hạn kiểm tra. Tách kết quả diễn tập khỏi sự cố thật.
