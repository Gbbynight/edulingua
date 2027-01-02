---
type: minor
title: Giao đề giáo viên soạn, chấm điểm, trình chiếu, kho đề chung
---
- Giáo viên giao đề mình soạn cho một hoặc nhiều lớp, kiểu Tự luyện hoặc Kiểm tra: đặt thời gian, số lượt, giờ mở, hạn nộp, đảo câu, đảo phương án và lúc công bố đáp án. Đổi hạn, thu bài, mở lại bài khi cần.
- Học sinh có mục “Bài thầy cô giao”: tự lưu, làm tiếp khi mất mạng, nghe theo số lượt, đếm số từ, ghi âm câu nói, xem câu đúng, sai, chưa làm, làm lại câu sai. Đáp án chỉ mở đúng lúc giáo viên cho phép.
- Máy chấm trắc nghiệm, điền từ; giáo viên chấm tự luận, câu nói theo tiêu chí, kèm nhận xét, sửa được điểm từng câu. Có thống kê câu sai nhiều và bảng điểm Excel.
- Trình chiếu chữa bài cho TV lớp học: toàn màn hình, cỡ chữ, chọn câu, hiện và ẩn đáp án, giải thích, dịch nghĩa, lời bài nghe, phím tắt. Không hiện tên học sinh.
- Lịch sử phiên bản: sửa đề sau khi giao không đổi bài làm và điểm cũ. Kho đề chung có quản trị viên duyệt, yêu cầu sửa, từ chối, thu hồi.
- Cần chạy migration `0019_teacher_exam_assign` (chỉ thêm năm bảng mới, không sửa bảng cũ; file SQL: `docs/sql/nang-cap-0019.sql`, chạy sau `nang-cap-0018.sql`) **trước** khi đưa mã lên web. Không cần `db:update-content`.

## PROGRESS
- **Đã làm:** Giai đoạn 3 của chức năng Đăng đề: năm bảng `teacher_exam_releases`, `teacher_exam_release_files`, `teacher_exam_assignments`, `teacher_exam_submissions`, `teacher_exam_recordings`; API giáo viên, học sinh, quản trị; tài liệu `docs/TEACHER-EXAM.md`.
- **Đã kiểm tra:** 4.361 kiểm thử unit, integration và 194 kiểm thử E2E đạt (1 kiểm thử E2E bỏ qua); lint, typecheck, build đạt. Một phiên rà soát độc lập nêu 2 lỗi nặng, 6 lỗi vừa, 14 lỗi nhỏ; đã sửa lỗi nặng, lỗi vừa và phần lớn lỗi nhỏ, có kiểm thử cho các lỗi chính.
- **Còn thiếu:** AI đọc đề và gợi ý (Giai đoạn 4); ngân hàng câu hỏi riêng; đưa câu sai của đề giáo viên vào Smart Review; chưa thử trên điện thoại thật, TV thật và chưa có giáo viên dùng thử.
