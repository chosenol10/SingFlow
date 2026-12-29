# Lộ trình và bảng công việc

Mọi việc đang ở trạng thái **Chưa làm**. Cập nhật từng dòng khi nhận việc. Vai trò là đề xuất phân công, chưa có AI nào chạy tự động.

| Mã | Vai trò | Phụ thuộc | Việc và bằng chứng hoàn tất | Trạng thái |
|---|---|---|---|---|
| P01 | Product | — | Phỏng vấn 5 người, tổng hợp khó khăn và nhu cầu trả phí ẩn danh | Chưa làm |
| C01 | Content | — | Soạn một câu gốc, dữ liệu nốt và hồ sơ quyền | Chưa làm |
| I01 | iOS | — | Tạo dự án SwiftUI, chạy màn hình mẫu trên iPhone, ghi cách build | Chưa làm |
| A01 | Audio | — | Đo cao độ tín hiệu tổng hợp, xuất bảng sai số và ca im lặng | Chưa làm |
| U01 | UX | C01 | Mô phỏng một câu với đường giọng giả và nút lặp | Chưa làm |
| I02 | iOS + Audio | I01, A01, U01 | Ghép mic với vạch phát, đo độ trễ trên máy thật | Chưa làm |
| Q01 | QA | I02 | Chạy T01–T04, báo lỗi đồng bộ và mic | Chưa làm |
| M01 | iOS + UX | Q01, P01 | Hoàn thiện 4 màn hình, đổi tốc độ, tông và lặp | Chưa làm |
| M02 | Audio | M01 | Chấm theo câu, kiểm tra T05–T06 | Chưa làm |
| S01 | Security | M02 | Rà soát lưu trữ, mạng và quyền mic theo T07 | Chưa làm |
| B01 | QA + Product | S01, C01 | Thử kín, tổng hợp kết quả theo PRD, xử lý lỗi chặn | Chưa làm |
| R01 | Release | B01 | Kiểm tra hồ sơ quyền, gói bán, bản dựng và kế hoạch hỗ trợ | Chưa làm |

## Các điểm quyết định

- Sau Q01, nếu độ trễ vượt mục tiêu, tách thời gian thu, phân tích và vẽ để tìm nguyên nhân. Giữ phạm vi một câu cho đến khi đo lại.
- Sau B01, đối chiếu khả năng tự luyện với chi phí nội dung. Nếu quyền bài hát chưa rõ, chỉ phát hành bài tự soạn đủ hồ sơ.
- Sau R01, chủ dự án quyết định giá, ngân sách và thời điểm gửi duyệt. Chưa cam kết ngày phát hành.
