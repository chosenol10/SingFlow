# SingFlow · Đợt 02

Đã gửi 10 nhiệm vụ sau khi xác minh role trên main tại 5db665c. Trạng thái ban đầu là đã giao, chưa nghiệm thu. Phiếu bên dưới ghi lại phạm vi thực tế đã gửi.

## Thứ tự tích hợp

1. 00 tổng hợp điểm chặn. 01 cập nhật yêu cầu theo D01. 03 ghi đề xuất D02 để PO xem xét. 04 kiểm kê điều kiện build độc lập.
2. 02 làm rõ trạng thái mô phỏng. 05 thử đo F0, 06 kiểm tra quy tắc hai lượt độc lập. Cả hai thử nghiệm chưa kết nối với mic.
3. 07 kiểm tra quyền riêng tư, 08 chạy bộ hồi quy, 09 đánh giá bản WEB01. Chạy lại kiểm thử trên cùng bản HTML sau thay đổi của 02 trước khi kết luận.
4. Đối chiếu report-00.md đến report-09.md với bằng chứng. Giữ BLOCKED cho các phần còn thiếu. Chưa cho phép phát hành hoặc đổi kiến trúc.

## Chat 00

1. Task Information — PM02 · Chat 00 — Project Manager · P0 · nguồn chat điều phối SingFlow → Chat 00 — Project Manager.
2. Objective — Tổng hợp 10 kết quả cũ thành bảng chặn và quyết định cần PO chốt, chỉ rõ đầu vào nào thực sự chặn WEB so với I01. Lập thứ tự tích hợp đợt này.
3. Context — Chủ dự án yêu cầu triển khai swarm. Role đã lên main 5db665c. Đây là nhiệm vụ mới, phạm vi riêng của đợt trước đã kết thúc. Bắt đầu làm ngay.
4. Input — Đọc AGENTS.md, docs/AUTONOMOUS_ROLE.md, docs/dispatch/results/00.md, docs/GOAL.md, docs/PROJECT_OVERVIEW.md, docs/DEVELOPMENT_ENVIRONMENT.md và nguồn liên quan trong workspace hiện tại.
5. Requirements — Thực hiện phần độc lập ngay, kiểm tra thực tế, giữ nguyên công việc song song. Nếu thiếu đầu vào báo BLOCKED từng phần.
6. Constraints — Chỉ được ghi docs/swarm02/00.md và docs/swarm02/report-00.md. Không đổi nhánh, commit, push, gửi tiếp, chạy tác vụ ngoài phạm vi, chi phí, phát hành hay ghi đè kết quả chat khác. Không sửa ROADMAP chung. Script check.cjs cần SINGFLOW_SCREENSHOT trỏ riêng vào phạm vi được giao.
7. Acceptance Criteria — Mỗi chặn có người xử lý, điều kiện mở khóa và nguồn. Không tự duyệt.
8. Deliverables — docs/swarm02/00.md và báo cáo ngắn A–H trong docs/swarm02/report-00.md, trả trạng thái tại chat.
9. Verification — Ghi lệnh, kết quả, đường dẫn bằng chứng, phân biệt giả lập và máy thật.
10. Questions — Nêu quyết định còn thiếu kèm người gỡ chặn, không tự suy đoán.

## Chat 01

1. Task Information — BA02 · Chat 01 — Product & Business Analyst · P0 · nguồn chat điều phối SingFlow → Chat 01 — Product & Business Analyst.
2. Objective — Đồng bộ PRD với D01 đã được PO xác nhận. Giữ học mẫu 01–02, đưa tự sửa cùng chữ sau hai lượt vào 03. Giữ nội dung khác của người dùng và phân biệt ngưỡng đề xuất.
3. Context — Chủ dự án yêu cầu triển khai swarm. Role đã lên main 5db665c. Đây là nhiệm vụ mới, phạm vi riêng của đợt trước đã kết thúc. Bắt đầu làm ngay.
4. Input — Đọc AGENTS.md, docs/AUTONOMOUS_ROLE.md, docs/dispatch/results/01.md, docs/GOAL.md, docs/PROJECT_OVERVIEW.md, docs/DEVELOPMENT_ENVIRONMENT.md và nguồn liên quan trong workspace hiện tại.
5. Requirements — Thực hiện phần độc lập ngay, kiểm tra thực tế, giữ nguyên công việc song song. Nếu thiếu đầu vào báo BLOCKED từng phần.
6. Constraints — Chỉ được ghi docs/PRD.md và docs/swarm02/report-01.md. Không đổi nhánh, commit, push, gửi tiếp, chạy tác vụ ngoài phạm vi, chi phí, phát hành hay ghi đè kết quả chat khác. Không sửa ROADMAP chung. Script check.cjs cần SINGFLOW_SCREENSHOT trỏ riêng vào phạm vi được giao.
7. Acceptance Criteria — Rà mâu thuẫn trong PRD, ghi diff và đối chiếu GOAL. Không tự chốt phạm vi khác.
8. Deliverables — docs/PRD.md và báo cáo ngắn A–H trong docs/swarm02/report-01.md, trả trạng thái tại chat.
9. Verification — Ghi lệnh, kết quả, đường dẫn bằng chứng, phân biệt giả lập và máy thật.
10. Questions — Nêu quyết định còn thiếu kèm người gỡ chặn, không tự suy đoán.

## Chat 02

1. Task Information — UX02 · Chat 02 — UI/UX Designer · P0 · nguồn chat điều phối SingFlow → Chat 02 — UI/UX Designer.
2. Objective — Cải thiện trực tiếp khả năng nhận biết chế độ mô phỏng trong PROTOTYPE/index.html. Hiển thị rõ trước khi hát và khi xem điểm rằng chưa dùng mic thật. Giữ các nút và luồng đang hoạt động, không thay đổi DSP.
3. Context — Chủ dự án yêu cầu triển khai swarm. Role đã lên main 5db665c. Đây là nhiệm vụ mới, phạm vi riêng của đợt trước đã kết thúc. Bắt đầu làm ngay.
4. Input — Đọc AGENTS.md, docs/AUTONOMOUS_ROLE.md, docs/dispatch/results/02.md, docs/GOAL.md, docs/PROJECT_OVERVIEW.md, docs/DEVELOPMENT_ENVIRONMENT.md và nguồn liên quan trong workspace hiện tại.
5. Requirements — Thực hiện phần độc lập ngay, kiểm tra thực tế, giữ nguyên công việc song song. Nếu thiếu đầu vào báo BLOCKED từng phần.
6. Constraints — Chỉ được ghi PROTOTYPE/index.html, test-results/swarm02/02/ và docs/swarm02/report-02.md. Không đổi nhánh, commit, push, gửi tiếp, chạy tác vụ ngoài phạm vi, chi phí, phát hành hay ghi đè kết quả chat khác. Không sửa ROADMAP chung. Script check.cjs cần SINGFLOW_SCREENSHOT trỏ riêng vào phạm vi được giao.
7. Acceptance Criteria — Chạy kiểm thử UI hiện có, kiểm tra 320/390px, lưu ảnh thật. Dùng SINGFLOW_SCREENSHOT riêng.
8. Deliverables — PROTOTYPE/index.html, test-results/swarm02/02/ và báo cáo ngắn A–H trong docs/swarm02/report-02.md, trả trạng thái tại chat.
9. Verification — Ghi lệnh, kết quả, đường dẫn bằng chứng, phân biệt giả lập và máy thật.
10. Questions — Nêu quyết định còn thiếu kèm người gỡ chặn, không tự suy đoán.

## Chat 03

1. Task Information — ARC02 · Chat 03 — Software Architect · P0 · nguồn chat điều phối SingFlow → Chat 03 — Software Architect.
2. Objective — Rà hợp đồng dữ liệu giữa timeline mẫu, đo giọng và kết quả hai lượt. Đề xuất bản quyết định D02 ngắn gọn, gồm ranh giới web thử nghiệm và native, phép đổi thời gian, khung cũ, quyền điều phối.
3. Context — Chủ dự án yêu cầu triển khai swarm. Role đã lên main 5db665c. Đây là nhiệm vụ mới, phạm vi riêng của đợt trước đã kết thúc. Bắt đầu làm ngay.
4. Input — Đọc AGENTS.md, docs/AUTONOMOUS_ROLE.md, docs/dispatch/results/03.md, docs/GOAL.md, docs/PROJECT_OVERVIEW.md, docs/DEVELOPMENT_ENVIRONMENT.md và nguồn liên quan trong workspace hiện tại.
5. Requirements — Thực hiện phần độc lập ngay, kiểm tra thực tế, giữ nguyên công việc song song. Nếu thiếu đầu vào báo BLOCKED từng phần.
6. Constraints — Chỉ được ghi docs/swarm02/03.md và docs/swarm02/report-03.md. Không đổi nhánh, commit, push, gửi tiếp, chạy tác vụ ngoài phạm vi, chi phí, phát hành hay ghi đè kết quả chat khác. Không sửa ROADMAP chung. Script check.cjs cần SINGFLOW_SCREENSHOT trỏ riêng vào phạm vi được giao.
7. Acceptance Criteria — Truy vết một ca tạm dừng, đổi lượt, thiếu mẫu. Liệt kê chỗ khác nhau giữa các tài liệu, không duyệt thay PO.
8. Deliverables — docs/swarm02/03.md và báo cáo ngắn A–H trong docs/swarm02/report-03.md, trả trạng thái tại chat.
9. Verification — Ghi lệnh, kết quả, đường dẫn bằng chứng, phân biệt giả lập và máy thật.
10. Questions — Nêu quyết định còn thiếu kèm người gỡ chặn, không tự suy đoán.

## Chat 04

1. Task Information — I01-CHECK · Chat 04 — iOS Developer · P0 · nguồn chat điều phối SingFlow → Chat 04 — iOS Developer.
2. Objective — Viết công cụ Node chỉ đọc kiểm tra điều kiện đầu vào bản iOS 01 tại máy cục bộ. Phân biệt Swift, Xcode, dự án và tài nguyên bài. Không truy cập bí mật, không tạo Xcode project.
3. Context — Chủ dự án yêu cầu triển khai swarm. Role đã lên main 5db665c. Đây là nhiệm vụ mới, phạm vi riêng của đợt trước đã kết thúc. Bắt đầu làm ngay.
4. Input — Đọc AGENTS.md, docs/AUTONOMOUS_ROLE.md, docs/dispatch/results/04.md, docs/GOAL.md, docs/PROJECT_OVERVIEW.md, docs/DEVELOPMENT_ENVIRONMENT.md và nguồn liên quan trong workspace hiện tại.
5. Requirements — Thực hiện phần độc lập ngay, kiểm tra thực tế, giữ nguyên công việc song song. Nếu thiếu đầu vào báo BLOCKED từng phần.
6. Constraints — Chỉ được ghi tools/ios-preflight.cjs, tools/ios-preflight.test.cjs, test-results/swarm02/04/ và docs/swarm02/report-04.md. Không đổi nhánh, commit, push, gửi tiếp, chạy tác vụ ngoài phạm vi, chi phí, phát hành hay ghi đè kết quả chat khác. Không sửa ROADMAP chung. Script check.cjs cần SINGFLOW_SCREENSHOT trỏ riêng vào phạm vi được giao.
7. Acceptance Criteria — Chạy test trường hợp thiếu và đủ bằng dữ liệu test riêng, chạy kiểm kê thật trên Windows. Không kết luận ký hoặc quyền bài chỉ từ file.
8. Deliverables — tools/ios-preflight.cjs, tools/ios-preflight.test.cjs, test-results/swarm02/04/ và báo cáo ngắn A–H trong docs/swarm02/report-04.md, trả trạng thái tại chat.
9. Verification — Ghi lệnh, kết quả, đường dẫn bằng chứng, phân biệt giả lập và máy thật.
10. Questions — Nêu quyết định còn thiếu kèm người gỡ chặn, không tự suy đoán.

## Chat 05

1. Task Information — DSP02 · Chat 05 — Audio Engineer · P0 · nguồn chat điều phối SingFlow → Chat 05 — Audio Engineer.
2. Objective — Tạo thực nghiệm đo F0 đơn âm độc lập bằng JS thuần trong phòng thử web. Xuất hàm estimatePitch(samples,sampleRate) nhận Float32Array trả Hz hoặc null. Không truy cập mic. Không sửa kiến trúc iOS.
3. Context — Chủ dự án yêu cầu triển khai swarm. Role đã lên main 5db665c. Đây là nhiệm vụ mới, phạm vi riêng của đợt trước đã kết thúc. Bắt đầu làm ngay.
4. Input — Đọc AGENTS.md, docs/AUTONOMOUS_ROLE.md, docs/dispatch/results/05.md, docs/GOAL.md, docs/PROJECT_OVERVIEW.md, docs/DEVELOPMENT_ENVIRONMENT.md và nguồn liên quan trong workspace hiện tại.
5. Requirements — Thực hiện phần độc lập ngay, kiểm tra thực tế, giữ nguyên công việc song song. Nếu thiếu đầu vào báo BLOCKED từng phần.
6. Constraints — Chỉ được ghi PROTOTYPE/lab/pitch.cjs, PROTOTYPE/lab/pitch.test.cjs, test-results/swarm02/05/ và docs/swarm02/report-05.md. Không đổi nhánh, commit, push, gửi tiếp, chạy tác vụ ngoài phạm vi, chi phí, phát hành hay ghi đè kết quả chat khác. Không sửa ROADMAP chung. Script check.cjs cần SINGFLOW_SCREENSHOT trỏ riêng vào phạm vi được giao.
7. Acceptance Criteria — Chạy node:test với sóng sin 110/220/440/880 Hz ở 44100 và 48000 Hz, im lặng, nhiễu, khung ngắn. Ghi số đo cents thực tế và giới hạn.
8. Deliverables — PROTOTYPE/lab/pitch.cjs, PROTOTYPE/lab/pitch.test.cjs, test-results/swarm02/05/ và báo cáo ngắn A–H trong docs/swarm02/report-05.md, trả trạng thái tại chat.
9. Verification — Ghi lệnh, kết quả, đường dẫn bằng chứng, phân biệt giả lập và máy thật.
10. Questions — Nêu quyết định còn thiếu kèm người gỡ chặn, không tự suy đoán.

## Chat 06

1. Task Information — QA02 · Chat 06 — QA & Testing Engineer · P0 · nguồn chat điều phối SingFlow → Chat 06 — QA & Testing Engineer.
2. Objective — Viết kiểm thử độc lập cho điều kiện tự sửa cùng chữ sau hai lượt theo GOAL bằng Node. Tạo bộ ca biên và đáp án tính độc lập dùng cho kiểm tra về sau. Không phụ thuộc mã 05.
3. Context — Chủ dự án yêu cầu triển khai swarm. Role đã lên main 5db665c. Đây là nhiệm vụ mới, phạm vi riêng của đợt trước đã kết thúc. Bắt đầu làm ngay.
4. Input — Đọc AGENTS.md, docs/AUTONOMOUS_ROLE.md, docs/dispatch/results/06.md, docs/GOAL.md, docs/PROJECT_OVERVIEW.md, docs/DEVELOPMENT_ENVIRONMENT.md và nguồn liên quan trong workspace hiện tại.
5. Requirements — Thực hiện phần độc lập ngay, kiểm tra thực tế, giữ nguyên công việc song song. Nếu thiếu đầu vào báo BLOCKED từng phần.
6. Constraints — Chỉ được ghi docs/qa/two-takes.test.cjs, test-results/swarm02/06/ và docs/swarm02/report-06.md. Không đổi nhánh, commit, push, gửi tiếp, chạy tác vụ ngoài phạm vi, chi phí, phát hành hay ghi đè kết quả chat khác. Không sửa ROADMAP chung. Script check.cjs cần SINGFLOW_SCREENSHOT trỏ riêng vào phạm vi được giao.
7. Acceptance Criteria — Chạy node --test, phân biệt đúng hướng, thiếu độ phủ, đổi chữ, mức giảm sát ngưỡng và sai dấu. Ghi rõ đây là kiểm chứng quy tắc đề xuất.
8. Deliverables — docs/qa/two-takes.test.cjs, test-results/swarm02/06/ và báo cáo ngắn A–H trong docs/swarm02/report-06.md, trả trạng thái tại chat.
9. Verification — Ghi lệnh, kết quả, đường dẫn bằng chứng, phân biệt giả lập và máy thật.
10. Questions — Nêu quyết định còn thiếu kèm người gỡ chặn, không tự suy đoán.

## Chat 07

1. Task Information — SEC02 · Chat 07 — Security & Compliance Engineer · P0 · nguồn chat điều phối SingFlow → Chat 07 — Security & Compliance Engineer.
2. Objective — Kiểm tra phòng thủ quyền riêng tư bản HTML hiện có. Tạo regression test Playwright xác nhận luồng mô phỏng không gọi mic thật, không gửi HTTP, không lưu giọng. Chỉ chạy ứng dụng cục bộ.
3. Context — Chủ dự án yêu cầu triển khai swarm. Role đã lên main 5db665c. Đây là nhiệm vụ mới, phạm vi riêng của đợt trước đã kết thúc. Bắt đầu làm ngay.
4. Input — Đọc AGENTS.md, docs/AUTONOMOUS_ROLE.md, docs/dispatch/results/07.md, docs/GOAL.md, docs/PROJECT_OVERVIEW.md, docs/DEVELOPMENT_ENVIRONMENT.md và nguồn liên quan trong workspace hiện tại.
5. Requirements — Thực hiện phần độc lập ngay, kiểm tra thực tế, giữ nguyên công việc song song. Nếu thiếu đầu vào báo BLOCKED từng phần.
6. Constraints — Chỉ được ghi docs/qa/privacy-local.cjs, test-results/swarm02/07/ và docs/swarm02/report-07.md. Không đổi nhánh, commit, push, gửi tiếp, chạy tác vụ ngoài phạm vi, chi phí, phát hành hay ghi đè kết quả chat khác. Không sửa ROADMAP chung. Script check.cjs cần SINGFLOW_SCREENSHOT trỏ riêng vào phạm vi được giao.
7. Acceptance Criteria — Thử nghe, từ chối và cho phép mô phỏng, lưu log không có dữ liệu cá nhân. Nêu rõ giới hạn quan sát.
8. Deliverables — docs/qa/privacy-local.cjs, test-results/swarm02/07/ và báo cáo ngắn A–H trong docs/swarm02/report-07.md, trả trạng thái tại chat.
9. Verification — Ghi lệnh, kết quả, đường dẫn bằng chứng, phân biệt giả lập và máy thật.
10. Questions — Nêu quyết định còn thiếu kèm người gỡ chặn, không tự suy đoán.

## Chat 08

1. Task Information — OPS02 · Chat 08 — Release & DevOps Engineer · P0 · nguồn chat điều phối SingFlow → Chat 08 — Release & DevOps Engineer.
2. Objective — Tạo một lệnh PowerShell chạy tuần tự bốn bộ kiểm thử hiện có trong docs/DEVELOPMENT_ENVIRONMENT.md. Giữ mã lỗi, log và ảnh trong thư mục kết quả mới. Không cài dependency.
3. Context — Chủ dự án yêu cầu triển khai swarm. Role đã lên main 5db665c. Đây là nhiệm vụ mới, phạm vi riêng của đợt trước đã kết thúc. Bắt đầu làm ngay.
4. Input — Đọc AGENTS.md, docs/AUTONOMOUS_ROLE.md, docs/dispatch/results/08.md, docs/GOAL.md, docs/PROJECT_OVERVIEW.md, docs/DEVELOPMENT_ENVIRONMENT.md và nguồn liên quan trong workspace hiện tại.
5. Requirements — Thực hiện phần độc lập ngay, kiểm tra thực tế, giữ nguyên công việc song song. Nếu thiếu đầu vào báo BLOCKED từng phần.
6. Constraints — Chỉ được ghi tools/verify-prototype.ps1, test-results/swarm02/08/ và docs/swarm02/report-08.md. Không đổi nhánh, commit, push, gửi tiếp, chạy tác vụ ngoài phạm vi, chi phí, phát hành hay ghi đè kết quả chat khác. Không sửa ROADMAP chung. Script check.cjs cần SINGFLOW_SCREENSHOT trỏ riêng vào phạm vi được giao.
7. Acceptance Criteria — Chạy thật, kiểm tra thiếu dependency báo lỗi rõ. Không ghi đè ảnh gốc hoặc bằng chứng trước.
8. Deliverables — tools/verify-prototype.ps1, test-results/swarm02/08/ và báo cáo ngắn A–H trong docs/swarm02/report-08.md, trả trạng thái tại chat.
9. Verification — Ghi lệnh, kết quả, đường dẫn bằng chứng, phân biệt giả lập và máy thật.
10. Questions — Nêu quyết định còn thiếu kèm người gỡ chặn, không tự suy đoán.

## Chat 09

1. Task Information — REV03 · Chat 09 — Independent Reviewer · P0 · nguồn chat điều phối SingFlow → Chat 09 — Independent Reviewer.
2. Objective — Rà độc lập bản WEB01, test-results/summary.md và các bài test hiện có. Tìm sai khác giữa tuyên bố và bằng chứng, thử tái hiện cục bộ. Tách giới hạn đo thời gian nội bộ khỏi độ trễ vật lý.
3. Context — Chủ dự án yêu cầu triển khai swarm. Role đã lên main 5db665c. Đây là nhiệm vụ mới, phạm vi riêng của đợt trước đã kết thúc. Bắt đầu làm ngay.
4. Input — Đọc AGENTS.md, docs/AUTONOMOUS_ROLE.md, docs/dispatch/results/09.md, docs/GOAL.md, docs/PROJECT_OVERVIEW.md, docs/DEVELOPMENT_ENVIRONMENT.md và nguồn liên quan trong workspace hiện tại.
5. Requirements — Thực hiện phần độc lập ngay, kiểm tra thực tế, giữ nguyên công việc song song. Nếu thiếu đầu vào báo BLOCKED từng phần.
6. Constraints — Chỉ được ghi docs/swarm02/09.md, test-results/swarm02/09/ và docs/swarm02/report-09.md. Không đổi nhánh, commit, push, gửi tiếp, chạy tác vụ ngoài phạm vi, chi phí, phát hành hay ghi đè kết quả chat khác. Không sửa ROADMAP chung. Script check.cjs cần SINGFLOW_SCREENSHOT trỏ riêng vào phạm vi được giao.
7. Acceptance Criteria — Ghi phiên bản hoặc hash thực tế, bước tái hiện, mức độ, đề xuất kiểm tra lại. Không sửa sản phẩm hoặc tuyên bố duyệt phần chưa có.
8. Deliverables — docs/swarm02/09.md, test-results/swarm02/09/ và báo cáo ngắn A–H trong docs/swarm02/report-09.md, trả trạng thái tại chat.
9. Verification — Ghi lệnh, kết quả, đường dẫn bằng chứng, phân biệt giả lập và máy thật.
10. Questions — Nêu quyết định còn thiếu kèm người gỡ chặn, không tự suy đoán.
