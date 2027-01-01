# Git và GitHub Actions · Thiết kế CI01

Chưa kích hoạt workflow, bảo vệ nhánh hoặc runner. Chỉ bật sau khi có dự án, scheme dùng chung, kiểm thử và ngân sách Mac được duyệt. CD dừng ở archive trên Mac được quản lý. Không có job đăng nhập Apple, gửi bản hoặc phát hành khi push tag.

## Git

- Đề xuất main luôn sẵn sàng kiểm thử. Tạo nhánh ngắn từ main mới nhất, ví dụ feat/I01-playback hoặc docs/CI01-release. PR ghi mã việc, bước, rủi ro, lệnh thử, kết quả, ảnh hưởng dữ liệu và cách phục hồi.
- Cấu hình ruleset cho main cấm push trực tiếp, force push và xóa. Yêu cầu một reviewer độc lập, duyệt lại sau thay đổi, nhánh cập nhật và các kiểm tra bắt buộc bên dưới. Security xem mọi thay đổi workflow, script build và phụ thuộc. Squash merge, giữ mã việc trong tiêu đề.
- Bảo vệ tag ios/*, chỉ Release tạo theo [quy ước](VERSIONING.md). Sửa khẩn từ tag đang chạy trên nhánh hotfix/R01-issue123. Nếu main đã đi xa, mở PR vào nhánh release/1.0 tạo từ tag, áp dụng cùng bảo vệ và CI, sau đó đưa bản sửa về main qua PR.

## Đặc tả cho .github/workflows/ios.yml

Chạy pull_request vào main và release/*, push sau hợp nhất và workflow_dispatch cho kiểm tra lại. Không lọc đường dẫn làm mất check bắt buộc. Hủy lượt cũ cùng PR, giữ riêng từng SHA đã hợp nhất.

| Job | Máy và đầu vào | Điều kiện thành công |
|---|---|---|
| source | Linux, checkout sạch, quyền contents read | Kiểm tra liên kết, tệp khóa phụ thuộc, quét bí mật có che giá trị, từ chối tệp ký hoặc bản ghi cá nhân |
| ios-test | macOS tạm thời sau source | Ghim image, Xcode và runtime đã thử. Chạy [build và test](BUILD_GUIDE.md), ghi SHA thực chạy, phiên bản công cụ, tổng số test và lỗi. Thiếu project, đích, test hoặc có lỗi đều thất bại |
| candidate | Mac phát hành riêng sau khi Release xác minh hai check trên đúng SHA được bảo vệ | Checkout sạch, đối chiếu khóa phụ thuộc, chạy lại test rồi mới archive. Không dùng sản phẩm build của PR |

Hai job đầu là check bắt buộc khi bật CI. Job cuối là thao tác có giám sát ngoài Actions. Ghim action bằng SHA đầy đủ, checkout không lưu thông tin xác thực. Không dùng pull_request_target để chạy mã PR. Không đưa mã PR lên máy ký. Không dùng bí mật, cache dùng chung với máy ký, in môi trường hoặc bật trace shell. Chỉ lưu báo cáo đã lọc trong vùng giới hạn truy cập, đề xuất 14 ngày cho CI. Giữ bằng chứng phát hành riêng theo [version](VERSIONING.md).

## Chứng minh PH01

Trên PR thử riêng, thêm một assertion cố ý sai với dữ liệu tổng hợp. Xác minh ios-test đỏ, không thể hợp nhất và không tạo archive. Sửa assertion, chạy lại và xác minh SHA sau hợp nhất trên Mac sạch. Ghi hai SHA, ID lượt chạy, số test, mã thoát, kết quả chặn và xác nhận của iOS trên bản 08. Không bỏ qua lỗi bằng continue-on-error. Khi runner lỗi, giữ trạng thái chặn và chạy lại cùng SHA sau khi sửa môi trường.
