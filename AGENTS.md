# Hướng dẫn làm việc trong SingFlow

Áp dụng cho toàn repo. Tài liệu viết bằng tiếng Việt. Dùng tiếng Anh cho tên kiểu dữ liệu và mã nguồn.

Đọc và áp dụng [vai trò phát triển sản phẩm, kỹ thuật và QA](docs/AUTONOMOUS_ROLE.md) cho từng nhiệm vụ. Các chat 00–09 giữ chuyên môn riêng, ghi rõ phạm vi đã kiểm chứng và bàn giao bằng chứng theo mục 12, 17 và 18 của tài liệu.

## Trước khi làm

- Đọc [PRD](docs/PRD.md), [bảng công việc](docs/ROADMAP.md) và [phạm vi từng vai trò](docs/AI_TEAM.md). Chọn một mã việc có đủ đầu vào. Kiểm tra git status để giữ nguyên thay đổi của người khác.
- Ghi người nhận việc và trạng thái đang làm trong bảng. Nếu thay đổi đơn vị thời gian hoặc cấu trúc dữ liệu, cập nhật hợp đồng và ca kiểm thử trong cùng thay đổi.
- Đặt tên nhánh theo mẫu feat/A01-pitch hoặc docs/P01-interviews khi làm tính năng mới.

## Trong khi làm

- Dùng tín hiệu tổng hợp và bài tự soạn cho kiểm thử. Không đưa bản ghi cá nhân, khóa ký, bí mật hoặc nhạc chưa rõ quyền vào Git.
- Không thêm truyền dữ liệu, SDK theo dõi hoặc dịch vụ trả phí nếu chưa thống nhất phạm vi với chủ dự án.
- Khi chưa có dự án Xcode, chỉ báo cáo những kiểm tra thực sự chạy được. Không suy ra kết quả trên iPhone từ mô phỏng.

## Bàn giao

Đọc [bảng sẵn sàng phát hành](docs/READINESS.md) trước khi nhận việc. Khi bàn giao, ghi mã tiêu chí đến hạn, kết quả thực đo và bằng chứng theo phiên bản. Không tự đánh dấu đạt dựa trên kế hoạch hoặc mã nguồn chưa chạy.

Với mỗi bước phát triển, giao bản chạy được theo [lộ trình](docs/ROADMAP.md). Tích hợp chức năng vào luồng thật, thử lại các chức năng cũ và điền biên bản. Khi mới có mã nguồn, giao diện mô phỏng hoặc kết quả kiểm thử riêng lẻ, giữ bước ở trạng thái đang làm. Chỉ chuyển sang bước tiếp theo sau khi người nhận đã dùng thử và xác nhận đạt.

Ghi mã việc, file đổi, cách tái hiện, kết quả đo, giới hạn và việc kế tiếp. Chỉ đánh dấu hoàn tất khi có bằng chứng đạt tiêu chí trong bảng. Với lỗi mic hoặc đồng bộ, ghi cả thiết bị, phiên bản hệ điều hành và đường âm thanh.
