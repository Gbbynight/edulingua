# Đăng đề dành cho giáo viên

Tài liệu cho người quản lý, bảo trì và trình bày chức năng. Giai đoạn 2: đọc đề, sửa, xem trước, lưu nháp.

## Giáo viên làm gì
1. Bấm **Đăng đề**, chọn một trong bốn cách: tải Word, dán, soạn trực tiếp, nhân bản.
2. Hệ thống tách câu và ghép đáp án. Giáo viên so với bản gốc, sửa câu được báo.
3. Xem trước như học sinh rồi lưu. Đề nằm trong **Đề của tôi**, chỉ người soạn xem được.

## Dữ liệu đi như thế nào
```
file Word ─ read-docx ─┐
                       ├─ Block[] (đoạn, bảng) ─ parse-exam ─ build-exam ─ nội dung đề ─ check-exam ─ báo lỗi
phần dán ─ html-blocks ┘                          parse-answers, answers-copy (đáp án)
```
Mọi nguồn được đổi về cùng một dạng `Block[]` trước khi nhận diện, nên sửa luật nhận diện ở một chỗ là áp dụng cho cả Word và phần dán.

| Tệp | Việc |
|---|---|
| `src/server/docx/` | Mở file .docx (thực chất là file nén chứa XML), đọc chữ, số thứ tự tự động, gạch chân, tô nền, bảng, hình. Không chạy macro, giới hạn dung lượng sau khi giải nén. |
| `src/lib/teacher-exam/parse-exam.ts` | Nhận ra mục lớn, phần, số câu, phương án, đoạn văn. |
| `src/lib/teacher-exam/parse-answers.ts` | Đọc đáp án dạng danh sách, bảng ngang, bảng dọc. |
| `src/lib/teacher-exam/answers-copy.ts` | Đọc đáp án khi file đáp án là bản chép của đề đã tô màu hoặc điền sẵn. |
| `src/lib/teacher-exam/build-exam.ts` | Ghép đáp án vào đúng câu, ghép bài nghe, điền thông tin đề. |
| `src/lib/teacher-exam/check-exam.ts` | Đếm câu đủ, thiếu đáp án, cần kiểm tra. Chạy cả trên trình duyệt và máy chủ. |
| `src/lib/teacher-exam/edit.ts` | Thao tác sửa đề (gộp, tách, chuyển, đổi dạng). |
| `src/server/services/teacher-exam.service.ts` | Toàn bộ nghiệp vụ trên máy chủ: quyền, lưu, file, nhân bản. |
| `src/app/api/v1/teacher/exams/` | Các đường gọi API, chỉ kiểm tra dữ liệu rồi chuyển cho service. |
| `src/components/teacher-exam/` | Giao diện. `Workspace` là khung 3 bước, `useExamDraft` lo tự lưu. |

## Nguyên tắc nhận diện
- **Không đoán đáp án.** Hai câu trùng số mà chỉ có một đáp án, đáp án không khớp phương án, phần đánh số lại không ghép chắc được: để trống và báo.
- **Ghép theo số câu**, không theo thứ tự dòng. Thiếu đáp án câu 34 thì câu 35 trở đi vẫn đúng.
- **File nhiều mã đề:** chỉ lấy đáp án của đúng mã ghi ở đầu đề. Đề không ghi mã thì để trống và báo.
- **Hai nguồn đáp án khác nhau** (tô màu trong đề và bảng đáp án): lấy nguồn sau và ghi chú ở câu đó để giáo viên kiểm tra.
- **Không bỏ qua im lặng.** Hình, đối tượng, đoạn không đọc được đều có lời nhắc.

## Cơ sở dữ liệu (migration `0018_teacher_exams`)
- `teacher_exams`: thông tin đề, `content` (câu hỏi kèm đáp án), `original` (bản gốc rút gọn để đối chiếu), `version` (chống ghi đè), `client_key` (chống tạo trùng).
- `teacher_exam_files`: file tải lên. Nội dung file nằm ở kho lưu trữ riêng tư, thư mục `teacher-exams/`.

File SQL để dán vào Supabase: `docs/sql/nang-cap-0018.sql` (sinh bằng `npx tsx scripts/migration-sql.ts 0018_teacher_exams edulingua_app`). Chạy file này **trước** khi đưa mã lên web.

Hai bảng mới, không sửa bảng cũ. Gỡ bỏ: xóa hai bảng là đủ.

## Bảo mật
- Quyền `exam.author` chỉ cấp cho giáo viên (`src/lib/rbac.ts`), kiểm tra ở máy chủ cho từng lần gọi.
- Đề của người khác trả về 404, không cho biết đề có tồn tại.
- Loại file nhận theo nội dung thật, không theo đuôi tên. Từ chối .doc, file có macro, PDF.
- Giới hạn: Word 15 MB, bài nghe 40 MB, hình 5 MB, mỗi đề 150 MB, mỗi giáo viên 250 MB (`src/lib/teacher-exam/uploads.ts`).
- Không gửi tài liệu ra dịch vụ bên ngoài.

## Tự lưu và mất mạng
Mỗi thay đổi được ghi ngay trên trình duyệt, rồi gửi lên máy chủ sau 1,5 giây kèm số `version` đang sửa. Máy chủ thấy `version` cũ hơn thì từ chối (409); giáo viên chọn lưu phần của mình thành đề mới hoặc mở bản mới nhất. Mất mạng thì bản trên trình duyệt được giữ và tự gửi lại.

## Cần sửa thì sửa ở đâu
- Thêm dạng đề hoặc mức độ: `model.ts` (`EXAM_KINDS`, `LEVELS`).
- Thêm khung đề soạn sẵn: `templates.ts`.
- Đổi đề mẫu: sửa `scripts/make-exam-templates.ts`, chạy `npx tsx scripts/make-exam-templates.ts`.
- Gặp file Word đọc sai: thêm đoạn nhỏ tự soạn có cùng kiểu trình bày vào `tests/unit/teacher-exam-parse.test.ts`, sửa `parse-exam.ts` hoặc `parse-answers.ts` cho tới khi đạt.

## Kiểm thử
`npx vitest run tests/unit/teacher-exam-*.test.ts tests/integration/teacher-exam.test.ts` và `npx playwright test e2e/teacher-exam`.
