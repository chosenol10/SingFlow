# U01 · Hệ thống giao diện tối v0.1

Đơn vị iOS là pt. Khoảng cách 4, 8, 12, 16, 20, 24, 32. Mép ngang 20, thu còn 12 ở màn hẹp. Bo nút 16, thẻ 22, thanh nốt 6. Đặt nội dung trong safe area.

| Token | sRGB | Vai trò |
|---|---|---|
| canvas / panel | #101925 / #192838 | Nền / nhóm cùng nhiệm vụ |
| ink / secondary | #F7FAFC / #B6C5D5 | Lời, vạch / thông tin phụ |
| target | #70EED1 | Mẫu, lựa chọn, CTA dùng chữ canvas |
| voice | #FFAE80 | Giọng và chỉ dẫn có ký hiệu |
| border / grid | #73869A / #293849 | Ranh giới nút / lưới phụ có thể bỏ |
| warning | #FFAE80 | Lỗi luôn kèm biểu tượng cảnh báo và cách sửa |

SF Pro theo text style SwiftUI. Tiêu đề largeTitle bold 34, tên bài title2 bold 22, lời title2 semibold 22, hướng title3 bold 20, nút headline 17, nội dung body 17, nhãn subheadline 15. Cho xuống dòng, không khóa chiều cao chữ. Số thời gian dùng monospacedDigit.

- Nhấn có phản hồi tức thì, đổi bảng 150 ms. Không nhấp nháy, không dùng chuyển động làm phần thưởng. Reduce Motion bỏ chuyển cảnh và dùng trang nốt đứng với vạch di chuyển, sang trang theo thời gian, không cuộn nội suy.
- Tối thiểu 44 × 44 cho mọi vùng chạm, cách nhau 8. Dùng dấu chọn, viền, gạch chân và chữ Bật/Tắt. Không buộc vuốt hoặc phân biệt màu.
- VoiceOver đọc tên bài, số câu, lời, trạng thái rồi các nút. Gộp biểu đồ thành một mô tả. Chỉ thông báo chuyển trạng thái và tóm tắt sau lượt. Giữ tiêu điểm khi đổi giá trị, chuyển về tiêu đề khi mở màn. Hỗ trợ bàn phím và Switch Control qua nút chuẩn.
- Kiểm tra tăng tương phản bằng cách ẩn lưới, viền ink 2, giữ nét viền tối quanh giọng. Số đo bảng màu ở [biên bản](handoffs/U01-ux-01.md).
