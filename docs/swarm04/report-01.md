# BA04 · P0 · Chat 01 · REVIEW_REQUIRED

## A. Phạm vi
[Kịch bản tại nhà](01.md) cho [trang một nốt](../../PROTOTYPE/mic.html) trên Windows. Đầu vào theo [phân công](README.md). Không thay ứng dụng.

## B. Đã thực hiện
Hướng dẫn chọn nốt, nghe trước khi xin quyền, đọc hướng, xử lý lỗi, dừng và ghi phản hồi bằng chữ. Lượt hai là quan sát tự báo cáo. Chưa đo kết quả [GOAL](../GOAL.md).

## C. Rủi ro
Dấu ✓ xuất hiện khi độ lệch tức thời nằm trong ±50 cents theo mic.js của bản thử. Không chứng minh giữ nốt, giảm sai số hay đạt D01. Đã tách nốt đích khỏi nốt đo và nhắc ghi trước khi xóa đường giọng.

## D. Kiểm tra

Windows · Edge headless 159.0.4402.78 · Node 24.19.0 · Playwright 1.62.1 · 390×844 ngoại tuyến. Dùng thiết bị ảo và WAV sin 220 Hz tổng hợp 48 kHz bằng các cờ của mic.test.cjs. Không dùng mic vật lý.

| Ca | Điều kiện, thao tác và mong đợi | Thực tế |
|---|---|---|
| BA04-1 | Phát mẫu rồi đưa 220 Hz vào ba đích La 3, Đô 4, Fa♯ 3. Mong đúng, nâng, hạ theo thứ tự | PASS, 220,0 Hz / 0 cents, 220,5 Hz / −296 cents, 220,0 Hz / +300 cents. Dừng và pagehide kết thúc track, từ chối có thông báo. Không ghi nhận lỗi trang hoặc HTTP(S) trong luồng thử |
| BA04-2 | Đối chiếu các nhãn trong hướng dẫn khi chọn nốt lân cận, nghe, chờ, hủy, bật, đổi thiết bị, thiếu mic và từ chối | PASS khi rà log giao diện. Hủy, đổi thiết bị giả lập, thiếu mic và từ chối đều về Mic đang tắt. Không kiểm hộp thoại quyền Windows thật |

## E. Bằng chứng và tái hiện
HEAD 5db665c, docs/U01-practice. [SHA-256 trước](../../test-results/swarm04/01/run01/inputs.log) và [sau](../../test-results/swarm04/01/run01/after.log) trùng trên bốn tệp. [Log gốc](../../test-results/swarm04/01/run01/smoke.log) và [log nhãn](../../test-results/swarm04/01/run01/labels.log) đều exit 0. [Ảnh mic ảo](../../test-results/swarm04/01/run01/test-results/screenshots/mic-virtual.png).

Chạy từ gốc, sao chép sang thư mục mới để giữ bằng chứng cũ.

~~~powershell
$env:NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
$d="test-results/swarm04/01/"+[guid]::NewGuid().ToString()
Copy-Item test-results/swarm04/01/run01 $d -Recurse
Set-Location $d
$env:TEMP=(Get-Location).Path
$env:TMP=$env:TEMP
node mic.test.cjs
node labels.cjs
~~~

## F. Cải tiến
[Phép thử nhãn](../../test-results/swarm04/01/run01/labels.cjs) giữ thiết bị ảo của bài gốc, bổ sung trạng thái quyền và đổi thiết bị. Ảnh, tệp tạm và log tách khỏi runner chung.

## G. BLOCKED
Chưa xác minh độ dễ dùng với người mới, mic thật, quyền hệ điều hành, Chrome hay iPhone. Không có bằng chứng KT01–04, BM01–03 hoặc PL01 từ BA04. Chưa kiểm chứng im lặng bằng tín hiệu riêng trong hai lần chạy này.

## H. Tiếp theo
00 đối chiếu lại nhãn theo phiên bản tích hợp. PO quyết định thời điểm thử tại nhà tự nguyện. 06 và 07 xác minh hành vi thiết bị và riêng tư khi được phép. Thử hai lượt cùng chữ cần luồng bài hát và ngưỡng do PO duyệt riêng.
