# SingFlow · Điều lệ dự án và kế hoạch điều phối

**PM01 · v0.1 · Trình Product Owner (PO) xem xét**
Mốc đối chiếu `1e35f67` trên main. 00 quản lý kế hoạch. PO quyết định phạm vi, kiến trúc, ngân sách, quyền nội dung, rủi ro nghiêm trọng và từng lần phân phối. Bảng dưới là phân công dự kiến, chưa giao lập trình.

## Điều lệ

Người thích karaoke khó nghe ra chữ mình hát lệch cần nhìn thấy nốt mẫu và giọng thật trên cùng trục thời gian, hiểu cần nâng hay hạ và tự tập lại. Mục tiêu dài hạn là ứng dụng iOS thương mại có thể bảo trì, bắt đầu bằng trải nghiệm ngoại tuyến có thể kiểm chứng.

- **Thử giá trị ở 03** theo [GOAL](GOAL.md). Đề xuất ít nhất 4/5 người đủ điều kiện tự chọn đúng hướng và giảm ít nhất 20 cents trên cùng chữ sau hai lượt. Độ phủ mỗi lượt từ 60%. Ghi riêng người không có chữ lệch trên 50 cents ở lượt đầu. Không suy rộng từ mẫu nhỏ.
- **MVP nội bộ ở 08** theo [PRD](PRD.md). Hai bài gốc đủ quyền, bốn màn hình, luyện trọn buổi ngoại tuyến, lưu và xóa kết quả tổng hợp. Không cần tài khoản. Giọng xử lý trên máy, không lưu hay gửi bản thu.
- **Thử độc lập ở 09** đo khả năng tự sử dụng với 5 người mới. Phát hành miễn phí ở 10 cần quyết định riêng. Pro ở 11 tùy chọn. Hoãn điểm nhịp, giữ nốt, kho thương mại, đám mây và mạng xã hội. Không thêm SDK theo dõi, dịch vụ trả phí hay truyền dữ liệu.
- **Giới hạn nguồn lực** chưa có lịch máy, nhân lực, ngân sách hay ngày đích được xác nhận. Lập dự báo theo mốc nghiệm thu. Sau D01–D03, 00 lấy ước lượng từng chủ việc, cộng thời gian tích hợp, kiểm thử và chờ người nhận trên chuỗi phụ thuộc dài nhất, cập nhật sau từng bản. Không cam kết ngày phát hành trước khi có dữ liệu.

## Hiện trạng và quyết định còn thiếu

Kiểm tra bằng `git status -sb`, `git ls-files`, `git log -1 --oneline` và `Get-Command xcodebuild`. Trước PM01 cây làm việc sạch, 12 tệp Markdown. Đã có yêu cầu, UX, hợp đồng v1 và 11 ca thử. Không thấy dự án, bài đóng gói, hồ sơ quyền, log build, kết quả test hay biên bản trong repo. Windows hiện tại không tìm thấy xcodebuild. Chưa biết thiết bị bên ngoài. **0/11 bước được nghiệm thu, 0/24 tiêu chí xác minh**. Chưa thể kết luận về lỗi thực thi. Kiến trúc và ngưỡng Audio đang ở dạng đề xuất.

| Quyết định | PO cần xác nhận | Hạn và ảnh hưởng |
|---|---|---|
| D01 | Người dùng, phạm vi 01–08, mục tiêu 03, khả năng tuyển người thử, ưu tiên và mốc mong muốn | Trước giao code. Nếu đổi mục tiêu, 01 cập nhật tiêu chí để PO duyệt lại |
| D02 | Có chọn SwiftUI, AVAudioEngine, xử lý cục bộ và hợp đồng v1 sau ARC01 không? Chọn iOS tối thiểu, máy chuẩn và đường âm thanh được hỗ trợ | Trước giao code. Chưa có quyết định kiến trúc được ghi nhận |
| D03 | Ai cung cấp Mac/Xcode, iPhone, cấu hình ký, Bundle ID, lịch thử và người nhận? Ai là tác giả hoặc đầu mối Content và người duyệt quyền? | Trước tích hợp 01. Chỉ ghi mã tham chiếu hồ sơ, không gửi khóa |
| D04 | Phần miễn phí sau P01, nhóm tuổi, thị trường, người xử lý hỗ trợ và riêng tư, tài khoản phân phối, ngân sách, quyền mời thử | Chốt phần miễn phí trước 04, các mục còn lại trước phân phối 09 |
| D05 | Phê duyệt riêng bản gửi, thị trường, chi phí, người ứng trực và thời điểm mở bán nếu có. Chốt quyền lợi, mô hình, giá nếu chọn Pro | Trước 10 và xét lại trước 11. Không có quyết định bán thì dừng ở 10 và duy trì |

00 ghi quyết định kèm ngày, người duyệt, phiên bản và phạm vi vào biên bản. Khi có bất đồng, chủ việc nêu phương án, tác động đến người tập, thời gian, chi phí và rủi ro. 09 phản biện, 00 trình PO và giữ nguyên đường cơ sở đến khi có quyết định.

## Lộ trình và bảng việc

Mỗi nhóm là một Phase, cột Epic phân nhóm năng lực, tên sau mã là Feature hoặc đầu việc hỗ trợ. Đọc mỗi dòng cùng [chi tiết bước](ROADMAP.md), [tiêu chí đến hạn](READINESS.md) và quy tắc nghiệm thu bên dưới. Số bước trong cột chờ nghĩa là người nhận đã thử và xác nhận bước đó. Dòng cùng bước có thể nhận đầu ra nội bộ đã review để tích hợp. Không chuyển bước chỉ vì đã xong một task.

00 PM · 01 Product & BA · 02 UX · 03 Kiến trúc · 04 iOS · 05 Audio · 06 QA · 07 Security & Compliance · 08 Release & DevOps · 09 Reviewer độc lập. CT là đầu mối Content theo [AI_TEAM](AI_TEAM.md), cần PO chỉ định. 01 điều phối hồ sơ, không tự cấp quyền.

### Đồng bộ công việc đang mở

ROADMAP ghi nhận 01 đang chuẩn bị P01, 02 thiết kế U01, 03 đề xuất ARC01, 05 nghiên cứu A01 và 06 lập kế hoạch Q01. IN_PROGRESS hiện chỉ áp dụng phần tài liệu. Cột chờ vẫn ràng buộc triển khai và thử thật. BA01 dùng lại đầu vào P01. Chưa kiểm chứng các đầu ra này. Trong lúc lập PM01 nhánh chung chuyển sang docs/U01-practice và nhiều vai trò cùng cập nhật ROADMAP. Giữ nguyên các dòng đã có, đề nghị chuyển cập nhật tiếp theo qua 00 và tách thư mục làm việc theo nhánh.

### Phase A · Chuẩn bị

| Epic | ID và tên | Mục tiêu và mô tả | Chủ | Đầu vào | Chờ | Nghiệm thu | Đầu ra | Review | Trạng thái |
|---|---|---|---|---|---|---|---|---|---|
| Quản trị | PM01 Điều lệ | Đối chiếu repo và lập kế hoạch | 00 | PRD, lộ trình, bảng kiểm | — | Phủ 11 bước, 24 mã, có người và chốt chặn | PROJECT, ROADMAP | 09 + PO | REVIEW |
| Yêu cầu | BA01 Phạm vi | Chốt luồng nghe, nhìn, sửa và ngoại lệ | 01 | PRD, GOAL, UX | — | PO ghi D01, từng luồng có ca thử | Ma trận yêu cầu | 06 | READY |
| Thiết kế | ARC01 Kiến trúc | Rà ranh giới module, đồng hồ, vòng đời mic và lỗi | 03 | ARCHITECTURE, AUDIO, SECURITY | — | Giải thích cách ghép mẫu với bài, bù trễ, loại lượt cũ và kiểm thử hợp đồng | Hồ sơ quyết định đề xuất D02 | 05 + 07 + 09 | IN_PROGRESS |
| Môi trường | E01 Thiết bị | Kiểm kê máy, ký và đường cài | 08 | D03 | D03 | Xác nhận phiên bản công cụ, máy, lịch và người ký | Ma trận thiết bị | 04 + 06 | BLOCKED |

**G** là điều kiện mở code gồm BA01, ARC01 đã review và D01, D02 được PO duyệt. Thiếu G thì chỉ chuẩn bị tài liệu, kịch bản và hồ sơ.

### Phase B · Bản thử 01–03

| Epic | ID và tên | Mục tiêu và mô tả | Chủ | Đầu vào | Chờ | Nghiệm thu | Đầu ra | Review | Trạng thái |
|---|---|---|---|---|---|---|---|---|---|
| Nghe 01 | C01 Câu mẫu | Phối hợp CT chuẩn bị lời, nốt, âm thanh | 01 | GOAL, v1 | D03 | 8–12 giây, ≥3 âm tiết khác cao độ, không chồng, PL01 được PO duyệt và đối chiếu lại khi đóng gói | Gói bài và mã quyền | 05 + 07 | BLOCKED |
| Nghe 01 | I01 Phát mẫu | Tích hợp nghe, dừng, tiếp tục, phát lại | 04 | Câu mẫu, thiết bị | G, E01, C01 | Ngoại tuyến, phát lại 3 lần không chồng, lỗi có thử lại, không xin mic, KT01–03, BM01, PL01 | Bản 01 | 06 + 07 | BLOCKED |
| Nhu cầu | P01 Phỏng vấn | Tìm khó khăn, lý do quay lại và nhu cầu trả phí | 01 | Kịch bản BA01 | Bắt đầu 01, PO cho phép tiếp cận | 5 phản hồi ẩn danh, PO chốt phần miễn phí trước 04 theo TM01 | Báo cáo tổng hợp | 00 | IN_PROGRESS |
| Nhìn 02 | U01 Lời theo nốt | Thiết kế cao độ dọc, thời gian ngang, chữ ngân và nghỉ | 02 | Bài C01, UX | 01 | Có trạng thái dừng, tiếp tục và phát lại, chữ ngân không nhân đôi | Đặc tả màn hình | 05 | IN_PROGRESS |
| Nhìn 02 | I03 Đồng bộ | Vẽ theo đồng hồ phát | 04 | U01 | U01 | Lệch dưới 50 ms ở đầu, giữa, cuối, nghỉ bỏ sáng | Bản 02 | 06 | BACKLOG |
| Sửa 03 | A01 Đo giọng | Tách bộ đo và thử tín hiệu tổng hợp | 05 | AUDIO, T01–02 | 02 | Trung vị sai số từng tần số dưới 15 cents, im lặng không có nốt | Bộ đo và log | 03 | IN_PROGRESS |
| Sửa 03 | I02 Phản hồi | Ghép mic, đường giọng, hướng chỉnh và hát lại | 04 | A01, UX | A01 | Đúng chiều, im lặng ẩn gợi ý, từ chối vẫn nghe, BM02–03 | Bản 03 | 05 + 07 | BACKLOG |
| Sửa 03 | Q01 Hai lượt | Đo máy thật trước khi thử với người | 06 | I02, GOAL | I02, phép thử của PO | KT04 gồm T01–04 và T08–10, T03 p95 dưới 150 ms trên đường hỗ trợ, đạt D01 | Biên bản kỹ thuật và kết quả ẩn danh | 09 + 01 | IN_PROGRESS |

### Phase C · MVP ngoại tuyến 04–08

| Epic | ID và tên | Mục tiêu và mô tả | Chủ | Đầu vào | Chờ | Nghiệm thu | Đầu ra | Review | Trạng thái |
|---|---|---|---|---|---|---|---|---|---|
| Luyện câu 04 | M01a Lặp | Ghép bài CT mở rộng và chọn câu | 04 | ≥3 câu đủ quyền | 03, P01 | TM01, PL01, lặp câu giữa 20 lần không lẫn lượt, tắt lặp đi tiếp | Bản 04 | 02 + 06 | BACKLOG |
| Luyện câu 05 | M01b Tốc độ | Giữ tông, đặt lại mốc khi đổi tốc độ | 05 | Câu chuẩn 6 giây | 04 | 0.5×, 0.75×, 1× cho 12, 8, 6 giây, giữ câu và lặp | Bộ phát tích hợp bản 05 | 04 + 06 | BACKLOG |
| Luyện câu 06 | M01c Tông | Dịch mẫu và đích cùng lúc | 05 | Mẫu 440 Hz | 05 | T05, ±3 bán cung, +2 đạt khoảng 493,88 Hz, về 0 đúng mẫu | Bộ dịch tích hợp bản 06 | 04 + 06 | BACKLOG |
| Phản hồi 07 | M02 Câu yếu | Ghép phép tính Audio và thao tác luyện lại | 04 | AUDIO, T06 | 06 | 80/100 ô có giọng, 60 đúng cho 80% và 75%, dưới 60% ẩn điểm, chọn đúng câu | Bản 07 | 05 + 06 | BACKLOG |
| Liên tục 08 | M01d Tiếp tục | Ghép bài CT thứ hai và lưu tiến độ | 04 | UX, PL01, ProgressStore | 07 | Bốn màn hình, mở lại đúng cấu hình, bài thiếu về thư viện, lỗi lưu vẫn tập được | Bản 08 | 02 + 06 | BACKLOG |
| Liên tục 08 | S01 Xóa lịch sử | Kiểm tra dữ liệu sau xóa, nâng cấp và nối mạng | 07 | Bản 08 | M01d | BM04, T07, dữ liệu đã xóa không trở lại, không lưu hay gửi giọng | Báo cáo lưu trữ | 06 | BACKLOG |
| Tái lập 08 | CI01 Build tự động | Chặn đóng gói khi test lỗi | 08 | Commit cố định | 07 | PH01 có log đạt và log lỗi bị chặn, 04 xác nhận trên bản 08 | Quy trình và log | 04 + 09 | BACKLOG |

### Phase D · Beta 09 và phát hành miễn phí 10

| Epic | ID và tên | Mục tiêu và mô tả | Chủ | Đầu vào | Chờ | Nghiệm thu | Đầu ra | Review | Trạng thái |
|---|---|---|---|---|---|---|---|---|---|
| Beta 09 | S02 Hồ sơ | Đối chiếu dữ liệu và diễn tập gỡ bài với CT | 07 | Gói 08, hồ sơ quyền | 08 | PL02–03, thay bài vẫn tập được, PO duyệt hồ sơ | Bảng dữ liệu và biên bản | 09 | BACKLOG |
| Beta 09 | B01 Thử kín | 08 cung cấp TestFlight, QA quan sát tự luyện | 06 | T11, kênh hỗ trợ | S02, D04 | PH02, VH01–02, ≥4/5 người mới tự tìm câu, hiểu hướng và lặp lại | Báo cáo beta và lỗi | 01 + 09 | BACKLOG |
| Công khai 10 | R00 Sẵn sàng | Diễn tập sự cố, rà thị trường, chi phí và hồ sơ | 08 | RELEASE, báo cáo beta | 09 | PL04, PH03–04, TM02, VH03–04, đủ 22 mục miễn phí, PO ký D05 | Hồ sơ xin gửi | 07 + 09 | BACKLOG |
| Công khai 10 | R01 Phát hành | Gửi đúng bản được phép và kiểm tra cửa hàng | 08 | Hồ sơ R00 | R00, D05 | Link hoạt động, máy mới cài và luyện lại được, chờ duyệt chưa đạt | Link và biên bản 10 | 06 + PO | BACKLOG |

### Phase E · Duy trì và tùy chọn Pro

| Epic | ID và tên | Mục tiêu và mô tả | Chủ | Đầu vào | Chờ | Nghiệm thu | Đầu ra | Review | Trạng thái |
|---|---|---|---|---|---|---|---|---|---|
| Vận hành | OPS01 Theo phiên bản | Phân loại lỗi, theo dõi hiệu năng và hỗ trợ bằng dữ liệu được phép | 08 | VH02–04 | 10 | Mỗi phiên bản có so sánh với bản ổn định, lỗi có chủ và ca hồi quy | Nhật ký phiên bản | 06 + 07 | BACKLOG |
| Pro 11 | R02 Mua và khôi phục | Tích hợp StoreKit, 08 chỉ phân phối khi được phép | 04 | Quyền lợi và giá PO duyệt | 10, D05 cho Pro | TM03–04, đủ 24 mục, thử hủy, mất mạng, trùng, hết hạn nếu áp dụng, khôi phục máy khác, xác minh hiển thị công khai | Bản 11 và log thử | 06 + 07 + 09 | BACKLOG |

## Cách thực hiện và kiểm soát

- **Đường phụ thuộc MVP** đi từ G cùng E01 và C01 đến I01 → U01 → I03 → A01 → I02 → Q01 → M01a → M01b → M01c → M02 → M01d → S01. P01 chạy song song 01–03, phải xong trước M01a. CI01 song song M01d, cả CI01 và S01 phải đạt để đóng 08. Chưa đủ số đo thời lượng để xác định đường găng theo ngày.
- **Chống xung đột** trong từng task, 04 tích hợp Xcode, UI và lưu trữ, 05 chỉ sửa module Audio, 02 sở hữu UX, 03 sở hữu hợp đồng, 01 quản lý yêu cầu và gói CT, 06 sở hữu test và biên bản, 07 hồ sơ bảo mật, 08 cấu hình tự động và phát hành. 00 giữ PROJECT và ROADMAP. 09 chỉ ghi nhận xét độc lập. Tách nhánh theo mã việc, khóa một người viết mỗi tệp, bàn giao commit trước khi đổi chủ. Đổi hợp đồng phải duyệt và sửa test cùng thay đổi.
- **Trạng thái** BACKLOG chờ lượt, READY đủ đầu vào, IN_PROGRESS đã nhận, REVIEW chờ kiểm tra, BLOCKED ghi lý do và người gỡ, DONE có bằng chứng được chấp nhận. ROADMAP theo dõi bản dùng được. REVIEW nội bộ chưa đủ để chuyển bản sang “Chờ anh thử”. 00 cập nhật sau mỗi lần nhận việc, phát hiện chặn hoặc bàn giao, báo tổng quan, tiến độ, việc đang làm, chặn, quyết định PO và bước tiếp.
- **Mỗi bản** 04 giao bản tích hợp, 06 chạy ca của bước và hồi quy toàn bộ phần đã có, 07 rà thay đổi, 09 kiểm tra bằng chứng. Dùng [mẫu biên bản](ROADMAP.md) và sao chép bảng READINESS theo build. Bổ sung danh sách file đổi, log build sạch và test, kết quả review, lỗi kèm mức độ, chủ sửa, cách tái hiện, rủi ro còn lại và xác nhận người nhận. Ghi thiết bị, iOS, mic và đầu ra cho lỗi âm thanh. Thiếu bằng chứng thì giữ bước mở. Việc tài liệu ghi rõ build/test ứng dụng không áp dụng.
- **Điểm dừng** giữ bản ổn định trước nếu chưa đạt. Ở 08 chạy lại T01–10 theo phạm vi và thử cả cài mới lẫn nâng cấp. Không tự gửi bản, mời người ngoài, mua dịch vụ hoặc giao dịch thật.

## Rủi ro ưu tiên

| Dấu hiệu và mức tác động | Chủ | Ứng phó và điều kiện mở lại |
|---|---|---|
| Không ký hoặc thiếu máy thật · chặn 01 | 08 | Chốt E01, kiểm tra cài và mở khi ngắt máy |
| Lọt mẫu, sai hướng, trễ hoặc nóng máy · cao | 05 | T01–04, T08–10 theo đường âm thanh, ẩn phản hồi thiếu tin cậy, giữ 02 đến khi đo lại đạt |
| Lẫn lượt, sai điểm hoặc mất lịch sử · chặn phân phối | 04 | Kiểm tra takeId, T05–07, thử nâng cấp và chạy lại ca lỗi trên máy bị ảnh hưởng |
| Thu nền, lộ giọng hoặc bí mật · nghiêm trọng | 07 | Dừng phân phối, báo PO theo SECURITY, kiểm tra lại quyền, log, mạng và gói trước khi xin mở lại |
| Quyền bài không rõ hoặc khai báo sai · chặn phân phối | 01 + 07 | Cách ly bài khỏi bản mới, truy phiên bản, đối chiếu PL01–04 và trình PO hoặc chuyên gia |
| Người tập không tự sửa được · cao | 01 | Nếu đo đạt, thử lại hướng dẫn hoặc câu dễ hơn theo GOAL trước 04 |
| Cấp sai Pro · chặn bán | 04 | Giữ phần miễn phí, chạy lại TM03–04, trình PO trước khi mở lại |
