# Phụ thuộc khi biên dịch · ARC01

A → B nghĩa là mã A dùng kiểu hoặc giao diện B. Dữ liệu có thể đi ngược qua giá trị trả về.

```mermaid
graph TD
  Root[App Core] --> UI[SwiftUI]
  Root --> Library[Song Library]
  Root --> Playback[Playback Engine]
  Root --> Audio[Audio Engine]
  Root --> Pitch[Pitch Detection Engine]
  Root --> Store[Persistence]
  UI --> Practice[Practice Engine]
  UI --> Roll[Piano Roll Renderer]
  Roll --> Music[Music Data]
  Library --> Music
  Practice --> Music
  Practice --> Progress[Progress Tracking]
  Progress --> Ports[Contracts]
  Practice --> Ports
  Playback --> Ports
  Playback --> Music
  Audio --> Ports
  Pitch --> Ports
  Store --> Ports
  Music --> Ports
  Audio --> AV[AVFAudio]
  Store --> DB[SwiftData]
```

App Core khởi tạo và truyền các triển khai thật vào nơi dùng. Contracts chứa kiểu giá trị chung và giao diện độc lập nền tảng. Lesson và Timeline khai báo ở đây, Music Data kiểm soát cách tạo hợp lệ. UI nhận danh mục qua App Core. Subscription và Analytics chưa tham gia đồ thị.

Đảo chiều phụ thuộc nghĩa là Practice gọi PlaybackPort, Playback triển khai cổng đó và báo ended qua luồng sự kiện mà không cần nhập Practice. Build và test riêng gói Swift gồm Contracts, Music Data, Pitch, Progress và Practice. Cấm import SwiftUI, AVFAudio, SwiftData và StoreKit trong gói. Kiểm tra vòng phụ thuộc giữa thư mục cùng target khi duyệt mã.
