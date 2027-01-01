# SWARM 07 · 09 · REVIEW_REQUIRED

**Chưa dùng nhãn improved làm bằng chứng tự sửa giọng.** Hai đối chứng cho thấy kết luận có thể đổi theo phần dữ liệu bị mất hoặc tỷ lệ họa âm.

## A–B. Phạm vi và phiên bản

Rà theo [SWARM 06](../swarm06/README.md) và [kết quả cũ](../swarm06/report-09.md). Windows, Node 24.19.0, HEAD 5db665c có bản thảo. SHA-256 đầu và cuối hai lần chạy trùng nhau. Pitch ef403f5f, candidate 19440cb2, evaluate 7778c901, take-contract 35aeef20, phrase.js 8dda68e9, compare.js d5493f63. Chạy trực tiếp các hàm Node với dữ liệu tổng hợp. Chỉ ghi báo cáo và thư mục bằng chứng riêng.

## C. Phát hiện

**S07-09-1 · P1 · Mất mẫu có thể đảo kết luận.** Chọn hạ, lượt đầu 110 ô đều +100 cents. Lượt hai 40 ô đầu đúng đích, 70 ô còn lại +150. Khi đủ dữ liệu, trung vị sai số tăng từ 100 lên 150, kết quả too-small. Thay 44 ô liền nhau bằng null ở lượt hai, bắt đầu lần lượt tại chỉ số 0, 11, 22, 33, 44, 55, 66. Cả bảy đều còn 66/110 ô chung. Bốn vị trí cuối trả improved. Khi mất 44 ô cuối, trung vị trên phần còn lại bằng 0.

Đây là giới hạn của việc suy rộng từ ô chung sang toàn chữ dù công thức hiện tại được thực hiện đúng. Không khẳng định trình duyệt đã làm mất 440 ms. 04 và 05 cần phân biệt bỏ mẫu kỹ thuật với không có giọng. 01 và PO quyết định khi nào phải từ chối so sánh do khoảng trống dài hoặc thiếu một phần của chữ. Trước đó, chỉ diễn giải mức giảm trên phần đo được.

**S07-09-2 · P1 · Đổi âm sắc bị nhận thành tiến bộ.** Tạo tín hiệu 48 kHz, cửa sổ 2048 mẫu, bước 480 mẫu, 110 ô. Giữ tần số cơ bản 220 Hz và họa âm 440 Hz biên độ 0,8 ở cả hai lượt. Chỉ đổi biên độ thành phần 220 Hz từ 0,004 lên 0,008. Cả hai bộ đo nhận 440 Hz ở 110/110 ô đầu và 220 Hz ở 110/110 ô sau trong dung sai 15 cents. Chọn hạ, đích 220 Hz, cả hai trả improved dù tần số cơ bản không đổi. Biên độ 0 là đối chứng 440 Hz thuần, không tính là lỗi. Candidate gọi lại pitch.cjs nên không phải xác nhận độc lập thứ hai.

Tỷ lệ họa âm này cực đoan. Không suy ra tần suất lỗi khi hát thật. 05 thử thêm pha, nhiễu và biến đổi họa âm, kiểm cả trường hợp 440 Hz thật. 06 bổ sung ca đổi âm sắc giữ nguyên F0, tránh tự động hạ quãng tám mọi tín hiệu.

## D–E. Kiểm tra và bằng chứng

Từ gốc repo chạy lần lượt `node test-results/swarm07/09/check.cjs` và `node test-results/swarm07/09/pair.cjs`. [Kiểm tra ban đầu](../../test-results/swarm07/09/result.log) so với đích lý tưởng. [Phép thử hai lượt](../../test-results/swarm07/09/pair.cjs) đưa cả hai dãy qua DSP. [Log đầy đủ](../../test-results/swarm07/09/pair.log) ghi model 0 là pitch, model 1 là candidate. Dòng stable xác nhận hash ổn định, không phải tất cả tình huống đạt.

S06-09-1 đạt lại ở cấp hàm. Lượt đầu 40 ô +100 rồi 70 ô −100, chọn hạ. Lượt hai đúng đích ở 110 hoặc 66 ô đầu đều trả wrong-direction, còn 65 ô trả insufficient. Hướng không đảo như trước.

## F–H. Kết luận và bước tiếp

Giữ riêng ba phép kiểm hướng, độ đại diện của mẫu và lỗi quãng tám. 03–06 kiểm lại qua luồng tích hợp trước khi đóng hai P1. Chưa chạy trình duyệt, runner, mic thật hoặc iPhone trong đợt này. KT04, BM02, BM03 và hiệu quả D01 vẫn cần bằng chứng thiết bị do PO và 08 thu xếp.
