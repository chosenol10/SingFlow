# SW10 · 09 · REVIEW_REQUIRED

**P1 · Đổi từ 1× sang 0,75× giữa hai phiên, lời có thể vượt mốc mong đợi.** Bản thảo lúc rà có bộ chọn sample-speed trong phrase.html (Git e343d019), nhưng compare.js (dcb10e0d) chưa đọc lựa chọn khi lập lịch nốt, tính độ dài vòng hay tô chữ. phrase.js (4d007dfb) đặt đầu chữ “bay” tại 1100 ms bài gốc. Rủi ro ở bản này là cả mẫu và lời vẫn đi cùng nhau ở 1× dù người dùng chọn nghe chậm. Chưa có bằng chứng lời lệch âm thực tế.

**Tái hiện** — Tắt lặp, nghe 1×, tạm dừng giữa “bay” rồi dừng hẳn. Chọn 0,75× và nghe lại. Tính từ mốc bắt đầu nốt đầu của phiên mới, kiểm ở 1250 ms. Lúc đó phải ở 937,5 ms bài gốc, vẫn sáng “Mây”. Với công thức hiện có, trang đã sáng “bay”. Mốc đúng là 1466,67 ms thay vì 1100 ms, sớm 366,67 ms. Câu phải dài 8 giây.

**Kiểm lại** — 04 và 05 dùng tốc độ cố định của phiên mới cho cả lịch phát và quy đổi thời gian bài. 06 đối chiếu mốc nốt thứ hai và chữ sáng riêng, thử cả chiều ngược lại. Rà tĩnh và tính tay theo [README](README.md), chưa chạy trình duyệt, không dùng mic. M04 trên thiết bị chưa xác minh.
