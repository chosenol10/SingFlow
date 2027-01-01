# REV03 · 09 · REVIEW_REQUIRED

**A. Phạm vi** — WEB01 HTML fca9d213, Web Audio và lời theo đồng hồ phát trên Edge headless.

**B. Đã làm** — Rà summary, chạy lại bốn bài kiểm tra, bổ sung ba phép quan sát. Chỉ ghi hai báo cáo và thư mục bằng chứng 09.

**C. Phát hiện** — P1 gồm UI vẫn báo phát khi đồng hồ bị ngắt và phép đo sau vẽ bỏ sót thời gian lời đứng. P2 gồm thiếu kiểm chồng âm và thiếu định danh bản trước sửa.

**D. Kiểm chứng** — Bốn lệnh trả 0. P03 đo 349,33 ms và 0 ms sau vẽ. Probe riêng thấy lời cũ trong lúc đồng hồ tiến 352 ms. Ngắt mô phỏng 800 ms làm nút vẫn ghi “Tạm dừng”. Chưa thấy gọi mic hoặc HTTP(S) trong luồng P03. Không có build native.

**E. Bằng chứng** — [Chi tiết, lệnh và ảnh](09.md) · [Nhật ký độc lập](../../test-results/swarm02/09/probe.log) · [Mã thoát](../../test-results/swarm02/09/status.txt).

**F. Cải tiến** — Lưu riêng ảnh và mã tệp, đo trước khi trả luồng UI và sau khi vẽ. Bổ sung kiểm PCM khi phát lại.

**G. BLOCKED** — Chưa tái hiện bản trước sửa, chưa đo độ trễ vật lý, chưa nghiệm thu I01 hoặc D01.

**H. Tiếp theo** — 01 và 04 thống nhất hành vi khi ngắt. 05 và 06 kiểm âm chồng và đồng bộ. PO cùng 08 xác nhận máy, đường âm và điều kiện cài trước khi đo thực.
