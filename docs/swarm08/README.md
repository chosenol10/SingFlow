# SWARM 08 · Nghe mẫu và lời theo nhạc

Đã giao việc và nhận tệp báo cáo từ 10 chat. Kiểm thử mic vật lý tạm hoãn theo yêu cầu.

| Chat | Kết quả tích hợp hoặc đối chiếu |
|---|---|
| 00 | Kiểm phát, tạm dừng, tiếp tục và thử lại sau lỗi mở âm thanh |
| 01 | Tách hướng dẫn nghe mẫu khỏi thao tác xin quyền mic |
| 02 | Thêm trạng thái phân biệt dừng, hết mẫu và gián đoạn |
| 03 | Đối chiếu mốc phát và lời theo đồng hồ Web Audio |
| 04 | Rà dừng và phát lại khi yêu cầu mở âm thanh còn chờ |
| 05 | Đối chiếu lịch năm nốt và khoảng nghỉ 4,4–4,6 giây |
| 06 | Kiểm tra chuyển chữ và bỏ tô trong khoảng nghỉ |
| 07 | Kiểm đường nghe mẫu không yêu cầu mic |
| 08 | Rà tải tài nguyên và phát mẫu từ localhost |
| 09 | Tái hiện sai chữ khi tạm dừng sau khựng UI. Đã đồng bộ lại theo mốc âm thanh dừng |

Chữ “bay” giữ sáng qua hai nốt. Khi tạm dừng, tiến độ và chữ được lấy lại từ đồng hồ âm thanh sau khi dừng. Khi tiếp tục, lịch phát giữ nguyên vị trí.

[Kiểm thử mới](../../PROTOTYPE/sample-follow.test.cjs) tái hiện giao diện bị chặn khi qua biên chữ, kiểm tra tiếp tục, khoảng nghỉ, phát lại, dừng và số lần gọi mic. Chạy toàn bộ bằng `pwsh -NoProfile -File tools/verify-prototype.ps1`.

Lượt chạy đầy đủ đạt 21/24 nhóm, gồm nhóm nghe mẫu mới và AudioWorklet. Ba nhóm mic ảo 17, 19 và 20 đạt khi chạy lại riêng trên cùng bản. Nhóm 19 chỉ đạt ở lần chạy riêng sau khi các bộ test khác đã kết thúc. Chưa kết luận nguyên nhân gốc của các lần rớt.

[Nhật ký lần tích hợp đầu](../../test-results/swarm02/08/20261230-003235-364-4f85c1ad/summary.log)

## Rà lại ba nhóm mic ảo

| Nhóm | Dấu hiệu và cách sửa |
|---|---|
| 17 | Cao độ và nét vẽ được đọc ở hai mốc khác nhau. Thay chờ cố định bằng một ảnh chụp trạng thái chứa đồng thời nốt đúng và nét vẽ mới. |
| 19 | Ba lượt đọc theo đồng hồ tường gặp NaN. Chờ ba cập nhật hiển thị liên tiếp trong dung sai 2 Hz từ nguồn 220 Hz, với hạn chờ hữu hạn. Nguyên nhân phía Edge của việc có khung trống chưa được xác định. |
| 20 | Ca mở file dùng đường lấy mẫu trên luồng giao diện và chỉ còn 32% ô chung. Chuyển ca kiểm thử hai lượt đầy đủ sang localhost, xác nhận dùng AudioWorklet. Tiếp tục dùng WAV qua mic ảo Edge và giữ nguyên kiểm tra sai lệch, vòng đời mic, từ chối quyền và đóng máy chủ. |

[Nhật ký chạy lại tuần tự 24 nhóm](../../test-results/swarm02/08/20261230-003820-524-778d27ed/summary.log)
