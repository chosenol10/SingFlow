# SW10 · 02 UX · REVIEW_REQUIRED

30/12/2026 · [phrase.html](../../PROTOTYPE/phrase.html) · SHA-256 E7276BAD89D38C7C94B9B0C93B8B56951941FEF8A6C328C58FAB81957A910728.

Thêm select #sample-speed trước nút nghe, nhãn “Tốc độ nghe mẫu” và aria-describedby giải thích hai lượt hát vẫn ở 1×.

PASS trên Edge 159.0.4402.78 ngoại tuyến 320×568 bằng Playwright. Mở trang, tìm combobox theo nhãn, kiểm tra liên kết gợi ý, nhấn ↓ rồi ↑. Giá trị lần lượt 1 mặc định → 0.75 → 1. Tràn ngang 0 px. Chặn mic.

Chỉ kiểm tra HTML. Điều phối kiểm tra khóa chọn khi phát hoặc tạm dừng, thời lượng và đồng bộ khi tích hợp JavaScript. Chưa thử iPhone.
