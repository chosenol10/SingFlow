# SingFlow · Sẵn sàng phát hành

REV01 · v0.1 · 29/12/2026 · **BLOCKED**. Chưa có bản iOS để xác minh. Không cấp phép phân phối. [Mốc kiểm toán](INDEPENDENT_REVIEW.md) ghi riêng quyết định về kế hoạch.

## Kết quả kiểm kê trên Windows

Ở lần kiểm tra với HEAD 1e35f67, `git ls-files -co --exclude-standard | Select-String 'swift$|pbxproj$'` không trả về tệp nguồn Swift hoặc project.pbxproj. `Get-Command xcodebuild` không tìm thấy công cụ. Không kết luận về máy khác. Không có build, iOS, đường âm thanh hay số đo thực nghiệm để báo cáo.

`(Select-String -Path docs/READINESS.md -Pattern '^- \[ \]').Count` trả 24. **0/24 có xác nhận trên bảng**, không phải 24 phép thử thất bại. Kiểm toán tài liệu không thay thế biên bản build. Chưa thấy xác nhận người nhận cho bước 01.

| Hạn theo READINESS gốc | Mã chưa xác minh | Bằng chứng cần nộp |
|---|---|---|
| 01 / A | KT01–03, BM01, PL01 | Commit sạch, Xcode, build và test, ký khớp bản cài, cài ngoại tuyến trên iPhone ngắt máy, kiểm gói và hồ sơ từng tài sản |
| 03 | KT04, BM02–03 | T01–04, T08–10, đo từng đường âm thanh, thử quyền, kiểm bộ nhớ lưu trữ, mạng và log. Bổ sung T05–07 khi có chức năng |
| 04 | TM01 | Kết quả P01 ẩn danh và quyết định phần miễn phí |
| 08 | BM04, PH01 | Xóa và nâng cấp, log build đạt và log test lỗi chặn đóng gói |
| 09 | PL02–03, PH02, VH01–02 | Kiểm kê dữ liệu, xử lý khiếu nại, cài mới và nâng cấp TestFlight, T11, hỗ trợ |
| 10 | PL04, PH03–04, TM02, VH03–04 | Rà Apple, hồ sơ gửi, ngân sách, diễn tập sự cố và hồi quy theo iOS |
| 11 nếu bán | TM03–04 | Kiểm giao dịch và khôi phục trên máy khác |

Nếu duyệt P01, PM cần ghi lại hạn cho từng mã trước khi áp dụng A–D. Giữ phép đo đồng bộ ở B và kiểm build tự động trước beta. Không tính mục bị hoãn là đạt. Bảng cũ yêu cầu 22 mục cho bản miễn phí.

## Phát hiện phát hành

| ID · mức độ | Bằng chứng | Ảnh hưởng | Khắc phục và cách kiểm lại | Chịu trách nhiệm |
|---|---|---|---|---|
| R05 · Chặn bản 01 | PROJECT ghi E01, C01 và I01 bị chặn. Không thấy gói bài kèm đối chiếu PL01 hoặc bản ký kiểm được. | Không tái lập được bản nghe đầu tiên hoặc xác nhận quyền phân phối. | Chốt D03, lập danh mục phiên bản nhạc, lời, bản thu, quyền chỉnh sửa, lãnh thổ và thời hạn theo RELEASE. So rightsRef từng tài sản với gói thực, nộp 5 bằng chứng hàng 01 và xác nhận người nhận. | PO + Content + 08 Release + 04 iOS |
| R06 · Cao · trước phân phối | SECURITY và RELEASE đặt yêu cầu thiết kế. Chưa có bản đóng gói, danh mục SDK thực tế, khai báo cửa hàng hoặc kết quả đo mạng tương ứng. | Chưa loại trừ quyền dư, dữ liệu rời máy, SDK ngoài dự kiến hoặc thông tin riêng tư sai. | So dependency đã khóa với binary, quyền, mô tả xin phép, chính sách trong app và cửa hàng. Thử ngoại tuyến rồi nối mạng. Với A–D kiểm không xin mic. Khi có mic kiểm đồng ý, chỉ báo đang thu và dừng sau gián đoạn. | 07 Security + 08 Release + 06 QA |

Đối chiếu [App Review Guidelines của Apple](https://developer.apple.com/app-store/review/guidelines/) mục 2.5.14 về đồng ý và chỉ báo khi dùng mic, 5.1.1 về quyền riêng tư và 5.2 về sở hữu trí tuệ. Chưa đủ cơ sở kết luận vi phạm hay tuân thủ. PO phải đối chiếu lại tại PL04 theo bản gửi và thị trường. Chỉ ghi mã hồ sơ riêng trong Git.
