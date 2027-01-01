# CI01 · Bàn giao thiết kế v0.1

08 Release (Codex) → iOS, QA, Security và PO. Đang làm. HEAD nền 1e35f67 trên Windows, thay đổi chưa commit. Chưa có version/build ứng dụng.

Đã thêm [CI_CD](../CI_CD.md), [BUILD_GUIDE](../BUILD_GUIDE.md), [VERSIONING](../VERSIONING.md), [RELEASE_PLAN](../RELEASE_PLAN.md), [RELEASE_CHECKLIST](../RELEASE_CHECKLIST.md), [RUNBOOK](../RUNBOOK.md), [INCIDENT_ROLLBACK](../INCIDENT_ROLLBACK.md). Đã nối mục lục RELEASE và ghi nhận việc trong ROADMAP. Giữ nhánh hiện tại do có thay đổi song song.

Kiểm tra từ gốc repo bằng PowerShell theo phần Windows của BUILD_GUIDE. Git không liệt kê project hoặc workspace Xcode được theo dõi. git diff --check không báo lỗi khoảng trắng trên thay đổi đã theo dõi, có cảnh báo LF/CRLF. Đọc 7 tệp mới, lấy đích liên kết Markdown tương đối và chạy Test-Path từ docs, có 17/17 đích tồn tại. Chưa thử lệnh Bash trên Mac.

Bước 01 chưa xác minh KT01–03, BM01, PL01. PH01 hạn 08 còn thiếu log đạt và log chặn lỗi. PH02, VH01–02 hạn 09 và PH03–04, VH03–04 hạn 10 chưa thử. Không thay đổi READINESS hoặc trạng thái bước. Chưa cấu hình GitHub, ký, tải lên, mời thử hoặc gửi duyệt.

Tiếp theo iOS cung cấp project, scheme và test bước 01. Release cùng iOS chốt Mac, Xcode, runner và ngân sách với PO, triển khai kiểm tra theo CI_CD rồi lưu bằng chứng trên bản thực tế.
