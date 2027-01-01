# SingFlow · Kế hoạch phát hành v0.1

Đề xuất CI01 cho bản miễn phí. Chưa có dự án Xcode hoặc bản cài. Mọi lần giao dùng [phiếu kiểm](RELEASE_CHECKLIST.md) và [bảng nghiệm thu](READINESS.md). Thiếu bằng chứng hoặc quyết định thì dừng tại bước đó.

| Mốc | Người thực hiện và đầu ra | Điều kiện chuyển tiếp |
|---|---|---|
| Nguồn | iOS mở PR từ Windows hoặc Mac theo [CI/CD](CI_CD.md). Release ghi SHA sau hợp nhất và [cấp số](VERSIONING.md) | Reviewer độc lập duyệt, kiểm tra lại SHA cuối |
| 01–08 | iOS dùng [hướng dẫn Mac](BUILD_GUIDE.md), ký Development và cài trực tiếp. QA thử ngoại tuyến và hồi quy | Người nhận xác nhận riêng từng bước. Trước beta cần cả bằng chứng CI01 và nâng cấp giữ lịch sử |
| 09 · B01 | Release chuẩn bị hồ sơ, QA kiểm tra bản TestFlight. Product mời 5 người mới theo phạm vi D04 | Ít nhất 4/5 tự tìm câu yếu, hiểu hướng sửa và tự lặp. Ghi lỗi ẩn danh và xác nhận của người nhận |
| 10 · R00 | Release chọn đúng build đã thử, QA và Security đối chiếu 22 mục miễn phí | PO duyệt D05 cho việc gửi duyệt |
| 10 · R01 | Release gửi App Review, theo dõi phản hồi, giữ phát hành thủ công | Sau khi Apple duyệt, PO xác nhận mở công khai. QA kiểm tra link tại thị trường chọn, cài mới và luyện lại một câu |
| Sau phát hành | Release trực theo [sổ vận hành](RUNBOOK.md) | Chỉ xét R02 sau quyết định riêng về Pro. Chưa triển khai App Store Server Notifications |

## Từ archive đến TestFlight

1. PO xác nhận ngân sách, tư cách thành viên Apple Developer Program, tổ chức và người có quyền. Người được ủy quyền kiểm tra thỏa thuận, đăng ký Bundle ID và tạo hoặc đối chiếu hồ sơ iOS trong App Store Connect (tên, ngôn ngữ chính, Bundle ID, SKU, quyền truy cập).
2. Tắt phân phối tự động cho nhóm thử. Được PO duyệt tải lên mới dùng Organizer → Distribute App → App Store Connect → Upload. Chọn bản có thể gửi cửa hàng, tránh tùy chọn chỉ thử nội bộ. Kiểm tra số build theo phiếu. Chờ xử lý và trả lời khai báo mã hóa theo thực tế. Nếu lỗi, ghi mã lỗi và xét lại archive.
3. Soạn nội dung cần thử, email hỗ trợ đã thử, thông tin liên hệ xét beta và hướng dẫn không cần đăng nhập. PO duyệt nhóm nội bộ trước khi gán build. Thử cài mới và nâng cấp. Với nhóm ngoài, xin phép riêng, gửi Beta App Review khi cần, đợi đủ điều kiện rồi mới mời đúng nhóm. Ghi ngày hết hạn hiển thị theo [TestFlight](https://developer.apple.com/help/app-store-connect/test-a-beta-version/testflight-overview/).
4. Hướng dẫn người thử cài TestFlight, nhận lời mời, cài SingFlow, xác nhận số build, bật chế độ máy bay và luyện. Khi có mạng, báo qua kênh riêng với mã build, thiết bị, iOS và bước lỗi. Không gửi giọng hoặc ảnh chứa dữ liệu cá nhân.

## Từ beta đến cửa hàng

Tạo phiên bản iOS khớp build. Điền hồ sơ theo phiếu, đối chiếu [yêu cầu nộp hiện hành](https://developer.apple.com/news/upcoming-requirements/) và [quy tắc xét duyệt](https://developer.apple.com/app-store/review/guidelines/). Chọn [phát hành thủ công](https://developer.apple.com/help/app-store-connect/manage-your-apps-availability/select-an-app-store-version-release-option/) trước khi gửi. Nếu bị từ chối, ghi lý do, người sửa và quyết định mới. Thay binary phải thử lại từ CI. Chờ duyệt vẫn giữ beta còn hạn và chưa đánh dấu đạt.
