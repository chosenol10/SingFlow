# PM02 · Báo cáo 00 · REVIEW_REQUIRED

## A. Hiểu dự án
WEB01 phát mẫu thật bằng JavaScript và Web Audio. Giọng và điểm mô phỏng. I01 cần bản iOS ký được.

## B. Đã thực hiện
Tổng hợp 10 phiếu, lập [bảng chặn và thứ tự tích hợp](00.md). Chỉ ghi 00.md và report-00.md trong docs/swarm02.

## C. Vấn đề
P0 iOS thiếu quyết định và bằng chứng máy. R02 có nguy cơ kết luận sai do lấy trị tuyệt đối sau khi tính trung vị. Các phiên bản 03, 06, 09 khác mốc PM01-R.

## D. Xác minh
Windows PowerShell, Node v24.19.0. PM02-T1 kiểm kê bằng git status -sb, git log -1 --oneline và git hash-object từng phiếu. PASS đủ 10 tệp, HEAD 5db665c trên docs/U01-practice, nhiều thay đổi song song. PM02-T2 đọc HTML bằng Node và tìm AudioContext, function listen, function schedule, getUserMedia. PASS có ba chuỗi đầu, thiếu chuỗi cuối. Đây là kiểm tra nguồn, chưa chứng minh hành vi bảo mật. Get-ChildItem -Recurse -Include *.xcodeproj,*.swift,*.ipa không trả mục nào. Build iOS BLOCKED.

## E. Bằng chứng
HTML tại lần đọc ea8e9ea6. [Log WEB01 trước đợt](../../test-results/logs/PROTOTYPE-playback.test.cjs.txt) ghi P01–04 đạt trên Edge headless, đồng hồ tiến 352 ms và chênh hiển thị 0 ms tại lần lấy mẫu. [Hồi quy cũ](../../test-results/summary.md). PM02 không chạy lại GUI, check.cjs hay playback.test.cjs vì giới hạn hai tệp ghi. Không có phép đo loa hoặc iPhone mới.

## F. Cải tiến
Gắn mã băm bản hợp nhất với log QA. Tách điều kiện chạy WEB, mở code iOS, tích hợp và nghiệm thu. Thêm ví dụ đối chiếu R02 trong bảng PM02.

## G. Còn mở
WEB chờ rà bản hợp nhất. G, E01, C01 và I01 còn chặn. Chưa xác minh KT01–03, BM01, PL01. Không tự duyệt.

## H. Tiếp theo
06 và 07 kiểm WEB, 09 rà độc lập. 00 trình PO phần D01 còn lại, D02 và D03 theo [bảng quyết định](00.md).
