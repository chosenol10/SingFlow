# Nợ kỹ thuật và ca cần xác minh

REV01 · v0.1 · [Mốc tài liệu](INDEPENDENT_REVIEW.md). Các mục dưới đây là rủi ro dự báo. Ưu tiên D01a ngay trong A–D. Các mục liên quan mic chỉ đến hạn khi có chức năng đó.

| ID · mức độ | Bằng chứng | Ảnh hưởng có thể xảy ra | Khắc phục và cách kiểm lại | Chịu trách nhiệm |
|---|---|---|---|---|
| D01a · Vừa | DEPENDENCY_MAP tách Playback và Audio qua Contracts. AUDIO_ARCHITECTURE giao AudioController tuần tự hóa graph. | Nếu cả hai nơi tự thay graph khi phát lại thì có thể phát chồng hoặc mất sự kiện kết thúc. | Chỉ định một nơi đổi graph, Playback lập lịch qua giao diện chung. Kiểm import của gói lõi và thử phát hai lần sát nhau, ngắt giữa lúc chuẩn bị, chỉ một lượt hoạt động. | 03 Kiến trúc + 04 iOS |
| D02a · Cao | API_SPEC có requestInput bất đồng bộ và startInput riêng. SECURITY yêu cầu dừng khi rời buổi. T04 nêu từ chối và chuyển nền. | Quyền được cấp sau khi đã thoát có thể làm tác vụ cũ bật mic hoặc giữ phiên sống. | Sau mỗi lần chờ kiểm lại mã phiên và trạng thái màn hình. Trì hoãn phản hồi quyền, thoát rồi cấp quyền. Xác minh không startInput, không tap còn sống, không giữ phiên sau nhiều lần lặp. | 04 iOS + 07 Security + 06 QA |
| D03a · Cao | T01 đặt ngưỡng trung vị. Q06 ghi thêm độ phủ và lỗi quãng tám. ALGORITHM_EVALUATION tách khung không có F0 khỏi trung vị. | Chỉ trả 1/100 khung đúng vẫn có trung vị 0 cent, không đủ để hướng dẫn. | Chốt trước phép thử ngưỡng đạt đồng thời cho tỷ lệ trả F0, tỷ lệ đúng trên toàn bộ khung có nhãn và lỗi quãng tám. Dùng ca 1/100 để đảm bảo không qua chỉ nhờ trung vị. | 05 Audio + 06 QA |
| D04a · Vừa | AUDIO chọn khung gần tâm ô 10 ms nhất. Ở 0,5×, bước thu 10 ms tương ứng 5 ms nguồn. | Hai khung ở 2,5 và 7,5 ms cách đều tâm. Nếu một khung lệch 0 và khung kia 80 cents, điểm có thể phụ thuộc thứ tự nhận. | Quy định chọn captureMs sớm hơn khi hòa, xác định ô lẻ cuối nốt và gốc lưới. Đảo thứ tự hai khung, kiểm kết quả giống nhau ở biên chuyển chữ và nghỉ. | 03 Kiến trúc + 05 Audio + 06 QA |
| D05a · Cao | API_SPEC đã đề xuất thế hệ ghi cho eraseAll. BM04 và T07 yêu cầu lịch sử biến mất sau mở lại. | Ghi cũ hoàn tất sau xóa có thể phục hồi cả Resume và Attempt nếu chỉ kiểm thế hệ lúc xếp hàng. | Chặn ghi ở sát thời điểm commit. Giữ một ghi đang chờ, xóa, thả ghi cũ rồi mở lại và nâng cấp. Xác minh cả hai kho trống, lượt mới vẫn lưu được. | 04 iOS + 07 Security + 06 QA |

Khi kiểm D02a–D04a, ghi build, thiết bị, iOS, mic, đầu ra và cấu hình DSP. Lưu số liệu tổng hợp và tín hiệu tổng hợp dùng thử. Không lưu giọng cá nhân.
