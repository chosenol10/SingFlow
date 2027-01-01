# SingFlow · Yêu cầu sản phẩm v0.2

BA02 · [Quyết định D01](dispatch/README.md) · PO đã chọn mục tiêu bản 03 theo [GOAL](GOAL.md). Sau hai lượt hát cùng câu, người tập tự chỉ ra một chữ lệch, xác định cần nâng hay hạ và hát lại đúng chữ đó gần nốt mẫu hơn. Các ngưỡng số dưới đây đều là đề xuất. Phạm vi toàn bộ MVP, cách tuyển người, D02 và D03 còn chờ PO.

## Nghiệm thu từng bản 01–03

Người chưa biết nhạc lý tập ngoại tuyến, không cần tài khoản. Dùng một câu C01 tự soạn đủ quyền, đề xuất dài 8–12 giây với ít nhất ba âm tiết ở các cao độ khác nhau. Mỗi bản giữ chức năng bản trước. PO dùng thử và xác nhận trước khi chuyển bước.

| Bản | Thao tác và kết quả mong đợi | Ca [QA](qa/TEST_CASES.md) |
|---|---|---|
| 01 · Nghe | Ngắt máy tính, bật chế độ máy bay, mở bản cài mới và nghe hết câu. Lời đọc được. Dừng, tiếp tục đúng vị trí, phát lại từ đầu ba lần không chồng tiếng. Mẫu lỗi thì báo và cho thử lại. Không xin mic | Q01–02 |
| 02 · Nhìn | Áp dụng M02–04 bên dưới cho một câu ở tốc độ gốc. Chữ sáng theo nốt, bỏ sáng khi nghỉ. Dừng giữa chữ ngân thì vạch và lời đứng cùng lúc, tiếp tục đúng chỗ, phát lại từ đầu. Không xin mic | Q03–05 phần 02 |
| 03 · Quyền mic | Chỉ xin quyền khi chọn **Bắt đầu hát**. Từ chối vẫn nghe và xem như 02, không thu hay tính lượt. Sau khi cấp lại quyền, chỉ thu khi người tập chủ động bắt đầu. Dừng thu khi kết thúc, bị gián đoạn, chuyển nền, rời màn hình hoặc mất quyền | Q10 |
| 03 · Phản hồi | Đường giọng thấp hơn đích hiện **Nâng giọng**, cao hơn hiện **Hạ giọng**. Im lặng thì ngắt nét và ẩn hướng. Ẩn gợi ý khi tín hiệu hoặc đồng bộ không đáng tin. Không lưu hay gửi bản thu và đường giọng | Q06–09, Q11–12 |
| 03 · Tự sửa | Hết lượt một, người tập tự nêu chữ và hướng chỉnh. QA ghi lại trước lượt hai, không nhắc đáp án. Bấm **Hát lại** để hát cả câu ngay trong buổi. So đúng lần xuất hiện của chữ đã chọn, kể cả khi lời lặp. Giữ nguyên bài, câu, tông, tốc độ, thiết bị và đường âm thanh | Q13, quy trình G trong [kế hoạch QA](qa/TEST_PLAN.md) |

Hát lại ở 03 là thao tác thủ công. Chưa cần chọn đoạn, lặp tự động, đổi tốc độ hoặc xem điểm. [Ma trận BA1–6](dispatch/results/01.md) nối các yêu cầu với ca thử và [tiêu chí bàn giao](READINESS.md).

## Chỉ số chính bản 03 · đề xuất đo, chờ PO duyệt

Sau khi kiểm tra kỹ thuật theo [TESTING](TESTING.md) và KT04, báo số người tự chọn đúng hướng **và** giảm sai lệch trên cùng chữ trong hai lượt. Mục tiêu thử nhỏ đề xuất ít nhất **4/5 người mới đủ điều kiện**.

1. Sàng lọc người có ít nhất một chữ lệch trên 50 cents ở lượt đầu. Ghi riêng người đã hát đúng, người từ chối mic và trường hợp thiếu dữ liệu. Không coi từ chối là hát sai. PO và QA cần chốt cách sàng lọc khi chữ tự chọn khác chữ dùng tuyển.
2. Theo [AUDIO](AUDIO.md), bỏ khoảng nghỉ, đối chiếu mỗi ô 10 ms với nốt đích tương ứng. Độ phủ từng lượt bằng số ô có giọng hợp lệ chia số ô có nốt của chữ. Cần ≥60% ở **mỗi lượt**. Người đã vào nhóm nhưng thiếu phủ thì ghi chưa đạt và kiểm tra mic.
3. Kiểm tra hướng bằng trung vị độ lệch có dấu của chữ ở lượt một. Âm cần nâng, dương cần hạ. Nếu bằng 0, đề xuất ghi chưa xác định hướng.
4. Mỗi lượt lấy trung vị của trị tuyệt đối sai lệch theo cents trên các ô có giọng của chữ. Lấy kết quả lượt một trừ lượt hai, đề xuất giảm ≥20 cents. Không đổi chữ sau khi xem số đo. QA chỉ ghi mã ẩn danh, chữ, hướng, độ phủ và số đo tổng hợp từng lượt trong chế độ kiểm thử.

## Đề xuất P01 cho bài nhiều câu sau 03 · chưa chốt MVP

Người tập chọn câu khó, tập chậm nhiều lần rồi hát theo ở tốc độ gốc. Bảng này giữ các ca mở rộng M01–04 và đề xuất M05–06. Chỉ áp dụng các tốc độ khác khi đã có M06.

Dùng một bài tự soạn đủ quyền gồm ít nhất ba câu, câu giữa dài 6 giây ở tốc độ gốc. Bài có hai âm tiết cùng cao độ nối tiếp, bước lên và xuống, một chữ qua nhiều nốt, chữ ngân và khoảng nghỉ. Content và QA thống nhất đáp án trước khi thử. Các ngưỡng và cách chọn đoạn sau đây là đề xuất.

| Mã | Yêu cầu | Ca nghiệm thu và kết quả mong đợi |
|---|---|---|
| M01 | Phát bài hát | Mở ngoại tuyến trên bản cài mới, phát hết bài theo thứ tự và dừng ở cuối. Dừng giữa câu rồi tiếp tục đúng vị trí. Phát lại ba lần từ đầu không chồng tiếng. Nếu mẫu lỗi, báo không phát được và cho thử lại, vạch không chạy giả |
| M02 | Piano Roll | Với mẫu đã biết, đọc từ trái sang phải theo thời gian. Nốt cao hơn nằm cao hơn, hai nốt cùng cao độ thẳng hàng ngang. Nốt dài gấp đôi chiếm chiều ngang gấp đôi trên cùng tỷ lệ. Khoảng nghỉ không có thanh nốt |
| M03 | Lời và cao độ | Đối chiếu từng âm tiết với nốt mẫu, giữ nguyên dấu tiếng Việt. Hai chữ cùng cao độ vẫn phân biệt được. Một chữ qua nhiều nốt chỉ hiện lời một lần và nhìn rõ các nốt thuộc chữ đó. Chữ ngân không bị nhân đôi hay che chữ kế |
| M04 | Đồng bộ thời gian | So thời điểm nghe mẫu và vạch qua đầu nốt ở đầu, giữa, cuối bài, mỗi tốc độ. Sai lệch tuyệt đối từng mốc dưới 50 ms. Chỉ tô chữ đang hát, bỏ tô khi nghỉ. Dừng thì vạch đứng, tiếp tục hoặc phát lại không lệch vị trí |
| M05 | Lặp đoạn theo câu | Chọn câu giữa, lặp 20 lượt ở mỗi tốc độ. Không lọt chữ câu bên, đầu và cuối lượt vẫn đạt M04. Đổi câu giữa lượt thì ngừng câu cũ. Tắt lặp thì hết câu đi tiếp, hết bài dừng |
| M06 | Điều chỉnh tốc độ | Câu 6 giây ở 1× dài 8 giây ở 0,75× và 12 giây ở 0,5×, dung sai đề xuất ±0,1 giây. Tín hiệu thử 440 Hz giữ 440 Hz ±1 Hz ở phần ổn định. Đổi tốc độ khi lặp bắt đầu lại đúng đầu câu đang chọn và giữ lặp. Trở về 1× đạt lại thời lượng gốc |

Ghi phiên bản bài, bản thử, thiết bị, hệ điều hành, đường âm thanh, từng mốc đo và sai lệch lớn nhất. Thiếu phép đo thì ghi chưa xác minh. Trong [backlog P01](FEATURE_BACKLOG.md), N01–03 tương ứng với mic, đo và phản hồi ở bản 03 theo D01. Nhãn thời điểm cũ trong backlog và [tầm nhìn P01](PRODUCT_VISION.md) cần đồng bộ. N04–06 chưa thuộc 01–03.

## Nghiên cứu P01 sau 03 · đề xuất đối chứng riêng khi có M05–06

**Chỉ số đọc mẫu** — Trong cả hai điều kiện nghiên cứu, tắt phản hồi giọng và không dùng mic. Đo số người tự đọc đúng hướng của hai chuyển tiếp đã định và tự lặp đúng câu ở tốc độ chậm ít nhất hai lượt trong ba phút chia tổng số người bắt đầu điều kiện Piano Roll. Tính cả người bỏ dở là chưa đạt. Mốc đề xuất 4/5 ở vòng đầu.

**Thiết kế** — Dùng hai câu mới tương đương về độ dài, số chữ và chuyển tiếp. Một điều kiện chỉ có lời đồng bộ, điều kiện kia có lời đặt theo nốt. Giữ cùng giọng mẫu, tốc độ đầu, số lần nghe ban đầu và điều khiển. Đổi chéo câu và thứ tự giữa người thử. Bản đối chứng chỉ dùng nghiên cứu. Không hướng dẫn vị trí nút.

1. Sau một lần nghe, hỏi chữ sau cao hơn, thấp hơn hay ngang chữ trước ở hai vị trí. Ghi số đúng trước khi cho nghe lại. Yêu cầu chỉ chữ ngân để kiểm tra cách đọc.
2. Yêu cầu tập chậm câu đó hai lượt rồi trở về tốc độ gốc. Tính thời gian từ lúc giao nhiệm vụ đầu tiên, ghi trợ giúp và số lần chọn nhầm. Hỏi ứng dụng có biết người tập vừa hát đúng không.
3. So từng cặp kết quả. Báo số người tốt hơn, bằng, kém hơn về số chuyển tiếp đúng và thời gian hoàn thành. Nếu dưới 4/5 đạt hoặc số người đọc tốt hơn không vượt số người kém đi, xem lại cách đặt chữ và thử lại trước khi mở rộng. Nếu cả hai điều kiện đều đạt tối đa, thử câu khó hơn. Nếu có người tưởng đã được chấm giọng, sửa cách diễn đạt và thử lại.

**Quay lại** — Ngày thứ 7 hỏi có tự luyện thêm ở ngày khác trong 7 ngày sau buổi đầu hay không. Báo số xác nhận trên toàn bộ người nhận bản dùng được, ghi riêng số chưa liên hệ được. Đề xuất ít nhất 3/5 trước khi khảo sát sâu về thuê bao. Không gộp lượt do người nghiên cứu yêu cầu.

Chưa có số đo. Kết quả đọc mẫu và quay lại được báo cáo riêng, không dùng thay phép đo tự sửa cùng chữ ở bản 03.
