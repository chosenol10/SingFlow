# ARC02 · Chat 03 · REVIEW_REQUIRED

## A. Hiểu dự án
WEB01 phát mẫu bằng Web Audio. Bản 03 cần đo giọng thật để so hai lượt theo [GOAL](../GOAL.md).

## B. Phần đã làm
Rà hợp đồng và viết [03.md](03.md) cùng báo cáo này. Không sửa mã, ADR hoặc bảng việc.

## C. Vấn đề
P0 trước khi dùng kết quả hai lượt. Điểm web dùng giọng dựng và thiếu định danh chữ, điểm câu mất thông tin về hướng. P1 khi tích hợp. Hai trường offset khác nghĩa và quy tắc xử lý đuôi chưa đồng nhất. Đây là rủi ro hợp đồng, chưa phải lỗi đo trên máy.

## D. Xác minh
Windows, Node v24.19.0. Kiểm tra bằng git status -sb, git rev-parse HEAD, Get-FileHash PROTOTYPE/index.html và Get-Command swift,xcodebuild. Không thấy hai công cụ trên PATH. Kiểm kê git ls-files --cached --others --exclude-standard không thấy .swift hoặc project.pbxproj.

| ID | Phạm vi và kỳ vọng | Thực tế |
|---|---|---|
| W1 | Gọi trực tiếp hàm HTML với đồng hồ giả. Vị trí 2000 → 2000 → 2500 ms, nghỉ tại 4400, nốt 4 tại 4600, chữ ngân chung, thiếu giọng tại 3000 | PASS đúng các giá trị. Chỉ thử hàm, chưa bấm nút |
| M1 | Mô hình đề xuất với trễ ±40 ms cùng ra 2000 ms. Chỉ B/1 được nhận. Lượt đầu đủ phủ, lượt sau 59% và 60%, sai số hằng −90 rồi −60 | PASS 2000, 2000, false/false/true, null/30 cents. Mô hình độc lập, không chạy bộ chấm thật |
| N1 | Dừng mic, bỏ callback cũ, hai lượt và xóa PCM trên máy | BLOCKED thiếu build, máy và đường âm. Chưa xác minh KT01–04, BM01–03, PL01 |

## E. Bằng chứng và tái hiện
HEAD 5db665c, nhánh docs/U01-practice. HTML trong workspace đổi trong lúc rà. Dùng bản có SHA-256 2C61F4F14AECEEB5ABDF57C078A0A8E674F06773E15DE97BAAA8045F66F9E6A6. Lệnh PowerShell từ gốc repo chỉ dành cho HTML cục bộ đã rà. Kết quả stdout là WEB helpers PASS | D02 model PASS.

~~~powershell
@'
const fs=require('node:fs'),assert=require('node:assert/strict')
const html=fs.readFileSync('PROTOTYPE/index.html','utf8')
const line=p=>html.split(/\r?\n/).find(x=>x.startsWith(p))
const body=[line('const starts='),line('function position('),
 html.slice(html.indexOf('function noteAt('),html.indexOf('function draw('))].join('\n')
const read=new Function('context','anchor','offset','speed','caseId',body+
 '\nreturn [position(),noteAt(4400),noteAt(4600),word(1)===word(2),voice(3000,0)]')
assert.deepEqual(read({currentTime:7},5,1000,.5,1),[2000,-1,4,true,null])
assert.equal(read({currentTime:12},12,2000,.5,2)[0],2000)
assert.equal(read({currentTime:13},12,2000,.5,2)[0],2500)
const map=(t,d)=>1000+(t-5000-d)*.5
assert.deepEqual([map(7040,40),map(6960,-40)],[2000,2000])
const accepts=(id,e)=>id==='B'&&e===1
assert.deepEqual([accepts('A',1),accepts('B',0),accepts('B',1)],[false,false,true])
const gain=(a,b,n)=>n/100<.6?null:Math.abs(a)-Math.abs(b)
assert.deepEqual([gain(-90,-60,59),gain(-90,-60,60)],[null,30])
console.log('WEB helpers PASS | D02 model PASS')
'@ | node
~~~

## F. Cải tiến
Áp dụng contract-first, chỉ rõ chủ từng dữ liệu và phân biệt nil do thiếu giọng với lỗi thiết bị. Dùng lại W1 và M1 làm đầu vào cho test tích hợp sau khi duyệt.

## G. Tồn đọng
Chưa chạy UI, hồi quy trình duyệt, build Swift hay kiểm tra riêng tư trên máy. Không chạy check.cjs hoặc ghi ảnh ngoài phạm vi. Kết quả web chỉ áp dụng cho bản đã băm.

## H. Tiếp theo
05 và 07 xác nhận quy tắc cuối câu. 06 thử độc lập hai lượt, 08 và 09 đối chiếu hồi quy trên cùng HTML sau thay đổi của 02. 00 trình PO các điểm mở trong [D02](03.md).
