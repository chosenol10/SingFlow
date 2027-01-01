# Biên bản SEC01 · v0.1 · 29/12/2026

07 Security (Codex) → iOS, Audio, QA, Release và chủ dự án. Đang làm. Mốc phân tích 1e35f67, chưa có build iOS tại commit này.

**Kết quả** — [Mô hình](THREAT_MODEL.md) xác định 3 rủi ro P0 và 4 P1 ở cấp thiết kế. Chưa xác nhận lỗi chạy thực tế. Đã thêm dòng SEC01 vào [bảng việc](ROADMAP.md), soạn [yêu cầu bảo mật](SECURITY_REQUIREMENTS.md), [quyền riêng tư](PRIVACY_REQUIREMENTS.md), [kế hoạch thử](SECURITY_TEST_PLAN.md), [đối chiếu tuân thủ](COMPLIANCE_CHECKLIST.md), [ứng phó](INCIDENT_RESPONSE.md) và biên bản này.

## Phạm vi có thể tái hiện

- Chạy `git ls-tree -r --name-only 1e35f67` trong PowerShell. Có 13 tệp Markdown, không có dự án Xcode, mã iOS, manifest phụ thuộc hay gói cài tại mốc này.
- Chạy `git grep -IlE 'BEGIN ([A-Z]+ )?PRIVATE KEY|AKIA[0-9A-Z]{16}|ghp_[A-Za-z0-9]{36}' 1e35f67 --`. Khi kiểm tra, HEAD trỏ tới mốc trên. Mã ra 1, không có tệp khớp ba mẫu. Phép tìm giới hạn ở văn bản của một commit, chưa kiểm tra toàn lịch sử, tệp ngoài Git, bí mật dạng khác, CI hoặc bản đóng gói.
- Các tài liệu và nguyên mẫu đang sửa ngoài commit không đại diện cho bản dựng. Chưa có bằng chứng về quyền mic, lưu trữ, Keychain, lưu lượng, log, thư viện nhúng hoặc giao dịch. Không có kết quả iPhone hoặc hồi quy. Chưa có bản ổn định để khôi phục.

## Quyết định bàn giao

Bước 01 còn KT01–03, BM01 và PL01 chưa xác minh. Security chờ commit build, danh mục phụ thuộc và gói ký để chạy K3 cùng iOS, phối hợp Content chạy K5 và K7. Không xin mic trước bước 03. BM02–03 chờ bản 03, BM04 chờ bản 08. PL02–04 và TM03–04 theo [lịch nghiệm thu](READINESS.md). Chưa chuyển bước.

Trước tích hợp, đề nghị iOS và Audio rà điều kiện mở và hủy thu của R1, Release xác nhận cách cô lập khóa của R3, chủ dự án quyết định thời hạn lưu và sao lưu tiến độ. Khi có build, ghi từng ca, môi trường, kết quả mong đợi và thực tế, mã bằng chứng, người sửa và ngày thử lại.
