---
type: minor
title: AI hỗ trợ giáo viên soạn đề
---
- Trang soạn đề có phần “AI hỗ trợ soạn đề”: soát toàn bộ đề, bổ sung đáp án, viết lời giải chi tiết, gợi ý bài mẫu và tiêu chí chấm, nhận diện lại cấu trúc đề.
- AI khác đáp án của giáo viên thì hiện cả hai kèm lý do để giáo viên chọn. AI không tự sửa đề.
- “AI tạo đề tương tự”: lập bản nháp mới cùng khung, AI soạn nội dung mới cho cả đề, một phần hoặc một câu; báo chỗ trùng chữ với đề gốc và các đề đang có. Còn câu nguyên văn thì chưa giao được.
- Hiện số câu và chi phí dự kiến trước khi chạy, có tiến trình, làm tiếp được khi lỗi. Chặn chi phí ở mức 20 đô mỗi tháng cho cả trường.
- Có migration `0020_teacher_exam_ai` (thêm 2 bảng): chạy `docs/sql/nang-cap-0020.sql` trước khi đưa lên web. Không cần `db:update-content`. Cần khóa AI trong biến môi trường; chưa có khóa thì phần AI báo chưa bật, các chức năng khác như cũ.

## PROGRESS
- **Đã làm:** Giai đoạn 4 của chức năng Đăng đề: gọi AI của Anthropic từ máy chủ, sổ chi phí và trần tháng, gợi ý chờ duyệt, đề tương tự, trạng thái AI ở trang Kiểm tra cấu hình.
- **Đã kiểm tra:** kiểm thử đơn vị, tích hợp và trình duyệt với máy chủ AI giả lập (đáp án khác nhau, AI hỏng, hết ngân sách, bấm trùng, quyền truy cập, che thông tin cá nhân). Đã rà soát độc lập và sửa các lỗi tìm được.
- **Còn thiếu:** chưa gọi AI thật vì chưa có khóa, nên chưa đánh giá chất lượng câu trả lời và chi phí thực tế; AI chưa đọc hình, chưa nghe file tiếng, chưa chấm bài của học sinh.
