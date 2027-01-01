# QA03 · W09-1 · P1 · REVIEW_REQUIRED

## A. Phạm vi
29/12/2026 · HEAD 5db665c, nhánh docs/U01-practice. [W09-1](../swarm02/09.md) trong [đợt 03](README.md). HTML ngoài Git có thay đổi trong lúc chuẩn bị. SHA-256 ngay trước chạy, bản Edge mở và sau chạy cùng là `0438745c8ad6d7f4461539a6ec9471aa9afd95cfeaa8d2e4f6c7176507791eeb`.

## B. Thực hiện
[stall.test.cjs](../qa/stall.test.cjs) mở bản sao HTML ngoại tuyến, bấm Tập từ đầu → Nghe mẫu ở 1×. Lấy gốc từ lịch start đầu tiên của oscillator. Dùng currentTime của Web Audio trừ gốc đó, kỳ vọng độc lập “Mây” trước 1100 ms và “bay” từ 1100 đến trước 2600 ms. Không gọi position(), tick() hay hàm ánh xạ lời của app.

## C. Phát hiện
**Tái hiện W09-1 cả 3 lần, chưa sửa.** Chặn luồng chính khoảng 350 ms ngay sau một lần cập nhật lời từ mốc 850 ms. Đồng hồ âm thanh tiếp tục tiến trong khi JavaScript không thể cập nhật lời. Lần chặn đầu, DOM ở 855 ms là `<u>Mây</u> bay qua đồi`, vẫn vậy tại 1105,67 và 1207 ms. Lần cập nhật kế tiếp là `Mây <u>bay</u> qua đồi`. Phép so chỉ sau phục hồi bỏ sót khoảng tô sai chữ.

## D. Kiểm chứng
Windows 10.0.19045, Node 24.19.0, Playwright 1.62.1, Edge headless 159.0.4402.78, 390×844, Web Audio 48 kHz. Chạy từ gốc repo.

~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
node --check docs/qa/stall.test.cjs
node docs/qa/stall.test.cjs
~~~

| Lượt | Chặn UI | Khoảng giữa hai lần ghi DOM | Quá mốc khi hết chặn | Từ hết chặn tới DOM đúng | Từ mốc tới DOM đúng |
|---|---:|---:|---:|---:|---:|
| Đối chứng | 0 | — | — | — | 5,67 |
| 1 | 350,0 | 352,5 | 107 | 2,5 | 107 |
| 2 | 350,1 | 352,5 | 107 | 2,4 | 107 |
| 3 | 350,0 | 351,8 | 107 | 1,8 | 107 |

Đơn vị ms. Hai cột tính từ mốc 1100 dùng Web Audio. Các khoảng còn lại dùng performance.now(). Không cộng hai loại số đo. Trong cả ba lượt, currentTime chưa tăng thêm khi DOM phục hồi dù thời gian thực thi đã trôi. Mã thoát 0 xác nhận tái hiện và cập nhật đúng ở lần ghi kế tiếp. Không có lỗi trang hoặc console được ghi nhận.

## E. Bằng chứng
[DOM, đồng hồ, phiên bản và hash](../../test-results/swarm03/06/1798522782438-Iyw2ck/run.json) · [HTML đã chạy](../../test-results/swarm03/06/1798522782438-Iyw2ck/index.html) · [Bản kiểm thử](../../test-results/swarm03/06/1798522782438-Iyw2ck/stall.test.cjs).

## F. Hồi quy
Mỗi lần chạy tạo thư mục mới. So sánh hash trước và sau. Nếu không còn tái hiện hoặc lần cập nhật đầu vẫn sai, kiểm thử trả lỗi để rà lại. Khi tích hợp cần dùng cùng hash HTML với các nhóm khác.

## G. Giới hạn
MutationObserver đo khoảng ngừng cập nhật DOM, không thấy thời điểm pixel xuất hiện hay âm tới tai. Chủ động chặn để tái hiện, chưa đo tần suất tự xảy ra. Không dùng mic thật. BLOCKED đo vật lý và nghiệm thu iPhone.

## H. Tiếp theo
04 rà công việc trên luồng chính. 01 và PO chốt mức gián đoạn có thể chấp nhận nếu dùng làm tiêu chí web. PO và 08 xác nhận thiết bị, 05 và 06 đo hình và âm bằng mốc ngoài trước khi kết luận đồng bộ thực tế.
