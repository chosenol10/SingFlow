# SingFlow · Kế hoạch Q01 v0.1

Đối chiếu [PRD](../PRD.md), [kiến trúc v1](../ARCHITECTURE.md), [UX](../UX.md), [lộ trình](../ROADMAP.md) và [bảng phát hành](../READINESS.md). QA kiểm tra độc lập. [Ca chi tiết](TEST_CASES.md) dùng mã Q trong bảng riêng, mã việc luôn là Q01.

## Thứ tự kiểm tra

1. Bước 01 chạy Q01–02 trên bản ký sạch với bài tự soạn đã duyệt. Bước 02 ưu tiên Q03–04. Bước 03 ưu tiên Q06–13. Q05 kiểm tra khả năng tiếp cận từ bước 02. Chỉ thử người dùng sau khi phép đo kỹ thuật đáng tin.
2. Tự động hóa bằng XCTest khi có module. Kiểm tra LessonStore với dữ liệu lỗi, PitchDetector bằng PCM tổng hợp và Scorer bằng khung có kết quả biết trước. Ghép PracticeSession → AudioEngine → UI và Scorer bằng đồng hồ điều khiển được, gửi khung muộn và đổi lượt. Đối chiếu ProgressStore sau khởi động lạnh. Dùng XCUITest cho thao tác, đo thời gian thực riêng trên máy thật.
3. Bước 04–08 chạy Q14–21 theo thứ tự chức năng. Mỗi bản chạy lại mọi luồng cũ áp dụng được. Đổi đồng hồ, hàng đợi hoặc thuật toán phải chạy lại toàn bộ nhóm đồng bộ, cao độ, lặp và điểm. Trước beta chạy T01–T10, cài mới và nâng cấp. Bước 09 thêm Q22–23. Subscription Q24 sau MVP, chỉ dùng môi trường thử.
4. Dùng iPhone cũ nhất dự kiến hỗ trợ và một máy mới, ghi model và iOS thực tế. Tách loa ngoài, tai nghe dây, AirPods, ghi cả mic vào, đầu ra, sample rate và buffer thực tế. Chạy ngoại tuyến trước, bật mạng lại cho T07. Cấu hình thiếu ghi chưa thử.

## Phép đo độc lập

- **R** là dữ liệu đề xuất cho một câu thử 6 giây. Các khoảng [đầu, cuối) lần lượt [0,1000) MIDI 69, [1000,2000) MIDI 71 cùng syllableId “la”, nghỉ 500 ms, [2500,4000) MIDI 67 “mi”, [4000,6000) MIDI 69 “na”. Chỉ dùng cho kiểm thử, không thay câu thử người dùng.
- **S** đo đồng bộ phát. Quay màn hình và thu mẫu tổng hợp trên cùng thiết bị đo ngoài, đề xuất 120 fps trở lên. Hiệu chuẩn lệch hình và tiếng bằng xung sáng và âm đồng thời. Đối chiếu lúc nốt qua vạch và đổi tô lời với chuyển âm tương ứng ở đầu, giữa, cuối, kể cả hết âm. Ghi Δ = thời điểm hình trừ thời điểm âm sau hiệu chuẩn theo ms thực. Mỗi |Δ| <50 ms, báo cực đại và chênh vòng cuối với vòng đầu. Không dùng thời gian bấm nút. Nếu sai số đo phủ ngưỡng, đo lại với độ phân giải cao hơn.
- **L** đo độ trễ phản hồi. Đặt mic tham chiếu cạnh mic đang dùng, phát 30 lần tín hiệu chuẩn cách nhau bằng im lặng. Cùng cách quay đã hiệu chuẩn, đo từ lúc âm tới mic đến khung hình đầu tiên có nét mới. Lưu 30 giá trị từng cấu hình, sắp tăng lấy phần tử 29, mục tiêu p95 <150 ms. Thiếu nét ghi lỗi, không loại mẫu để tính đạt.
- **P** dùng sin đơn âm không clipping ở tần số lấy mẫu thực, thử thêm 44,1 và 48 kHz ở mức module. Bỏ 200 ms đầu từng sin, tính trung vị |1200 log₂(hz đo / hz chuẩn)| trên khung hợp lệ, báo số hợp lệ/tổng và khung gần gấp đôi hoặc một nửa chuẩn. Không có khung thì thất bại. Dùng máy đo độc lập cho tông mẫu. Chưa chốt dung sai tông mẫu và thời lượng, ghi số thực cùng sai số đo để Audio duyệt.
- **G** theo [GOAL](../GOAL.md), chọn 5 người có chữ lệch trên 50 cents, ghi riêng người đã đúng. Cùng câu 8–12 giây, máy, tai nghe, tốc độ, tông. Ghi chữ và hướng tự chọn trước lượt hai. Đối chiếu dấu trung vị cents lượt đầu. Cả hai lượt phải phủ ≥60% ô của chữ, thiếu tính chưa đạt. Trung vị trị tuyệt đối cents lượt đầu trừ lượt hai phải ≥20.

## Quyết định

Q15 theo bước 05, đổi tốc độ về đầu câu. [Đề xuất Audio](../AUDIO_SPEC.md) mô tả giữ vị trí. Cần iOS và Audio xác nhận lớp điều phối đưa về đầu câu trước khi khóa kiểm thử tích hợp.

Lưu mỗi lần chạy tại Evidence/build/thiet-bi/ca với ngày, commit, người thử ẩn danh, cấu hình, biến thể, mong đợi, thực tế, số đo, trạng thái và mã lỗi. Chỉ lưu dữ liệu tổng hợp hoặc tín hiệu thử, không lưu giọng người hay đường giọng cá nhân. Chép bảng READINESS vào docs/handoffs cho từng build. Chỉ chuyển bước sau khi kiểm tra đủ mục đến hạn, hồi quy đạt và người nhận xác nhận. Chặn phân phối khi thu ngoài ý muốn, mất dữ liệu, nhầm lượt, cấp sai Pro hoặc quyền nội dung chưa rõ. Giữ bản 02 nếu bước 03 lọt mẫu hoặc trễ vượt mục tiêu.
