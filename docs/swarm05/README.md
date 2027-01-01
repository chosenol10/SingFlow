# WEB05 · Tích hợp SWARM 04 và giao SWARM 05

**REVIEW_REQUIRED** · [Hát cả câu](../../PROTOTYPE/phrase.html) · [Cách chạy](../PROJECT_OVERVIEW.md). Chưa có xác nhận người dùng trên mic vật lý.

## A–B · Phạm vi và kết quả của 10 chat

| Chat | Đầu ra tích hợp hoặc rà soát |
|---|---|
| 00 | Tách điều kiện bản web với iPhone. Chưa đủ điều kiện I01 |
| 01 | Kịch bản tại nhà cho một nốt, cập nhật hướng dẫn hai lượt trong tổng quan |
| 02 | Áp dụng đề xuất CSS để nhìn thấy nút dừng mic và hỗ trợ màn hình nhỏ |
| 03 | Kết nối hợp đồng số ô và định danh chữ với hai lượt cùng câu |
| 04 | Ghép phrase.html với nghe mẫu, chọn chữ, hướng và kết quả |
| 05 | Thêm benchmark vào runner. Sai quãng tám khi họa âm lấn át còn là rủi ro |
| 06 | Kiểm tra im lặng, chuyển nốt, hủy, đổi mic, mute và thu hồi |
| 07 | Rà quyền riêng tư mic một nốt, bổ sung kiểm tra trang hát câu ở đợt kế |
| 08 | Máy chủ chỉ 127.0.0.1, mở rộng danh sách tệp cho phrase |
| 09 | Dùng log thăm dò. Chuyển cửa sổ không đồng nghĩa ẩn trang. Cặp thiếu ô được chặn ở hợp đồng, chưa có nghiệm thu độc lập mới |

Các chat 04, 06, 07, 09 có lượt bị lỗi trước khi ghi báo cáo. Điều phối dùng tệp, nhật ký còn lại và kết quả chạy lại. Không suy ra 10/10 đã nghiệm thu.

## C–F · Lỗi, xác minh, bằng chứng và cải tiến

[Trước sửa](../../test-results/swarm02/08/20261229-125356-205-61af6839/summary.log) có 3 nhóm lỗi. Chuyển chữ tĩnh khỏi canvas vì khử răng cưa làm thay đổi điểm ảnh, giữ so khớp toàn bộ pixel. Bỏ qua trang about:blank trước khi gắn kiểm tra quyền vào trang thật. Tắt xử lý thoại khi luyện và kiểm ba mẫu liên tiếp sau khi tín hiệu ổn định.

Windows, Edge headless, Node, Playwright. Chạy từ gốc bằng `pwsh -NoProfile -File tools/verify-prototype.ps1`. [22/22 nhóm có mã thoát 0](../../test-results/swarm02/08/20261229-125743-362-3da93f35/summary.log) · [Đầu vào](../../test-results/swarm02/08/20261229-125743-362-3da93f35/before.csv) · [Sau chạy](../../test-results/swarm02/08/20261229-125743-362-3da93f35/after.csv). Các nhóm dùng chung ca thử.

- [Cùng tín hiệu 300 Hz](../../test-results/swarm02/08/20261229-125743-362-3da93f35/20-phrase.log) · Mic ảo qua getUserMedia tự dừng, chữ Mây lệch 237,0 cents cả hai lượt.
- [Stream Web Audio tổng hợp](../../test-results/swarm02/08/20261229-125743-362-3da93f35/22-pair-scenarios.log) · 300 Hz rồi 261,63 Hz giảm 236,9 cents. [Ảnh kết quả](../../test-results/swarm02/08/20261229-125743-362-3da93f35/test-results/pair-obHmr9/better.png). Khi lượt sau im lặng, [không chấm](../../test-results/swarm02/08/20261229-125743-362-3da93f35/test-results/pair-obHmr9/silent.png).
- [Hợp đồng](../../test-results/swarm02/08/20261229-125743-362-3da93f35/16-contract.log) · [Quyền riêng tư một nốt](../../test-results/swarm02/08/20261229-125743-362-3da93f35/18-mic-privacy.log) · [Localhost](../../test-results/swarm02/08/20261229-125743-362-3da93f35/19-server.log).

## G–H · Còn mở và phân công

KT04, BM02, BM03 trên iPhone vẫn BLOCKED. Chưa thử người thật, trễ vật lý hoặc hiệu quả tự sửa. Độ phủ phụ thuộc tải luồng giao diện. Không tự duyệt ngưỡng hay phát hành. Đợt 05 giữ nguyên bản dùng thử, mỗi chat kiểm tra độc lập.

### Chat 00 · PM05

Đối chiếu WEB05 với 10 đầu ra SWARM 04. Lập bảng chặn thực còn lại cho thử nghiệm có người hát, phân biệt bản web với iPhone và chỉ ra tiêu chí, người gỡ, bằng chứng.

- Tệp · docs/swarm05/00.md
- Nghiệm thu · Không gán đạt cho giọng thật. Ghi tình trạng 4 chat 04,06,07,09 đợt trước thiếu báo cáo.

### Chat 01 · BA05

Soạn hướng dẫn dùng thử tại nhà đúng nhãn phrase.html, giải thích hai lượt, chọn chữ, hướng, độ phủ, trường hợp thiếu giọng, quyền bị từ chối.

- Tệp · docs/swarm05/01.md
- Nghiệm thu · Đi thử bằng Edge mic ảo, đối chiếu nhãn trên giao diện. Không mời người thật.

### Chat 02 · UX05

Đánh giá màn chọn chữ và kết quả hai lượt tại 320/390/430 px và cỡ chữ lớn. Nếu cần viết CSS đề xuất riêng, chụp trước/sau bằng mic ảo.

- Tệp · docs/swarm05/02.md, docs/swarm05/phrase-proposal.css
- Nghiệm thu · Kiểm tra cuộn, độ dễ thấy nút Dừng, focus và phản hồi khi không đủ giọng.

### Chat 03 · ARC05

Rà dữ liệu thực từ phrase.js sang compare.js và take-contract.cjs. Viết test độc lập cho lớp kiểm tra thiếu khung, lượt cũ, hai nốt cùng chữ, định danh mic và đổi thiết bị.

- Tệp · docs/qa/contract05.test.cjs
- Nghiệm thu · Dùng Node hoặc Edge, đối chứng âm và dương, nêu chỗ token chưa đại diện thiết bị thật.

### Chat 04 · WEB05-R

Tiếp nối 04 đã bị ngắt. Viết test hồi quy luồng nghe mẫu → hát 1 → chọn chữ → hủy lượt 2 → thử lại → reset, và kiểm tra track cũ đã dừng.

- Tệp · PROTOTYPE/phrase-retry.test.cjs
- Nghiệm thu · Chạy Edge mic ảo, giữ bằng chứng và ghi nhận rủi ro hoặc lỗi, chỉ viết test.

### Chat 05 · DSP05

Đánh giá độ tin cậy cho chính cấu hình 2048 mẫu 48 kHz của phrase.js. Kiểm giọng có bội 2 mạnh, đổi nốt bay, im lặng và rung giọng; thử cải tiến trong module độc lập nếu có bằng chứng.

- Tệp · PROTOTYPE/lab/phrase-benchmark.cjs, PROTOTYPE/lab/pitch-candidate.cjs
- Nghiệm thu · Đo kết quả gốc và ứng viên trên cùng tín hiệu, không thay thuật toán đã tích hợp, không tuyên bố đúng mọi giọng.

### Chat 06 · QA05

Kiểm thử E2E hai lượt với chữ bay qua 2 nốt, chữ đồi sau khoảng nghỉ, sai hướng, lệch hơn và sát ngưỡng. Dùng Web Audio tổng hợp với stream kiểm thử.

- Tệp · PROTOTYPE/phrase-variants.test.cjs
- Nghiệm thu · Đưa ra kết quả kỳ vọng tính độc lập, trạng thái track và kết quả UI. Ghi nguyên nhân nếu không khớp.

### Chat 07 · SEC05

Rà quyền riêng tư cho phrase.html trong hai lượt. Không xin mic lúc nghe mẫu, hủy khi chờ, ngắt nền, rời trang, đổi thiết bị và xóa sau reset. Kiểm tra mạng và lưu trữ.

- Tệp · docs/qa/phrase-privacy.cjs
- Nghiệm thu · Chỉ mic giả, xác minh không còn track sống, không log audio hoặc định danh. Dùng đúng khởi tạo file: đã sửa tại mic-privacy.cjs.

### Chat 08 · OPS05

Dùng serve-mic.cjs chạy thử riêng luồng hai lượt qua localhost trên cổng tạm, chỉ 127.0.0.1. Kiểm tra MIME, chính sách trang, mic ảo và đóng máy chủ khi xong.

- Tệp · tools/phrase-http.test.cjs
- Nghiệm thu · Xác minh 2 lượt trên cùng origin, nối tới trang từ index, dừng track, không sửa server hoặc runner.

### Chat 09 · REV06

Rà độc lập bản WEB05 và bằng chứng tích hợp. Ưu tiên nguy cơ báo sai tiến bộ, lấy mẫu trễ hoặc mất mic, thiếu dữ liệu, hướng dẫn khó hiểu. Thử tái hiện bằng test riêng.

- Tệp · docs/swarm05/09.md, docs/qa/phrase-audit.test.cjs
- Nghiệm thu · Ghi mức độ, ca tái hiện, bằng chứng và đề xuất sửa. Không tự phê duyệt thay PO.
