# Mục tiêu đầu tiên của SingFlow

**Sau hai lượt hát cùng một câu, người tập tự chỉ ra được một chữ mình hát lệch, biết cần nâng hay hạ giọng và hát lại chữ đó gần nốt mẫu hơn.**

Đây là mục tiêu đề xuất cho cuối bước 03. Chỉ dùng một câu tự soạn dài khoảng 8–12 giây, có ít nhất ba âm tiết ở các cao độ khác nhau. Người tập dùng iPhone và tai nghe, không cần tài khoản hay kết nối mạng.

## Một buổi tập thành công

1. Người tập bấm **Nghe mẫu**, nhìn lời chạy qua từng nốt.
2. Người tập bấm **Bắt đầu hát**. Đường giọng đi dưới nốt đích thì app hiện **Nâng giọng**. Đi trên thì hiện **Hạ giọng**. Khi im lặng, app ngừng vẽ và ẩn gợi ý.
3. Hết câu, người tập nói mình muốn sửa chữ nào và theo hướng nào. Bấm **Hát lại** để hát lại cả câu. Chưa cần chọn đoạn hay xem điểm.
4. Người kiểm thử đối chiếu hai lượt trên cùng chữ. Ví dụ, lượt đầu thấp 90 cents, lượt sau thấp 35 cents. Sai lệch giảm 55 cents. Đây là ví dụ minh họa, chưa phải số đo thực tế.

## Triển khai và bàn giao

| Bản | Ai làm và làm gì | Người nhận tự kiểm tra |
|---|---|---|
| 01 · Nghe | Content chuẩn bị câu gốc, lời, thời gian từng chữ và hồ sơ quyền. iOS đóng gói vào app SwiftUI, dùng AVAudioEngine để phát, dừng và phát lại. | Ngắt máy tính, bật chế độ máy bay, mở app, nghe hết câu rồi phát lại ba lần. Không có âm chồng và chưa xin quyền mic. |
| 02 · Nhìn | UX và iOS dùng thời gian phát để tô chữ và đặt từng âm tiết theo độ cao nốt. | Tạm dừng giữa một chữ ngân. Lời và vạch cùng dừng, tiếp tục đúng chỗ và trở về đầu khi phát lại. |
| 03 · Sửa | Audio đo giọng từ mic và đối chiếu với nốt đang phát. iOS vẽ đường giọng, hiện hướng chỉnh và cho hát lại. QA kiểm tra T01–T04 và tổ chức thử hai lượt. | Hát thấp rồi nâng giọng. Kiểm tra gợi ý đúng chiều, im lặng không sinh nốt, từ chối mic vẫn nghe được. Hát lại mà không phải mở lại app. |

Giao từng bản theo [lộ trình](ROADMAP.md). Mỗi bản giữ chức năng của bản trước. Chưa làm thư viện, bảng điểm, tài khoản hay thanh toán trong ba bước này.

## Đo xem người tập có tiến bộ không

**Ngưỡng thử nghiệm đề xuất** là ít nhất 4 trong 5 người mới tự xác định đúng hướng chỉnh và giảm sai lệch ít nhất 20 cents ở chữ đã chọn. Đây là tiêu chí quyết định cho vòng thử nhỏ, chưa đủ để kết luận hiệu quả với mọi người.

- Dùng cùng câu, tông, tốc độ và thiết bị cho hai lượt của mỗi người. Chọn người có ít nhất một chữ lệch trên 50 cents ở lượt đầu. Ghi riêng số người đã hát đúng ngay từ đầu.
- Trước lượt hai, ghi chữ và hướng do người tập tự chọn. Không nhắc đáp án. Dùng trung vị độ lệch có dấu để kiểm tra hướng. Âm là thấp, dương là cao.
- Theo [đặc tả âm thanh](AUDIO.md), tính trung vị của trị tuyệt đối sai lệch theo cents trên các ô có giọng của chữ đó, riêng cho từng lượt. Lấy kết quả lượt một trừ lượt hai. Cả hai lượt phải có giọng trên ít nhất 60% số ô của chữ. Nếu thiếu dữ liệu, ghi chưa đạt và kiểm tra mic.
- Chỉ hiển thị số đo tổng hợp trong chế độ kiểm thử. Ghi mã người thử ẩn danh, chữ, hướng, độ phủ và hai số đo. Không lưu bản thu hoặc đường giọng.

Nếu [T01–T04](TESTING.md) chưa đạt, sửa đo giọng và đồng bộ trước. Nếu kỹ thuật đạt nhưng người tập hiểu sai hướng, sửa cách hiển thị rồi thử lại. Nếu họ hiểu đúng mà vẫn khó sửa, thử câu ngắn hơn hoặc quãng hẹp hơn. Chỉ chuyển sang bước 04 sau khi đạt mục tiêu và người nhận xác nhận.

## Việc bắt đầu ngay

Trên Windows, kiểm tra trước xem đã có câu tập đủ quyền chưa. Nếu chưa có, Content chuẩn bị câu tự soạn và lập bảng gồm chữ, thời điểm bắt đầu, thời điểm kết thúc và nốt đích theo [hợp đồng dữ liệu](ARCHITECTURE.md). Kiểm tra không có nốt chồng nhau và phát âm từng chữ khớp thời gian.

Trên Mac, iOS tạo dự án Xcode, thêm dữ liệu và âm thanh vào gói ứng dụng, kết nối các nút phát với trình phát thật, ký và cài lên iPhone. QA ghi kết quả theo mẫu cuối lộ trình. Nếu chưa có Mac và iPhone, bước 01 chưa thể nghiệm thu theo hướng iOS đã chọn.
