# Đăng đề dành cho giáo viên

Tài liệu cho người quản lý, bảo trì và trình bày chức năng. Giai đoạn 2: đọc đề, sửa, xem trước, lưu nháp. Giai đoạn 3: giao đề, chấm điểm, trình chiếu, phiên bản. Giai đoạn 4: AI hỗ trợ soạn đề (phần cuối tài liệu).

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
- Giới hạn: Word 15 MB, bài nghe 40 MB, hình 4 MB, mỗi đề 150 MB, mỗi giáo viên 250 MB (`src/lib/teacher-exam/uploads.ts`).
- Đọc đề, ghép đáp án, chấm bài đều chạy trong web, không gửi tài liệu ra ngoài. Chỉ khi giáo viên bấm nút AI và xác nhận thì nội dung câu hỏi (không kèm tên đề, file gốc, học sinh) mới được gửi tới dịch vụ AI.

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

## AI hỗ trợ soạn đề (Giai đoạn 4)
```
Bấm nút AI ─> plan: đếm câu, chia lượt, ước tính tiền (không gọi AI)
           ─> run (từng lượt): giữ chỗ tiền ─> gọi AI ─> ghi tiền thật ─> lưu GỢI Ý chờ duyệt
           ─> giáo viên bấm “Dùng” ─> đề đổi, tự lưu, hoàn tác được
```
**Nguyên tắc:** AI không bao giờ tự sửa đề. Kết quả nằm ở bảng riêng; chỉ hàm `applySuggestion` chạy lúc giáo viên bấm mới đưa vào đề. Khi AI soát đề, máy chủ không gửi đáp án của giáo viên đi, để AI giải độc lập; việc so hai đáp án do mã của web làm.

| Nút | AI làm gì | Chỉ làm với |
|---|---|---|
| AI kiểm tra toàn bộ đề | Giải lại từng câu, báo câu khác đáp án, câu mơ hồ, nhiều đáp án; phân loại độ khó, chủ điểm | câu trắc nghiệm, điền chữ |
| AI bổ sung đáp án | Gợi ý đáp án | câu chưa có đáp án |
| AI tạo lời giải chi tiết | Lời giải đủ mục; bài mẫu và tiêu chí chấm cho câu viết, nói | câu có đáp án mà chưa có lời giải |
| AI xử lý các câu còn thiếu | Cả đáp án và lời giải | mọi câu còn thiếu |
| AI tạo đề tương tự | Lập bản nháp mới giữ khung đề, rồi soạn nội dung mới từng phần | cả đề, một phần hoặc một câu |
| AI nhận diện cấu trúc đề | Đọc lại bản gốc, tách phần và câu, chép nguyên văn | khi bộ nhận diện thường tách sai |

| Tệp | Việc |
|---|---|
| `src/server/ai/llm.ts` | Nơi duy nhất gọi AI. Khóa, mô hình, bảng giá, đổi lỗi kỹ thuật thành lời dễ hiểu |
| `src/server/ai/exam-prompts.ts` | Lời dặn AI cho từng việc và khung trả lời bắt buộc |
| `src/server/services/ai-budget.service.ts` | Trần chi phí tháng, giữ chỗ, ghi sổ |
| `src/server/services/teacher-exam-ai.service.ts` | Dự tính, chạy từng lượt, lưu gợi ý, so nội dung trùng |
| `src/lib/teacher-exam/ai/` | Quy tắc thuần: chọn câu (`plan`), áp gợi ý (`apply`), đo độ giống (`similarity`), che thông tin cá nhân (`redact`) |
| `src/components/teacher-exam/AiPanel.tsx`, `useAi.ts` | Giao diện và tiến trình |

### Chặn chi phí
- Trần cả trường `AI_LLM_MONTHLY_BUDGET_USD` (mặc định 20 đô), mỗi giáo viên `AI_LLM_TEACHER_MONTHLY_USD` (mặc định 10 đô).
- Trước mỗi lượt, hệ thống **giữ chỗ số tiền lớn nhất** lượt đó có thể tốn (khoảng 0,33 đô với mô hình mặc định) trong một khóa chung. Không đủ thì không gọi. Xong lượt, số giữ chỗ được thay bằng tiền thật tính từ số token dịch vụ báo về.
- Lượt đứt giữa chừng không biết chắc đã tốn bao nhiêu: tính đủ mức đã giữ. Vì vậy số trên web có thể cao hơn hóa đơn, không thấp hơn đáng kể.
- Tháng tính theo giờ UTC (bắt đầu lúc 7 giờ sáng ngày 1, giờ Việt Nam) cho khớp hóa đơn. Hãy đặt thêm mức chi tối đa ở trang của Anthropic làm lớp chặn thứ hai.
- Câu chưa đổi thì dùng lại kết quả cũ. Giá mô hình ghi ở `PRICES` trong `llm.ts`; Anthropic đổi giá thì sửa ở đó.

### Khi AI lỗi
Mỗi lượt chỉ vài câu và được lưu ngay khi xong. Lượt lỗi không ảnh hưởng lượt khác; bấm “Làm tiếp phần còn lại”. Chưa có khóa, hết tiền hay dịch vụ sập thì soạn, giao, chấm đề vẫn chạy như thường.

### Nội dung tải lên không điều khiển được AI
Nội dung đề luôn nằm trong phần dữ liệu, lời dặn nói rõ không làm theo chữ trong đó. AI không có công cụ nào để tự thao tác trên web; kết quả phải đúng khung, được cắt độ dài và hiện ra dạng chữ thường. `redact.ts` che email, số điện thoại, dòng “Họ và tên:”, “Trường:”, “Lớp:” trước khi gửi rồi trả lại đúng chỗ cũ, nhưng không nhận ra tên người nằm giữa câu, nên màn hình nhắc giáo viên tự xóa.

### Đề tương tự
Bản nháp mới mang dấu “còn nguyên văn đề tham khảo” ở mọi câu và **không giao được** khi còn dấu. Câu AI soạn được so từng cụm 5 từ với đề gốc, các đề khác của giáo viên và kho EduLingua; bài đọc chỉ so với đề gốc. Trùng nhiều thì báo. Cách so này chỉ tìm chữ trùng, không khẳng định được về bản quyền. Hình và bài nghe cũ không được mang theo.

### Giới hạn cần biết
- AI chưa xem được hình và chưa nghe được file tiếng. Câu có hình hoặc bài nghe chưa có lời thì hệ thống bỏ qua và báo.
- Phần đọc, nghe trên 15 câu hoặc bài quá dài chưa soạn lại được: hệ thống báo trước, không gọi AI.
- AI chưa chấm bài viết, bài nói của học sinh: việc này phải gửi bài làm của học sinh ra ngoài nên cần quyết định riêng.

### Cơ sở dữ liệu (migration `0020_teacher_exam_ai`)
`ai_usage` (sổ từng lượt gọi: ai, việc gì, bao nhiêu token, bao nhiêu tiền; không chứa nội dung đề) và `teacher_exam_suggestions` (gợi ý chờ duyệt, xóa đề thì xóa theo). Hai bảng mới, không sửa bảng cũ. SQL cho Supabase: `docs/sql/nang-cap-0020.sql`, chạy sau 0019 và **trước** khi đưa mã lên web.

### Kiểm thử không tốn tiền
`scripts/lib/fake-anthropic.ts` là máy chủ AI giả nói đúng giao thức thật, nên kiểm thử chạy qua đúng đường gọi AI của web. Nó không cho biết AI thật trả lời hay tới đâu; việc đó phải thử với khóa thật.

## Kiểm thử
`npx vitest run tests/unit/teacher-exam-*.test.ts tests/integration/teacher-exam*.test.ts` và `npx playwright test e2e/teacher-exam`.

### Kiểm thử tổng (Giai đoạn 5)
- `e2e/teacher-exam-access.spec.ts`: thử các API và trang của đề, bài giao, bài làm, bản ghi âm bằng tài khoản học sinh, học sinh lớp khác, giáo viên khác, quản trị và người chưa đăng nhập. Cuối bài chính chủ gửi lại đúng những yêu cầu ấy và phải qua được bước kiểm tra quyền, nên biết chắc người ngoài bị chặn vì không có quyền.
- `e2e/teacher-exam-audit.spec.ts`: đề 105 câu từ Word có một câu thiếu đáp án; năm cỡ màn hình từ máy tính bảng tới TV 4K; trợ năng (axe) trên 16 màn hình; số lần bấm để giao đề 20 câu.
- `e2e/teacher-exam-class-load.spec.ts`: 45 em cùng mở, lưu, nộp đề 50 câu. Chạy trên máy kiểm thử, không phải trên web thật.
- `e2e/teacher-exam.cross-browser.spec.ts`: luồng giao, làm, nộp, trình chiếu. GitHub chạy thêm trên Firefox, Safari (WebKit) và khổ iPhone 13.
- Dữ liệu gửi thử trong bài kiểm tra quyền phải **đúng khuôn**. Gửi sai khuôn thì máy chủ trả 422 trước khi tới bước kiểm tra chủ đề, bài kiểm thử không chứng minh được gì.

Cỡ chữ trình chiếu ở `PresentView.tsx` là `max(1.5rem, 1.9vw)` nhân với mức A−/A+: màn hình càng rộng chữ càng lớn.
