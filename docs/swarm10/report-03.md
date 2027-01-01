# SW10 · Chat 03 · REVIEW_REQUIRED

**A–C · Rà chỉ đọc.** [Trang](../../PROTOTYPE/phrase.html) đã có sample-speed và progress.max = 6000 ms gốc. Bản [compare.js](../../PROTOTYPE/compare.js) đã đọc vẫn tính ở 1× tại dòng 140, 144 và 172. Nếu chỉ kéo dài nốt, vòng tiếp sẽ chồng 2 giây ở 0,75× và lời kết thúc sớm.

**D–E · Bằng chứng.** Windows, HEAD 5db665c, SHA-256 compare.js trước và sau rà là 0015C5402E17676905E098CA4E87E92D3B060ED6F631A1D68C073C36AB4C1BCB. Đã đọc mã bằng Get-Content, Select-String và kiểm phép đổi bằng Node từ gốc repo.

~~~powershell
Get-FileHash PROTOTYPE/compare.js
node -e "for(const r of [1,.75]) console.log(r,[0,1100,2000,2600,4400,4600,6000].map(m=>m/1000/r),200/r,20*6/r)"
~~~

| Tốc độ | Biên tính từ đầu âm mẫu, giây | Nghỉ | 20 vòng liền |
|---|---|---|---|
| 1× | 0 / 1,1 / 2 / 2,6 / 4,4 / 4,6 / 6 | 200 ms | 120 s |
| 0,75× | 0 / 1,467 / 2,667 / 3,467 / 5,867 / 6,133 / 8 | 266,667 ms | 160 s |

**F · Đề xuất.** Chốt r ∈ {0.75, 1} trước await resume(). Khóa bộ chọn từ khi mở đến khi dừng, kể cả tạm dừng. Mở lại khi hết câu hoặc lỗi. Không làm tròn mốc khi lập lịch.

- duration = progress.max / (1000 × r). Với mỗi mốc gốc m, thời điểm phát hoặc dừng là at + m / (1000 × r) giây. Giữ Hz và thời gian tăng giảm âm lượng theo giây thực.
- songMs = (a.currentTime − base) × 1000 × r. Chỉ giới hạn giá trị thanh tiến độ. Dùng songMs gốc cho [start,end), bỏ sáng trước mốc đầu và khi nghỉ. Chữ “bay” không đổi khi chuyển nốt tại 2000 ms gốc.
- Giữ next.at = max(base + duration, a.currentTime + 0,015) và đổi base sang chính next.at khi tới vòng mới. Không co giãn khoảng chuẩn bị 30 ms, đệm 15 ms hay chu kỳ UI 25 ms. Sau suspend/resume đọc lại đồng hồ audio. Giữ thu và so sánh dòng 58 ở 1×.

**G–H · Giới hạn.** Chỉ xác minh số học, chưa chạy giao diện, mic, đo âm hoặc full suite. 04 và 06 đối chiếu cả ba công thức trên bản tích hợp, thử tạm dừng giữa chữ ngân, bật lặp muộn và xác nhận hai lượt hát vẫn 1×. Chưa nghiệm thu M04.
