# Q01 · Sổ lỗi v0.1

Chưa ghi nhận lỗi ứng dụng có bằng chứng tái hiện. Thiếu bản cài được ghi trong [biên bản](TEST_REPORT.md).

## Mẫu cho mỗi lỗi SF-xxx

| Trường | Nội dung cần ghi |
|---|---|
| Bug ID và mô tả | SF-xxx, ca liên quan, thao tác và ảnh hưởng |
| Môi trường | Build, commit, thiết bị, OS, mic vào, đầu ra, tốc độ lấy mẫu, trạng thái mạng |
| Tái hiện | Dữ liệu, trạng thái ban đầu, các bước đánh số, số lần lỗi/tổng lần thử |
| Mong đợi | Tiêu chí, đơn vị và ngưỡng |
| Thực tế | Hiện tượng, giá trị đo, bước đầu tiên sai |
| Mức độ | CRITICAL / HIGH / MEDIUM / LOW |
| Bằng chứng | Liên kết ảnh hoặc log đã lọc, mốc thời gian |
| Sửa lỗi | Trạng thái, người phụ trách, nguyên nhân, commit sửa, build và ngày thử lại, kết quả hồi quy |

CRITICAL khi thu trái ý muốn, mất dữ liệu hoặc lỗi ngăn mọi người sử dụng. HIGH khi sai hướng, sai lượt hoặc hỏng luồng chính. MEDIUM khi có cách đi tiếp nhưng thao tác bị ảnh hưởng. LOW khi chỉ sai trình bày nhẹ. Áp dụng điều kiện chặn phát hành độc lập với mức độ.

Mới → Đã tái hiện → Đang sửa → Chờ QA → Đóng hoặc Mở lại. QA giữ bằng chứng lần thất bại, chạy lại đúng dữ liệu và thiết bị trên bản sửa, bổ sung ca hồi quy và kiểm tra các luồng liên quan trước khi đóng.
