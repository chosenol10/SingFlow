# ARC05 · Chat 03 · REVIEW_REQUIRED

## A. Luồng dữ liệu
[phrase.js](../../PROTOTYPE/phrase.js) tạo 600 ô null, ghi cents vào floor(elapsed/10). [compare.js](../../PROTOTYPE/compare.js) lấy ô theo nốt của chữ đã chọn, gắn lại startMs rồi gọi [take-contract](../../PROTOTYPE/lab/take-contract.cjs). Chỉ key và bins mỗi lượt cùng hướng chỉnh vào evaluate.

## B. Đã thực hiện
[11 ca độc lập](../qa/contract05.test.cjs) nạp năm script theo thứ tự phrase.html trong Node VM, giả lập DOM và sự kiện. Dùng sóng sin 48 kHz cho tick và mảng cents tổng hợp cho đối chứng hai lượt. Không sửa mã chung.

## C. Phát hiện
- P0 trước khi kết luận cùng thiết bị. Hai input khác nhau hoặc thiếu chuỗi bị chặn. devicechange giữa hai lượt xóa lượt đầu. Cùng bí danh default mà không có sự kiện vẫn được chấm. deviceToken và routeToken được tạo một lần trong comparePair rồi sao sang cả hai lượt. Chúng không chứng minh mic vật lý hoặc đường ra không đổi. takeToken sinh khi hoàn tất, còn tick loại lượt cũ bằng tham chiếu session.
- P1 về dữ liệu lỗi. Xóa phần tử để lại lỗ gây Invalid cents trước evaluate. Nếu dùng splice rút cả hai mảng xuống 599 ô, makeTake vẫn tạo 150 mốc hợp lệ cho chữ bay và nhận nhầm ô kế tiếp. Đối chứng cố tình làm hỏng dữ liệu, chưa thấy luồng thu thông thường tự rút mảng.

## D. Kiểm chứng
Windows, Node v24.19.0, HEAD 5db665c trên docs/U01-practice. Chạy từ gốc bằng `node --test docs/qa/contract05.test.cjs`. 11/11 đạt kỳ vọng gồm hai ca tái hiện giới hạn. Không chạy toàn bộ runner.

| Ca | Kỳ vọng và quan sát |
|---|---|
| Hai nốt cùng chữ | 90 + 60 ô trong [1100,2600), không lẫn chữ bên cạnh. Tại 1995 và 2005 ms, cả hai sai số dưới 1 cent với sin tổng hợp |
| Thiếu giọng | Giữ mẫu số 150. 89 ô có giọng trả thiếu, 90 ô cho cải thiện với −90 rồi −35 cents |
| Lượt cũ | tick cũ không đọc audio, token trùng bị loại trước chấm |
| Mic và khung lỗi | Quan sát đúng các nhánh ở mục C. Chuỗi mic giả không vào đối số evaluate |

## E. Bằng chứng
[Log cuối](../../test-results/swarm05/03/final.log) · [SHA-256](../../test-results/swarm05/03/inputs.log) của HTML, năm script và test không đổi trước và sau lần chạy cuối.

## F. Cải tiến đề xuất
Kiểm tra độ dài và tính đầy đủ của mảng gốc trước khi gắn lại mốc, giữ null khi thiếu giọng. Nếu không xác minh được đường âm, yêu cầu thử lại. Không lưu ID thật để đối chiếu lâu dài.

## G. BLOCKED
Chưa xác minh phần cứng, trình duyệt thật, quyền mic, iPhone hoặc đồng bộ vật lý. Mô phỏng không chứng minh hệ điều hành luôn phát devicechange. Chưa nghiệm thu KT04, BM02–03.

## H. Tiếp theo
04 và 05 kiểm tra đầu vào trước makeTake và gắn trạng thái đường âm tại lúc thu. 07 rà vòng đời định danh trong RAM. 06 thử thay thiết bị khi có môi trường được phép. 00 và PO chốt điều kiện chấp nhận đường âm chưa xác minh.
