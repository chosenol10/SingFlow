# QA06 · Độ phủ chung

## A. Phạm vi
29/12/2026 · REVIEW_REQUIRED. Đối chiếu [F01](../swarm05/09.md) với [quy tắc thử nghiệm](README.md) trên Edge 159.0.4402.78, Windows 10.0.19045, Node 24.19.0, Playwright 1.62.1.

## B. Cách thử
[Script độc lập](../../test-results/swarm06/06/recheck.cjs) mở trang ngoại tuyến với thiết bị giả và chặn getUserMedia. Đưa ô cents tổng hợp trực tiếp vào comparePair và evaluate. Chọn “Mây”, hướng hạ. 55 ô đầu +100, 55 ô sau +10 ở cả hai lượt. Giữ 66 ô đầu lượt một và 66 ô cuối lượt hai. Chỉ 22 ô chung, không ô nào cải thiện.

## C. Phát hiện
Bản lưu 20261229-125743-362-3da93f35 báo giảm 90 cents do trung vị riêng là 100 và 10. [Lần đầu](../../test-results/swarm06/06/edge-RVel9o/run.json) UI mới chặn được nhưng evaluate trực tiếp vẫn trả improved. Sau cập nhật, cả hai đường đều từ chối. Không sửa mã chung.

## D. Kết quả chạy lại
| Ca | Ô chung | UI hiện tại | evaluate |
|---|---:|---|---|
| Mất đầu/cuối và đảo chiều | 22/110 | Cả hai ca báo thiếu, ẩn sai lệch, giữ phủ riêng 60% và 60% | insufficient |
| Giống nhau đầy đủ | 110/110 | 55 → 55, không đổi | too-small |
| Cải thiện thật trên dữ liệu tổng hợp | 110/110 | 100 → 10, giảm 90 cents | improved |
| Đúng 60% chung | 66/110 | Giảm 90, phủ riêng 80% và 80% | improved |
| Dưới 60% chung | 65/110 | Thiếu dữ liệu, phủ riêng 80% và 79% | insufficient |

## E. Bằng chứng
[Log cuối](../../test-results/swarm06/06/edge-b2YFvD/run.json) · [Ảnh cũ](../../test-results/swarm06/06/edge-b2YFvD/old-gap.png) · [Ảnh mới](../../test-results/swarm06/06/edge-b2YFvD/current-gap.png). Mã thoát 0, sáu đầu vào mỗi bản giữ nguyên hash trong lần chạy. SHA-256 rút gọn compare.js d7dffb09d61b, evaluate.cjs 6e88aa8149aa.

## F. Chạy lại từ gốc
~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
node test-results/swarm06/06/recheck.cjs
~~~
Script kiểm tự động tiêu đề và nhận xét UI hiện tại. QA đối chiếu riêng kết quả direct và metrics trong log.

## G. Giới hạn
Chưa qua PCM, DSP hay thiết bị thật. KT04 và nghiệm thu hai lượt trên iPhone vẫn BLOCKED. Kết quả này chỉ xác minh xử lý ô tổng hợp.

## H. Tiếp theo
PO chốt ngưỡng chung. 08 xác nhận máy và bản cài để 05 và 06 đo mất ô thực tế, sau đó thử trên người khi được phép.
