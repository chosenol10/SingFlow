# Q01 · Ca kiểm thử v0.1

Dùng [quy trình đo](TEST_PLAN.md) và [T01–T11](../TESTING.md). Mỗi biến thể có kết quả riêng. Mốc tính bằng ms trên bài gốc trừ khi ghi khác. Dùng bản nội bộ để tiêm dữ liệu lỗi.

| Mã | Bước | Chuẩn bị và thao tác | Kỳ vọng và bằng chứng |
|---|---|---|---|
| Q01 | 01 | Cài mới, rút cáp, bật máy bay, mở app, nghe hết, phát lại 3 lần, dừng giữa câu rồi tiếp tục | Đọc được lời, đúng vị trí, không chồng tiếng hoặc hỏi mic. Ghi từng lượt |
| Q02 | 01 | Lần lượt bỏ file mẫu, đặt startMs âm, nốt vượt câu, chồng 1 ms, MIDI −1 hoặc 128. Khôi phục bài hợp lệ rồi thử lại | Bài lỗi không phát, có thông báo và thử lại, bài hợp lệ phát được. Ghi lỗi theo đầu vào |
| Q03 | 02 | Nạp bài R, kiểm tra tại 999, 1000, 1999, 2000, 2499, 2500, 5999, 6000 bằng đồng hồ kiểm thử | Theo thứ tự là nốt 1, 2, 2, nghỉ, nghỉ, 3, 4, hết. Hai nốt đầu nối cùng một chữ. Lưu trạng thái tại từng mốc |
| Q04 | 02 | Nghe R trên máy thật, dừng ở 1500 trong 2 giây, tiếp tục, phát lại. Đo cả lượt không dừng | Vạch cố định, nốt cao ở trên, lời dưới nốt, cuộn sang trái, nghỉ vẫn cuộn và bỏ sáng. Dừng thì hình đứng, tiếp tục đúng chữ, phát lại từ đầu. Ghi Δ từng mốc theo S |
| Q05 | 02 | Màn nhỏ, chữ lớn, bật VoiceOver, nghe rồi dừng, thử lại ở màn kết quả bước 07 | Ghi ảnh bố cục và thứ tự đọc. Không che nút, chữ không trùng, đọc tên câu, trạng thái và kết quả, không đọc mỗi khung |
| Q06 | 03 | T01 đưa từng sin 110, 220, 440, 880 Hz dài 3 giây vào bộ đo rồi thử lại qua mic | Theo P, trung vị sai số tuyệt đối <15 cents từng tần số. Ghi cả độ phủ và lỗi quãng tám |
| Q07 | 03 | T02 phát 440 Hz rồi im 5 giây, sau đó chỉ mở loa phát mẫu. T09 so phòng yên, quạt kèm sin và quạt riêng 10 giây | Im lặng ngắt nét và ẩn hướng. Im, lọt mẫu và quạt riêng không tạo lượt hợp lệ. Ghi độ phủ, sai số khi có chuẩn và số khung giả |
| Q08 | 03 | Đích 440 Hz, đưa lần lượt 415,30 và 466,16 Hz rồi ngắt. Tiêm khung đủ năng lượng với confidence 0,79 và 0,80 | Nét dưới kèm ↑ Nâng giọng rồi trên kèm ↓ Hạ giọng, sau đó mất nét. Loại 0,79, nhận 0,80. Ghi khung tổng hợp và trạng thái UI |
| Q09 | 03 | T03 đo L ở từng đường âm thanh. T08 tháo rồi nối AirPods giữa lượt, đo lại | p95 <150 ms. Tạm dừng và hiệu chỉnh lại khi đổi đường. Nếu trễ quá mức, cảnh báo, tắt phản hồi sai và vẫn nghe được. Ghi riêng lỗi trễ |
| Q10 | 03 | T04 nghe trước, bắt đầu hát, từ chối, cấp lại trong Cài đặt, hát, nhận cuộc gọi, chuyển nền, rời màn hình, thu hồi quyền | Giải thích trước khi xin. Từ chối vẫn nghe và xem lời. Sau cấp lại thu được. Ngắt thì giữ vị trí, chỉ tiếp tục khi bấm. Không thu nền hoặc sau khi rời. Ghi trạng thái mic |
| Q11 | 03 | Tiêm anchorSongMs=2000, anchorClockMs=10000, captureMs=12100, offsetMs=100. Trì hoãn giao khung 300 ms. Thử 1× rồi bổ sung 0,5× và 0,75× ở bước 05 | songMs lần lượt 4000, 3000, 3500, không đổi theo lúc nhận. Sau tua và tiếp tục kiểm tra lại với mốc mới. Ghi cặp mốc và kết quả |
| Q12 | 03 | T10 luyện 60 phút, giữ độ sáng và đường âm thanh, phát lại thủ công nếu cần | Ghi pin, nhiệt, bộ nhớ, trễ ở phút 0/15/30/45/60, lặp L cuối buổi. Không văng, mất mic hay cảnh báo nhiệt. So với cùng cấu hình bản trước |
| Q13 | 03 | Sau T01–T04, thực hiện hai lượt theo [GOAL](../GOAL.md), không nhắc hướng | Ghi theo G, mục tiêu 4/5 người tự sửa đúng |
| Q14 | 04 | Bài 3 câu, lặp câu giữa 20 vòng 1×, tắt lặp. Thử riêng đổi câu giữa vòng và giao muộn khung takeId cũ | S đạt từng vòng, mỗi vòng bắt đầu đúng chữ với nét mới, bỏ khung cũ cả UI và điểm khi có. Tắt lặp đi tiếp và kết thúc một lần. Ghi ID lượt |
| Q15 | 05 | T05 đang lặp R đổi 0,5× → 0,75× → 1×, đo 20 vòng mỗi tốc độ | Giữ câu và lặp, lượt mới từ đầu. Dài 12/8/6 giây không tính đếm vào. Đo Hz mẫu độc lập, tông không đổi, S đạt mỗi vòng |
| Q16 | 06 | T05 ở 1× và 0,5×, đổi +2, −2, về 0, thử mọi mức nguyên −3…+3 và vượt biên. Chạy lại Q15 sau đổi | Với MIDI 69 đo gần 493,88/392,00/440 Hz. Đích, mẫu và hướng cùng cập nhật, giữ tốc độ, chặn vượt biên và bỏ lượt cũ. Ghi Hz và sai số cents |
| Q17 | 07 | T06 có 100 ô nốt, tiêm số ô có giọng/đúng 80/60, 60/30, 59/59, 0/0, rồi câu toàn nghỉ | Phủ/chính xác 80%/75%, 60%/50%. Ba ca cuối ẩn điểm và giải thích, không chia 0. Đối chiếu Result với UI |
| Q18 | 07 | Tiêm sai số −51, −50, +50, +51 cents từng ô, thêm ô có khung sai ở +1 ms và đúng ở +5 ms tính từ đầu ô. Thêm khung trong nghỉ | Đúng 3/5, phủ 100%, nghỉ không tính. Ghi số ô, không làm tròn trước so sánh |
| Q19 | 07 | Tạo câu chính xác 90%, 65% và một câu thiếu phủ. Chạm câu yếu khi đang ở 0,75× và −2 | 65% trước 90%, câu thiếu dữ liệu không xếp hạng. Phát lại đúng câu, giữ cấu hình. Chụp kết quả |
| Q20 | 08 | T07 máy bay, chọn bài thứ hai, luyện, đóng mở, tiếp tục, nâng cấp, xóa, mở lại và nâng cấp lần nữa. Bật mạng lại | Không cần tài khoản, giữ đúng bài, câu, tông, tốc độ, tổng hợp trước xóa. Sau xóa không phục hồi. Kiểm tra log, kho và lưu lượng không chứa giọng |
| Q21 | 08 | Gỡ bài gần nhất trong bản nâng cấp. Thử riêng ép ghi thất bại | Về thư viện chọn được bài khác. Lỗi ghi có báo chưa lưu, vẫn tập được. Ghi trạng thái trước và sau |
| Q22 | 09 | T11 ép thoát bản nội bộ giữa lượt sau một lượt đã lưu, mở lại | Báo cáo sạch dữ liệu cá nhân chỉ ra build và vị trí lỗi, lượt đã lưu còn nguyên. Kiểm tra bản phân phối không có nút gây lỗi |
| Q23 | 09 | 5 người mới tự cài TestFlight, tập và lặp câu không gợi ý | Ghi số tự tìm câu, hiểu hướng và lặp thành công, yêu cầu ít nhất 4/5 |
| Q24 | 11 | Chỉ khi mở Pro, dùng tài khoản thử mua, hủy, ngắt mạng, gửi trùng, hết hạn, khôi phục máy khác với và không có quyền | TM03/TM04 ghi quyền từng bước. Chỉ giao dịch hợp lệ còn hiệu lực mở Pro, không cấp đôi, lỗi cho thử lại, phần miễn phí vẫn dùng được |
