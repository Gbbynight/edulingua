# CHANGELOG

## [0.5.0] – 15/12/2026 – Giai đoạn 4 (đợt 2): Báo cáo kết quả cho Giáo viên
### Thêm
- Trang **Kết quả bài thi của lớp** (`/teacher/classes/[id]/results`): chọn đề, sĩ số đã nộp, tỷ lệ hoàn thành, điểm TB (cao nhất), danh sách chưa làm, phổ điểm, 3 câu nhiều học sinh sai, tỷ lệ đúng từng câu, bảng điểm từng học sinh (số lượt, cao nhất, gần nhất, thời gian, tự nộp khi hết giờ).
- **Xuất Excel** 3 trang tính (Tổng hợp, Theo câu hỏi, Chi tiết Đ/S từng câu), khổ A4 ngang; **In / Lưu PDF** bằng hộp thoại in của trình duyệt (ẩn thanh điều hướng khi in). Ghi nhật ký `report.export`.
- Giáo viên **xem bài làm chi tiết** của học sinh trong lớp mình (chỉ đọc).
- Bài giao đề HSG hiển thị **“Đã nộp x/y học sinh”** (chỉ tính lượt nộp sau thời điểm giao) và liên kết tới kết quả.
- API: `GET /teacher/classes/:id/report?exam=&format=json|xlsx`, `GET /teacher/classes/:id/attempts/:attemptId`.

### Bảo mật
- Báo cáo & bài làm kiểm tra phạm vi lớp: giáo viên khác → 404; học sinh đã rời lớp → giáo viên không xem được nữa; học sinh gọi API → 403.
- Thêm thư viện `exceljs`; ghi đè `unzipper ≥0.12.5` (lỗ hổng mức cao Zip Slip) và `uuid ≥11.1.1`. Còn cảnh báo mức trung bình của `glob` (phụ thuộc gián tiếp, không dùng với dữ liệu người dùng).

## [0.4.0] – 15/12/2026 – Giai đoạn 4 (đợt 1): Ôn HSG, Flashcard
### Thêm
- **Ôn luyện HSG làm bài thật**: phòng thi chế độ tập trung `/exam/[id]`, đồng hồ theo giờ server, bảng câu hỏi, tự lưu sau mỗi câu (server + IndexedDB trên máy), tiếp tục khi tải lại trang, đồng bộ lại khi có mạng, hộp xác nhận nộp bài, tự nộp khi hết giờ.
- Chấm tự động trắc nghiệm & điền từ, quy đổi điểm hệ 10, trang kết quả kèm đáp án đúng và giải thích từng câu.
- **Kho câu làm sai** (Mistake Bank): tự thêm câu sai, đếm số lần sai, tự rời kho khi làm đúng ở lần sau.
- Lịch sử làm bài, điểm cao nhất, số lượt trên thẻ đề.
- 24 câu hỏi mẫu tự biên soạn cho 2 đề HSG6-01, HSG8-01 (trạng thái chờ giáo viên rà soát).
- **Flashcard ôn tập**: lật thẻ, Nhớ/Chưa nhớ cập nhật lịch 1-3-7-30 ngày, chế độ ôn sớm.
- Quyền mới `exam.take` (chỉ Học sinh); migration `0001_hsg_exam_engine` (exam_questions, exam_attempts, mistake_entries).
- API: `POST /exams/:code/attempts`, `GET|PATCH /attempts/:id`, `POST /attempts/:id/submit`, `GET /mistakes`, `POST /notebook/review`.

### Sửa
- Thanh menu xuống dòng ở màn hình ~1150px: nhãn ngắn 1 dòng ở cỡ vừa, nhãn đầy đủ từ 1280px.
- Lỗi số "bài tập còn hạn" trên thẻ lớp của giáo viên luôn bằng 0 (truy vấn con tham chiếu nhầm cột `id`) – đã có test hồi quy.
- Chặng "Đề HSG" trên trang chủ phản ánh đề đã mở và số bài đã nộp.

## [0.3.0] – 15/12/2026 – Giai đoạn 3: Nền tảng
### Thêm
- Next.js 16 + TypeScript + Tailwind v4; token Design System Adventure Path; font tự host (Be Vietnam Pro, Plus Jakarta Sans, JetBrains Mono, Noto Sans Mono cho IPA).
- PostgreSQL + Drizzle: 13 bảng (users, sessions, audit_logs, classes, class_members, assignments, speaking_topics, speaking_topic_levels, stories, exam_sets, dictionary_entries, notebook_entries, learning_activities), migration `0000_init`.
- Xác thực phiên cookie httpOnly + Argon2id, khóa tạm sau 5 lần sai, RBAC 3 vai trò, chống CSRF theo Origin, header bảo mật, nhật ký hệ thống.
- Trang: landing, đăng nhập, đăng ký, trang chủ học sinh, 4 hub phân hệ, chi tiết chủ đề nói, sổ tay, không gian giáo viên (lớp, giao bài), Admin (tài khoản, nhật ký, ma trận RBAC), forbidden, 404, privacy.
- 15 endpoint REST `/api/v1`.
- Seed: 5 tài khoản thử nghiệm, lớp mẫu, 3 chủ đề nói, 5 truyện (khung), 10 đề (khung), 125 mục từ điển.
- Script tải & nén ảnh Stitch (`npm run assets:fetch`); ảnh nhúng base64 → WebP.
- Kiểm thử: 34 unit, 10 integration, 17 E2E (desktop + mobile 390px).
- Tài liệu: CLAUDE.md, README, PROGRESS, docs/* (audit, traceability, architecture, plan, acceptance, test report, deployment).

### Điều chỉnh so với Stitch
Xem `docs/PROJECT-AUDIT.md` mục 3 (bỏ chọn vai trò khi đăng nhập, bỏ nút Google chưa cấu hình, thay truyện có bản quyền, bỏ số liệu cứng…).
