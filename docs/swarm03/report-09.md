# REV04 · 09 · REVIEW_REQUIRED

**A. Phạm vi** — Bản HTML tích hợp 02, Web Audio, bộ đo F0 và đánh giá hai lượt trong Node.

**B. Việc đã làm** — Rà nguồn, chạy lại bốn nhóm và thêm 12 ca đối chứng. Chỉ ghi bài thử, hai báo cáo và bằng chứng riêng 09.

**C. Phát hiện** — P1 mất khung tại biên, nhận 1100 thành 550 Hz, dữ liệu hỏng vẫn được chấm tiến bộ và nhãn nhạy ở 20 cents. P2 có thể sinh Infinity.

**D. Kiểm chứng** — Edge P01–05 đạt, Node đạt 16/16, 27/27 và 29/29. Có 27 vector dùng chung. Đối chứng đạt 8/12, bốn ca bảo vệ đầu vào thất bại. Không chạy lại đủ chín nhóm.

**E. Bằng chứng** — [Chi tiết và lệnh](09.md) · [Log đối chứng](../../test-results/swarm03/09/audit.log) · [Edge](../../test-results/swarm03/09/playback.log).

**F. Cải tiến** — Quét pha, đối chiếu vector cố định, kiểm PCM nhiều ô và ghi hash phiên bản trước/sau.

**G. Tồn đọng** — W09-1 và 3 mở, W09-2 đạt riêng P05, W09-4 mới xử lý một phần. BLOCKED cho máy thật và đo độ trễ vật lý.

**H. Tiếp theo** — 03 và 05 chốt hợp đồng dữ liệu và dải đo, 06 kiểm hồi quy. PO cùng 01, 05 và 06 quyết định tiêu chí sát ngưỡng. 08 xác minh runner và thiết bị.
