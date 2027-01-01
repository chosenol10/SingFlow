# ARC08 · Chat 03 · REVIEW_REQUIRED

## A. Đồng hồ và biên chữ
[phrase.html](../../PROTOTYPE/phrase.html) dùng giới hạn 6000 ms. [phrase.js](../../PROTOTYPE/phrase.js) ánh xạ năm nốt vào bốn chữ. [compare.js](../../PROTOTYPE/compare.js) đặt mốc phát sau currentTime 30 ms và đọc lại đồng hồ audio mỗi 25 ms. [index.html](../../PROTOTYPE/index.html) dùng mốc chờ 25 ms, quy đổi vị trí theo tốc độ và cập nhật theo khung hình. Hai độ chờ không phải số đo độ trễ vật lý.

## B. Phép kiểm tra độc lập
[Kịch bản](../../test-results/swarm08/03/check.cjs) mở hai trang ngoại tuyến. Kiểm hàm noteAt và word của index ở 14 mốc với đáp án cố định. Đối chiếu lịch nốt giữa hai trang. Trên phrase, bấm nghe, ghi lệnh OscillatorNode và quan sát aria-current theo đồng hồ phát. Chặn và đếm yêu cầu mic. Không sửa mã chung.

## C. Phát hiện
Không thấy sai biên trong hai lượt đã thử. Có rủi ro khi tạm dừng ngay sát biên. Hàm dừng đặt paused trước khi suspend hoàn tất nên giao diện giữ giá trị của lần cập nhật trước. Trong lần đo, đồng hồ khi dừng là 1701,33 ms, trừ mốc 30 ms còn 1671,33 ms trong câu. Thanh tiến độ đứng ở 1660,67 ms, chênh khoảng 10,67 ms. Chữ vẫn đúng. Chưa tái hiện sai chữ.

## D. Kết quả
Windows, Node v24.19.0, Edge headless 159.0.4402.78, HEAD 5db665c. Mỗi log có SHA-256 bốn tệp và xác nhận không đổi trong lần chạy.

| Ca | Kết quả |
|---|---|
| Lưới [đầu, cuối) | PASS Mây 0–1100, bay 1100–2600, qua 2600–4400, nghỉ 4400–4600, đồi 4600–6000 ms. Đổi nốt tại 2000 không lặp chữ bay |
| Phát liên tục | PASS lịch bắt đầu và kết thúc năm nốt khớp tới ms, tần số đặt lệch dưới 0,01 Hz. Năm chuyển trạng thái DOM muộn 10, 1, 2, 2, 2 ms theo đồng hồ audio |
| Tạm dừng giữa chữ bay | PASS đồng hồ, tiến độ và chữ đứng yên 400 ms, tiếp tục vẫn sáng bay sau 2100 ms. Các độ lệch chuyển trạng thái là 10, 11, 10, 10, 10 ms |
| Kết thúc | PASS bỏ sáng, tiến độ về 0, nút hát khả dụng. Không gọi mic khi nghe |

## E. Tái hiện
Chạy bản cuối từ gốc repo. [Log liên tục](../../test-results/swarm08/03/check.log) lấy trước khi thêm thao tác dừng. [Log có dừng](../../test-results/swarm08/03/pause.log) ứng với kịch bản hiện tại.

~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
node test-results/swarm08/03/check.cjs
~~~

## F. Đề xuất
Sau suspend thành công, xác nhận phiên còn hiệu lực rồi cập nhật tiến độ và chữ một lần từ đồng hồ đã dừng. Dùng cùng hàm tra biên cho trạng thái chạy và dừng.

## G. Giới hạn
Edge tắt tiếng, dùng oscillator tổng hợp. Số đo phản ánh cập nhật DOM so với đồng hồ audio, không đo thời điểm loa phát hoặc màn hình hiển thị thật. Chưa thử phát trực tiếp trên index, tải cao, mic hay iPhone. Không nghiệm thu bước 02.

## H. Tiếp theo
04 và 06 thử dừng sát 2600, 4400 và 4600 ms, đối chiếu chữ với mốc dừng thực tế. Đo đồng bộ vật lý trên thiết bị khi đủ điều kiện.
