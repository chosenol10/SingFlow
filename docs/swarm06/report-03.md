# ARC06 · Chat 03 · REVIEW_REQUIRED

## A. Phạm vi
Kiểm lại [F01 của 09](../swarm05/09.md) và giới hạn nhận diện mic trên Windows, Node v24.19.0, HEAD 5db665c. Sáu tệp thực chạy có SHA-256 trong log, không đổi trong phép thử.

## B. Đã làm
[Probe độc lập](../../test-results/swarm06/03/audit.cjs) nạp script theo phrase.html trong Node VM với DOM giả. Đưa ô cents tổng hợp qua endAttempt, kiểm tra từng ô vào evaluate theo giao của hai tập thời điểm và đọc thông báo. Không sửa mã chung.

## C. Kết luận
**F01 đã được chặn trên đường gọi của trang.** [take-contract](../../PROTOTYPE/lab/take-contract.cjs) kiểm lưới rồi thay cả hai giá trị bằng null ở vị trí thiếu một bên. [compare.js](../../PROTOTYPE/compare.js) dùng cùng giao để tính sai lệch. Riêng gọi thẳng [evaluate](../../PROTOTYPE/lab/evaluate.cjs) với hai mảng gốc vẫn trả improved sai trong F01. Rủi ro P1 nếu bên gọi mới bỏ qua hợp đồng.

**Cùng mã mic chưa chứng minh cùng thiết bị.** [phrase.js](../../PROTOTYPE/phrase.js) đọc deviceId khi mở luồng. comparePair tạo chung deviceToken và routeToken khi so sánh. Không có hai quan sát độc lập về đường âm. Khi cả hai mã là default và không có sự kiện đổi thiết bị, trang vẫn cho so sánh. Ca này chứng minh giới hạn kiểm tra, chưa chứng minh đã xảy ra đổi mic vật lý.

## D. Kiểm chứng
Chạy từ gốc repo.

~~~powershell
node test-results/swarm06/03/audit.cjs
node --test docs/qa/contract05.test.cjs PROTOTYPE/lab/take-contract.test.cjs
~~~

| Đối chứng | Kết quả thực tế |
|---|---|
| Hai lượt cùng tín hiệu, mỗi bên 66/110 ô nhưng chỉ trùng 22, thử cả hai thứ tự | Cả hai báo thiếu thời điểm chung 20%. Đủ 110 ô giống nhau không báo tiến bộ |
| Giảm 80 xuống 60 cents, chọn hạ | 65/110 ô chung bị chặn, 66/110 được chấp nhận. 0 cents vẫn tính có giọng |
| Mã rỗng hoặc khác | Không gọi evaluate. Sự kiện devicechange giữa hai lượt xóa lượt đầu |
| Hồi quy | 54/54 đạt, không bỏ qua |

## E. Bằng chứng
[Log và mã phiên bản](../../test-results/swarm06/03/audit.log) · [Log hồi quy](../../test-results/swarm06/03/regression.log).

## F. Đề xuất
Giữ một đường gọi công khai kiểm lưới và ghép ô trước khi chấm. Trả kèm số ô chung để màn hình không phải tự tính lại. Phân biệt trạng thái cùng mã đầu vào với đã xác minh đường âm. Không lưu ID thiết bị thật.

## G. Giới hạn
Chưa đo trình duyệt thật, mất mẫu do nghẽn F02, chất lượng giọng, thay mic vật lý hay iPhone. Không xác nhận KT04, BM02–03 hoặc nghiệm thu D01 từ dữ liệu giả.

## H. Tiếp theo
04 và 05 rà các bên gọi trực tiếp evaluate và điều kiện vô hiệu cặp khi đường âm không rõ. 06 và 07 kiểm đổi thiết bị khi được phép. PO chốt ngưỡng phủ chung và cách xử lý bí danh.
