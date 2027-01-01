# UX07 · 02 UX · REVIEW_REQUIRED

## A. Phạm vi
Theo [SWARM 06](../swarm06/README.md), kiểm tra gián đoạn ở màn hai lượt. HEAD 5db665c. [SHA-256](../../test-results/swarm07/02/hash.log) của phrase.html, phrase.js và compare.js khớp trước và sau.

## B. Thực hiện
Edge 159.0.4402.78 ngoại tuyến trên Windows, Playwright 1.62.1, Node 24.19.0. Nguồn WAV tổng hợp 300 Hz, 48 kHz qua thiết bị ảo. Không sửa mã chung.

## C. Phát hiện P1
[Ảnh sau ngắt lượt 2](../../test-results/swarm07/02/edge-G5sOwc/second390.png) cho thấy “Đã dừng” nhưng không thấy nguyên nhân. Khối chọn chữ hiện lại phía trên nút đang có focus. Nút Hát lượt 2 bị cắt ở đáy. Focus đúng phần tử chưa bảo đảm người dùng thấy cách phục hồi.

## D. Kiểm tra
Từ gốc repo chạy PowerShell

~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
node test-results/swarm07/02/check.cjs
~~~

Ngắt tại chữ đầu. Sau ca đầu, hát trọn lượt 1 bằng nguồn ảo, chọn Mây và Hạ giọng. Bấm lại sau mỗi lần ngắt. Kiểm tra sau 400 ms ở 390×844 rồi đổi cùng trang sang 320×568. Tiêu chí hiển thị là cả nút và thông báo nằm trọn trong viewport theo chiều dọc.

| Tình huống | Trạng thái phục hồi | Hiện trọn 390 / 320 |
|---|---|---|
| mute lượt 1 | PASS, Bắt đầu hát, chưa có lượt trước | Có / Không |
| mute lượt 2 | PASS, giữ lượt 1 và lựa chọn, Hát lượt 2 | Không / Không |
| suspend đồng hồ lượt 2 | PASS, giữ lượt 1 và lựa chọn, Hát lượt 2 | Không / Không |
| devicechange lượt 2 | PASS, xóa cặp và lựa chọn, yêu cầu lượt 1 | Có / Không |

Cả 4 lần track ended, session rỗng, không hiện kết quả lượt dở, focus ở start. Không thấy tự mở lại trong khoảng quan sát. Tiêu chí hiển thị chưa đạt.

## E. Bằng chứng
[Script](../../test-results/swarm07/02/check.cjs) · [Log](../../test-results/swarm07/02/run.log) · [Ngắt đồng hồ](../../test-results/swarm07/02/edge-G5sOwc/suspend390.png) · [Đổi thiết bị](../../test-results/swarm07/02/edge-G5sOwc/route390.png) · [Lượt 1 khổ nhỏ](../../test-results/swarm07/02/edge-G5sOwc/first320.png).

## F. Đề xuất
Đặt lý do ngắt ngay tại vùng hướng dẫn thay cho “Đã dừng”. Ví dụ “Mic bị ngắt. Đã giữ lượt 1. Kiểm tra mic rồi hát lại lượt 2.” Khi đổi thiết bị ghi rõ phải bắt đầu từ lượt 1. Sau khi bố cục ổn định, cuộn vừa đủ để thấy nút thử lại và lý do cạnh nút. Chỉ phát hoặc thu sau thao tác chủ động.

## G. Giới hạn
320 là kiểm tra đổi kích thước sau sự kiện. mute và devicechange là sự kiện tổng hợp. Chưa kiểm tra rút mic vật lý, cuộc gọi, VoiceOver, giọng người hoặc iPhone.

## H. Tiếp theo
04 xử lý vị trí thông báo và nút. 06 thử lại ở từng khổ từ lúc mở trang, cả chữ lớn và bàn phím. Không có chặn cho rà soát web.
