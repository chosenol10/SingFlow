# Dữ liệu v1 · ARC01

Bổ sung schemaVersion, tempoBpm và keySignature vào đề xuất v1 trước bản cài đầu tiên. JSON UTF-8 tự soạn dưới đây chỉ dùng kiểm thử. Mã TEST phải bị loại khi đóng gói.

```json
{
  "schemaVersion":1, "id":"demo", "version":1, "title":"Gió lên",
  "rightsRef":"TEST-001", "tempoBpm":90,
  "keySignature":{"tonic":"C","mode":"major"},
  "phrases":[{"id":"p1","startMs":0,"endMs":2000,"notes":[
    {"startMs":0,"endMs":500,"midi":60,"syllableId":"s1","text":"Gió"},
    {"startMs":500,"endMs":1000,"midi":62,"syllableId":"s1","text":"Gió"},
    {"startMs":1200,"endMs":2000,"midi":64,"syllableId":"s2","text":"lên"}
  ]}]
}
```

## Lesson → Phrase → Note

- Yêu cầu đủ trường như mẫu. schemaVersion nguyên bằng 1. version nguyên dương tăng khi nội dung đổi. Mã bài duy nhất trong danh mục, mã câu duy nhất trong bài. Mã ASCII chữ, số, gạch ngang hoặc gạch dưới dài 1–64 ký tự. title và text Unicode NFC không trắng, tối đa 256 và 64 byte UTF-8. rightsRef trỏ đến hồ sơ riêng có phạm vi, thời hạn và người duyệt đúng phiên bản.
- tempoBpm hữu hạn dương theo nốt đen mỗi phút. tonic từ A đến G kèm tối đa một # hoặc b, mode major hoặc minor. V1 có một tempo và một giọng gốc. Thời gian phát theo ms, không suy ngược từ tempo.
- Giới hạn đề xuất 2 MiB trước giải mã, 30 phút, 500 câu, 10.000 nốt mỗi bài. Hai loại mảng đều không rỗng, theo thứ tự, không chồng cùng cấp. Khoảng [startMs,endMs) nguyên tuyệt đối từ đầu bài, 0 ≤ startMs < endMs. Nốt nằm trọn trong câu. durationMs = endMs − startMs. Khoảng trống là nghỉ.
- midi nguyên 0…127 là cao độ gốc. Chặn cấu hình nếu midi + transpose ngoài miền. Mẫu và đích dùng cùng [công thức Hz](AUDIO.md).
- Mỗi syllableId trong câu chỉ xuất hiện trong một nhóm nốt tiếp giáp cùng text. Suy ra Syllable(id,text,startMs,endMs,noteRange) từ biên nhóm. Hai chữ giống nhau hát riêng phải khác mã. Lyrics là danh sách dòng theo câu, nối text từng nhóm bằng một khoảng trắng cho tiếng Việt. Ví dụ “Gió lên” có chữ đầu dài 1000 ms rồi nghỉ 200 ms.

## Lượt và lưu trữ

| Kiểu | Hợp đồng |
|---|---|
| Settings | speed Double thuộc 0.5, 0.75, 1 và transpose Int −3…3, mặc định 1 và 0 |
| Take | takeId UUID, lessonId, version, phraseId, settings bất biến, mode listen hoặc sing |
| PitchFrame | takeId, epoch UInt64, captureMs Double đơn điệu, hz Double? hữu hạn 80…1000 nếu xác định, confidence Double 0…1 |
| Result | takeId, phraseId, coverage Double 0…1, accuracy Double? 0…1, reason? insufficientVoice hoặc noTarget |
| Attempt | Khóa duy nhất takeId, lessonId, version, phraseId, speed, transpose, coverage, accuracy?, reason?, finishedAt UTC |
| Resume | Một dòng khóa cố định lưu lessonId, version, phraseId, speed, transpose |

Từ bước 08, cập nhật Resume khi chọn câu hoặc cấu hình. Ghi Attempt và Resume cùng giao dịch khi kết thúc lượt hát. Không lưu vị trí giữa chữ, khung giọng hay âm thanh. Chỉ tiếp tục khi khớp phiên bản và câu. Tách lịch sử theo phiên bản. Kho có storeVersion riêng bắt đầu từ 1. Thay đổi phá tương thích cần tăng phiên bản tương ứng, bộ chuyển đổi và kiểm thử nâng cấp. Không tự xóa kho lỗi.
