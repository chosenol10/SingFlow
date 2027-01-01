# Xử lý lỗi · ARC01

Failure gồm code, operation, recovery và token tùy chọn trong RAM. App Core ánh xạ code sang tiếng Việt. Không hiển thị lỗi hệ thống thô. Loại sự kiện cũ theo token, riêng sự cố thiết bị và quyền áp dụng toàn phiên.

| Mã | Phản ứng và cách phục hồi | Kiểm tra |
|---|---|---|
| invalidLesson, missingLesson | Cô lập bài, báo “Không mở được bài”, cho thử lại hoặc về thư viện. Chặn đóng gói nếu thiếu hồ sơ | D01, PL01 |
| unsupportedSettings | Giữ cấu hình và lượt cũ, cho về tông gốc | D02 |
| micDenied | Dừng đầu vào, giải thích cách mở Cài đặt, vẫn nghe mẫu. Kiểm tra lại khi bấm hát | T04 |
| interrupted, routeChanged | Dừng mic và phát, giữ vị trí. Bỏ hiệu chỉnh cũ, kiểm tra thiết bị và đặt mốc mới khi người dùng tiếp tục | T04, T08 |
| unreliableRoute, leakage | Nếu chưa xác nhận đồng bộ hoặc có lọt mẫu, tắt hướng và chấm, đề nghị tai nghe hoặc nghe mẫu. Không mặc định phát hiện được mọi ca lọt âm | T02, T08 |
| overflow, clockLost | Ngắt nét, hủy điểm lượt bị mất dữ liệu, dừng thu, mời hát lại sau khi tạo mốc mới | D03 |
| engineFailed | Dừng cả hai chiều, giải phóng tài nguyên, cho thử lại từ đầu câu. Không tự lặp lỗi | T04 |
| insufficientVoice | Hiện độ phủ và lời mời hát gần mic hơn, không xếp hạng. Đây là kết quả hợp lệ | T06 |
| saveFailed, migrationFailed | Giữ kho cũ, báo “Chưa lưu”, cho tập trong RAM và thử ghi lại nếu còn phiên. Không ghi đè kho chưa đọc được | T07 |
| eraseFailed | Hủy giao dịch, báo chưa xóa, cho thử lại. Chỉ xác nhận sau khi xóa cả Resume, Attempt, bộ nhớ đệm và kiểm tra đọc lại | T07 |

Ưu tiên ngừng thu kể cả khi dừng phát lỗi. Hủy yêu cầu xin mic đang chờ về mặt logic và từ chối kết quả cấp quyền muộn. Giải phóng vùng mẫu sau khi worker ngừng đọc. Chỉ dùng mã lỗi, build và số đếm tổng hợp tại máy để chẩn đoán. Không ghi mẫu, đường giọng, lời, mã người dùng hoặc token vào log. QA ghi riêng thiết bị, iOS và đường âm cho lỗi mic hoặc đồng bộ. Chặn phân phối theo [Readiness](READINESS.md) và xử lý sự cố theo [Security](../SECURITY.md).
