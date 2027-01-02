# PROGRESS – Theo dõi tiến độ EduLingua 6–9

Cập nhật: **02/01/2027** • Phiên bản: **0.44.1** • Giai đoạn hiện tại: **4 – Phát triển chức năng (đợt 1: Ôn HSG, Flashcard; đợt 2: Báo cáo giáo viên; đợt 3: Đề HSG 4 kỹ năng; đợt 4: Kho truyện & đọc thành tiếng; đợt 5: Từ điển 3.000 từ; v0.8.1: Gia sư phát âm & quản lý học liệu; v0.8.2: lưu trữ S3, bài tập truyện, GV nhận xét, CI; v0.8.3: trạng thái đọc, giao diện bài tập, rubric kể lại; v0.8.4: an toàn dữ liệu & triển khai; v0.8.5: tiến độ chính xác, ngoại tuyến, hiệu năng; v0.8.7: sửa flashcard, tiêu chí hoàn thành thống nhất, đồng bộ ngoại tuyến toàn ứng dụng; v0.8.8: chữ chạy đồng bộ từng từ, bản dịch câu, luyện đọc nhại; v0.8.9: PWA học ngoại tuyến, Karaoke hoàn thiện, bản dịch đã duyệt, kiểm tra cấu hình)**

| Giai đoạn | Trạng thái |
|---|---|
| 1. Phân tích tài liệu | ✅ `docs/PROJECT-AUDIT.md`, `docs/REQUIREMENTS-TRACEABILITY.md` |
| 2. Thiết kế kỹ thuật | ✅ `docs/ARCHITECTURE.md`, `docs/IMPLEMENTATION-PLAN.md`, `docs/ACCEPTANCE-CRITERIA.md` |
| 3. Nền tảng | ✅ 15/12/2026 |
| 4. Phát triển chức năng | 🟡 Đợt 1 ✅ Ôn HSG, Kho câu sai, Flashcard • Đợt 2 ✅ Báo cáo GV & xuất Excel/PDF • Đợt 3 ✅ Đề HSG 4 kỹ năng, GV chấm bài viết • Đợt 4 ✅ Kho truyện, chữ chạy, ghi âm • Đợt 5 ✅ Từ điển 3.000 từ Oxford • v0.8.1 ✅ Chạm để Nói dùng chung, quản lý từ vựng (chấm AI chờ khóa thật) • v0.8.2 ✅ Lưu trữ S3, bài tập 5 truyện, GV nghe & nhận xét, CI (đạt trên GitHub) • còn: Luyện nói, Truyện, IPA, Placement, Admin CMS |
| 5. Kiểm thử & hoàn thiện | ⏳ |

## v0.44.1 – Con trỏ quay về nút xác nhận sau khi lỗi mạng (02/01/2027)
- **Đã làm:** đặt lại con trỏ trong effect sau khi nút mở khóa, thay cho requestAnimationFrame.
- **Đã kiểm tra:** E2E `confirm-action.spec.ts` chạy lặp 12 lần.
- **Còn thiếu:** không có.

## v0.44.1 – Trang Thư viện nhiều màu, có tranh minh họa (02/01/2027)
- **Đã làm:** dùng chung `HubCards` cho Luyện và Thư viện (bỏ `HubList`), thêm `PictureCard`; tranh và hình tách từ mẫu Word của chủ dự án.
- **Đã kiểm tra:** E2E `practice.mobile.spec.ts` chạy cho cả hai trang ở 9 cỡ màn hình 320–1900 px (đủ lối vào, không tràn, tranh không đè chữ, chữ rất dài vẫn nằm trong thẻ, không chạm hình và mũi tên). Rà soát độc lập: chú cáo đè chữ ở màn hình nhỏ, đã sửa và thêm kiểm thử.
- **Còn thiếu:** tranh cắt từ ảnh mẫu nên hơi mềm trên màn hình nét cao; có ảnh gốc thì thay.

## v0.44.0 – Ngữ pháp – there is, make/keep/find, where/when/why và luyện mệnh đề quan hệ (02/01/2027)
- Không đổi cấu trúc CSDL, không cần `db:update-content`. Ba câu ôn tập cuối chặng (lớp 6, 8, 9 mỗi lớp một câu) được thay để phủ chuyên đề mới; câu hỏi của các chuyên đề cũ không đổi.
- Còn thiếu: nội dung do AI soạn, chưa được giáo viên bộ môn rà soát.

## v0.43.2 – Đăng đề cho giáo viên: kiểm thử tổng, chữ trình chiếu lớn hơn trên TV (02/01/2027)
- **Đã làm:** Giai đoạn 5 của chức năng đăng đề: kiểm thử quyền truy cập, đề 105 câu, cả lớp 45 em cùng làm, màn hình từ máy tính bảng tới TV 4K, trợ năng, số lần bấm của giáo viên; kiểm thử Firefox, Safari, khổ iPhone trên GitHub.
- **Đã kiểm tra:** 4.487 kiểm thử đơn vị và tích hợp đạt; 25 kiểm thử trình duyệt của chức năng đăng đề đạt; lint, typecheck, build đạt; cả lớp 45 em cùng nộp đề 50 câu trên máy kiểm thử đủ bài, đúng điểm; rà soát độc lập không thấy lỗ hổng lộ đáp án.
- **Còn thiếu:** chưa thử trên điện thoại thật, TV thật, với giáo viên thật; chưa gọi AI thật (phần AI đang khóa).

## v0.43.1 – Trang Luyện nhiều màu, có tranh minh họa (02/01/2027)
- **Đã làm:** thiết kế lại trang Luyện theo mẫu Word của chủ dự án; thành phần mới `PracticeCards`; tranh cắt từ mẫu (`public/images/student/luyen*.webp`).
- **Đã kiểm tra:** E2E mới `practice.mobile.spec.ts` ở 9 cỡ màn hình 320–1900 px (đủ mười lối vào đúng thứ tự, không tràn, tranh không đè chữ, tên lớp rất dài vẫn nằm trong thẻ). Rà soát độc lập: 3 điểm nhỏ về tương phản, giảm chuyển động và kiểm thử, đã sửa.
- **Còn thiếu:** tranh cắt từ ảnh mẫu rộng 664 px nên hơi mềm trên màn hình nét cao; có ảnh gốc thì thay. Trang Thư viện vẫn kiểu danh sách cũ.

## v0.43.0 – Ngữ pháp – used to, động từ nối, like và as, be able to, have to, had better (02/01/2027)
- Không đổi cấu trúc CSDL, không cần `db:update-content`. Ba câu ôn tập cuối chặng (hai câu lớp 8, một câu lớp 9) được thay để phủ chuyên đề mới; các chuyên đề cũ không đổi.
- Khung đổi trật tự câu của bài Đảo ngữ nay dùng chung cho bốn bài (`src/lib/sentence-forms.ts`).
- Còn thiếu: nội dung do AI soạn, chưa được giáo viên bộ môn rà soát.

## v0.42.0 – Bộ sưu tập huy hiệu và linh vật chú cáo (02/01/2027)
- **Đã làm:** `lib/badges.ts`, `badge.service.ts`, `BadgeShelf`, `Fox` (ảnh AI do chủ dự án cung cấp, 20–59 KB); cập nhật `CLAUDE.md`, `docs/REQUIREMENTS-TRACEABILITY.md` theo phê duyệt của chủ dự án ngày 02/01/2027.
- **Đã kiểm tra:** unit (mốc, giữ huy hiệu), integration (dữ liệu thật, không tính xem trang là ngày học), E2E số huy hiệu qua từng chặng.
- **Rà soát độc lập:** không có lỗi bảo mật, phân quyền. Đã sửa: huy hiệu Khám phá, Đỉnh Mẫu Sơn có thể mất khi số liệu đổi; chỉ mở xem chủ đề cũng được tính ngày học; lời nhắc sai với em đã nhận huy hiệu từ lâu.
- **Còn thiếu:** chưa hiện ngày nhận; XP và thử thách chưa làm (chờ duyệt).

## v0.41.0 – AI hỗ trợ giáo viên soạn đề (02/01/2027)
- **Đã làm:** Giai đoạn 4 của chức năng Đăng đề: gọi AI của Anthropic từ máy chủ, sổ chi phí và trần tháng, gợi ý chờ duyệt, đề tương tự, trạng thái AI ở trang Kiểm tra cấu hình.
- **Đã kiểm tra:** kiểm thử đơn vị, tích hợp và trình duyệt với máy chủ AI giả lập (đáp án khác nhau, AI hỏng, hết ngân sách, bấm trùng, quyền truy cập, che thông tin cá nhân). Đã rà soát độc lập và sửa các lỗi tìm được.
- **Còn thiếu:** chưa gọi AI thật vì chưa có khóa, nên chưa đánh giá chất lượng câu trả lời và chi phí thực tế; AI chưa đọc hình, chưa nghe file tiếng, chưa chấm bài của học sinh.

## v0.40.0 – Ngữ pháp – đảo ngữ lớp 9 và no longer, any more, hardly lớp 8 (02/01/2027)
- Không đổi cấu trúc CSDL, không cần `db:update-content`. Hai câu ôn tập cuối chặng (lớp 8, lớp 9) được thay để phủ chuyên đề mới; các chuyên đề cũ không đổi.
- Còn thiếu: nội dung do AI soạn, chưa được giáo viên bộ môn rà soát.

## v0.39.0 – Trang Hôm nay và Hành trình sáng hơn, có tranh minh họa (02/01/2027)
- **Đã làm:** `TodayCards`, `ReviewTodayCard`, `JourneyMap`, `SkillPicker`, `weekDays`; bốn ảnh nén ở `public/images/student` (ảnh AI do chủ dự án cung cấp, 73–167 KB).
- **Đã kiểm tra:** unit; E2E nhãn bản đồ không đè nhau ở 320–1440 px qua từng chặng; các E2E liên quan trang Hôm nay.
- **Rà soát độc lập:** không có lỗi bảo mật, phân quyền. Đã sửa: nút chính bị cắt khi tên hoặc mô tả dài; thẻ đè lời chào trên máy tính bảng; số bài được giao đếm thiếu; mất lời báo "Đã tham gia lớp"; lời nhắn câu tạm ẩn và chuỗi ngày; số liệu bốn chặng tải sau nội dung chính. Thêm `e2e/today.mobile.spec.ts`.
- **Còn thiếu:** huy hiệu, trợ lý AI trong các bản tham khảo chưa làm (chờ duyệt phạm vi).

## v0.38.0 – Ngữ pháp – kiểm tra danh từ, go to school hay go to the school, hai chữ to (02/01/2027)
- Không đổi cấu trúc CSDL, không cần `db:update-content`. Hai câu ôn tập cuối chặng (lớp 7, lớp 8) được thay để phủ chuyên đề mới; các chuyên đề cũ không đổi câu hỏi.
- Còn thiếu: nội dung do AI soạn, chưa được giáo viên bộ môn rà soát.

## v0.37.1 – Hộp hỏi nộp bài luôn hiện trước mắt học sinh (02/01/2027)
- **Đã làm:** sửa vị trí hộp hỏi nộp bài ở trang làm đề của giáo viên. Không đổi CSDL, không cần `db:update-content`.
- **Đã kiểm tra:** làm và nộp đề mẫu 20 câu trên trang chạy thật (bản 0.37.0) bằng tài khoản học sinh giả lập, điểm 3,5/10 khớp cách tính tay; kiểm thử E2E điện thoại 390px cho lỗi này.
- **Còn thiếu:** chưa thử trên điện thoại thật.

## v0.37.0 – Giao đề giáo viên soạn, chấm điểm, trình chiếu, kho đề chung (02/01/2027)
- **Đã làm:** Giai đoạn 3 của chức năng Đăng đề: năm bảng `teacher_exam_releases`, `teacher_exam_release_files`, `teacher_exam_assignments`, `teacher_exam_submissions`, `teacher_exam_recordings`; API giáo viên, học sinh, quản trị; tài liệu `docs/TEACHER-EXAM.md`.
- **Đã kiểm tra:** 4.361 kiểm thử unit, integration và 194 kiểm thử E2E đạt (1 kiểm thử E2E bỏ qua); lint, typecheck, build đạt. Một phiên rà soát độc lập nêu 2 lỗi nặng, 6 lỗi vừa, 14 lỗi nhỏ; đã sửa lỗi nặng, lỗi vừa và phần lớn lỗi nhỏ, có kiểm thử cho các lỗi chính.
- **Còn thiếu:** AI đọc đề và gợi ý (Giai đoạn 4); ngân hàng câu hỏi riêng; đưa câu sai của đề giáo viên vào Smart Review; chưa thử trên điện thoại thật, TV thật và chưa có giáo viên dùng thử.

## v0.37.0 – Đăng đề dành cho giáo viên (02/01/2027)
- **Đã làm:** Giai đoạn 2 của chức năng Đăng đề: bộ đọc Word, bảng `teacher_exams` và `teacher_exam_files`, quyền `exam.author`, API `/api/v1/teacher/exams`, giao diện 3 bước, tài liệu `docs/TEACHER-EXAM.md`.
- **Đã kiểm tra:** lint, typecheck, 4.322 kiểm thử unit và integration, build, 190 kiểm thử E2E (máy tính và khổ điện thoại 390px) đều đạt. Chạy thật bộ đọc trên 10 bộ đề HSG 105 câu kèm đáp án (ở máy phát triển, không đưa lên GitHub): tách đủ 1.050 câu, 1.026 câu đủ đáp án, các câu còn lại được báo để giáo viên kiểm tra. Rà soát độc lập hai lần.
- **Còn thiếu:** giao đề cho lớp, chấm điểm, kho chung và phiên bản (Giai đoạn 3); AI (Giai đoạn 4); chưa thử trên điện thoại thật và chưa có giáo viên dùng thử.

## v0.36.0 – Trang Hành trình mới – bốn chặng lên đỉnh Mẫu Sơn (02/01/2027)
- **Đã làm:** `lib/journey.ts` (quy tắc), `journey.service.ts` (số liệu thật), `JourneyMap`, `SkillPicker`; `exam-practice.service` ghi hoạt động `practice.answer`. Danh sách "Lộ trình đề xuất" kèm lý do không còn ở trang Hành trình, vẫn có ở trang Hôm nay.
- **Đã kiểm tra:** unit, integration (tách số liệu giữa hai học sinh), E2E từng chặng ở 320–1440 px: nhãn không đè nhau, không tràn.
- **Rà soát độc lập:** không có lỗi bảo mật, phân quyền. Đã sửa: quên lớp khi bấm Quay lại; phiên ôn mở từ chặng 2 chỉ gồm câu được tính thêm; chặng 2 đã xong không mở lại; nhãn nút ở trang kết quả đầu vào.
- **Còn thiếu:** bài luyện từng câu Đọc, Viết, Phát âm làm trước bản này không được lưu nên không tính lại được. Kho đã ôn hết trước bản này (dưới 30 câu) chưa có mốc lưu, nên làm sai thêm thì chặng 2 có thể mở lại một lần.

## v0.35.0 – Ngữ pháp – thêm 3 chuyên đề hòa hợp chủ ngữ, động từ và danh từ ghép (02/01/2027)
- Không đổi cấu trúc CSDL, không cần `db:update-content`. Ba câu ôn tập cuối chặng được thay để phủ chuyên đề mới; các chuyên đề cũ không đổi câu hỏi.
- Học sinh đã học đủ chuyên đề của lớp 7, 8, 9 sẽ thấy thêm một chuyên đề chưa làm.
- Còn thiếu: nội dung do AI soạn, chưa được giáo viên bộ môn rà soát.

## v0.34.1 – Chỉ đăng bản chính thức lên Vercel (02/01/2027)
- **Đã làm:** `git.deploymentEnabled` trong `vercel.json`, ghi chú ở `docs/DEPLOYMENT.md`.
- **Đã kiểm tra:** đối chiếu tài liệu Vercel; thử mẫu tên nhánh bằng minimatch (`main` được đăng, `claude/*` và `release/*` không).
- **Còn thiếu:** nhánh tạo từ trước bản này cần ghép `main` mới nhất thì mới hết tự đăng.

## v0.34.0 – Kiểm tra đầu vào mới – biết em đang ở mức lớp 6, 7, 8 hay 9 (02/01/2027)
- Không đổi cấu trúc CSDL, không cần `db:update-content`. Câu hỏi nằm ở `content/placement/` (nguồn `src/blocks.txt`, sinh bằng `src/build.py`).
- Đã thử: học sinh ở mọi mức (chưa vững lớp 6 đến lớp 9) từ mọi lớp đều được kết luận đúng mức; 8 bài nghe được máy nhận dạng giọng nói nghe lại và khớp lời.
- Còn thiếu: câu hỏi do AI soạn, chưa được giáo viên rà soát; ngưỡng 60% chưa được hiệu chỉnh bằng kết quả của học sinh thật. Chưa kiểm tra kỹ năng nói.

## v0.33.0 – Mind map từ vựng thêm từ cùng gốc và cùng vần (02/01/2027)
- **Đã làm:** thêm từ cùng gốc (`family1.txt` đến `family4.txt`), cùng vần (`rhyme3.txt`). Không có migration. Cần `db:update-content` để từ mới vào Từ điển trên trang chạy thật; lệnh chỉ thêm mục thiếu.
- **Đã kiểm tra:** kiểm thử tự động, phiên âm đối chiếu từ điển máy, rà soát độc lập nội dung.
- **Còn thiếu:** giáo viên chưa rà soát; chưa thử trên điện thoại thật.

## v0.32.0 – Mind map từ vựng thêm 88 chủ đề, lọc mức dễ, vừa, khó (02/01/2027)
- **Đã làm:** 88 sơ đồ chủ đề mới (`content/vocab/maps/src/topic4.txt` đến `topic6.txt`), lọc theo mức (`?muc=`), từ ngoài Oxford ghi vào `src/server/db/seed-data/mind-map-words.json`, đổi chữ "Họ từ" thành "Từ cùng gốc" (cả hai câu trong bài ngữ âm HSG9-PA01). Nhập Excel nhận ô trình độ để trống. Không có migration. Cần `db:update-content` để từ mới vào Từ điển trên trang chạy thật; lệnh chỉ thêm mục thiếu.
- **Đã kiểm tra:** kiểm thử tự động, phiên âm đối chiếu từ điển máy, rà soát độc lập nội dung và mã.
- **Còn thiếu:** giáo viên chưa rà soát; chưa thử trên điện thoại thật.

## v0.31.2 – Bấm vào bài đang khóa thì quay lại bài thi dở (02/01/2027)
- **Đã làm:** thẻ bài bị khóa thành liên kết về phòng thi ở ba danh sách bài luyện.
- **Đã kiểm tra:** typecheck, lint, test, build; E2E điện thoại 390px bấm ổ khóa về đúng lượt thi ở cả ba danh sách.
- **Còn thiếu:** không.

## v0.31.1 – Nhập hàng loạt phần Nghe lớp 7 (02/01/2027)
- Không đổi CSDL, không cần `db:update-content`. Ghi chú nguồn trong `content/hsg7/HSG7-BD*.json` trở lại như đề đã phát hành; `listening7.py` không sửa ghi chú này nữa. Câu hỏi, lời bài nghe, file nghe không đổi.
- 100 Bộ đề lớp 7 trên trang đã được nhập phần Nghe (02/01/2027).
- `tests/unit/hsg7-content.test.ts` kiểm tra ghi chú nguồn giữ nguyên.

## v0.31.0 – Phần Nghe cho 100 Bộ đề HSG lớp 7 (02/01/2027)
- Không đổi CSDL, không cần `db:update-content`. **Bộ đề đã có trên trang phải nhập lại 100 file `content/hsg7/HSG7-BD*.json`** ở Quản trị › Đề HSG để thêm phần Nghe (chọn cả 100 file một lượt); câu cũ và kết quả cũ giữ nguyên. Đề đang có học sinh làm dở thì đợi nộp bài xong mới thêm được.
- Mốc từng câu lấy thẳng lúc ghép file nghe (`content/hsg7/src/make_audio.py`), không qua máy nhận dạng giọng nói. Lớp 7 dùng tệp riêng `timings-7.json`, `glossary-7.json`, `senses-7.json`.
- Kiểm thử: `tests/unit/listening-7.test.ts` (cấu trúc, dẫn chứng có trong lời, mốc khớp file, từ nào cũng có nghĩa), `tests/unit/hsg7-content.test.ts` (không trùng câu với các khối khác), `e2e/hsg7-listening.mobile.spec.ts` (thêm phần Nghe cho đề đã phát hành, rồi làm ở cả hai nơi, 390px).
- Còn thiếu: chưa có xác nhận rà soát chuyên môn của giáo viên.

## v0.30.0 – Phần Nghe cho 100 Bộ đề HSG lớp 8 (02/01/2027)
- **Đã làm:** soạn 200 bài nghe, 1.100 câu hỏi cho HSG8-BD01 đến BD100; 200 file MP3; mốc câu `content/listening/timings-8.json`; bảng nghĩa từ `glossary-8.json`; nút chọn lớp ở trang Luyện nghe.
- **Đã kiểm tra:** giải lại độc lập cả 1.100 câu chỉ từ lời bài nghe, khớp đáp án 100%; máy nhận dạng nghe lại 200 file và đối chiếu với lời; kiểm thử đơn vị, tích hợp, E2E.
- **Còn thiếu:** giáo viên chưa rà soát chuyên môn; chưa có người nghe trọn 200 file; chưa thử trên điện thoại thật.

## v0.29.0 – Phần Nghe cho 100 Bộ đề lớp 6 (01/01/2027)
- **Đã làm:** 200 bài nghe, 1.000 câu hỏi lớp 6 (lời, câu hỏi, câu dẫn chứng, lí do sai, bản dịch, từ mới), 200 file giọng đọc, mốc từng câu (`timings-6.json`), nghĩa từ mới (`glossary-6.json`, `senses-6.json`); thêm phần Nghe hàng loạt ở trang quản trị.
- **Đã kiểm tra:** hai lượt rà soát độc lập đọc đủ 100 bộ (sửa khoảng 50 chỗ: câu hỏi hai đáp án, lí do sai chưa đúng, bản dịch, tiếng Anh chưa tự nhiên), một lượt rà soát mã (sửa 10 chỗ); máy nhận dạng giọng nói nghe lại 200 file và so với lời; so 100 đề với bản cũ: câu cũ giống hệt, chỉ khác số thứ tự bài; test, build, E2E điện thoại 390px đạt.
- **Còn thiếu:** giọng đọc là giọng máy; chưa có giáo viên xác nhận chuyên môn. Chưa thêm phần Nghe vào 100 đề đang phát hành trên trang (làm sau khi lên bản mới).

## v0.28.1 – Sửa phiên âm "politics" ở hai bộ đề (01/01/2027)
- **Đã làm:** sửa hai bộ đề trên; ghi nhận Bộ đề 41 đến 100 vào 10 đã phát hành đủ trong `content/vao10/KE-HOACH-41-100.md`. Không đổi mã và CSDL.
- **Đã kiểm tra:** kiểm thử học liệu vào 10 và lớp 8; trang `/admin/hsg` hiện đủ 100 đề vào 10 ở trạng thái Đã phát hành.
- **Còn thiếu:** giáo viên chưa rà soát chuyên môn.

## v0.28.0 – Giới từ lớp 6–9 dễ hiểu, dễ nhớ (01/01/2027)
- **Đã làm:** 42 câu ghép, 30 câu luyện trộn, 24 cặp đối chiếu, 20 tranh tự vẽ (`src/lib/prepositions.ts`, `src/components/grammar/PrepositionLab.tsx`); chuyên đề số 27 lớp 9; một câu ôn tập chặng 2 lớp 9 được thay để có câu về giới từ. Các phần luyện không ghi kết quả học tập.
- **Đã kiểm tra:** 3.438 kiểm thử đơn vị và tích hợp, lint, TypeScript, build đạt; E2E `e2e/prepositions.mobile.spec.ts` ở 360 px và 390 px. Rà soát độc lập (AI) từng câu, từng tranh: sửa 8 chỗ, gồm ba câu ghép có từ bẫy vẫn đúng tiếng Anh và lời nhắc thứ tự chưa khớp.
- **Còn thiếu:** giáo viên chưa rà soát chuyên môn. Câu trong phần luyện trộn chưa nối với Ôn tập thông minh.

## v0.27.1 – 200 bài Ngữ âm lớp 9 (01/01/2027)
- **Đã làm:** 20 file chuyên đề, dựng từ `content/hsg9/src/phonetics.json`.
- **Đã kiểm tra:** đối chiếu phiên âm với nhiều từ điển, kiểm thử tự động từng câu (đúng một từ khác, dấu trọng âm khớp âm tiết), không trùng câu với các đề đã có. Ba lượt rà soát độc lập đọc đủ 1.000 câu: không có đáp án sai; đã sửa 6 phiên âm, hơn 30 nghĩa từ, lý do của một số từ và 26 quy tắc viết chưa chặt; thay 1 câu dễ tranh cãi và các từ nhấn khác nhau giữa Anh và Mỹ.
- **Còn thiếu:** giáo viên chưa rà soát; chưa nhập và phát hành trên trang.

## v0.27.0 – 60 bộ đề mới ôn thi vào 10 (Bộ đề 41 đến 100) (01/01/2027)
- **Đã làm:** soạn V10-BD41 đến V10-BD100. Bộ đề 43–100 viết bằng tệp chữ `content/vao10/src/sets/`, tạo JSON bằng `kit10_txt.py`.
- **Đã kiểm tra:** kiểm thử tự động của nhánh vào 10; so câu gần giống với đề vào 10 cũ và đề HSG 6–9, thay khoảng 80 câu; một lượt giải độc lập cả 60 đề khi chưa xem đáp án, sửa các câu có thể có hai đáp án, lời giải và cách viết được chấp nhận; một lượt giải lại riêng các câu đã sửa.
- **Còn thiếu:** giáo viên chưa duyệt. Không có migration, không cần `db:update-content`; sau khi gộp phải nhập và phát hành 60 đề ở trang `/admin/hsg`.

## v0.26.0 – Mục Kĩ năng nghe (01/01/2027)
- **Đã làm:** nút và danh sách Kĩ năng nghe, đọc từ bài nghe sẵn có trong Bộ đề.
- **Đã kiểm tra:** typecheck, lint, kiểm thử đơn vị và tích hợp, E2E ở 390 px; phần Nghe, chấm điểm và xếp loại Bộ đề không bị sửa dòng nào. Rà soát độc lập: 1 lỗi (số trên nút có thể lệch danh sách khi lời bài nghe khác file mốc) và 3 góp ý nhỏ, đã sửa.
- **Còn thiếu:** lớp 6, 7, 8 và Ôn thi vào 10 chưa có bài nghe.

## v0.25.0 – Học phát âm (01/01/2027)
- **Đã làm:** 24 bài, 190 câu bài tập, 827 từ và 72 câu có file nghe; không migration, không cần `db:update-content`. Cách soạn: `content/pronunciation/README.md`.
- **Đã kiểm tra:** phiên âm đối chiếu từ điển Britfone; đáp án do `build.py` tính từ phiên âm; từng file nghe được hai mô hình Whisper nghe lại, hai từ trong mỗi cặp nghe ra khác nhau (`pair-check.json`); unit, integration, E2E ở khung 390px.
- **Còn thiếu:** giáo viên chưa rà soát nội dung; giọng đọc là giọng máy, chưa có người bản xứ hay giáo viên nghe lại; chưa thử trên điện thoại thật.

## v0.24.6 – Micro ở bước Chép, nói theo (01/01/2027)
- **Đã làm:** đưa phần ghi âm của bước 4 ra ngoài điều kiện đã kiểm tra câu chép. Không có migration.
- **Đã kiểm tra:** typecheck, lint, kiểm thử, E2E luyện nghe với micro giả trên Chromium, cả khung 1280 px và 390 px; rà soát độc lập (AI) 1 lượt, đã sửa 1 lỗi vừa và 4 điểm nhỏ.
- **Còn thiếu:** chưa thử với micro thật; chưa chấm phát âm.

## v0.24.5 – Bộ đề 53–100 lớp 9 (01/01/2027)
- **Đã làm:** 48 đề theo khuôn 73 câu của các Bộ đề lớp 9 đã có, điểm kiến thức theo tài liệu chủ dự án cung cấp; câu hỏi, 144 bài đọc và 96 bài nghe viết mới, không dùng bản thu trong sách. Tổng số Bộ đề lớp 9 là 100.
- **Đã kiểm tra:** kiểm thử tự động (cấu trúc, đáp án mẫu, bản dịch, câu trích đúng nguyên văn, lời nghe và file nghe, mốc câu, nghĩa của mọi từ trong bài nghe, không trùng câu với mọi đề đang có); rà soát độc lập (AI) ba lượt toàn bộ 48 đề: lượt 1 sửa 478 chỗ, lượt 2 sửa 189 chỗ, lượt 3 sửa 13 chỗ. Các sự kiện chính trong bài đọc, bài điền từ đã tra cứu trên mạng ở lượt 1 và 2; một số chi tiết phụ chưa tra được nguồn. Máy nhận dạng giọng nói nghe lại cả 96 file, lời khớp với đề.
- **Sau khi triển khai:** vào Quản trị › Đề HSG, nhập 48 file `HSG9-BD57.json` … `HSG9-BD104.json` trong `content/hsg9` rồi phát hành.
- **Còn thiếu:** giáo viên chưa rà soát chuyên môn; giọng nghe là giọng máy.

## v0.24.4 – Mind map từ vựng ra trang Luyện (01/01/2027)
- **Đã làm:** chuyển lối vào mind map từ trang Từ vựng theo chủ đề ra trang Luyện; địa chỉ trang và dữ liệu không đổi. Không có migration, không cần `db:update-content`.
- **Đã kiểm tra:** E2E `vocab-maps`, `vocab-maps-due` (báo sơ đồ đến hạn), `vocab-topics` trên điện thoại 390px.
- **Còn thiếu:** giáo viên rà soát nội dung sơ đồ.

## v0.24.3 – Bộ đề 57–100 lớp 8 (01/01/2027)
- **Đã làm:** 44 đề theo dạng bài và điểm kiến thức của tài liệu 56 đề lớp 8 do giáo viên cung cấp; câu hỏi, bài đọc viết mới. Tổng số Bộ đề lớp 8 là 100.
- **Đã kiểm tra:** kiểm thử tự động (cấu trúc, đáp án mẫu, bản dịch, đáp án rải đều, không trùng câu với mọi đề đang có); trọng âm, phát âm đối chiếu từ điển bằng máy; rà soát độc lập (AI) ba lượt toàn bộ phần viết tay của 44 đề: lượt 1 sửa 215 chỗ, lượt 2 sửa 74 chỗ, lượt 3 sửa 6 chỗ. Sự kiện trong 44 bài đọc đã tra cứu trên mạng ở lượt 2.
- **Sau khi triển khai:** vào Quản trị › Đề HSG, nhập 44 file `HSG8-BD57.json` … `HSG8-BD100.json` trong `content/hsg8` rồi phát hành.
- **Còn thiếu:** giáo viên chưa rà soát chuyên môn; chưa có phần Nghe.

## v0.24.2 – Thẻ nghĩa không còn che sơ đồ mind map (01/01/2027)
- **Đã làm:** bố cục hai cột từ 768px, tự cuộn tới ô đang chọn. Không có migration, không cần `db:update-content`.
- **Đã kiểm tra:** E2E đo thẻ và từng ô ở 1366x600, 1024x600, 768x1024, 844x390, 390x844, 360x640; chữ không tràn ô ở 360, 390, 768, 1024px; rà soát độc lập, đã sửa ba lỗi tìm được.
- **Còn thiếu:** chưa thử trên điện thoại thật khi bàn phím đang mở.

## v0.24.1 – Luyện nghe tra được nghĩa mọi từ (01/01/2027)
- **Đã làm:** `content/listening/glossary.json` (nghĩa, phiên âm Anh – Anh của từ ngoài từ điển), `src/lib/word-forms.ts` (dạng bất quy tắc, so sánh, số), `content/listening/senses.json` (đủ nghĩa cho từ nhiều nghĩa), `src/lib/word-lookup.ts` (thứ tự tra). Không có migration, không cần `db:update-content`.
- **Đã kiểm tra:** `tests/unit/word-lookup.test.ts` chạm mọi từ của 104 bài nghe; đề mới có từ thiếu nghĩa thì kiểm thử này báo lỗi. Phiên âm đối chiếu với bộ từ điển mở ipa-dict (giọng Anh).
- **Còn thiếu:** sổ tay và trang Từ điển vẫn hiện nghĩa cũ của từ nhiều nghĩa, vì nghĩa đó nằm trong CSDL; nghĩa lấy theo từ, chưa chọn theo ngữ cảnh từng câu; giáo viên chưa rà soát.

## v0.24.0 – Học từ vựng bằng mind map, phần cùng vần (01/01/2027)
- **Đã làm:** `content/vocab/maps/rhyme.json`, dùng chung trang, API và lịch ôn. Không có migration, không cần `db:update-content`.
- **Đã kiểm tra:** `build.py` tự kiểm tra mọi từ kết thúc bằng âm chung; phiên âm đối chiếu với từ điển ipa-dict (en_UK); rà soát độc lập toàn bộ nội dung; chữ trên cả 58 sơ đồ không tràn ở 390px và 360px.
- **Còn thiếu:** giáo viên chưa rà soát nội dung; giọng đọc chưa nghe thử trên máy thật.

## v0.24.0 – Học từ vựng bằng mind map, phần chủ đề (01/01/2027)
- **Đã làm:** `content/vocab/maps/topic.json`, dùng chung trang, API và lịch ôn với họ từ. Không có migration, không cần `db:update-content`.
- **Đã kiểm tra:** phiên âm đối chiếu với từ điển ipa-dict (en_UK); rà soát độc lập toàn bộ nội dung; chữ trên cả 66 sơ đồ không tràn ở 390px và 360px.
- **Còn thiếu:** giáo viên chưa rà soát nội dung; giọng đọc chưa nghe thử trên máy thật; sơ đồ cùng vần làm ở phần sau.

## v0.23.0 – Học từ vựng bằng mind map, phần họ từ (01/01/2027)
- **Đã làm:** dữ liệu ở `content/vocab/maps`, trang `/student/vocab/so-do`, API `/api/v1/vocab-maps/[slug]`. Không có migration, không cần `db:update-content`.
- **Đã kiểm tra:** phiên âm đối chiếu tự động với từ điển ipa-dict (en_UK), chỗ khác nhau đã xem từng từ; rà soát độc lập toàn bộ câu ví dụ, bản dịch, hình; lint, typecheck, unit, integration, build và E2E của mục này đạt; cả 113 sơ đồ không ngắt chữ ở 390px và 360px.
- **Còn thiếu:** giáo viên chưa rà soát nội dung; giọng đọc chưa nghe thử trên máy thật; sơ đồ theo chủ đề và cùng vần làm ở các phần sau.

## v0.22.0 – Nhập và phát hành nhiều đề HSG cùng lúc (01/01/2027)
- **Đã làm:** nhập nhiều file (`BulkExamImport`), chọn và phát hành nhiều đề (`ExamSelection`, `PUT /api/v1/admin/exams/publish`), nhật ký ghi riêng từng đề.
- **Đã kiểm tra:** kiểm thử đơn vị, tích hợp và E2E (điện thoại 390px), gồm mất mạng giữa chừng, file lỗi, trùng mã, sai quyền; chạy thử với 50 file `HSG7-BD51` … `BD100` trên CSDL mẫu. Rà soát độc lập (AI): sửa 6 chỗ, gồm đề đã lưu nhưng mất phản hồi bị báo là bỏ qua, và hai file trùng câu nhau tạo đề thiếu câu.
- **Còn thiếu:** thay bản nháp và cập nhật lời giải vẫn làm từng file, vì cần xem trước và xác nhận riêng.

## v0.21.4 – Bộ đề 51–100 lớp 7 (01/01/2027)
- **Đã làm:** 50 đề theo dạng bài của đề 51–100 trong tài liệu giáo viên cung cấp; câu hỏi, bài đọc viết mới. Tổng số Bộ đề lớp 7 là 100.
- **Đã kiểm tra:** kiểm thử tự động (cấu trúc, đáp án mẫu, bản dịch, đáp án rải đều, không trùng câu với mọi đề đang có); rà soát độc lập (AI) ba lượt cả 3.000 câu, sửa 321 chỗ ở lượt 1, 99 chỗ ở lượt 2 và 64 chỗ ở lượt 3 (thêm đáp án đúng còn thiếu, thay phương án nhiễu có thể đúng, sửa câu sai sự thật); 500 câu phát âm, trọng âm đối chiếu với hai từ điển phát âm. Không thấy đáp án trắc nghiệm nào chọn sai.
- **Sau khi triển khai:** vào Quản trị › Đề HSG, nhập 50 file `HSG7-BD51.json` … `HSG7-BD100.json` trong `content/hsg7` rồi phát hành.
- **Còn thiếu:** giáo viên chưa rà soát chuyên môn; chưa có phần Nghe.

## v0.21.3 – Quy trình làm nhiều PR cùng lúc (01/01/2027)
- **Đã làm:** quy tắc làm song song trong `CLAUDE.md` mục 6, thư mục `changes/`, lệnh `npm run release` (`scripts/release.ts`).
- **Đã kiểm tra:** kiểm thử đơn vị `tests/unit/release.test.ts` chạy trên nội dung thật của 5 tệp; chạy thử trọn một đợt hai PR trên bản sao. Rà soát độc lập (AI): sửa 8 chỗ, gồm nguy cơ đưa lên trang bản chưa kiểm tra chung và thiếu bước cho PR có migration.
- **Còn thiếu:** mới dùng cho đợt phát hành đầu tiên (chính bản này, một PR); chưa thử đợt nhiều PR trên `main` thật.

## v0.21.2 – Sửa câu chữ mục từ vựng (01/01/2027, nhánh `claude/vocab-wording`)
- **Đã làm:** viết lại một mẹo ở trang "Cách học từ vựng", giải thích sth và sb; đặt ngoặc kép cho từ tiếng Anh trong tám mẹo nhớ.
- **Đã kiểm tra:** kiểm thử đơn vị liên quan, lint, TypeScript đạt; xem ảnh chụp ở 390 px.
- **Còn thiếu:** toàn bộ E2E chạy ở CI của yêu cầu gộp; giáo viên chưa rà soát chuyên môn.

## v0.21.1 – So sánh trạng từ lớp 8 (01/01/2027, nhánh `claude/comparison-grade-8`)
- **Đã làm:** hai chuyên đề so sánh trạng từ lớp 8 có bảng đổi kiểu so sánh (10 trạng từ), trò ghép từ thành câu (12 câu); chuyên đề trạng từ ngắn thêm lý thuyết bằng, không bằng và nhất. Trò ghép từ không ghi kết quả học tập. Không đổi bài tập, không có migration.
- **Đã kiểm tra:** 2.406 kiểm thử đơn vị và tích hợp đạt; lint, TypeScript, build đạt; E2E trang ngữ pháp ở 360 px và 390 px đạt, 1 bỏ qua (dữ liệu mẫu chưa có đề HSG lớp 6). Rà soát độc lập (AI): sửa một câu đúng bị chấm sai, một câu trùng ví dụ công thức, hai chỗ lời giải thích dễ hiểu nhầm.

## v0.21.0 – Cách đặt câu đúng, lớp 6 (01/01/2027, nhánh `claude/grammar-sentence-building`)
- **Đã làm:** bài mở đầu tự soạn ở đầu Ngữ pháp lớp 6 (`grade6-mo-dau.txt`): 9 mục lý thuyết, 10 ví dụ, 7 lỗi sai, 18 câu bài tập; bảng so câu Việt Anh (`SentenceFrames`), trò ghép từ thành câu (6 câu, không ghi kết quả học tập). Không có migration.
- **Đã kiểm tra:** 2.393 kiểm thử đơn vị và tích hợp đạt; lint, TypeScript, build đạt; E2E trang ngữ pháp ở 360 px và 390 px đạt, 1 bỏ qua (dữ liệu mẫu chưa có đề HSG lớp 6); xem ảnh chụp ở 390 px và 1200 px. Rà soát độc lập (AI): không có đáp án sai; đã sửa 12 chỗ, gồm một câu điền giới từ có hai đáp án, vài quy tắc nói quá tuyệt đối, một câu dịch lệch, nhãn cho trình đọc màn hình.
- **Còn thiếu:** toàn bộ E2E chạy ở CI của yêu cầu gộp; giáo viên chưa rà soát chuyên môn.

## v0.20.0 – Luyện nghe 6 bước (01/01/2027, nhánh `claude/listening-6-steps`)
- **Đã làm:** trang `/student/listening` dùng lại 104 bài nghe của 52 Bộ đề lớp 9; buổi luyện 6 bước (nghe thử, nghe kèm lời và tra từ, nghe lại từng câu, chép chính tả và nói theo, đổi tốc độ, nghe lại sau 2, 4, 7 ngày), trang cách luyện nghe. Không có migration, không thêm bài nghe mới.
- **Đã kiểm tra:** mốc của 2.016 câu tìm bằng máy nhận dạng giọng nói rồi dời vào khoảng lặng; cắt riêng từng câu theo mốc và cho máy nhận dạng lại, so chữ đầu và chữ cuối với lời bài, không thấy câu nào bị cắt mất chữ. Kiểm thử đơn vị, tích hợp, lint, TypeScript, build đạt; E2E của mục này đạt ở 390 px và máy tính, xem ảnh chụp; toàn bộ E2E chạy ở CI của yêu cầu gộp. Rà soát độc lập (AI): 10 lỗi, đã sửa cả 10 (nặng nhất: đang phát mà bấm câu khác thì im tiếng).
- **Còn thiếu:** chưa thử trên iPhone thật; chưa có bản dịch tiếng Việt cho từng câu trong lời bài nghe; bước nói theo không chấm điểm, học sinh tự so giọng.

## v0.19.0 – Từ vựng theo chủ đề lớp 6, 7, 8, 9 (01/01/2027, nhánh `claude/vocab-topics`)
- **Đã làm:** 48 chủ đề theo Unit sách Global Success, 144 nhóm, 1.021 từ (lớp 6: 263, lớp 7: 251, lớp 8: 256, lớp 9: 251); buổi học 5 bước, lịch ôn cách ngày, mục tiêu ngày, kiểm tra cuối chủ đề, phiếu in, trang hướng dẫn. Nghĩa, câu ví dụ, mẹo nhớ tự viết. Hình phần lớn từ Fluent Emoji Flat (MIT). Không có migration.
- **Đã kiểm tra:** 2.373 kiểm thử đơn vị và tích hợp đạt; lint, TypeScript, build đạt; E2E của mục từ vựng ở 390 px đạt, xem ảnh chụp và bản in A4; toàn bộ E2E chạy ở CI của yêu cầu gộp. Danh sách từ đối chiếu từ ít nhất hai trang tổng hợp cho mỗi khối. Phiên âm và mức CEFR của khoảng 520 từ đơn khớp danh sách Oxford 3000/5000; từ còn lại so với từ điển phiên âm mở. Rà soát độc lập (AI) toàn bộ nội dung và mã: đã sửa khoảng 25 chỗ nội dung (câu ví dụ thiếu tự nhiên, một chi tiết sai về múa rối nước, từ gần nghĩa trong cùng chủ đề), thêm đáp án đồng nghĩa cho khoảng 130 từ, và 8 lỗi mã (chép chính tả từ có gạch nối, nhắc ôn chỉ tính một khối, máy không có giọng đọc, phiếu in).
- **Còn thiếu:** chưa đối chiếu với sách giấy; giáo viên chưa rà soát chuyên môn. Âm thanh là giọng máy của thiết bị.

## v0.18.0 – Tọa độ thì lớp 9 (01/01/2027, nhánh `claude/tense-coordinates-grade-9`)
- **Đã làm:** chuyên đề tổng hợp các thì, tự soạn (`grade9-them.json`, `grade9-26.txt`, `grade9-cau-26.txt`), bảng bấm được `TenseGrid` ghép dạng động từ tự động. Không có migration.
- **Đã kiểm tra:** 2.364 kiểm thử đơn vị và tích hợp đạt; lint, TypeScript, build đạt; E2E trang ngữ pháp ở 360 px và 390 px đạt, 1 bỏ qua (dữ liệu mẫu chưa có đề HSG lớp 6). Rà soát độc lập (AI): 45 đáp án trắc nghiệm đúng; đã sửa thứ tự bảng chọn góc nhìn, một phương án nhiễu vốn đúng ngữ pháp, các chỗ định nghĩa chưa khớp nhau, nhãn cho trình đọc màn hình.
- **Còn thiếu:** toàn bộ E2E chạy ở CI của yêu cầu gộp; giáo viên chưa rà soát chuyên môn.

## Bộ đề 32–100 lớp 6 (01/01/2027, nhánh `content/hsg6-sets-32-100`)
- **Đã làm:** HSG6-BD32 … HSG6-BD100 (69 đề, mỗi đề 60 câu, 11 bài, 75 phút, 3 kĩ năng), đưa tổng số Bộ đề lớp 6 lên 100. Tài liệu tham khảo (94 file) phần lớn ở mức lớp 8–9 nên chỉ lấy dạng bài, câu hỏi và bài đọc viết mới ở mức HSG lớp 6, mỗi đề một chủ đề. Không đổi mã ứng dụng, không có migration.
- **Đã kiểm tra:** kiểm thử tự động (cấu trúc, đáp án mẫu, bản dịch, vị trí đáp án rải đều, không trùng câu với mọi đề đang có); đối chiếu với tài liệu gốc để không giữ nguyên câu; rà soát độc lập (AI) cả 4.140 câu, hai lượt, đã sửa 437 chỗ ở lượt 1 và 95 chỗ nhỏ ở lượt 2 (lượt 2 không thấy đáp án trắc nghiệm nào sai): chủ yếu bổ sung cách trả lời đúng còn thiếu, thay lựa chọn nhiễu cũng đúng, sửa chi tiết chưa chính xác trong bài đọc về người thật.
- **Sau khi triển khai:** vào Quản trị › Đề HSG, nhập 69 file `HSG6-BD32.json` … `HSG6-BD100.json` trong `content/hsg6` rồi phát hành.
- **Còn thiếu:** giáo viên chưa xác nhận rà soát chuyên môn. Chưa có phần Nghe.

## v0.17.1 – So sánh lớp 7 (01/01/2027, nhánh `claude/comparison-grade-7`)
- **Đã làm:** hai chuyên đề so sánh lớp 7 có bảng đổi kiểu so sánh (thêm bảng số lượng: as many, as much, more, the most), trò ghép từ thành câu (12 câu) và ba mục lý thuyết: less ... than, so sánh số lượng hơn, kém, bằng nhau. Trò ghép từ không ghi kết quả học tập. Không đổi bài tập, không có migration.
- **Đã kiểm tra:** 2.357 kiểm thử đơn vị và tích hợp đạt; lint, TypeScript, build đạt; E2E trang ngữ pháp ở 360 px và 390 px đạt, 1 bỏ qua (dữ liệu mẫu chưa có đề HSG lớp 6). Rà soát độc lập (AI): sửa một câu đúng bị chấm sai, một câu trùng đáp án bài tập, hai chỗ lý thuyết dễ hiểu nhầm, nhãn cho trình đọc màn hình.
- **Còn thiếu:** toàn bộ E2E chạy ở CI của yêu cầu gộp; giáo viên chưa rà soát chuyên môn.

## v0.17.0 – Ôn luyện ngữ pháp lớp 8, lớp 9 (31/12/2026, nhánh `claude/grammar-grade-7`, chung yêu cầu gộp với v0.16.0)
- **Đã làm:** lớp 8 và lớp 9, mỗi khối 25 chuyên đề trong 5 chặng, 825 câu luyện tập, 375 câu kiểm tra, 50 câu ôn tập cuối chặng. Không gộp hay tách chuyên đề, chỉ đổi thứ tự học. Lớp 8 chọn 750 câu khác nhau nhất từ tài liệu gốc và thêm 75 câu tự điền. Lớp 9: câu gốc chỉ thay tên người, danh từ nên viết mới cả 1.125 câu trắc nghiệm theo đúng 5 kĩ năng của mỗi chuyên đề. Mười một chuyên đề về thì có công thức ghép mảnh, biểu đồ, bài giải mẫu. Không có migration.
- **Đã kiểm tra:** 2.343 kiểm thử đơn vị và tích hợp đạt; 154 kiểm thử E2E đạt, 1 bỏ qua (dữ liệu mẫu chưa có đề HSG lớp 6 ở mục Kiến thức ngôn ngữ), 1 lỗi do chạy qua nửa đêm giờ Việt Nam (chuỗi ngày học thành 2), chạy lại đạt; xem ảnh chụp ở 390 px và 1200 px. Rà soát độc lập (AI) toàn bộ nội dung và mã: không có đáp án sai; đã sửa khoảng 50 chỗ ở lớp 8 và 80 chỗ ở lớp 9, gồm vị trí đáp án đoán được theo quy luật, lựa chọn nhiễu cũng đúng, câu tự điền thiếu đáp án, giải thích chưa bao quát, một kiểu biểu đồ dễ hiểu nhầm.
- **Sửa kèm:** tổng thời lượng bài nghe ở trang trình chiếu đôi khi không hiện (E2E trên GitHub phát hiện); một phép đếm E2E đọc danh sách khi trang còn đang truyền về.
- **Còn thiếu:** giáo viên chưa rà soát chuyên môn. Âm thanh là giọng máy của thiết bị.

## v0.16.0 – Ôn luyện ngữ pháp lớp 7 (31/12/2026, nhánh `claude/grammar-grade-7`)
- **Đã làm:** 25 chuyên đề lớp 7 trong 4 chặng, 825 câu luyện tập, 375 câu kiểm tra, 40 câu ôn tập cuối chặng. Không gộp hay tách chuyên đề, chỉ đổi thứ tự học. Tài liệu gốc có 1.500 câu luyện tập soạn theo mẫu nên nhiều câu na ná nhau; chỉ dùng 750 câu khác nhau nhất và thêm 75 câu tự điền. Đã sửa câu có hai lựa chọn cùng đúng, câu vô nghĩa, lời dẫn không khớp đáp án và viết lại toàn bộ giải thích. Không có migration.
- **Đã kiểm tra:** 2.120 kiểm thử đơn vị và tích hợp đạt; 153 kiểm thử E2E đạt, 1 bỏ qua (dữ liệu mẫu chưa có đề HSG lớp 6 ở mục Kiến thức ngôn ngữ); xem ảnh chụp ở 390 px và 1200 px. Rà soát độc lập (AI) toàn bộ nội dung và mã: không có đáp án sai; đã sửa khoảng 60 chỗ gồm lựa chọn nhiễu cũng đúng, câu thiếu tự nhiên, lời dẫn lệch đáp án, giải thích chưa nói tới lựa chọn trong câu.
- **Còn thiếu:** giáo viên chưa rà soát chuyên môn. Âm thanh là giọng máy của thiết bị.
- **Bổ sung sau khi gộp v0.15.1:** sáu chuyên đề về thì có công thức ghép mảnh, biểu đồ, bài giải mẫu (`grade7-cong-thuc.json`); rà soát độc lập (AI) đã sửa 6 chỗ (một đề mẫu có hai đáp án, thiếu cách chia be, thiếu câu trả lời ngắn).

## v0.15.2 – Ghép câu so sánh (31/12/2026, nhánh `claude/comparison-builder`)
- **Đã làm:** hai chuyên đề So sánh hơn và So sánh nhất lớp 6 có thêm bảng đổi kiểu so sánh, trò ghép từ thành câu (12 câu) và mục lý thuyết so sánh bằng, không bằng. Trò ghép từ không ghi kết quả học tập. Không có migration.
- **Đã kiểm tra:** 2.085 kiểm thử đơn vị và tích hợp đạt sau khi ghép với v0.15.1; E2E chạy theo từng phần trên máy phát triển, desktop và 390 px, 1 bỏ qua (dữ liệu mẫu chưa có đề HSG lớp 6 ở mục Kiến thức ngôn ngữ). Rà soát độc lập (AI): sửa một câu ghép đúng bị chấm sai, ba lời nhắc chưa chuẩn, tiêu điểm bàn phím.
- **Còn thiếu:** giáo viên chưa rà soát chuyên môn. Chưa có so sánh của trạng từ và so sánh số lượng (more books than).

## v0.15.1 – Công thức và biểu đồ chặng Các thì lớp 6 (31/12/2026, nhánh `claude/grammar-tense-formulas`)
- **Đã làm:** công thức ghép mảnh, biểu đồ, bài giải mẫu cho sáu chuyên đề 12–17 (`content/grammar/src/grade6-cong-thuc.json`, `TenseVisual.tsx`). Không đổi bài tập, không có migration.
- **Đã kiểm tra:** 2.072 kiểm thử đơn vị và tích hợp đạt; lint, TypeScript, build đạt; E2E trang ngữ pháp ở 360 px và 390 px đạt 3, bỏ qua 1 (dữ liệu mẫu chưa có đề HSG lớp 6). Rà soát độc lập (AI) nội dung và mã: đã sửa thứ tự quy tắc thêm -ing (lie → lying), điều kiện gấp đôi phụ âm, bổ sung ngoại lệ, sửa chỗ dễ hiểu nhầm ở công thức trạng từ tần suất và biểu đồ, thay một ví dụ trùng đáp án bài tập, gắn nhãn tiếng Anh cho máy đọc màn hình.
- **Còn thiếu:** toàn bộ E2E chạy ở CI của yêu cầu gộp; giáo viên chưa rà soát chuyên môn.

## v0.15.0 – Ôn luyện ngữ pháp lớp 6 (31/12/2026, nhánh `claude/grammar-grade-6`)
- **Đã làm:** mục Ôn luyện ngữ pháp ở trang Luyện: 25 chuyên đề lớp 6 trong 5 chặng, 312 câu bài tập và 50 câu ôn tập cuối chặng. Tài liệu gốc 25 chuyên đề, 225 câu; đã gộp hai chuyên đề sở hữu, tách chuyên đề câu ghép và câu điều kiện, sửa các chỗ giải thích sai hoặc lộ đáp án. Không có migration.
- **Đã kiểm tra:** 2.066 kiểm thử đơn vị và tích hợp đạt; 152 kiểm thử E2E đạt, 1 bỏ qua (dữ liệu mẫu chưa có đề HSG lớp 6 ở mục Kiến thức ngôn ngữ); xem ảnh chụp ở 360 px và 1200 px. Rà soát độc lập (AI) toàn bộ nội dung và mã: không có đáp án sai; đã sửa 3 chỗ lý thuyết hoặc lý do sai chưa đúng, 2 câu chưa đủ ngữ cảnh, bổ sung cách trả lời đúng, và sửa lỗi bấm Enter là nộp cả bài.
- **Còn thiếu:** giáo viên chưa rà soát chuyên môn. Ngữ pháp lớp 7, 8, 9 chưa soạn. Âm thanh là giọng máy của thiết bị.

## Bộ đề 1–56 lớp 8 (31/12/2026, nhánh `content/hsg8-sets-1-56`)
- **Đã làm:** HSG8-BD01 … HSG8-BD56 (56 đề, mỗi đề 60 câu, 11 bài, 75 phút, 3 kĩ năng), biên soạn lại theo cấu trúc tài liệu đề ôn luyện HSG lớp 8 (101 file, chọn 56 đề không trùng nhau). Không đổi mã ứng dụng, không có migration.
- **Đã kiểm tra:** kiểm thử tự động (cấu trúc, đáp án mẫu, bản dịch, không trùng câu với đề lớp 6, 7, 9 và vào 10); đối chiếu với tài liệu gốc để không giữ nguyên câu; rà soát độc lập (AI) cả 3.360 câu và soát lại phần đã sửa.
- **Sau khi triển khai:** vào Quản trị › Đề HSG, nhập 56 file trong `content/hsg8` rồi phát hành.
- **Còn thiếu:** giáo viên chưa xác nhận rà soát chuyên môn. Chưa có phần Nghe.

## Bộ đề 1–50 lớp 7 (31/12/2026, nhánh `content/hsg7-sets-1-50`)
- **Đã làm:** HSG7-BD01 … HSG7-BD50 (50 đề, mỗi đề 60 câu, 11 bài, 75 phút, 3 kĩ năng), biên soạn lại theo cấu trúc tài liệu 50 đề ôn luyện HSG lớp 7. Đề số 23 của tài liệu gốc để trống nên Bộ đề 23 tự soạn. Không đổi mã ứng dụng, không có migration.
- **Đã kiểm tra:** kiểm thử tự động (cấu trúc, đáp án mẫu, bản dịch, không trùng câu với đề lớp 6, lớp 9 và vào 10); đối chiếu với tài liệu gốc để không giữ nguyên câu; rà soát độc lập (AI) cả 3.000 câu, đã sửa các câu có thể hiểu hai cách, chi tiết chưa chính xác trong bài đọc và bổ sung cách viết đúng còn thiếu.
- **Sau khi triển khai:** vào Quản trị › Đề HSG, nhập 50 file trong `content/hsg7` rồi phát hành.
- **Còn thiếu:** giáo viên chưa xác nhận rà soát chuyên môn. Chưa có phần Nghe.

## Bộ đề 40 Ôn thi vào 10 THPT (31/12/2026, nhánh `content/vao10-bd40`)
- **Đã làm:** V10-BD40 (40 câu, 8 bài) theo cấu trúc đề tuyển sinh tỉnh Lạng Sơn năm học 2025–2026. Bản đề nhận được thiếu phần IV, V, VII nên ba phần này soạn theo dạng của đề 2026–2027. Không đổi mã ứng dụng, không có migration.
- **Đã kiểm tra:** kiểm thử tự động; rà soát độc lập (AI) cả 40 câu, không có đáp án sai, đã sửa một câu tìm lỗi sai có thể hiểu hai cách và bổ sung cách viết đúng.
- **Sau khi triển khai:** vào Quản trị › Đề HSG, nhập V10-BD40.json rồi phát hành.
- **Còn thiếu:** giáo viên chưa xác nhận rà soát chuyên môn. Chưa có phần Nghe.

## Bộ đề 39 Ôn thi vào 10 THPT (31/12/2026, nhánh `content/vao10-bd39`)
- **Đã làm:** V10-BD39 (40 câu, 7 bài) theo cấu trúc đề tuyển sinh tỉnh Lạng Sơn năm học 2024–2025. Không đổi mã ứng dụng, không có migration.
- **Đã kiểm tra:** kiểm thử tự động; rà soát độc lập (AI) cả 40 câu, không có đáp án sai, đã bổ sung cách viết đúng còn thiếu.
- **Sau khi triển khai:** vào Quản trị › Đề HSG, nhập V10-BD39.json rồi phát hành.
- **Còn thiếu:** giáo viên chưa xác nhận rà soát chuyên môn. Chưa có phần Nghe.

## Bộ đề 38 Ôn thi vào 10 THPT (31/12/2026, nhánh `content/vao10-bd38`)
- **Đã làm:** V10-BD38 (40 câu, 8 bài) theo cấu trúc đề tuyển sinh tỉnh Lạng Sơn năm học 2026–2027. Không đổi mã ứng dụng, không có migration.
- **Đã kiểm tra:** kiểm thử tự động; rà soát độc lập (AI) cả 40 câu, đã sửa một bản dịch, một câu tiếng Anh chưa tự nhiên và cách viết đúng còn thiếu.
- **Sau khi triển khai:** vào Quản trị › Đề HSG, nhập V10-BD38.json rồi phát hành.
- **Còn thiếu:** giáo viên chưa xác nhận rà soát chuyên môn. Chưa có phần Nghe.

## Bộ đề 9–37 Ôn thi vào 10 THPT (31/12/2026, nhánh `content/vao10-bd09-bd37`)
- **Đã làm:** 29 bộ đề V10-BD09 … BD37 (1.160 câu) soạn bằng `content/vao10/src/`. Không đổi mã ứng dụng, không có migration.
- **Đã kiểm tra:** so chuỗi 6 từ với đề tham khảo; không câu nào trùng đề lớp 6, 9 và Bộ đề 1–8; rà soát độc lập (AI) cả 1.160 câu, đã sửa phương án có hai đáp án, cách viết đúng còn thiếu, bản dịch và chi tiết sai trong bài đọc.
- **Sau khi triển khai:** vào Quản trị › Đề HSG, nhập 29 file JSON rồi phát hành.
- **Còn thiếu:** giáo viên chưa xác nhận rà soát chuyên môn. Bộ tài liệu tham khảo thiếu đề số 12 nên chỉ có 29 đề. Chưa có phần Nghe.

## v0.14.0 – Nhánh Ôn thi vào 10 THPT (31/12/2026, nhánh `feature/v0.14.0-vao-10`)
- **Đã làm:** nhánh đề mới (`grade = 10`), 8 bộ đề V10-BD01 … BD08 (320 câu) soạn bằng `content/vao10/src/`. Không có migration.
- **Đã kiểm tra:** 1.475 kiểm thử đơn vị và tích hợp, 150 kiểm thử trình duyệt đạt; so câu chữ với đề gốc và với đề lớp 6, 9; xem màn hình 390px và 1280px; rà soát độc lập (AI) cả 320 câu và phần mã, đã sửa 2 câu có hai đáp án, bản dịch đoạn văn thiếu số chỗ trống, các cách viết đúng còn thiếu và đường dẫn bài được giao.
- **Sau khi triển khai:** vào Quản trị › Đề HSG, nhập 8 file JSON trong `content/vao10` rồi phát hành.
- **Còn thiếu:** giáo viên chưa xác nhận rà soát chuyên môn. Đề gốc không có phần Nghe nên nhánh này chưa có bài nghe.

## Bộ đề 43–52 lớp 9 (31/12/2026, nhánh `content/hsg9-bd47-bd56`)
- **Đã làm:** mười đề tổng hợp, 730 câu (110 câu nghe), 20 file MP3 giọng máy, soạn bằng `content/hsg9/src/`. Không đổi mã ứng dụng, không có migration.
- **Đã kiểm tra:** so chuỗi 5 từ với tài liệu tham khảo; máy nhận dạng giọng nói nghe lại cả 20 file; rà soát độc lập (AI) cả 730 câu, đã sửa lỗi.
- **Sau khi triển khai:** vào Quản trị › Đề HSG, nhập 10 file JSON rồi phát hành.
- **Còn thiếu:** giáo viên chưa xác nhận rà soát chuyên môn và chưa nghe thử.

## Bộ đề 33–42 lớp 9 (31/12/2026, nhánh `content/hsg9-bd37-bd46`)
- **Đã làm:** mười đề tổng hợp, 730 câu (110 câu nghe), 20 file MP3 giọng máy, soạn bằng `content/hsg9/src/`. Không đổi mã ứng dụng, không có migration.
- **Đã kiểm tra:** so chuỗi 5 từ với tài liệu tham khảo; máy nhận dạng giọng nói nghe lại cả 20 file; rà soát độc lập (AI) cả 730 câu, đã sửa lỗi.
- **Sau khi triển khai:** vào Quản trị › Đề HSG, nhập 10 file JSON rồi phát hành.
- **Còn thiếu:** giáo viên chưa xác nhận rà soát chuyên môn và chưa nghe thử.

## v0.13.10 – Phát bài nghe khi trình chiếu (31/12/2026, nhánh `claude/presenter-audio`)
- **Đã làm:** thêm trình phát bài nghe vào trang trình chiếu của giáo viên và quản trị. Không có migration.
- **Đã kiểm tra:** kiểm thử đầu cuối (phát, tạm dừng, lùi, nghe lại, chuyển câu, mạng hỏng, màn hình 390px); rà soát độc lập (AI), đã sửa 2 lỗi xử lý mạng hỏng.

## Bộ đề 23–32 lớp 9 (31/12/2026, nhánh `content/hsg9-bd27-bd36`)
- **Đã làm:** mười đề tổng hợp, 730 câu (110 câu nghe), 20 file MP3 giọng máy, soạn bằng `content/hsg9/src/`. Không đổi mã ứng dụng, không có migration.
- **Đã kiểm tra:** so chuỗi 5 từ với tài liệu tham khảo; máy nhận dạng giọng nói nghe lại cả 20 file; rà soát độc lập (AI) cả 730 câu, đã sửa lỗi.
- **Sau khi triển khai:** vào Quản trị › Đề HSG, nhập 10 file JSON rồi phát hành.
- **Còn thiếu:** giáo viên chưa xác nhận rà soát chuyên môn và chưa nghe thử.

## Phần Nghe cho Bộ đề 1–12 lớp 9 (31/12/2026, nhánh `content/hsg9-listening-sets-1-12`)
- **Đã làm:** 24 bài nghe, 132 câu, 24 file MP3 giọng máy; 758 câu cũ giữ nguyên từng chữ (đã so với bản trên `main`). Không đổi mã ứng dụng, không có migration.
- **Đã kiểm tra:** máy nhận dạng giọng nói nghe lại cả 24 file và so với lời bài; rà soát độc lập (AI) cả 132 câu.
- **Sau khi triển khai:** vào Quản trị › Đề HSG, chọn lại 12 file JSON để thêm phần Nghe.
- **Còn thiếu:** giáo viên chưa nghe thử và xác nhận.

## v0.13.9 – Phần Nghe cho Bộ đề 13–22 lớp 9 (31/12/2026, nhánh `content/hsg9-tap2-listening`)
- **Đã làm:** 20 bài nghe, 110 câu; 20 file MP3 tạo bằng `content/hsg9/src/make_audio.py` (mô hình Kokoro-82M, giấy phép Apache-2.0); chức năng thêm phần Nghe vào bộ đề đã phát hành (`exam-update.service.ts`). Không có migration.
- **Đã kiểm tra:** cho máy nhận dạng giọng nói nghe lại cả 20 file và so với lời bài, khớp 95–100%, chỗ khác là cách viết số và chính tả.
- **Rà soát độc lập (AI):** cả 110 câu nghe không sai đáp án; đã sửa đáp án nhận thiếu, một bản dịch, trình phát nghe và các lỗi nhỏ khác.
- **Sau khi triển khai:** vào Quản trị › Đề HSG, chọn lại 10 file JSON để thêm phần Nghe.
- **Còn thiếu:** giáo viên chưa nghe thử và xác nhận; giọng máy, chưa có bản thu người bản xứ.

## Bộ đề 13–22 lớp 9 (31/12/2026, nhánh `content/hsg9-bd17-bd26`)
- **Đã làm:** mười đề tổng hợp, 620 câu, soạn bằng `content/hsg9/src/`; rà soát độc lập (AI) một lượt cả 620 câu, đã sửa lỗi; kiểm tra nhập thử (xem trước) đủ 620 câu, không trùng.
- **Còn thiếu:** giáo viên chưa xác nhận rà soát chuyên môn.

## Bộ đề 3–12 lớp 9 (30/12/2026, nhánh `content/hsg9-bd07-bd16`)
- **Đã làm:** mười đề tổng hợp, 620 câu, soạn bằng `content/hsg9/src/`; rà soát độc lập (AI) một lượt cả 620 câu, đã sửa lỗi; nhập thử đủ 620 câu vào CSDL thử, không trùng câu đã có.
- **Còn thiếu:** giáo viên chưa xác nhận rà soát chuyên môn.

## v0.13.8 – Bộ đề phải có từ 3 kĩ năng (30/12/2026, nhánh `fix/v0.13.8-bo-de-3-skills`)
- **Đã làm:** xếp loại theo số kĩ năng, không theo tên; 4 đề lớp 9 đổi tên thành chuyên đề; Bộ đề 5, 6 lớp 9 đánh số lại thành 1, 2, danh sách xếp theo số. Không có migration.
- **Sau khi triển khai:** cập nhật tên 6 đề lớp 9 (DH01, NP01, PA01, VT01, BD05, BD06) trên trang Quản trị bằng "Cập nhật lời giải".

## v0.13.7 – Bảng 44 âm IPA (30/12/2026, nhánh `feature/v0.13.7-ipa-sounds`) – đã phát hành
- **Đã làm:** `/student/practice/sounds` (BRD R7.4: khẩu hình, luyện cặp âm); nội dung ở `src/lib/ipa-sounds.ts`. Không có migration.
- **Còn thiếu:** từ mẫu do giọng máy đọc, chưa có bản thu người bản xứ; giáo viên chưa rà soát nội dung; chưa chấm điểm phát âm (chờ khóa Azure).

## Bộ đề 5, 6 lớp 9 (30/12/2026, nhánh `feature/hsg9-sets-5-6`)
- **Đã làm:** hai đề tổng hợp, mỗi đề 69 câu trong 10 bài, soạn bằng `content/hsg9/src/`; 3 lượt rà soát độc lập (AI). Đã phát hành trên production ngày 30/12/2026 theo yêu cầu của chủ dự án. Lớp 9 có 6 bộ đề, 250 câu.
- **Còn thiếu:** giáo viên chưa xác nhận rà soát chuyên môn. 5 file nén "Bán TẬP 1–5" trên Drive chưa mở được từ đây (vượt 10 MB).

## v0.13.6 – Bộ đề 3, 4 lớp 9 (30/12/2026, nhánh `feature/hsg9-sets-3-4`)
- **Đã làm:** HSG9-PA01 (30 câu), HSG9-VT01 (18 câu) đủ bản dịch, phiên âm, giải thích toàn bài; 3 lượt rà soát độc lập (AI). Đã phát hành trên production ngày 30/12/2026 theo yêu cầu của chủ dự án. Lớp 9 có 4 bộ đề, 112 câu.
- **Chấm tự động** không còn tính sai khi thiếu dấu cách sau dấu phẩy.

## v0.13.5 – Cập nhật lời giải tại chỗ; bộ đề lớp 9 chia theo kĩ năng (30/12/2026, nhánh `feature/v0.13.5-update-explanations`)
- **Đã làm:** `src/lib/exam-update.ts` (so file với bộ đề đang có), `exam-update.service.ts` (ghi trong một giao dịch, có nhật ký), nút "Cập nhật lời giải" ở trang Quản trị; "Bộ đề N" lớp 9 chia vào 3 mục kĩ năng. Không có migration.
- **Hạn chế:** không sửa được câu hỏi hoặc đáp án sai của bộ đã phát hành; điểm lượt đã nộp không tính lại.
- **Đã cập nhật trên web ngày 30/12/2026:** HSG9-NP01 (Bộ đề 2, 40 câu), HSG9-DH01 (Bộ đề 1).

## v0.13.4 – Bỏ dòng "Bộ đề thử nghiệm" ở bộ đề đã phát hành (30/12/2026, nhánh `feature/v0.13.4-review-notice`)
- **Đã làm:** dòng "đang chờ giáo viên rà soát" chỉ hiện với bộ đề ở trạng thái Thử nghiệm (trang vào đề, phòng thi, báo cáo lớp, Excel); ghi chú nguồn bỏ cụm "chờ giáo viên duyệt" sau khi phát hành; quản trị thay được bản nháp chưa ai làm bằng file cùng mã. Không có migration.
- **HSG9-NP01 (40 câu), HSG9-DH01 (24 câu):** rà soát độc lập 1 lượt, không sai đáp án; đã bổ sung cách trả lời đúng còn thiếu. Đã thay bản nháp và phát hành trên production ngày 30/12/2026 (chưa có xác nhận rà soát của giáo viên). Bản có thêm bản dịch từng câu để mở "Luyện từng câu": HSG9-DH01 đã lên web ngày 30/12/2026; HSG9-NP01 đã có học sinh làm nên chờ chức năng "Cập nhật lời giải" (v0.13.5).
- **Theo yêu cầu của chủ dự án.** Việc giáo viên rà soát chuyên môn 31 bộ đề lớp 6 chưa có xác nhận; dòng nhắc được bỏ khỏi giao diện, không có nghĩa là đã rà soát xong.

## v0.13.3 – Luyện theo kĩ năng (29/12/2026, nhánh `feature/skill-practice`)
- **Đã làm:** 4 mục kĩ năng tự lấy bài từ các Bộ đề đang mở, gom theo dạng bài; mở luyện từng bài; khóa khi đang thi dở; Bộ đề giữ nguyên. Không có migration.
- **Rà soát độc lập:** 1 lượt, không lộ đáp án; đã sửa 7 góp ý.
- **Hạn chế:** phần đã làm chỉ giữ trong thẻ trình duyệt đang mở; bài nghe chưa có chế độ luyện từng câu.

## v0.13.2 – Bỏ mục "Mọi dạng bài" (29/12/2026, chung nhánh với Bộ đề 3–8)
- **Đã làm:** trang Ôn luyện HSG còn 5 nút (4 dạng bài và Bộ đề), mở sẵn Bộ đề. Đã rà soát độc lập, sửa 4 góp ý mức nhẹ. Không có migration.
- **Kiểm thử:** Vitest 601 đạt; E2E liên quan đạt trên máy, toàn bộ E2E chạy trên CI.

## v0.13.1 – Bộ đề HSG lớp 6 (29/12/2026, nhánh `feature/v0.13.1-content`)
- **Đã làm:** chế độ "Luyện từng câu" (đáp án, giải thích, dịch, phát âm từng câu; giải thích toàn bài); Bộ đề 1 (115 câu) và Bộ đề 2 (86 câu). Không có migration.
- **Bộ đề 1–29 đã phát hành trên production (1–20: 29/12/2026; 21–29: 30/12/2026).** Bộ đề 9–11 (221 câu) rà soát 2 lượt; Bộ đề 12–14 (194 câu), 15–17 (264 câu), 18–20 (237 câu), 21–23 (220 câu), 24–26 (284 câu) và 27–29 (255 câu) rà soát 3 lượt. Bộ đề 3–5 rà soát 3 lượt, Bộ đề 6–8 (267 câu) rà soát 2 lượt; Vitest 596 đạt.
- **Đã phát hành 30/12/2026:** Bộ đề 30 (97 câu), 31 (99 câu). Đủ 31 bộ đề lớp 6, tổng 2.614 câu.
- **Hạn chế:** phát âm là giọng máy của thiết bị, chưa phải người bản xứ; phần đã luyện chỉ giữ trong thẻ trình duyệt đang mở; đề gốc không có đáp án nên mọi đáp án do nhóm biên soạn làm.
- **Quy trình:** soạn ở `content/hsg6/src/bdNN.py` (khuôn `dsl.py`) → sinh JSON → `tests/unit/hsg6-content.test.ts` kiểm tra khuôn, câu trùng → rà soát độc lập → giáo viên duyệt → nhập Bản nháp → phát hành.

## v0.13.0 – Smart Review (27/12/2026, nhánh `feature/v0.13-smart-review`)
- **Đã làm:**
  - lịch ôn 1–3–7–14–30 ngày trên Kho câu sai (một nguồn dữ liệu), lịch sử `review_events`, migration 0016 chỉ bổ sung;
  - API ôn tập chấm ở máy chủ, chống gửi lặp;
  - thẻ Hôm nay, trang Smart Review (tab, bộ lọc, "Kiến thức em cần củng cố"), phiên ôn một câu một màn hình, câu tương tự từ bộ đề đã xuất bản;
  - giáo viên gắn nhãn kiến thức, phân tích lỗi sai của lớp mình;
  - phiên bản 0.13.0. Chi tiết: `docs/V0.13-SMART-REVIEW.md`.
- **Đợt hoàn thiện cuối:**
  - mốc 1 ngày ≥ 20 giờ;
  - lượt có hỗ trợ;
  - Kho câu sai thu gọn đáp án câu cần ôn;
  - câu cũ đã khắc phục không tự vào lịch (migration 0017);
  - đồng bộ sau rollback;
  - quy tắc "câu đủ điều kiện ôn" dùng chung;
  - hoàn thiện giao diện;
  - diễn tập 9 nhóm dữ liệu và chạy thật tương thích v0.12.1 ↔ CSDL mới, có rollback (`docs/rehearsal/`).
- **Kiểm thử (chạy thật):** xem `docs/V0.13-TEST-REPORT.md`.
- **Chưa làm / hạn chế:**
  - **chưa chạy migration production 0016 + 0017** (chờ phê duyệt, phải chạy trước khi merge);
  - nhiều câu chỉ có nhóm, chưa có chủ điểm chi tiết cho tới khi giáo viên gắn nhãn;
  - câu nghe chưa có "câu tương tự";
  - chưa có nhắc lịch ôn bằng thông báo.
- **Chuẩn bị production – công cụ sao lưu Windows v1.1 (28/12/2026):** SelfTest, SHA-256 bắt buộc trước khôi phục, dừng nếu không đặt được quyền thư mục; CI chạy SelfTest trên Windows PowerShell 5.1 + 7 (job `windows-backup-tool`). Chưa sao lưu production (chờ người dùng chạy trên máy Windows), chưa chạy migration, chưa merge.
- **Công cụ sao lưu v1.2 (28/12/2026):** người dùng đã sao lưu + khôi phục thử trên Windows (PostgreSQL 19): 32/33 bảng giống, `dictionary_entries` báo KHÁC dù cùng 3.029 dòng. Nguyên nhân: mã kiểm tra kiểu cũ phụ thuộc locale (tái hiện trên Windows CI). Đã sửa (json-v2), thêm `-Mode Compare`, đếm lại sau `pg_dump`, job CI 17 → 19. RestoreTest của bản sao lưu đó **chưa đạt** – chờ người dùng chạy Compare và sao lưu lại bằng v1.2.
- **Chuẩn bị cuối trước migration (28/12/2026, tối):** người dùng khôi phục thử bản sao lưu 18:45 bằng v1.2 với `-RestoreLocale C`: 33/33 bảng giống hệt, 16/16 migration. Kiểm tra chỉ đọc production: 16 migration khớp repo, tổng 3.634 dòng như lúc sao lưu, 0 dòng tạo/sửa sau 18:45 ở các bảng có cột thời gian; Storage 3 file ghi âm, 0 audio truyện. Thêm `docs/sql/kiem-tra-du-lieu-0016-0017.sql` và `kiem-tra-sau-0016-0017.sql` (chỉ đọc, đã chạy thử trên CSDL 0015 mẫu). Chưa chạy migration, chưa merge.
- **Diễn tập migration trên bản khôi phục (28/12/2026, tối):** thêm `lock_timeout` vào file nâng cấp, công cụ v1.3 `-Mode RehearseMigration`; đạt 19/19 trên dữ liệu mẫu (cục bộ PG16; CI: Windows PS 5.1/7 + PostgreSQL 17/19 – xem kết quả CI của commit); phép thử ngược: file nâng cấp bị sửa để đổi dữ liệu cũ/quyền → bị phát hiện. Chủ dự án đã sao lưu Storage 3/3; chờ chạy diễn tập trên bản khôi phục thật, đối chiếu MD5 Storage và kiểm tra khóa ghi âm. Chưa chạy migration, chưa merge.
- **ĐÃ TRIỂN KHAI v0.13.0 (29/12/2026, 00:21–00:24):** chạy `nang-cap-0016-0017.sql` trên production (SHA-256 `49123c60…97ca`), sổ migration 16 → 18; vân tay 32 bảng cũ, 98 mục quyền và Storage giống hệt trước/sau; 16 câu sai: 10 ngoài lịch, 6 vào lịch; `kiem-tra-sau` đạt toàn bộ. Merge PR #23 (`d5b9ead`), CI main xanh, website báo 0.13.0.
  - Đã thử trên production bằng tài khoản học sinh thử nghiệm: Smart Review (1 câu đúng, 1 câu sai), Kho câu sai, đề HSG, truyện, từ điển, chặn quyền giáo viên/quản trị.
  - Chưa kiểm chứng trên production: đăng nhập giáo viên/quản trị, nghe lại 3 bản ghi âm cũ (khóa giải mã), ghi âm mới, bố cục 390px và 1440px.
- **v0.13.1 (đang chuẩn bị):** rà soát HSG9-PA01 và HSG9-VT01, chờ giáo viên duyệt; chưa sửa file đề, chưa nhập production.

## v0.12.1 – tối ưu tốc độ, điện thoại (27/12/2026, nhánh `perf/v0.12.1-mobile-optimization`)
- **Đã làm:** đo trước/sau 8 trang × 5 lần (Lighthouse) và đo thật có giới hạn mạng/CPU; bỏ khung chờ khu học sinh + thanh chuyển trang; phông không đổi giữa chừng; Từ điển trả sẵn kết quả; ảnh bìa trình đọc tải sớm; bớt truy vấn trùng; khả năng tiếp cận 100 ở 8 trang; phiên bản 0.12.1. Chi tiết: `docs/V0.12.1-PERFORMANCE-REPORT.md`.
- **Kiểm thử (chạy thật):** lint, typecheck; unit 261/261; tích hợp 188/188; build; E2E Chromium 130/130 (có kiểm thử mới: hiệu năng, cập nhật service worker 0.12.0 → 0.12.1).
- **Còn thiếu:** TBT trình đọc truyện (307 ms), Từ điển (214 ms), giáo viên (235 ms) chưa đạt ≤ 200 ms; chưa có ảnh bìa nhiều cỡ (srcset); chưa có số liệu người dùng thật.

## v0.12.0 – đợt hoàn thiện cuối (26/12/2026, tối)
- **Đã làm:**
  - ConfirmAction khóa nút trong lúc xử lý, chống gửi lặp, báo lỗi;
  - E2E chuyển tài khoản trên cùng máy;
  - phóng to 200% không tràn;
  - Lighthouse đo thật (xem `docs/V0.12-TEST-REPORT.md` mục 4);
  - nút menu tài khoản có tên đọc được;
  - trang chủ hết giật bố cục;
  - nhãn tiếng Việt cho phòng thi và quản trị;
  - nâng phiên bản 0.12.0.
- **Còn thiếu:**
  - hiệu năng điện thoại trang chủ, Kho truyện chưa đạt mục tiêu tham khảo 85 điểm;
  - chưa thử trình đọc màn hình;
  - Firefox, WebKit, Safari chỉ chạy trên GitHub Actions.

## v0.12 – UI/UX, bảo mật, ổn định (26/12/2026, nhánh `feature/v0.12-ui-security-stabilization`)
- **Đã làm:**
  - kiểm kê (`docs/V0.12-AUDIT.md`);
  - củng cố đăng nhập, đăng ký, cookie phiên, đăng xuất;
  - trang lỗi thân thiện;
  - đồng bộ thiết kế D ở thành phần dùng chung;
  - điều hướng giáo viên trên điện thoại;
  - xác nhận trước thao tác quan trọng;
  - quét 9 độ rộng: không tràn.
- **Kiểm thử (chạy thật):** lint, typecheck; unit 255/255; tích hợp 185/185; build; E2E Chromium 122/122 (lượt cuối, commit `3d254df`).
- **Rà soát độc lập:** phát hiện 12 điểm, không có P0/P1. Đã sửa cả 12, trong đó có làm chậm đăng nhập theo IP thay vì khóa cả trường và nâng giới hạn đăng ký lên 300/giờ.
- **Còn thiếu:**
  - chưa đo Lighthouse;
  - bố cục riêng từng trang giáo viên, quản trị, phòng thi chưa làm lại theo thiết kế D (mới đồng bộ màu, nút, chữ);
  - chưa thử Safari/iPhone thật và trình đọc màn hình.
- **CSDL:** không đổi schema, không đụng dữ liệu thật.

## Mục "Xứ Lạng" mở ứng dụng riêng (25/12/2026)
- **Đã làm:**
  - nav "Xứ Lạng" và thẻ trên trang chủ, Kho truyện mở https://discover-langson-ai.vercel.app ở tab mới;
  - các chặng cũ giữ nguyên, học sinh vào từ Thư viện.
- **Kiểm thử:** unit nav; E2E mobile, discover-lang-son, cross-browser, student, responsive-hubs.
- **Lưu ý:**
  - ứng dụng Xứ Lạng là sản phẩm riêng, nằm ngoài kiểm thử của repo này;
  - quyền riêng tư và trợ lý AI của ứng dụng đó cần được kiểm tra riêng.

## Trang Ôn luyện HSG theo thiết kế D (25/12/2026)
- **Đã làm:**
  - đầu trang mới với số liệu thật;
  - 3 lối tắt nổi lên đầu trang;
  - khung lọc khối và dạng bài;
  - thẻ bộ đề có nút cam; bộ đề luyện được xếp trước;
  - thông báo cuối trang tách số bộ "đã phát hành" và "thử nghiệm". Nhãn "Bản thử nghiệm" chỉ hiện với bộ đang rà soát.
- **Rà soát độc lập** (agent riêng) phát hiện 3 lỗi, đã sửa cả 3:
  - tiêu đề lệch với E2E;
  - câu "đang rà soát" sai với bộ đã phát hành;
  - thiếu cập nhật PROGRESS.
  - Tương phản màu, phân quyền và data-testid: đạt.
- **Kiểm thử:** lint, typecheck; E2E các trang học sinh, làm bài, truy cập, điện thoại 390px.
- **Còn thiếu:** biên soạn thêm bộ đề theo khối và dạng bài (bắt đầu lớp 9).

## Sửa lỗi đăng nhập trên máy chậm (23/12/2026)
- Đã tái hiện lỗi: nếu bấm "Đăng nhập" trước khi JS tải xong, trình duyệt gửi `GET /login?identifier=…&password=…`, tức là mật khẩu hiện lên URL.
- Đã sửa trong form đăng nhập và form đăng ký:
  - nút gửi bị khóa cho đến khi JS sẵn sàng;
  - form dùng `method="post"`;
  - chữ đã gõ sớm vẫn được giữ.
- Kiểm thử chạy thật:
  - lint, typecheck: đạt;
  - 407 unit/integration: đạt;
  - 117 E2E (desktop và mobile-390, Chromium): đạt;
  - E2E mới `login-hydration` hỏng trên code cũ, đạt trên code đã sửa.
- Chưa chạy được trên máy này: WebKit và Firefox. Phần này chờ CI.

## v0.11.1 – Rà soát chất lượng (21/12/2026)
- **Đã làm:**
  - sửa 1 lỗi P0, 3 lỗi P1, 3 lỗi P2 và 1 mục P3 (xem docs/AUDIT-v0.11.1.md);
  - đề xuất chính sách lưu bài nói (cơ chế đã có, mặc định tắt);
  - kiểm thử tải 30–320 người dùng mô phỏng trên máy thử nghiệm;
  - lập kế hoạch v0.12.0.
- **Đã chạy thật:** lint, TypeScript, build; **372** ca unit + integration; E2E (kết quả ở PR/CI).
- **Chưa kiểm chứng:**
  - điện thoại cấu hình thấp thật, mạng 3G thật, micro thật trên Safari/iPhone;
  - hiệu năng trên Vercel + Supabase (chỉ đo trên máy thử nghiệm);
  - còn 4 mục P3 chưa sửa (ghi trong báo cáo).
- **Không đổi CSDL production.** Không có migration mới.

## v0.11.0 – Discover Lang Son – Khám phá Xứ Lạng (21/12/2026)
- **Đã làm** (chi tiết ở CHANGELOG):
  - phân hệ Khám phá Xứ Lạng, dựng trên Kho truyện (không phải trang độc lập);
  - 5 bài mẫu có nguồn tham khảo, đang chờ giáo viên duyệt;
  - sơ đồ khám phá, hộ chiếu đóng dấu theo kết quả thật;
  - "Em là hướng dẫn viên": ghi âm, nộp bài, giáo viên chấm rubric, xuất Excel;
  - trang giáo viên/quản trị: đối chiếu nguồn, sửa thông tin địa phương, tải ảnh thật, gắn bài mới.
- **Mã mẫu trong file ZIP:** đã đánh giá, không gộp nguyên bản. Bản mẫu chạy riêng trong trình duyệt, điểm chỉ lưu trong phiên, không lưu tiến độ, không nộp bài. Giữ lại ý tưởng và nội dung, có sửa một điểm sai so với nguồn: bản mẫu ghi "đoàn rước về ngày 27", nguồn chỉ ghi lễ hội kết thúc ngày 27.
- **Đã lên website thật 21/12/2026:**
  - PR #6 đã gộp; website báo phiên bản 0.11.0;
  - CSDL Supabase đã nâng cấp (đồng ý 21/12): 15 migration, 2 bảng mới thuộc `edulingua_app`, 5 bài ở trạng thái Chờ duyệt; 5 tài khoản và 3.029 mục từ giữ nguyên;
  - trang Khám phá Xứ Lạng hiện thông báo chờ duyệt đúng như thiết kế.
- Sửa sau khi lên website: thẻ Kho truyện ở trang chủ học sinh đếm cả truyện chưa xuất bản (hiện 10). Nay chỉ đếm truyện đã xuất bản.
- **Đã chạy thật trên máy kiểm thử:** lint, TypeScript, build; **341** ca đơn vị + tích hợp; E2E (xem kết quả CI trong PR). File SQL `0014` đã thử trên CSDL giả lập ở trạng thái 0013.
- **Chưa làm / giới hạn:**
  - chưa có ảnh thật (đang dùng tranh minh họa vẽ riêng, đã ghi rõ);
  - chưa thử trên điện thoại thật;
  - Firefox/WebKit chỉ chạy trên CI;
  - 5 bài cần giáo viên duyệt và quản trị viên xuất bản;

## v0.10.1 – Lộ trình cá nhân hóa & trang chủ học sinh mới (20/12/2026)
- **Đã làm:**
  - lộ trình cá nhân hóa nối kiểm tra đầu vào với bài học, truyện, từ vựng, bài tập; mỗi đề xuất có lý do kèm số liệu thật;
  - trang chủ học sinh: Nhiệm vụ hôm nay, Tiến độ từng kỹ năng, Lộ trình của em;
  - ngân hàng câu đầu vào khối 6–9 × 3 mức độ khó (72 câu + 8 bài đọc/nghe, bản nháp AI, chờ giáo viên duyệt) và trang duyệt "Đề đầu vào";
  - từ sai ở bài đầu vào tự vào sổ từ, câu HSG sai tự vào kho câu sai;
  - an toàn dữ liệu: chỉ số câu kèm phiên bản cách chia câu, bài làm dở theo tài khoản và xóa khi đăng xuất, bộ nhớ đệm PWA theo số phiên bản;
  - kiểm thử đa trình duyệt (Firefox, WebKit, Safari iPhone) trên CI.
- **Đã chạy thật trên máy kiểm thử:** lint, TypeScript, build; **308** ca đơn vị + tích hợp (trước 277); **108** ca E2E Chromium desktop + mobile 390px (trước 102). Lần chạy toàn bộ: 107 đạt, 1 ca cũ (`student.spec` – kiểm tra nhiệm vụ cố định đã bỏ) được viết lại theo trang chủ mới rồi chạy lại đạt. File SQL nâng cấp `0013` đã thử trên CSDL giả lập ở trạng thái 0012: cấu trúc giống hệt `db:migrate`, 72 câu chờ duyệt, quyền tạm thu hồi, chạy lần 2 tự từ chối.
- **Chưa kiểm chứng:**
  - Firefox/WebKit: không cài được trên máy kiểm thử (mạng chặn), chỉ chạy trên GitHub Actions;
  - chưa thử trên điện thoại, máy tính thật của trường;
  - 72 câu ngân hàng là bản nháp AI, cần giáo viên đọc và duyệt trước khi dùng;
- **CSDL thật đã nâng cấp 20/12/2026** (Supabase SQL Editor, file `docs/sql/nang-cap-0013.sql`): 14 migration, 2 bảng mới thuộc `edulingua_app`, 72 câu chờ duyệt; 5 tài khoản và 3.029 mục từ giữ nguyên; quyền tạm đã thu hồi. Bảng mới để RLS tắt giống 28 bảng cũ (website kết nối trực tiếp bằng `edulingua_app`).
- CI lần 1: 308 unit/integration và 108 E2E Chromium đạt; Firefox đạt; WebKit và Safari iPhone lỗi ở kiểm thử (gõ từ điển trước khi trang sẵn sàng; câu đầu nằm dưới màn hình điện thoại) → đã sửa kiểm thử.
- CI lần 2: kiểm thử Safari tìm ra lỗi thật: trên WebKit/Safari, từ gõ vào ô Từ điển trước khi trang sẵn sàng không được tìm → đã sửa (PR #4).
- **Đã lên website thật 20/12/2026:** PR #3, #4 gộp vào `main`; GitHub Actions trên `main` xanh (109 E2E Chromium; Firefox, WebKit, Safari iPhone đạt). Website báo phiên bản 0.10.1, CSDL ok. Đã xem trên website: trang chủ học sinh hiện nhiệm vụ và lý do đề xuất từ dữ liệu thật; ô Từ điển tìm đúng "kitchen → nhà bếp".

## v0.10.0 – GĐ1 dự thi: Kiểm tra đầu vào & hồ sơ năng lực (20/12/2026)
- **Đã làm:**
  - bài kiểm tra đầu vào 6 kỹ năng (từ vựng sinh từ từ điển theo CEFR; các kỹ năng khác từ ngân hàng đề HSG);
  - hồ sơ năng lực có độ tin cậy;
  - trang hồ sơ năng lực lớp cho giáo viên;
  - ô tóm tắt trên trang Hành trình;
  - công cụ sinh file SQL để nâng cấp CSDL qua Supabase SQL Editor.
- **Đã chạy thật trên máy kiểm thử:** lint, TypeScript, build; **277** ca đơn vị + tích hợp (trước 260), **102** ca E2E (trước 98). Tất cả đạt. File SQL nâng cấp đã thử trên CSDL giả lập ở trạng thái 0010:
  - cấu trúc giống hệt khi chạy `db:migrate`;
  - chạy lần 2 tự từ chối;
  - quyền `edulingua_app` cấp đúng.
- **Chưa kiểm chứng:**
  - chưa lên website thật (chờ chạy SQL nâng cấp và gộp mã);
  - chưa thử trên điện thoại thật;
  - phần nghe bằng giọng máy chưa thử trên Android đời cũ.
- **Hạn chế:**
  - ngân hàng câu nhỏ: khoảng 36 câu (khối 6–7) và 46 câu (khối 8–9); câu HSG đang chờ giáo viên rà soát;
  - từ vựng chỉ 3 câu mỗi bậc nên trình độ ước lượng còn thô;
  - chưa có phần Viết đoạn văn và Nói;
  - kết quả chưa nối vào lộ trình (GĐ2).

## v0.9.0 – Giáo viên soạn bài học (18/12/2026) – giai đoạn 1/6 của v0.9
- **Đã làm:** trình soạn bài học 6 loại câu (trắc nghiệm, điền từ, nối từ, sắp xếp câu, đọc hiểu, tự luận); xem trước như học sinh; xuất bản / về nháp / lưu trữ; học sinh làm bài, máy chủ chấm; giáo viên chấm tự luận và nhận xét; giao bài học cho lớp.
- **Đã chạy thật trên máy kiểm thử:** lint, TypeScript, build; **260** unit + tích hợp (trước 233), **98** E2E (trước 92). Tổng **358 ca, đạt hết**.
- **Chưa kiểm chứng:** chưa chạy trên production (cần chạy migration `0011_lessons` – chỉ thêm bảng – khi được đồng ý); chưa thử điện thoại thật; chưa thử tải 320 học sinh.
- **Còn thiếu (theo kế hoạch các bản sau):** giao cho nhóm / từng học sinh, số lần làm lại (v0.9.1); báo cáo tuần/tháng/học kỳ (v0.9.2); cá nhân hóa (v0.9.3); nhiệm vụ ngày, huy hiệu, XP (v0.9.4, quy tắc XP chờ duyệt); trang chủ mới (v0.9.5).
- **Hạn chế:** bài làm dở chỉ lưu trên máy đang dùng (không đồng bộ sang máy khác); nếu giáo viên sửa đề trong lúc học sinh đang làm, học sinh phải tải lại (bài làm dở của đề cũ không chuyển sang đề mới). Bài học chưa tải được để làm ngoại tuyến.

## v0.8.11 – Hoàn thiện và ổn định (17/12/2026)
- **Đã chạy thật trên máy kiểm thử:**
  - lint, TypeScript, build (0 cảnh báo);
  - 233 unit + tích hợp (trước 218), 90 E2E (trước 84). Tổng **323 ca, đạt hết**.
- **Kiểm thử E2E chạy trên Chromium:**
  - **Tách câu lời thoại:** chuyển dữ liệu cũ, kiểm thử trên dữ liệu dựng giống production.
  - **Thay giọng đọc giữa lúc tải:** máy chủ từ chối audio sai phiên bản, máy tự tải lại đúng bản.
  - **Mất mạng khi cập nhật:** bản cũ còn nguyên.
  - **Hết dung lượng khi cập nhật:** giả lập bằng cách làm lệnh ghi IndexedDB báo lỗi. Bản cũ còn nguyên.
  - **Nâng cấp service worker:** từ v0.8.9 lên bản mới.
  - **Rà 99 trang theo 3 vai trò:** 0 liên kết hỏng, 0 nút chết.
- **Đo trong môi trường giả lập** (3G chậm, CPU ×4, máy chủ thử HTTP/1.1):

  | Chỉ số | Trước | Sau |
  |---|---|---|
  | Bấm được lần đầu | 11,0 s | 6,6–6,7 s |
  | Chữ hiện | 3,1 s | 1,8–2,3 s |

  Mục tiêu ≤ 6 s **chưa đạt trong môi trường thử**. Vercel dùng HTTP/2, dự kiến nhanh hơn nhưng **chưa đo**.
- **Đã triển khai production ngày 18/12/2026 (có đồng ý):**
  - sao lưu `edulingua-truoc-v0.8.11-…dump`;
  - đổi mật khẩu tài khoản CSDL `edulingua_app` (mật khẩu cũ bị lộ trong chat đã vô hiệu);
  - gộp pull request #1 (`d7b59cd`), health báo 0.8.11;
  - `db:remap-sentences`:
    - Phiên chợ Xanh 22 → 21 câu, Hải đăng 27 → 26 câu;
    - bản dịch gộp giữ đã duyệt;
    - kiểm tra trên trang giáo viên: 120/120 câu đã duyệt, 0 nháp, 0 cần duyệt lại.
- **Còn chờ:** đặt `CRON_SECRET` trên Vercel (lịch xóa bản ghi quá hạn chưa chạy cho tới khi đặt).
- **Chưa kiểm chứng:**
  - điện thoại Android/iPhone thật (thầy cô thử theo [docs/PHONE-TEST.md](docs/PHONE-TEST.md));
  - lịch chạy cron trên Vercel thật.
- **Không đổi trong bản này:**
  - các màn hình khác ngoài trang đọc truyện chưa được rà riêng về khả năng học tiếp khi mất mạng (đã có hàng đợi cho tiến độ, flashcard, bài thi);
  - Azure Speech vẫn tạm gác.

## 17/12/2026 – Nghiệm thu production và kế hoạch v0.9
- **Production đã làm (có sao lưu, diễn tập trước, đối chiếu 23 bảng):**
  - migration 0009 + 0010;
  - cập nhật học liệu (122 câu dịch);
  - Supabase Storage thật (bản ghi âm mã hóa);
  - giáo viên duyệt 122/122 câu dịch.
- **Tạm gác:** Azure Speech (chưa đăng ký được).
- **Kế hoạch tiếp theo và các quyết định chờ duyệt:** [docs/PLAN-v0.9.md](docs/PLAN-v0.9.md).

## v0.8.10 – Sửa lỗi audio cũ sau khi thay giọng đọc
Đã tái hiện bằng kiểm thử (trượt trên v0.8.9) và sửa: audio & gói học liệu có mã phiên bản, máy học sinh tự phát hiện bản mới và nhắc cập nhật. Giai đoạn hiện tại: **nghiệm thu production** – tạm dừng tính năng mới.

## v0.8.9 – PWA, Karaoke, bản dịch đã duyệt, kiểm tra cấu hình
- **Đã chạy thật:**
  - lint, typecheck;
  - 217 unit + tích hợp, 79 E2E (tổng 296; trước 273);
  - build.
- **Đã đo:**
  - điện thoại 320/375 px;
  - máy yếu CPU ×6 (chữ chạy lệch trung vị 9 ms);
  - 3G chậm (lần đầu: nội dung 3,0 giây, bấm được 10,9 giây; lần sau: 0,7 / 1,3 giây).
- **PWA:**
  - Đã kiểm thử trên Chromium (máy tính + giả lập điện thoại): cài đặt (manifest/biểu tượng), học ngoại tuyến + đồng bộ, xóa học liệu, không lưu dữ liệu riêng tư.
  - **Chưa thử trên iPhone/Android thật** (Safari iOS có giới hạn riêng về bộ nhớ). Cần thầy cô thử theo `docs/PWA-INSTALL.md`.
- **Production cần làm (người quản trị):**
  1. `db:migrate` (0009 + 0010, chỉ thêm bảng);
  2. `db:update-content`;
  3. giáo viên duyệt bản dịch (học sinh chỉ thấy bản đã duyệt).

## v0.8.8 – Kho truyện: đồng bộ từng từ, bản dịch, shadowing
- **Đã chạy thật:**
  - lint, typecheck;
  - 209 unit + tích hợp, 64 E2E;
  - build;
  - diễn tập nâng cấp CSDL;
  - đo đồng bộ bằng audio thật ở 6 mức tốc độ (máy tính) và 3 mức (điện thoại). Mục tiêu trung vị ≤ 100 ms, 95% ≤ 200 ms: đạt ở mọi mức.
- **Chưa kiểm chứng:**
  - mốc từ Azure TTS (WordBoundary) và căn audio bằng Azure Fast Transcription với dịch vụ thật (chưa có khóa);
  - dịch máy Azure Translator.
- **Production cần làm (người quản trị):**
  1. `db:migrate`;
  2. `db:update-content`;
  3. cấu hình Azure Speech + Supabase Storage để tạo mốc thời gian.

## v0.8.7 – Sửa flashcard, tiêu chí hoàn thành thống nhất, đồng bộ ngoại tuyến
Đã chạy thật: lint, typecheck, 191 unit + tích hợp, 48 E2E (tổng 239/239), build. Không có migration mới.
Còn lại của yêu cầu v0.8.7: **PWA** (manifest, service worker, biểu tượng, hướng dẫn cài, học ngoại tuyến) – chưa làm, đợt tiếp theo. Chưa có: đồng bộ ngoại tuyến cho bài thi qua bộ đồng bộ chung (bài thi vẫn tự khôi phục và đồng bộ trên trang làm bài như trước).

## v0.8.6 – Xuất bản truyện mẫu trên production
Quản trị viên xác nhận quyền sử dụng ngay khi xuất bản (trước đây truyện mẫu `rights_confirmed = false` không thể xuất bản). Kiểm thử 221/221 (89 unit, 88 tích hợp, 44 E2E).

## Kết quả kiểm thử v0.8.5
Lint ✅ • TypeScript ✅ • Build ✅ (0 cảnh báo) • Unit 89/89 ✅ • Integration 87/87 ✅ • E2E 43/43 ✅ (desktop + mobile 390px) • **Tổng 219/219** (188 ca v0.8.4 chạy lại + 31 ca mới). Diễn tập migration 0008 trên bản sao CSDL v0.8.4: ✅.

## v0.8.5 – Tiến độ học tập chính xác, an toàn dữ liệu, hiệu năng
**Đã làm & kiểm chứng (kiểm thử trượt trên v0.8.4, đạt trên v0.8.5):** không cộng thời gian khi không hoạt động; không mất câu khi ghi đồng thời; không cộng trùng nhiều tab; truyện chưa có bài tập được tính hoàn thành; lưu tạm IndexedDB + tự đồng bộ + tách tài khoản; 5 trạng thái học truyện; rào chắn reset/kiểm thử; migration-check so định danh máy chủ; cập nhật học liệu không ghi đè giáo viên; báo cáo lớp lớn nhanh hơn 4 lần, trang nhẹ hơn 13 lần.
**Chỉ đo trong môi trường giả lập:** độ trễ CSDL (bộ trễ 100 ms), 3G/CPU chậm (Chrome DevTools), dữ liệu lớn (giả lập). Chưa đo trên Vercel bản mới (chưa triển khai).
**Chưa làm (chờ nhà trường):** chưa chạy gì trên CSDL production; chưa triển khai v0.8.3–v0.8.5 lên Vercel; chưa đặt vùng Vercel trùng Supabase; chưa giảm phông chữ (cần đồng ý vì đổi giao diện); chưa có khóa Azure/Supabase Storage thật.

## Kết quả kiểm thử v0.8.4
Lint ✅ • TypeScript ✅ • Build ✅ (0 cảnh báo) • Unit 83/83 ✅ • Integration 69/69 ✅ • E2E 36/36 ✅ • **Tổng 188/188** (181 ca cũ + 7 ca mới bảo toàn dữ liệu). Diễn tập migration 0007 trên bản sao CSDL v0.8.2: ✅ không mất dữ liệu.

## v0.8.4 – An toàn dữ liệu & triển khai thực tế
**Đã làm & kiểm chứng:** tách seed tài khoản / cập nhật học liệu; dry-run; sửa lỗi chỉ khi còn bản cũ; diễn tập sao lưu → khôi phục → migration → cập nhật học liệu trên bản sao; giữ kết nối CSDL; giảm lượt đi–về trang giáo viên; hướng dẫn cho người không chuyên.
**Chưa làm (chờ nhà trường):** chưa chạy gì trên CSDL production; chưa đặt vùng Vercel trùng Supabase; chưa triển khai v0.8.3/v0.8.4 lên Vercel (bản đang chạy cũ hơn v0.8.2); chưa có khóa Azure, chưa cấu hình Supabase Storage thật.

## Kết quả kiểm thử v0.8.3
Lint ✅ • TypeScript ✅ • Build ✅ (0 cảnh báo) • Unit 83/83 ✅ • Integration 62/62 ✅ (PostgreSQL thật + S3 giả lập) • E2E 36/36 ✅ (desktop + mobile 390px; thêm phân quyền và 4 độ rộng màn hình) • **Tổng 181/181** (165 ca cũ chạy lại + 16 ca mới). Chưa kiểm chứng: Azure với khóa thật; Supabase Storage thật; Safari/iOS thật.
Chi tiết: [docs/TEST-REPORT.md](docs/TEST-REPORT.md). Ảnh trước/sau: `docs/screenshots/v0.8.3/`.

## v0.8.3 – Sửa trạng thái đọc, giao diện bài tập, rubric kể lại
**Đã hoạt động (có kiểm thử tự động):**
- Trạng thái đọc đồng bộ đúng (mở truyện, đọc thầm, nộp bài); thời gian đọc có chống cộng khống.
- Bài tập: 3 trạng thái câu, tô đáp án đúng/lựa chọn, cảnh báo câu chưa trả lời, điểm đọc hiểu – từ vựng tách riêng, dẫn chứng trong truyện, ôn từ sai, làm lại.
- Giáo viên: bảng số liệu thật, rubric 4 tiêu chí, sửa nhận xét, xuất Excel.
- Phân quyền HS/GV/Admin và giao diện 360–1366px được kiểm thử tự động.

**Chỉ kiểm thử với giả lập / chưa làm:**
- Điểm phát âm: luồng lưu kết quả kiểm thử bằng dịch vụ chấm giả (chỉ trong test); **chưa chạy với khóa Azure thật** → cột phát âm hiển thị “Chưa có điểm thật”.
- Lưu trữ S3 kiểm thử bằng s3rver; Supabase thật chưa thử.
- Kể lại chưa chấm tự động (giáo viên chấm rubric); truyện GV tải lên chưa có công cụ soạn bài tập; chưa thử Safari/iOS thật.

## Kết quả kiểm thử v0.8.2
Lint ✅ • TypeScript ✅ • Build ✅ (0 cảnh báo) • Unit 77/77 ✅ • Integration 58/58 ✅ (PostgreSQL thật + S3 giả lập) • E2E 30/30 ✅ (desktop có micro giả lập + mobile 390px) • **Tổng 165/165** (148 ca cũ + 17 ca mới). CI GitHub Actions: ✅ lần chạy đầu trên GitHub đạt 165/165 (2 phút 39 giây). Chưa kiểm chứng: Azure với khóa thật; S3 thật của nhà cung cấp (đã kiểm thử bằng máy chủ S3 giả lập); Safari/iOS thật.
Chi tiết, danh sách 16 lỗi đã phát hiện & sửa: [docs/TEST-REPORT.md](docs/TEST-REPORT.md).

## v0.8.2 – Lưu trữ lâu dài, bài tập truyện, giáo viên nhận xét, CI
**Đã hoạt động (có kiểm thử tự động):**
- Lưu trữ file 2 chế độ (ổ đĩa / S3), mã hóa bản ghi trước khi lưu, phân quyền, xóa, sao lưu – khôi phục; báo lỗi rõ khi chạy Vercel chưa cấu hình S3.
- 5 truyện có bài tập đọc hiểu, từ vựng (chấm tự động), kể lại (viết/ghi âm) – lưu mọi lượt.
- Giáo viên xem kết quả đọc truyện của lớp, nghe bản ghi, nhận xét & đánh giá sao; học sinh thấy nhận xét.
- Ảnh Stitch dùng hoàn toàn từ repo; GitHub Actions CI.

**Chưa kiểm chứng / tồn tại:**
- **Azure Pronunciation Assessment chưa chạy với khóa thật** (chưa được cung cấp khóa) → chưa nghiệm thu chấm điểm phát âm. Có lệnh `npm run azure:check` để kiểm tra ngay khi có khóa.
- **S3 thật** (Supabase/R2/AWS) chưa thử – mới kiểm thử với máy chủ S3 giả lập (s3rver). Cần thử trên Vercel sau khi cấu hình.
- Bài tập của 5 truyện do nhóm tự soạn – chờ giáo viên rà soát; truyện GV tải lên chưa có công cụ soạn bài tập.
- Phần kể lại không có chấm tự động (cần AI + giáo viên duyệt – chưa làm).

## v0.8.1 – Gia sư phát âm & quản lý học liệu
**Đã hoạt động thực tế (có kiểm thử):**
- Đối soát dữ liệu, khôi phục 19 nghĩa bị mất ở v0.8.0, nhập Excel bảo toàn (không ghi đè, không trùng), xuất 3 dòng lỗi.
- “Chạm để Nói” ở Từ điển, Sổ tay, tra từ trong truyện, luyện đọc câu: chọn giọng, nghe chuẩn/chậm, ghi âm, nghe lại, lịch sử, xóa; bản ghi mã hóa; hạn mức; thời hạn lưu trữ.
- Từ điển: lọc CEFR/từ loại, Anh–Việt/Việt–Anh (không dấu), gợi ý, tải thêm.
- Quản lý từ vựng cho GV/Admin: thêm/sửa/duyệt, lọc thiếu dữ liệu & chưa duyệt, tỷ lệ hoàn thiện, nhập/xuất Excel, nhật ký.

**Chưa hoàn thành / hạn chế:**
- **Chấm điểm phát âm bằng Azure: CHƯA kiểm thử với khóa thật** → chưa nghiệm thu. Luồng lưu kết quả đã kiểm thử bằng dịch vụ giả lập trong test (không dùng ở môi trường chạy thật).
- AI đề xuất định nghĩa/câu ví dụ: chưa làm (cần khóa LLM).
- Nghĩa tiếng Việt & phiên âm bộ 3000 từ: tác giả **Kim Loan** (đã ghi công trên trang Từ điển) – cần lưu lại sự đồng ý của tác giả; danh sách Oxford 3000: cần nhà trường xác nhận (`docs/CONTENT-SOURCES.md`). 0/3.027 mục đã duyệt.
- Giọng mẫu vẫn là giọng máy của trình duyệt.

## Đợt 5 Giai đoạn 4 – Từ điển 3.000 từ (đã hoạt động thực tế)
- 3.008 mục từ (2.997 từ Oxford 3000 + bộ biên soạn lớp 6–9), có CEFR A1–B2; tra từ trong từ điển và trong truyện đều dùng chung.
- Lệnh `npm run vocab:import` để cập nhật bảng từ Excel về sau.
- Chưa có: định nghĩa Anh-Anh, câu ví dụ, IPA Anh-Mỹ riêng cho phần lớn từ Oxford; “Chạm để Nói” luyện phát âm ngay trong từ điển (đang có ở Kho truyện); lọc/duyệt từ theo CEFR.

## Đợt 4 Giai đoạn 4 – Kho truyện & đọc thành tiếng (đã hoạt động thực tế)
- Đọc 5 truyện mẫu: chữ chạy theo lời đọc, tốc độ 0.8–1.2x, chạm tra từ & lưu sổ tay, tiến độ đọc theo câu.
- Ghi âm từng câu / từng từ, nghe lại; bản ghi mã hóa AES-256. Giáo viên tải truyện + audio, quản trị viên duyệt.
- **Chưa chạy thật**: chấm phát âm từng âm – đã viết kết nối Azure Pronunciation Assessment nhưng **chưa thử với khóa thật** (môi trường dev không có khóa). Cần PoC khi nhà trường có tài khoản Azure.
- Chưa có: câu hỏi đọc hiểu, bài tập từ vựng, kể lại truyện; giáo viên nghe bản ghi của học sinh; tự xóa bản ghi theo thời hạn lưu trữ.

## Đợt 3 Giai đoạn 4 – Đề HSG đủ 4 kỹ năng (đã hoạt động thực tế)
- Đề chia phần Nghe – Kiến thức ngôn ngữ – Đọc – Viết; bài nghe giới hạn 2 lượt (server đếm), lời thoại chỉ xem sau khi nộp.
- Bài viết đoạn văn: học sinh viết, giáo viên chấm theo thang điểm + nhận xét; báo cáo/Excel đánh dấu bài chờ chấm.
- Trang khung chương trình lớp 6–9 (Unit, chủ đề, ngữ pháp); câu hỏi gắn mã Unit.
- Chưa có: file audio bản xứ cho bài nghe (đang dùng giọng máy), gợi ý chấm bài viết bằng AI (cần khóa API), 8 đề còn lại.

## Đợt 2 Giai đoạn 4 – Báo cáo cho Giáo viên (đã hoạt động thực tế)
- Trang kết quả bài thi của lớp: đã nộp/sĩ số, tỷ lệ hoàn thành, điểm TB, HS chưa làm, phổ điểm, câu nhiều HS sai, tỷ lệ đúng từng câu, bảng điểm từng HS.
- Tải Excel (3 trang tính) và In/Lưu PDF; xem bài làm chi tiết từng HS; tiến độ "Đã nộp x/y" trên bài giao đề HSG.
- Chỉ giáo viên phụ trách lớp xem được; HS rời lớp thì giáo viên mất quyền xem bài.

## Đợt 1 Giai đoạn 4 – đã hoạt động thực tế
- **Ôn HSG làm bài thật** (đề HSG6-01, HSG8-01 – 24 câu mẫu chờ GV rà soát): phòng thi tập trung, đồng hồ theo server, tự lưu từng câu, tải lại không mất bài, mất mạng lưu IndexedDB và tự đồng bộ, xác nhận nộp, tự nộp khi hết giờ, chấm tự động, điểm hệ 10, giải thích từng câu.
- **Kho câu làm sai**, lịch sử làm bài, điểm cao nhất trên thẻ đề.
- **Flashcard**: lật thẻ, Nhớ/Chưa nhớ cập nhật lịch 1-3-7-30, ôn sớm.
- Sửa thanh menu xuống dòng; sửa lỗi đếm bài tập còn hạn ở thẻ lớp giáo viên.

## Chức năng đã hoạt động thực tế (có CSDL, có kiểm thử)
- **Trang giới thiệu** theo Stitch Adventure Path, bổ sung mục Kiểm tra xếp lớp & Dành cho Giáo viên.
- **Đăng ký học sinh** (khối 6–9, trình độ, mã lớp, email phụ huynh, đồng ý xử lý dữ liệu bắt buộc) và **đăng nhập** (Argon2id, khóa tạm sau 5 lần sai, tự nhận vai trò, quay về trang đang xem).
- **Phân quyền RBAC ở Backend** cho trang & API; giáo viên chỉ thấy lớp mình; chống CSRF theo Origin; header bảo mật; nhật ký hệ thống.
- **Trang chủ học sinh**: chuỗi ngày học, nhiệm vụ hôm nay, lộ trình chặng, 4 thẻ phân hệ, sổ tay, bài GV giao, tham gia lớp – toàn bộ từ dữ liệu thật.
- **Điều hướng 4 phân hệ** (thanh trên desktop, thanh đáy mobile, chế độ VI / VI–EN):
  - Luyện nói: 3 chủ đề BRD, lọc cấp độ, tìm kiếm, Bước 1 từ vựng + IPA + nghe (giọng máy trình duyệt).
  - Kho truyện: thư viện 5 truyện (khung), lọc Level 1–3.
  - Ôn HSG: 10 bộ đề (khung), lọc khối & mức độ.
  - Từ điển IPA: tra Anh/Việt 125 từ, IPA UK/US, nghe 1.0x/0.7x, lưu/bỏ lưu sổ tay; trang Sổ tay với lịch ôn 1-3-7-30.
- **Không gian Giáo viên**: tạo lớp/đội tuyển, mã tham gia, danh sách học sinh, giao bài có hạn nộp.
- **Admin Portal**: thống kê tài khoản, cấp tài khoản, đổi vai trò, khóa/mở (thu hồi phiên), nhật ký, ma trận RBAC, trạng thái cấu hình AI.
- Thông báo trạng thái **mất mạng / kết nối lại**; trang `/forbidden`, 404, `/privacy` (dự thảo).

## Còn cần hoàn thiện
**Giai đoạn 4 (còn lại, theo thứ tự):** Luyện nói bước 2–5 (ghi âm, IndexedDB, STT, AI, nói lại – cần khóa API để chấm) → Từ điển (1.000 từ, Chạm để Nói, âm vị – sau PoC) → Ôn HSG: thêm câu hỏi cho 8 đề còn lại, audio bản xứ cho bài nghe, gợi ý chấm bài viết bằng AI (GV duyệt) → Placement Test → GV: nghe ghi âm, sửa điểm AI → Admin: CMS soạn/nhập câu hỏi, giám sát AI/chi phí, sao lưu.

**Thiếu sót của nền tảng hiện tại:** quên/đổi mật khẩu, hồ sơ cá nhân, yêu cầu xóa dữ liệu, đăng nhập Google.

## Hạn chế kỹ thuật & rủi ro
1. **Ảnh minh họa Stitch chưa được tải về**: môi trường phát triển bị chặn truy cập `lh3.googleusercontent.com`. Website đang trỏ tạm liên kết gốc (hiển thị được trên trình duyệt có Internet nếu liên kết chưa hết hạn). Cần chạy `npm run assets:fetch` sớm.
2. Học liệu: 3.027 mục từ (vượt mục tiêu 1.000), IPA & nghĩa **chưa được giáo viên rà soát**; 2/10 đề có câu hỏi mẫu đủ 4 phần (66 câu, chờ rà soát), 8 đề và 5 truyện mới là khung.
7. Báo cáo giáo viên hiện chỉ cho đề HSG (trắc nghiệm, điền từ); kết quả Luyện nói, Kho truyện sẽ thêm khi các phân hệ hoàn thiện. PDF dùng chức năng in của trình duyệt (chưa có file PDF dựng sẵn ở server).
3. Nghe phát âm dùng giọng máy của trình duyệt – chất lượng khác nhau theo thiết bị; không phải audio bản xứ.
4. Chỉ số IPA (<0,5–1 s, ≥90%) và 500 HS đồng thời **chưa được đo** – không cam kết trước PoC/kiểm thử tải.
5. E2E mới chạy trên Chromium; chưa thử Safari/iOS thật.
6. XP/huy hiệu/thử thách chưa tính – chờ phê duyệt phạm vi.

## Cần quyết định từ phía nhà trường
Phân công rà soát học liệu • Phê duyệt gamification • Nhà cung cấp AI cho PoC • Đăng nhập Google Workspace • Rà soát pháp lý thông báo dữ liệu • Ảnh bìa truyện "The Windmill Dream".

## Nhật ký giai đoạn
- **16/12/2026 – v0.8.2**: Lưu trữ S3 + sao lưu, bài tập 5 truyện, GV nghe bản ghi & nhận xét, ảnh Stitch nội bộ, CI GitHub Actions; 165 kiểm thử.
- **15/12/2026 – v0.8.1**: Đối soát & bảo toàn dữ liệu từ vựng, “Chạm để Nói” dùng chung, hạn mức/xóa/lưu trữ bản ghi, từ điển lọc–gợi ý–phân trang, quản lý học liệu GV/Admin; 148 kiểm thử.
- **15/12/2026 – GĐ4 đợt 5 (v0.8.0)**: Nhập 3.000 từ Oxford vào từ điển, lệnh nhập Excel, nhãn CEFR; 125 kiểm thử.
- **15/12/2026 – GĐ4 đợt 4 (v0.7.0)**: Kho truyện tương tác: chữ chạy, tra từ, ghi âm câu/từ (mã hóa), chấm âm vị qua Azure khi có khóa, GV tải truyện – Admin duyệt; 116 kiểm thử.
- **15/12/2026 – GĐ4 đợt 3 (v0.6.0)**: Đề HSG 4 kỹ năng, giới hạn lượt nghe, GV chấm bài viết, khung chương trình 6–9; 96 kiểm thử.
- **15/12/2026 – GĐ4 đợt 2 (v0.5.0)**: Báo cáo kết quả lớp, xuất Excel/PDF, xem bài làm HS, tiến độ bài giao; 91 kiểm thử.
- **15/12/2026 – GĐ4 đợt 1 (v0.4.0)**: Ôn HSG làm bài & chấm, Kho câu sai, Flashcard, 3 bảng mới, 6 endpoint, 78 kiểm thử.
- **15/12/2026 – GĐ3**: Khởi tạo repo, chuyển Design System sang Tailwind v4, 33 route, 13 bảng CSDL + migration, seed học liệu khởi tạo, 61 kiểm thử tự động. Xem [CHANGELOG.md](CHANGELOG.md).
