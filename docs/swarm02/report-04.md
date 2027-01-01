# I01-CHECK · P0 · Chat 04 · REVIEW_REQUIRED

## A. Mục tiêu

Kiểm kê đầu vào [bản nghe ngoại tuyến](../dispatch/results/04.md) cho SwiftUI và AVAudioEngine theo đề xuất ARC01. Nhánh docs/U01-practice, HEAD 5db665c, có thay đổi ngoài commit.

## B. Công việc

Thêm [CLI Node](../../tools/ios-preflight.cjs), [kiểm thử](../../tools/ios-preflight.test.cjs), báo cáo này và hai tệp bằng chứng ở mục E. CLI chỉ đọc, xuất JSON ra stdout. Không tạo dự án iOS.

## C. Phát hiện

P0 · I01 BLOCKED trên Windows. Không tìm thấy swift.exe hoặc xcodebuild.exe trên PATH đã xét. Số dự án, workspace, nguồn Swift, ứng viên JSON bài và tệp âm thanh đều bằng 0. Không có lỗi quét được báo. Bản web không cung cấp bằng chứng chạy iOS.

## D. Kiểm chứng

Chạy từ gốc repo bằng PowerShell trên Windows, Node v24.19.0.

~~~powershell
node --check tools/ios-preflight.cjs
node --check tools/ios-preflight.test.cjs
node --test --test-isolation=none --test-reporter=tap tools/ios-preflight.test.cjs
node tools/ios-preflight.cjs
~~~

Hai kiểm tra cú pháp không báo lỗi. P01–P04 dùng tệp rỗng trong thư mục tạm riêng dưới test-results/swarm02/04, giả lập nền tảng và kết quả dò công cụ. Chạy lại bằng lệnh thứ ba.

| Ca | Điều kiện và kỳ vọng | Thực tế |
|---|---|---|
| P01 | Thiếu đầu vào, bỏ qua tệp mẫu và sản phẩm build | BLOCKED · PASS |
| P02 | Đủ dấu hiệu, vẫn phải rà ký, build và PL01 | REVIEW_REQUIRED · PASS |
| P03 | Có Swift, workspace và audio, vẫn thiếu xcodebuild, dự án, nguồn và bài | Đúng bốn mục · PASS |
| P04 | Thư mục không tồn tại, chặn và ẩn đường dẫn | ENOENT, không lộ đường dẫn · PASS |
| W01 | Lệnh cuối trên máy thật, đối chiếu kiểm kê Windows với hiện trạng repo | BLOCKED, mã 1 · kết quả mục C |

Chưa chạy build, kiểm thử ứng dụng, giao diện hay iPhone. KT01–03, BM01 và PL01 chưa nghiệm thu.

## E. Bằng chứng

[TAP giả lập, 4/4 đạt](../../test-results/swarm02/04/tests.tap) · [JSON kiểm kê Windows](../../test-results/swarm02/04/windows.json)

## F. Cách dùng

Chạy CLI trước khi chuẩn bị bản 01. Mã 2 báo lỗi kiểm kê, 1 báo thiếu dấu hiệu, 0 yêu cầu rà thủ công. Không thực thi chương trình trên PATH, đọc nội dung tệp, truy vấn kho ký hay in đường dẫn. Không theo liên kết trong cây repo.

## G. Giới hạn

Chỉ dò PATH tuyệt đối cục bộ và tên tệp. Có thể bỏ sót bố cục khác hoặc đếm nhầm tài nguyên chưa đóng gói. JSON cần tên hoặc thư mục Lesson, Lessons hay C01 theo mẫu trong CLI. Bỏ qua thư mục ẩn, docs, PROTOTYPE, test, build và một số thư mục phụ thuộc. Audio được đếm riêng vì cách phát còn chờ D02. Chưa xác minh Xcode hoạt động, máy ký, thiết bị hay quyền bài.

## H. Tiếp theo

00 xác nhận G với 01, 03 và PO, gồm phần D01 còn mở và D02 về nền tảng, loại mẫu. PO chốt D03, 08 xác minh E01 trên Mac và iPhone. 01 cùng tác giả và 07 đối chiếu C01, PO duyệt quyền. Sau khi đủ đầu vào, 04 chạy lại kiểm kê trên Mac và thực hiện [kế hoạch I01](../dispatch/results/04.md).
