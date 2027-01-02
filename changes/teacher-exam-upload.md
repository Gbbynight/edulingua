---
type: minor
title: Đăng đề dành cho giáo viên
---
- Giáo viên tự đăng đề từ file Word: chọn file đề và đáp án, hệ thống tách câu hỏi, ghép đáp án, báo rõ câu thiếu hoặc cần kiểm tra. Có thêm ba cách khác: sao chép và dán, soạn trực tiếp (có khung 20 câu và khung HSG 105 câu), nhân bản đề có sẵn.
- Màn hình đối chiếu đề gốc với kết quả nhận diện; sửa, thêm, xóa, gộp, tách, đổi dạng câu, thêm hình và bài nghe, hoàn tác.
- Xem trước như học sinh, làm thử, xem khổ điện thoại, trình chiếu thử. Tự lưu nháp, khôi phục khi mất mạng, không ghi đè bản mới hơn.
- Mục “Đề của tôi”, đề Word mẫu, đáp án mẫu và trang hướng dẫn bằng hình ảnh. Đề luôn riêng tư, học sinh và giáo viên khác không xem được.
- Cần chạy migration `0018_teacher_exams` (chỉ thêm hai bảng mới, không sửa bảng cũ; file SQL: `docs/sql/nang-cap-0018.sql`) **trước** khi đưa mã lên web. Không cần `db:update-content`.

## PROGRESS
- **Đã làm:** Giai đoạn 2 của chức năng Đăng đề: bộ đọc Word, bảng `teacher_exams` và `teacher_exam_files`, quyền `exam.author`, API `/api/v1/teacher/exams`, giao diện 3 bước, tài liệu `docs/TEACHER-EXAM.md`.
- **Đã kiểm tra:** lint, typecheck, 4.322 kiểm thử unit và integration, build, 190 kiểm thử E2E (máy tính và khổ điện thoại 390px) đều đạt. Chạy thật bộ đọc trên 10 bộ đề HSG 105 câu kèm đáp án (ở máy phát triển, không đưa lên GitHub): tách đủ 1.050 câu, 1.026 câu đủ đáp án, các câu còn lại được báo để giáo viên kiểm tra. Rà soát độc lập hai lần.
- **Còn thiếu:** giao đề cho lớp, chấm điểm, kho chung và phiên bản (Giai đoạn 3); AI (Giai đoạn 4); chưa thử trên điện thoại thật và chưa có giáo viên dùng thử.
