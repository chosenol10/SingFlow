# BA06 · Chat 01 · REVIEW_REQUIRED

## A. Phạm vi
[SWARM 06](README.md) · Rà F01 và F04 từ [đợt 05](../swarm05/09.md). Độ phủ riêng đếm các ô có giọng từng lượt. Độ phủ chung đếm các ô cùng vị trí có giọng ở cả hai lượt, chia cho toàn bộ ô của chữ. Không lấy trung bình hai tỷ lệ.

## B. Kết luận
F04 PASS trên bản web đã thử. Trang chỉ đúng lượt thiếu, không kết luận người tập hát sai. F01 PASS với tình huống lệch vùng phủ. Không sửa mã dùng chung.

## C. Điểm còn gây hiểu nhầm
Trong cả năm ca thiếu, dòng trạng thái vẫn ghi “Đã tắt mic. So sánh trung vị độ lệch tuyệt đối của chữ đã chọn.” trong khi hai ô sai lệch đều là dấu gạch. Người tập chưa biết cần làm gì tiếp. Đề xuất 02/04 thay dòng này khi thiếu bằng “Chưa thể so sánh. Kiểm tra mic rồi chọn Làm lại từ lượt 1.” Không quy lỗi cho người hát vì có thể mất mẫu kỹ thuật.

## D. Kiểm tra độc lập
Windows, Edge headless 159.0.4402.78, Playwright 1.62.1, Node 24.19.0, ngoại tuyến 390×844. Chặn getUserMedia và bật cờ thiết bị giả. Đưa ô tổng hợp vào endAttempt cho chữ Mây, chọn Hạ giọng, sai lệch +90 rồi +70 cents. Có dữ liệu ở chữ khác để trường hợp Mây 0% vẫn qua lượt đầu.

| Ca | Đầu vào | Kỳ vọng và kết quả |
|---|---|---|
| BA06-1 | Phủ riêng 0/100%, 100/0%, 0/0% | PASS lần lượt báo thiếu lượt 1, lượt 2, lượt 1 và 2. Không hiện số sai lệch |
| BA06-2 | Lượt một có 66 ô đầu, lượt hai có 66 ô cuối trên 110 ô | PASS mỗi lượt hiện 60% nhưng chỉ chung 22/110 = 20%. Báo thiếu, không báo tiến bộ |
| BA06-3 | Chung 65/110 rồi 66/110, mỗi lượt riêng đủ | PASS lần đầu hiện 59% và từ chối. Đúng 60% thì so sánh được, giảm 20 cents. Kiểm thêm hai lượt cùng 66 ô đầu cũng đạt |
| BA06-4 | Trống toàn bộ câu lượt một | Quan sát đúng LƯỢT 1 / 2, nhắc kiểm tra mic và hát lại lượt 1. Đây là kiểm tra thủ công qua log |

## E. Bằng chứng
HEAD 5db665c. [Lần đầu](../../test-results/swarm06/01/run01/log.txt) và [lần tích hợp](../../test-results/swarm06/01/run02/log.txt) đều exit 0. Đã chạy lại do evaluate.cjs và take-contract.cjs đổi giữa [bản đầu](../../test-results/swarm06/01/run01/inputs.log) và [bản sau](../../test-results/swarm06/01/run02/inputs.log). Sáu SHA-256 bản sau khớp nguồn chung sau chạy. [Ảnh ca 20%](../../test-results/swarm06/01/run02/common.png).

Lệnh từ gốc repo sau khi sao chép sáu tệp theo danh sách SHA-256 vào thư mục riêng. Để giữ nguyên ảnh cũ, tái hiện trên bản sao mới.

~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
$d="test-results/swarm06/01/"+[guid]::NewGuid().ToString()
Copy-Item test-results/swarm06/01/run02 $d -Recurse
node "$d/check.cjs"
~~~

## F. Giải thích đề xuất cho người tập
“Ở chữ Mây, mỗi lượt nhận được giọng trong 60% thời gian, nhưng chỉ 20% thời gian có dữ liệu ở cùng vị trí trong cả hai lượt. Bản thử cần ít nhất 60% thời gian trùng nhau. Hãy theo chữ sáng và giữ đều từ đầu đến cuối chữ.”

## G. Chưa xác minh
Không chạy thu âm, DSP, đo trễ, thử người thật hay iPhone. Chưa xác định nguyên nhân thiếu dữ liệu từ tỷ lệ phủ. Chưa nghiệm thu Q13 hoặc KT04.

## H. Tiếp theo
01/02 đồng bộ hướng dẫn khi PO chốt ngưỡng thử nghiệm. 04/06 kiểm tra dòng trạng thái sau chỉnh sửa và tình huống mất mẫu do tải UI.
