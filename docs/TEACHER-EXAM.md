# Đăng đề dành cho giáo viên

Tài liệu cho người quản lý, bảo trì và trình bày chức năng. Giai đoạn 2: đọc đề, sửa, xem trước, lưu nháp. Giai đoạn 3: giao đề, chấm điểm, trình chiếu, phiên bản (phần cuối tài liệu).

## Giáo viên làm gì
1. Bấm **Đăng đề**, chọn một trong bốn cách: tải Word, dán, soạn trực tiếp, nhân bản.
2. Hệ thống tách câu và ghép đáp án. Giáo viên so với bản gốc, sửa câu được báo.
3. Xem trước như học sinh rồi lưu. Đề nằm trong **Đề của tôi**, chỉ người soạn xem được cho tới khi giao.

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

File SQL để dán vào Supabase: `docs/sql/nang-cap-0018.sql` (sinh bằng `npx tsx scripts/migration-sql.ts 0018_teacher_exams edulingua_app --to=0018_teacher_exams`). Chạy file này **trước** khi đưa mã lên web.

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

## Giao đề, làm bài, chấm điểm (Giai đoạn 3)
```
Bản thảo ──(Giao / Gửi duyệt)──> Bản phát hành 1, 2, 3…  (chụp nguyên đề, không bao giờ sửa)
                                        │
                                Lần giao cho một lớp ──> Lượt làm của từng học sinh ──> Điểm máy + điểm tay
                                (hạn, lượt, lúc công bố)   (nhớ đúng bản phát hành của mình)
```
Vì lượt làm nhớ bản phát hành của riêng nó, giáo viên sửa đề lúc nào cũng được mà câu hỏi, đáp án, điểm của bài đã làm không đổi. Muốn lớp dùng bản đã sửa, giáo viên bấm **Dùng bản đề mới nhất**; chỉ các lượt bắt đầu sau đó dùng bản mới.

| Bảng (migration `0019_teacher_exam_assign`) | Chứa gì |
|---|---|
| `teacher_exam_releases` | Bản phát hành: nội dung đề, tình trạng duyệt vào kho chung |
| `teacher_exam_release_files` | Hình, bài nghe của từng bản. Xóa bản thảo thì file đã giao vẫn còn |
| `teacher_exam_assignments` | Lần giao: lớp, tự luyện hay kiểm tra, thời gian, số lượt, hạn, lúc công bố. `class_id` trống là đề ở kho chung |
| `teacher_exam_submissions` | Lượt làm: câu trả lời, số lần nghe, điểm máy chấm, điểm giáo viên chấm |
| `teacher_exam_recordings` | Bản ghi âm câu nói, mã hóa, tự xóa sau `RECORDING_RETENTION_DAYS` ngày (điểm vẫn giữ) |

Năm bảng mới, không sửa bảng cũ. SQL cho Supabase: `docs/sql/nang-cap-0019.sql`, chạy sau `nang-cap-0018.sql` và **trước** khi đưa mã lên web.

**Vì sao không lưu chung với đề HSG (`exam_sets`)?** Nhiều chỗ trên web đang đọc bảng đó; quên lọc một chỗ là đề riêng của giáo viên lộ ra cho mọi học sinh. Bảng riêng loại hẳn khả năng này, không đụng tới bài làm và điểm HSG đang có, và chứa được câu nhiều đáp án, câu nói, hình, bảng. Đổi lại, bài làm đề giáo viên chưa vào Smart Review; “Làm lại câu sai” nằm ngay ở trang kết quả.

| Tệp | Việc |
|---|---|
| `src/lib/teacher-exam/assign.ts` | Quy tắc thuần: điều kiện giao, đảo câu, chấm điểm, khi nào được xem đáp án. `studentView` chép từng trường học sinh được nhận. |
| `src/server/services/teacher-exam-release.service.ts` | Phiên bản và kho chung |
| `src/server/services/teacher-exam-assign.service.ts` | Giao đề, làm bài, chấm, báo cáo, ghi âm |
| `src/server/serve-exam-file.ts` | Trả file riêng tư sau khi nơi gọi đã kiểm tra quyền |
| `src/components/given-exam/` | Phòng làm bài, ghi âm, kết quả của học sinh |
| `src/components/teacher-exam/` | `AssignForm`, `AssignActions`, `GradeForm`, `PresentView`, `ShareBox` |

### Đáp án được giữ kín thế nào
- Trong lúc làm bài, máy chủ chỉ gửi kết quả của `studentView`. Trường mới thêm vào đề mặc định không được gửi.
- Nộp xong mà chưa tới lúc công bố: chỉ có tổng điểm và nhận xét, không có đúng, sai từng câu.
- `answersOpen` là nơi duy nhất quyết định lúc mở đáp án. Bài kiểm tra còn lượt làm thì chưa mở.
- Bài nghe chỉ tải được sau khi máy chủ ghi một lượt nghe. Không gửi tên file gốc cho học sinh.

- Bài kiểm tra mà có em đã xem được đáp án thì không mở lại, lùi hạn, thêm lượt theo cách cho em đó làm tiếp (`guardSeen`).
- Đề đang dùng để kiểm tra, chưa công bố đáp án thì không đưa lên kho chung được (`guardRunningTests`).

### Không mất bài của học sinh
- Câu trả lời ghi vào máy học sinh trước, gửi lên máy chủ sau. Lúc nộp chỉ gửi các câu chưa lưu, nên trang mở từ lâu không ghi đè câu đã sửa ở máy khác.
- Câu tới máy chủ sau khi bài đã khóa thì không tính điểm, và trang kết quả báo rõ bao nhiêu câu không kịp.
- Đang ghi âm hoặc đang gửi bản ghi thì chưa chuyển phần được. Bản ghi chưa gửi xong được giữ trên máy.

### Giới hạn cần biết
- Mỗi giáo viên có 250 MB file. File của đề đã giao được giữ để xem lại bài, nên vẫn tính vào mức này cả khi xóa bản thảo.
- Bản ghi âm tự xóa theo `RECORDING_RETENTION_DAYS`. Thầy cô nên chấm câu nói trước thời hạn đó.

### Ai được làm gì
| | Giáo viên soạn | Giáo viên khác | Học sinh | Quản trị viên |
|---|---|---|---|---|
| Bản thảo | xem, sửa | không | không | không |
| Giao, chấm, xem kết quả | lớp mình phụ trách | không | không | không |
| Đề đã duyệt vào kho chung | xem, không thấy bài của học sinh tự luyện | xem, nhân bản | tự luyện | duyệt, yêu cầu sửa, từ chối, thu hồi |

Không thêm vai trò mới: dùng các quyền có sẵn `exam.author`, `exam.take`, `grading.review_own_class`, `report.export_own_class`, `content.moderate`.

### Thời gian
Hạn của một lượt là mốc đến trước giữa “hết số phút” và “hết hạn nộp”, tính theo đồng hồ máy chủ, cho gửi muộn 30 giây vì mạng chậm. Học sinh tắt máy thì lượt đó được nộp bằng phần đã lưu vào lần đầu có người mở trang kết quả hoặc danh sách bài. Lịch chạy nền không cần thiết.

## Kiểm thử
`npx vitest run tests/unit/teacher-exam-*.test.ts tests/integration/teacher-exam.test.ts` và `npx playwright test e2e/teacher-exam`.
