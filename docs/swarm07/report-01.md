# BA07 · Chat 01 · REVIEW_REQUIRED

## A. Phạm vi
[Đợt 06](../swarm06/README.md) · Kiểm tra riêng thông báo khi thiếu mẫu ở chữ “Mây”. Không sửa mã chung.

## B. Phát hiện P1
**FAIL phân biệt mất mẫu với im lặng. PASS ẩn sai lệch khi thiếu dữ liệu.** Hai trường hợp có số lần đọc khác nhau nhưng cùng báo “Chưa đủ dữ liệu giọng ở lượt 1.” Dòng trạng thái vẫn nói đang so sánh. Khi không đọc ô nào cả câu, trang hướng người tập kiểm tra mic dù chưa xác định nguyên nhân.

## C. Nguyên nhân và ảnh hưởng
Trong phrase.js, guidance chỉ ghi cents khi tìm được cao độ. Ô chưa đọc và ô đã đọc nhưng chưa nhận ra cao độ đều có thể là null. compare.js không đủ bằng chứng để quy lỗi cho người tập hay thiết bị. Tỷ lệ có giọng không đo được tỷ lệ lấy mẫu.

## D. Kiểm tra
Windows · Edge headless 159.0.4402.78 · Playwright 1.62.1 · Node 24.19.0 · ngoại tuyến 390×844. Chặn getUserMedia, bật cờ thiết bị giả. Gọi tick và endAttempt với đồng hồ mô phỏng, cửa sổ 2048 mẫu, sin 300 Hz ở 48 kHz. Chọn Mây, Hạ giọng. Lượt hai đủ tín hiệu.

| Ca | Dữ liệu lượt một | Thực tế và đối chiếu |
|---|---|---|
| gap | Bỏ 60 ô đầu của Mây, chỉ đọc 50/110 ô | 45% và 100%, hai dấu gạch, thiếu lượt 1. Chưa nêu gián đoạn |
| silence | Đọc 110/110 ô, 60 ô đầu im lặng | Cùng nội dung với gap. Không có căn cứ báo lỗi kỹ thuật ở ca này |
| good | Đủ tín hiệu | Đúng kỳ vọng, 100% mỗi lượt, cùng lệch 237,0 cents, Không đổi |
| whole | Không gọi tick trong cả lượt đầu, gọi kết thúc | Không có điểm, nhắc kiểm tra mic. Cần thông báo trung tính |

## E. Bằng chứng
HEAD 5db665c. [Lần đầu](../../test-results/swarm07/01/run01/log.txt) và [lần hai](../../test-results/swarm07/01/run02/log.txt) cùng tái hiện. Chạy lại khi pitch.cjs thay đổi. [Sáu SHA-256 lần hai](../../test-results/swarm07/01/run02/inputs.log) khớp nguồn chung sau chạy. [Ảnh gap](../../test-results/swarm07/01/run02/gap.png) · [Phép thử](../../test-results/swarm07/01/run02/check.cjs). Exit 0 xác nhận tái hiện hai thông báo giống nhau, không chứng nhận đã sửa.

~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
$d="test-results/swarm07/01/"+[guid]::NewGuid().ToString()
Copy-Item test-results/swarm07/01/run02 $d -Recurse
node "$d/check.cjs"
~~~

## F. Thông báo đề xuất
- Khi xác nhận bỏ sót mẫu làm thiếu dữ liệu ở chữ đã chọn, dùng “Ứng dụng bỏ lỡ một phần chữ Mây ở lượt 1 nên chưa thể so sánh. Chọn Làm lại từ lượt 1.” Thay đúng chữ và lượt, kể cả khi thiếu cả hai.
- Khi chưa rõ nguyên nhân, dùng “Chưa đủ dữ liệu để so sánh chữ Mây ở lượt 1. Chọn Làm lại từ lượt 1.” Khi chưa sang lượt hai và cả câu thiếu dữ liệu, dùng “Chưa đủ dữ liệu ở lượt 1. Bấm Bắt đầu hát để thử lại.”
- Không hiện thông báo đang so sánh, hướng sai hoặc tiến bộ khi thiếu dữ liệu. Nếu từng lượt đủ nhưng phần chung dưới 60%, giữ giải thích tỷ lệ chung của đợt 06.

## G. Giới hạn
Không đo nghẽn thật, mất PCM vật lý, giọng người hay iPhone. Không suy nguyên nhân từ phần trăm. Chưa nghiệm thu KT04 hoặc Q13.

## H. Tiếp theo
04/05 đề xuất ghi nhận ô thực sự đã đọc tách khỏi ô nhận ra cao độ, bỏ khoảng nghỉ. 02/04 cập nhật thông báo. 06 kiểm tra lại cả hai lượt với ca đối chứng, giữ nguyên phép tính trên ô chung. PO duyệt quy tắc quyết định khi có mất mẫu nhưng độ phủ vẫn đủ.
