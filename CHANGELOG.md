# CHANGELOG

## [0.44.1] – 02/01/2027 – Con trỏ quay về nút xác nhận sau khi lỗi mạng; Trang Thư viện nhiều màu, có tranh minh họa
### Con trỏ quay về nút xác nhận sau khi lỗi mạng
- Nút xác nhận thao tác quan trọng (lưu trữ, xóa, khóa): khi lỗi mạng, con trỏ bàn phím luôn quay về nút để bấm lại; trước đây thỉnh thoảng bị mất.
- Không có migration, không cần `db:update-content`.

### Trang Thư viện nhiều màu, có tranh minh họa
- Trang Thư viện có tranh hai bạn đọc sách ở đầu trang; năm mục là năm thẻ màu có hình nổi lớn (sách truyện, từ điển, sổ tay, máy tính bảng, chú cáo), cả thẻ là vùng bấm.
- Chưa có chặng Xứ Lạng nào được đăng thì không hiện “0/0 chặng”. Tên, mô tả, số liệu, thứ tự và đường dẫn khác giữ nguyên.
- Không có migration, không cần `db:update-content`.

## [0.44.0] – 02/01/2027 – Ngữ pháp – there is, make/keep/find, where/when/why và luyện mệnh đề quan hệ
- Lớp 6, chuyên đề mới: There is, there are. Phân biệt “ở đâu có gì” với “ai có gì”, chọn is hay are, câu hỏi và phủ định.
- Lớp 8, chuyên đề mới: Make, keep, find + tân ngữ + tính từ; make + tân ngữ + động từ.
- Lớp 9, chuyên đề mới: Where, when, why, which thay cả ý phía trước, those who.
- Lớp 9, ba bài mệnh đề quan hệ: thêm hai câu hỏi chọn từ nối, khung xem khi nào bỏ được từ nối, dấu phẩy làm đổi nghĩa, luyện trộn và nối hai câu thành một.

## [0.43.2] – 02/01/2027 – Đăng đề cho giáo viên: kiểm thử tổng, chữ trình chiếu lớn hơn trên TV
- Trình chiếu chữa bài: chữ tự lớn theo bề ngang màn hình, để học sinh ngồi cuối lớp đọc được trên TV. Trước đây chữ trên TV 4K vẫn chỉ bằng chữ trên máy tính. Nút A− và A+ vẫn dùng như cũ.
- Giáo viên mở đường dẫn bài của em chưa nộp thì về trang kết quả lớp, không còn gặp trang báo lỗi.
- Cập nhật thư viện `ws` lên bản đã vá hai lỗi bảo mật (thư viện đi kèm phần chấm giọng nói, hiện chưa bật).
- Không đổi cơ sở dữ liệu, không cần chạy lệnh cập nhật.

## [0.43.1] – 02/01/2027 – Trang Luyện nhiều màu, có tranh minh họa
- Trang Luyện có tranh ba bạn học nhóm ở đầu trang; mỗi phần luyện là một thẻ màu riêng, cả thẻ là vùng bấm.
- Chia hai nhóm cho dễ tìm: “Bài của thầy cô và ôn thi”, “Luyện từng phần”. Đủ mười mục, giữ nguyên tên, mô tả, số liệu và đường dẫn.
- Chú cáo cầm la bàn đứng ở thẻ Kiểm tra đầu vào (màn hình từ 768 px).
- Không có migration, không cần `db:update-content`.

## [0.43.0] – 02/01/2027 – Ngữ pháp – used to, động từ nối, like và as, be able to, have to, had better
- Lớp 9, chuyên đề mới: Used to và be used to. Phân biệt trước đây thường làm, quen với, dần quen và được dùng để.
- Lớp 8, chuyên đề mới: Động từ nối, like và as. Tính từ sau look, sound, smell, taste, feel; works like và works as.
- Lớp 8, chuyên đề mới: Be able to, have to, had better. Không nói will can; had to ở quá khứ; mustn't khác don't have to.
- Mỗi chuyên đề có 48 câu bài tập và kiểm tra, khung đổi một câu qua ba dạng, cặp so sánh, luyện nhanh và ghép câu.

## [0.42.0] – 02/01/2027 – Bộ sưu tập huy hiệu và linh vật chú cáo
- Sáu huy hiệu, tính từ kết quả học thật của từng em: **Thử sức** (nộp đề thi thử đầu tiên), **Đều đặn** (học 7 ngày liên tiếp), **Kiên trì** (học đủ 30 ngày), **Chính xác** (ôn đúng 30 câu từng sai), **Khám phá** (luyện đủ 6 kĩ năng), **Đỉnh Mẫu Sơn** (xong cả bốn chặng).
- Kết quả có từ trước được tính luôn. Huy hiệu đã nhận thì không mất. Ngày học chỉ tính khi em có làm bài; mở xem hay tra từ thì không tính.
- Trang Hôm nay cho em biết còn mấy ngày nữa thì nhận huy hiệu Đều đặn.
- Linh vật mới của web là **chú cáo** đeo ba lô, quàng khăn thổ cẩm, thay bông hoa hồi ở bản đồ Hành trình, trang Hôm nay, đầu các trang luyện và trang báo lỗi. Hoa hồi giữ làm hoa văn huy hiệu, lịch tuần.
- Không có migration, không cần `db:update-content`.

## [0.41.0] – 02/01/2027 – AI hỗ trợ giáo viên soạn đề
- Trang soạn đề có phần “AI hỗ trợ soạn đề”: soát toàn bộ đề, bổ sung đáp án, viết lời giải chi tiết, gợi ý bài mẫu và tiêu chí chấm, nhận diện lại cấu trúc đề.
- AI khác đáp án của giáo viên thì hiện cả hai kèm lý do để giáo viên chọn. AI không tự sửa đề.
- “AI tạo đề tương tự”: lập bản nháp mới cùng khung, AI soạn nội dung mới cho cả đề, một phần hoặc một câu; báo chỗ trùng chữ với đề gốc và các đề đang có. Còn câu nguyên văn thì chưa giao được.
- Hiện số câu và chi phí dự kiến trước khi chạy, có tiến trình, làm tiếp được khi lỗi. Chặn chi phí ở mức 20 đô mỗi tháng cho cả trường.
- Có migration `0020_teacher_exam_ai` (thêm 2 bảng): chạy `docs/sql/nang-cap-0020.sql` trước khi đưa lên web. Không cần `db:update-content`. Cần khóa AI trong biến môi trường; chưa có khóa thì phần AI báo chưa bật, các chức năng khác như cũ.

## [0.40.0] – 02/01/2027 – Ngữ pháp – đảo ngữ lớp 9 và no longer, any more, hardly lớp 8
- Lớp 9, chuyên đề mới: Đảo ngữ với nor, never, not only, hardly. Có khung đổi một câu qua ba kiểu (câu kể, câu hỏi, đảo ngữ) để thấy trợ động từ đứng ở đâu.
- Lớp 8, chuyên đề mới: Không còn, hầu như không. Phân biệt no longer và not ... any more, hard và hardly, hardly any và hardly ever; chỉ phủ định một lần.
- Mỗi chuyên đề có 48 câu bài tập và kiểm tra, thêm cặp so sánh, luyện nhanh và ghép câu.

## [0.39.0] – 02/01/2027 – Trang Hôm nay và Hành trình sáng hơn, có tranh minh họa
- **Hành trình:** nền tranh bình minh Mẫu Sơn thay cho nền tối; đường mòn nối bốn chặng; mỗi chặng một thẻ màu có thanh tiến độ và lối vào riêng; sáu ô kĩ năng đổi sang màu nhạt.
- **Hôm nay:** tranh hai bạn học sinh; một việc nên làm trước; ba thẻ Ôn câu sai, Tuần này của em, Việc hôm nay; dải bốn chặng thu nhỏ; lối tắt có màu.
- Thẻ Smart Review chỉ nói về lượt ôn hôm nay, chọn 5, 10 hoặc 20 câu. Số liệu cả kho và lời báo câu tạm ẩn nằm ở trang Smart Review.
- Bài thầy cô giao sắp đến hạn được đưa lên trước; ô nhập thêm mã lớp thu gọn.
- Không có migration, không cần `db:update-content`.

## [0.38.0] – 02/01/2027 – Ngữ pháp – kiểm tra danh từ, go to school hay go to the school, hai chữ to
- Lớp 7, chuyên đề mới: Nhìn trước, ngó sau. Không nói I buy book; dùng đúng this, that, these, those; phía trước chỉ một trong a, the, my, this. Có khung bấm thử để xem câu đúng hay sai.
- Lớp 8, chuyên đề mới: The với nơi chốn và nhóm người. Go to school và go to the school, at home, the cinema, the rich, the poor.
- Lớp 6, bài Mạo từ: thêm lý do có an và cách xét từ đứng ngay sau (an apple, a green apple), cặp so sánh, luyện nhanh, ghép câu.
- Lớp 9, bài V-ing: thêm phần so sánh hai chữ to (want to speak, look forward to meeting), luyện nhanh, ghép câu. Bài Hòa hợp chủ ngữ và động từ thêm the poor, the rich đi với số nhiều.
- Mỗi chuyên đề mới có 48 câu bài tập và kiểm tra.

## [0.37.1] – 02/01/2027 – Hộp hỏi nộp bài luôn hiện trước mắt học sinh
- Bài thầy cô giao: bấm **Nộp bài** khi đang ở cuối trang thì hộp hỏi nộp bài hiện ngay dưới thanh đầu trang. Trước đây hộp nằm khuất trên đầu trang nên em tưởng nút không chạy.

## [0.37.0] – 02/01/2027 – Giao đề giáo viên soạn, chấm điểm, trình chiếu, kho đề chung; Đăng đề dành cho giáo viên
### Giao đề giáo viên soạn, chấm điểm, trình chiếu, kho đề chung
- Giáo viên giao đề mình soạn cho một hoặc nhiều lớp, kiểu Tự luyện hoặc Kiểm tra: đặt thời gian, số lượt, giờ mở, hạn nộp, đảo câu, đảo phương án và lúc công bố đáp án. Đổi hạn, thu bài, mở lại bài khi cần.
- Học sinh có mục “Bài thầy cô giao”: tự lưu, làm tiếp khi mất mạng, nghe theo số lượt, đếm số từ, ghi âm câu nói, xem câu đúng, sai, chưa làm, làm lại câu sai. Đáp án chỉ mở đúng lúc giáo viên cho phép.
- Máy chấm trắc nghiệm, điền từ; giáo viên chấm tự luận, câu nói theo tiêu chí, kèm nhận xét, sửa được điểm từng câu. Có thống kê câu sai nhiều và bảng điểm Excel.
- Trình chiếu chữa bài cho TV lớp học: toàn màn hình, cỡ chữ, chọn câu, hiện và ẩn đáp án, giải thích, dịch nghĩa, lời bài nghe, phím tắt. Không hiện tên học sinh.
- Lịch sử phiên bản: sửa đề sau khi giao không đổi bài làm và điểm cũ. Kho đề chung có quản trị viên duyệt, yêu cầu sửa, từ chối, thu hồi.
- Cần chạy migration `0019_teacher_exam_assign` (chỉ thêm năm bảng mới, không sửa bảng cũ; file SQL: `docs/sql/nang-cap-0019.sql`, chạy sau `nang-cap-0018.sql`) **trước** khi đưa mã lên web. Không cần `db:update-content`.

### Đăng đề dành cho giáo viên
- Giáo viên tự đăng đề từ file Word: chọn file đề và đáp án, hệ thống tách câu hỏi, ghép đáp án, báo rõ câu thiếu hoặc cần kiểm tra. Có thêm ba cách khác: sao chép và dán, soạn trực tiếp (có khung 20 câu và khung HSG 105 câu), nhân bản đề có sẵn.
- Màn hình đối chiếu đề gốc với kết quả nhận diện; sửa, thêm, xóa, gộp, tách, đổi dạng câu, thêm hình và bài nghe, hoàn tác.
- Xem trước như học sinh, làm thử, xem khổ điện thoại, trình chiếu thử. Tự lưu nháp, khôi phục khi mất mạng, không ghi đè bản mới hơn.
- Mục “Đề của tôi”, đề Word mẫu, đáp án mẫu và trang hướng dẫn bằng hình ảnh. Đề luôn riêng tư, học sinh và giáo viên khác không xem được.
- Cần chạy migration `0018_teacher_exams` (chỉ thêm hai bảng mới, không sửa bảng cũ; file SQL: `docs/sql/nang-cap-0018.sql`) **trước** khi đưa mã lên web. Không cần `db:update-content`.

## [0.36.0] – 02/01/2027 – Trang Hành trình mới – bốn chặng lên đỉnh Mẫu Sơn
- Trang **Hành trình** có bản đồ "Bốn chặng lên đỉnh Mẫu Sơn": Kiểm tra đầu vào, Ôn câu sai, Luyện kĩ năng, Thi thử. Linh vật Hồi đứng ở chặng em đang học; xong chặng nào thì chặng đó có dấu tích vàng.
- **Xong chặng khi:** làm xong bài đầu vào; ôn đúng 30 câu đã làm sai (có ít hơn 30 câu thì ôn hết; câu vừa xem lời giải thì hôm sau ôn lại mới tính); luyện mỗi kĩ năng ít nhất một bài; nộp một đề. Không chặng nào bị khóa, kết quả có từ trước vẫn được tính.
- Nút "Việc nên làm trước" nằm ngay màn hình đầu, dẫn thẳng tới việc của chặng đang học. Có lối tắt ôn nhanh 10 câu sai.
- Mục **Kĩ năng của em** thêm hàng nút chọn **Lớp 6, 7, 8, 9**: chọn một lần, sáu ô kĩ năng đều mở bài của lớp đó; trang nhớ lớp đã chọn trên thiết bị.
- Luyện từng câu (Phát âm, Kiến thức ngôn ngữ, Đọc, Viết) nay được ghi vào nhật ký học tập: tính vào chuỗi ngày học và chặng 3. Chỉ bấm xem đáp án thì không tính.
- Không có migration, không cần `db:update-content`.

## [0.35.0] – 02/01/2027 – Ngữ pháp – thêm 3 chuyên đề hòa hợp chủ ngữ, động từ và danh từ ghép
- Lớp 7: Everyone, nobody, something và động từ. Ghép 7 mảnh thành 12 từ, chia động từ số ít, vị trí tính từ, chỉ phủ định một lần.
- Lớp 8: Danh từ đứng trước danh từ. Phân biệt gold ring và yellow ring, beauty salon và beautiful salon; viết đúng a two-day trip.
- Lớp 9: Hòa hợp chủ ngữ và động từ trong câu dài. Chủ ngữ bị chen giữa, V-ing làm chủ ngữ, one of, news, the number of, neither ... nor.
- Lớp 8, bài Liên từ đẳng lập và từ nối: thêm ba cách nối hai câu, có moreover và dấu chấm phẩy.
- Mỗi chuyên đề mới có 48 câu bài tập và kiểm tra, thêm bài luyện chọn nhanh và ghép câu có giải thích ngay. Bài ôn tập chặng có câu của chuyên đề mới.

## [0.34.1] – 02/01/2027 – Chỉ đăng bản chính thức lên Vercel
- Vercel chỉ đăng khi mã vào `main`, bỏ qua các nhánh nháp, để không hết 100 lần đăng mỗi ngày của gói miễn phí. PR không còn đường link xem thử.
- Giao diện, đề thi và kết quả học không đổi. Không có migration, không cần `db:update-content`.

## [0.34.0] – 02/01/2027 – Kiểm tra đầu vào mới – biết em đang ở mức lớp 6, 7, 8 hay 9
- Bài làm theo chặng, mỗi chặng là một lớp với 18 câu: từ vựng, ngữ pháp, phát âm – trọng âm, đọc, nghe, viết. Bắt đầu ở lớp em đang học; đúng từ 60% thì sang lớp trên, chưa đủ thì về lớp dưới. Thường 2 chặng, nhiều nhất 4.
- Kết quả nói rõ mức lớp của em, căn cứ từng chặng, bảng kỹ năng theo lớp và nên học tiếp lớp nào. Mức lớp hiện ở trang chủ của học sinh và bảng năng lực lớp của thầy cô.
- 144 câu hỏi mới, 8 bài đọc, 8 bài nghe có file tiếng, chia thành 2 đề để lần làm lại không gặp ngay câu cũ.
- Câu thầy cô duyệt ở mục Đề đầu vào được dùng trước, còn thiếu thì lấy từ bộ câu có sẵn.
- Bài đang làm dở của bản trước được thay bằng bài mới; kết quả cũ vẫn xem được.
- Câu làm sai ở bài đầu vào không còn tự vào mục Ôn câu sai (Smart Review), vì câu hỏi mới không thuộc ngân hàng đề. Từ vựng làm sai vẫn vào sổ từ; mọi câu xem lại được kèm lời giải ở trang kết quả.

## [0.33.0] – 02/01/2027 – Mind map từ vựng thêm từ cùng gốc và cùng vần
- Mind map **Từ cùng gốc** dày hơn: 102 từ mới vào các sơ đồ cũ (ví dụ "help" có thêm "helpfulness"), cùng 26 sơ đồ mới như "sun", "safe", "regular", "count".
- Mind map **Cùng vần** thêm 28 sơ đồ.
- Cả ba kiểu hiện có 379 sơ đồ, khoảng 2.400 từ. Kết quả học và lịch ôn cũ giữ nguyên.
- Từ chưa có ở **Từ điển** được thêm vào, có phiên âm, nghĩa và câu ví dụ, chờ giáo viên duyệt.

## [0.32.0] – 02/01/2027 – Mind map từ vựng thêm 88 chủ đề, lọc mức dễ, vừa, khó
- Mind map từ vựng thêm 88 sơ đồ chủ đề hay gặp trong đề thi: môi trường, sức khỏe, công nghệ, giáo dục, cảm xúc và đời sống. Cả ba kiểu hiện có 325 sơ đồ, khoảng 2.100 từ.
- Danh sách sơ đồ có nút lọc **Dễ, Vừa, Khó**. Kết quả học và lịch ôn cũ giữ nguyên.
- Gần 390 từ trong mind map chưa có ở **Từ điển** nay được thêm vào, có phiên âm, nghĩa và câu ví dụ, chờ giáo viên duyệt.
- "Họ từ" đổi tên thành **"Từ cùng gốc"** ở mind map và Từ vựng theo chủ đề, để không đọc nhầm thành "học từ".

## [0.31.2] – 02/01/2027 – Bấm vào bài đang khóa thì quay lại bài thi dở
- Khi học sinh đang thi dở một đề, các bài luyện của đề đó (Kĩ năng nghe, Luyện nghe 6 bước và các kĩ năng khác, lớp 6 đến 9) vẫn khóa để không lộ đáp án, nhưng giờ ghi rõ **"Nộp bài xong sẽ luyện được"** và có dòng **Làm tiếp bài thi**: bấm vào là về đúng bài đang dở. Trước đây bấm vào không có gì xảy ra.
- Không đổi cách chấm, cách khóa hay kết quả. Không có migration, không cần `db:update-content`.

## [0.31.1] – 02/01/2027 – Nhập hàng loạt phần Nghe lớp 7
- **100 file Bộ đề lớp 7** nhập được phần Nghe bằng cách chọn nhiều file một lượt, như lớp 6 và lớp 8. Trước đó trang bỏ qua vì ghi chú nguồn trong file khác với đề đang có.

## [0.31.0] – 02/01/2027 – Phần Nghe cho 100 Bộ đề HSG lớp 7
- **Bộ đề lớp 7 có phần Nghe:** mỗi đề thêm 2 bài ở đầu đề, gồm một hội thoại (5 câu chọn đáp án) và một bài điền từ (5 chỗ trống). Mỗi đề nay có 70 câu, 85 phút, đủ 4 kĩ năng.
- **Mục Kĩ năng nghe lớp 7:** 200 bài nghe của các Bộ đề cũng luyện được theo 6 bước: nghe kèm lời, chạm từ xem nghĩa, chép từng câu, đổi tốc độ.
- 200 bài viết mới, giọng máy đọc chậm; mỗi câu có dẫn chứng trong bài, lí do sai của từng phương án và bản dịch.

## [0.30.0] – 02/01/2027 – Phần Nghe cho 100 Bộ đề HSG lớp 8
- Cả 100 Bộ đề học sinh giỏi lớp 8 có thêm phần Nghe: 2 bài, 11 câu (chọn đáp án và điền từ), lời viết mới, giọng Anh Anh do máy đọc. Mức dễ hơn lớp 9: bài ngắn hơn, đọc chậm hơn, từ vựng lớp 8. Thời gian làm bài tăng từ 75 lên 85 phút.
- 200 bài nghe này cũng có ở mục Kĩ năng nghe lớp 8 và Luyện nghe 6 bước (nghe kèm lời, chép từng câu, chạm vào từ để xem nghĩa).
- Trang Luyện nghe 6 bước có nút chọn lớp.
- Không đổi cơ sở dữ liệu. Sau khi lên trang phải nhập lại 100 file `content/hsg8/*.json` ở Quản trị > Đề HSG để thêm câu nghe; câu cũ và kết quả của học sinh giữ nguyên.

## [0.29.0] – 01/01/2027 – Phần Nghe cho 100 Bộ đề lớp 6
- Mỗi Bộ đề HSG lớp 6 (1–100) có thêm **2 bài nghe ngắn, 10 câu** ở đầu đề: nghe và chọn đáp án (6 câu), nghe và điền một từ hoặc một số (4 câu). Hội thoại hai người rất ngắn, đọc chậm, nghe hai lần; thời gian làm bài thêm 15 phút. Lời bài nghe viết mới, giọng máy đọc. Câu hỏi cũ giữ nguyên, chỉ đánh lại số thứ tự bài.
- Mục **Kĩ năng nghe** có thêm lớp 6: 200 bài nghe luyện theo 6 bước, chạm vào từ để xem nghĩa.
- Quản trị › Đề HSG: chọn nhiều file của các đề đã có thì **thêm phần Nghe cho tất cả trong một lượt** (trước đây phải làm từng đề). Chỉ làm khi mọi câu cũ trong file khớp hẳn với đề đang có; đề khác nội dung thì bỏ qua và báo rõ.
- Không có migration, không cần `db:update-content`. Sau khi lên bản mới, quản trị viên chọn 100 file `content/hsg6/HSG6-BD*.json` để thêm phần Nghe vào các đề đang phát hành.

## [0.28.1] – 01/01/2027 – Sửa phiên âm "politics" ở hai bộ đề
- Bộ đề 16 ôn thi vào 10: thay từ "politics" bằng "finish" ở câu phát âm số 2, vì chữ i gạch chân trong "politics" đọc /ə/ chứ không phải /ɪ/. Đáp án đúng vẫn là "science".
- Đề lớp 8 mã HSG8-BD87: sửa lời giải câu phát âm có từ "politics". Đáp án không đổi.

## [0.28.0] – 01/01/2027 – Giới từ lớp 6–9 dễ hiểu, dễ nhớ
- Sáu bài giới từ của lớp 6, 7, 8 có hình tháp at, on, in bấm được (thời gian và nơi chốn), câu vè, cặp câu đối chiếu có tranh và trò ghép câu. Từ lớp 7 có thêm phần luyện trộn at, on, in và chỗ không cần giới từ. Bài thời gian lớp 8 có trục thời gian before, on, by, since, for.
- Lớp 9 có bài mới "Giới từ: vai trò trong câu và cụm cố định" ở chặng 2: tìm danh từ chính trong câu dài, good at, depend on, arrive at/in, chỗ không cần giới từ; 48 câu bài tập và kiểm tra.
- Thêm lý thuyết: between và among, giới từ với đường phố (lớp 7); by, until, before; into, onto, off (lớp 8). Bài tập cũ và kết quả đã lưu giữ nguyên. Không có migration, không cần `db:update-content`.

## [0.27.1] – 01/01/2027 – 200 bài Ngữ âm lớp 9
- Mục Phát âm, trọng âm lớp 9 thêm **200 bài, 1.000 câu**, chia 20 chuyên đề: 8 chuyên đề phát âm, 8 chuyên đề trọng âm và 4 chuyên đề "Vào đề" theo đúng cấu trúc phần Ngữ âm của đề HSG tỉnh Lạng Sơn (2 câu phát âm, 3 câu trọng âm).
- Câu nào cũng có phiên âm cả 4 từ, nghĩa, quy tắc và lý do từng phương án sai. 100 Bộ đề lớp 9 giữ nguyên.
- Không có migration, không cần `db:update-content`. Bài chỉ hiện với học sinh sau khi quản trị viên nhập 20 file HSG9-PA02 … PA21 và phát hành.

## [0.27.0] – 01/01/2027 – 60 bộ đề mới ôn thi vào 10 (Bộ đề 41 đến 100)
- Thêm Bộ đề 41 đến 100 ở nhánh Ôn thi vào 10 THPT, soạn mới theo ma trận và bảng đặc tả 2026–2027 của tỉnh Lạng Sơn: mỗi đề 40 câu, 60 phút, 32 câu trắc nghiệm và 8 câu tự viết, có giải thích từng câu. 40 đề sát mức đề chính thức, 20 đề nhỉnh hơn một chút (mức Vận dụng).

## [0.26.0] – 01/01/2027 – Mục Kĩ năng nghe
- Trang Ôn luyện HSG có thêm nút **Kĩ năng nghe**, đặt song song với Phát âm, Kiến thức ngôn ngữ, Đọc, Viết. Mục này gom 200 bài nghe của 100 Bộ đề lớp 9 theo hai dạng (nghe chọn đáp án, nghe điền từ), bấm vào là luyện 6 bước.
- Bộ đề giữ nguyên: không sao chép, không sửa câu hỏi, file nghe, số lần nghe, giờ làm hay cách chấm. Đang thi dở đề nào thì bài nghe của đề đó khóa.
- Khối chưa có bài nghe (lớp 6, 7, 8, Ôn thi vào 10) thì ẩn nút, có bài là nút tự hiện. Không có migration, không cần `db:update-content`.

## [0.25.0] – 01/01/2027 – Học phát âm
- Mục "Phát âm: bảng âm IPA" ở trang Luyện thành **Học phát âm**: 24 bài từ nguyên âm đơn, nguyên âm đôi, phụ âm đến âm cuối, đuôi -s, -ed và trọng âm. Bảng 44 âm và 12 cặp âm vẫn ở cuối trang để tra cứu.
- Mỗi bài có hình miệng và lưỡi, mẹo đọc cho người Việt, cặp từ dễ nhầm, phần thử tai, cách đoán âm từ chữ viết, câu nói theo, nút Chạm để Nói và bài tập theo dạng đề thi. Máy chấm, có giải thích và lưu kết quả tốt nhất.
- Từ và câu trong bài có file nghe giọng Anh – Anh (giọng máy), nghe được cả khi điện thoại không có giọng tiếng Anh.

## [0.24.6] – 01/01/2027 – Micro ở bước Chép, nói theo
- Luyện nghe, bước 4: micro hiện ngay từ đầu, không phải chép xong và bấm Kiểm tra mới thấy. Khi ghi có đồng hồ giây và thanh âm lượng; ghi xong nghe lại được giọng mình để so với giọng mẫu.
- Bấm nghe câu lúc đang ghi thì tự dừng ghi, để không thu lẫn tiếng mẫu. Bản ghi vẫn chỉ ở trên máy học sinh, không gửi lên web, không chấm điểm.

## [0.24.5] – 01/01/2027 – Bộ đề 53–100 lớp 9
- HSG9-BD57 … HSG9-BD104 → Bộ đề 53 … 100 lớp 9: bốn mươi tám đề, mỗi đề 73 câu trong 11 bài, 105 phút, đủ 4 kĩ năng (Nghe, Kiến thức ngôn ngữ, Đọc, Viết), có đáp án, giải thích, bản dịch và câu đọc mẫu. Mỗi đề có 2 bài nghe giọng máy đọc.
- Trang Luyện nghe 6 bước thêm 96 bài: có mốc từng câu, chạm từ nào cũng có nghĩa (bổ sung 191 từ vào bảng nghĩa).
- Không có migration, không cần `db:update-content`. Các đề chỉ hiện với học sinh sau khi quản trị viên nhập và phát hành.

## [0.24.4] – 01/01/2027 – Mind map từ vựng ra trang Luyện
- Trang Luyện có thêm mục "Từ vựng bằng mind map", nằm ngay dưới "Từ vựng theo chủ đề". Khi có sơ đồ đến hạn ôn, mục này báo số sơ đồ cần ôn hôm nay.
- Trang Từ vựng theo chủ đề bỏ khung lớn, chỉ còn một liên kết nhỏ ở cuối trang. Kết quả và lịch ôn của học sinh giữ nguyên.

## [0.24.3] – 01/01/2027 – Bộ đề 57–100 lớp 8
- HSG8-BD57 … HSG8-BD100 → Bộ đề 57 … 100 lớp 8: bốn mươi tư đề, mỗi đề 60 câu trong 11 bài, 75 phút, 3 kĩ năng (Kiến thức ngôn ngữ, Đọc, Viết), có đáp án, giải thích, bản dịch và câu đọc mẫu. Chưa có phần Nghe.
- Không đổi mã ứng dụng. Không có migration, không cần `db:update-content`. Các đề chỉ hiện với học sinh sau khi quản trị viên nhập và phát hành.

## [0.24.2] – 01/01/2027 – Thẻ nghĩa không còn che sơ đồ mind map
- Trên máy tính và máy tính bảng, thẻ nghĩa nằm cạnh sơ đồ nên không che từ nào, kể cả màn hình thấp. Trên điện thoại, trang tự cuộn để ô em vừa chọn không nằm dưới thẻ.

## [0.24.1] – 01/01/2027 – Luyện nghe tra được nghĩa mọi từ
- Luyện nghe 6 bước, bước "Nghe kèm lời": chạm vào từ nào trong 104 bài nghe cũng ra nghĩa. Trước đây khoảng một phần năm số từ báo "chưa có trong từ điển".
- Chạm vào dạng biến đổi ("made", "came", "children", "bigger") thì hiện từ gốc kèm ghi chú, ví dụ: "made" là quá khứ và phân từ hai (V3) của "make". Từ vừa có nghĩa riêng vừa là quá khứ ("left", "lost") có thêm ghi chú.
- Hơn 50 từ hay gặp trước đây chỉ hiện một nghĩa ít dùng nay hiện đủ nghĩa: "book" là quyển sách (trước chỉ có "đặt chỗ"), "ring" là gọi điện (trước chỉ có "nhẫn"), "like" là thích (trước chỉ có "giống như").
- Tên riêng, số đếm, số thứ tự và chữ cái được ghi rõ.
- Sửa lỗi tra nhầm từ gốc: "notes" ra "note" (trước ra "not"), "hated" ra "hate" (trước ra "hat"), "uses" ra "use" (trước ra "us").
- Bảng tra từ trong Kho truyện dùng chung nên cũng được bổ sung. Từ nằm ngoài từ điển Oxford 3000 thì chưa lưu vào sổ tay được.

## [0.24.0] – 01/01/2027 – Học từ vựng bằng mind map, phần cùng vần; Học từ vựng bằng mind map, phần chủ đề
### Học từ vựng bằng mind map, phần cùng vần
- **Học bằng mind map** có thêm 58 sơ đồ cùng vần, 342 từ Oxford 3000, xếp theo âm chứ không theo mặt chữ (ví dụ "cake" cùng vần với "break"). Phần cùng vần được tô màu, ghi nhớ chỉ ra cách viết dễ nhầm.
- Trang mind map chia ba mục Họ từ, Chủ đề, Cùng vần; cách học và lịch ôn như nhau.

### Học từ vựng bằng mind map, phần chủ đề
- **Học bằng mind map** có thêm 66 sơ đồ theo chủ đề, chia 11 nhóm như Thiên nhiên, Con người, Học tập, Xã hội. Mỗi sơ đồ có 7 từ hay đi cùng nhau và một câu tiếng Anh ngắn nối các từ để dễ nhớ; từ gần nghĩa không xếp chung một sơ đồ.
- Trang mind map chia hai mục Họ từ và Chủ đề; danh sách cần ôn trong ngày gộp cả hai. Nhiều từ nhận thêm đáp án đồng nghĩa.

## [0.23.0] – 01/01/2027 – Học từ vựng bằng mind map, phần họ từ
- Mục Từ vựng có thêm **Học bằng mind map**: 113 sơ đồ họ từ, 585 từ, trong đó 343 từ thuộc danh sách Oxford 3000. Mỗi sơ đồ có từ gốc ở giữa và 3 đến 8 từ cùng họ xung quanh, kèm phiên âm, nghĩa, câu ví dụ và ghi nhớ.
- Học theo các bước: xem sơ đồ và nghe đọc, điền lại khi từ bị che, đặt từ vào câu (máy chủ chấm), rồi web nhắc ôn sau 1, 3, 7, 14, 30 ngày.

## [0.22.0] – 01/01/2027 – Nhập và phát hành nhiều đề HSG cùng lúc
- Quản trị › Đề HSG: chọn nhiều file JSON một lần (tối đa 200). Hệ thống kiểm tra từng file trước, báo file lỗi, câu trùng, đề đã có; bấm một nút để nhập mọi đề mới ở trạng thái Bản nháp. Đề đã có được bỏ qua, không bị ghi đè.
- Khung “Phát hành nhiều đề”: chọn tất cả, chọn theo lớp, chọn các đề vừa nhập hoặc tích từng đề trong bảng, rồi xác nhận một lần.
- Kiểm tra câu trùng chỉ tải các câu cần so thay vì cả kho câu hỏi.
- Không có migration, không cần `db:update-content`.

## [0.21.4] – 01/01/2027 – Bộ đề 51–100 lớp 7
- HSG7-BD51 … HSG7-BD100 → Bộ đề 51 … 100 lớp 7: năm mươi đề, mỗi đề 60 câu trong 11 bài, 75 phút, 3 kĩ năng (Kiến thức ngôn ngữ, Đọc, Viết), có đáp án, giải thích, bản dịch và câu đọc mẫu. Chưa có phần Nghe.
- Không đổi mã ứng dụng. Không có migration, không cần `db:update-content`. Các đề chỉ hiện với học sinh sau khi quản trị viên nhập và phát hành.

## [0.21.3] – 01/01/2027 – Quy trình làm nhiều PR cùng lúc
- Mỗi PR ghi thay đổi vào một tệp riêng trong `changes/`; mỗi đợt gom các PR vào một nhánh phát hành, `npm run release` đổi số phiên bản một lần. Không đổi giao diện, không có migration.

## [0.21.2] – 01/01/2027 – Sửa câu chữ mục từ vựng
- Trang "Cách học từ vựng": viết lại câu "tiếng Anh phải có to" dễ đọc nhầm là thiếu chữ, in đậm từ tiếng Anh nằm giữa câu tiếng Việt, giải thích chữ viết tắt sth và sb.
- Tám mẹo nhớ ở lớp 6, 8, 9 đặt từ tiếng Anh trong ngoặc kép. Không đổi từ, nghĩa hay đáp án. Không có migration.

## [0.21.1] – 01/01/2027 – So sánh trạng từ lớp 8
- Hai chuyên đề So sánh hơn của trạng từ ngắn, So sánh trạng từ dài và bất quy tắc (lớp 8) có bảng đổi kiểu so sánh và trò ghép từ thành câu, 12 câu mới.
- Chuyên đề trạng từ ngắn có thêm lý thuyết bằng, không bằng và nhất (as high as, the highest). Bài tập, đáp án và kết quả đã lưu giữ nguyên. Không có migration.

## [0.21.0] – 01/01/2027 – Cách đặt câu đúng (lớp 6)
- Thêm bài mở đầu "Cách đặt câu đúng" ở đầu mục Ngữ pháp lớp 6 (khối 6 có 26 chuyên đề): khung câu chủ ngữ + động từ + tân ngữ, động từ cần hay không cần tân ngữ, chỗ khác tiếng Việt (listen to music, I am hungry, It rains), động từ đi với to V hay V-ing.
- Có bảng so câu tiếng Việt với câu tiếng Anh theo từng mảnh, trò ghép từ thành câu (6 câu, mỗi câu một từ thừa, không tính điểm) và 18 câu bài tập ba mức có giải thích từng lựa chọn.
- Bài ôn tập chặng 1 lớp 6 thay một câu đại từ bằng một câu của bài mới. Kết quả đã lưu giữ nguyên. Không có migration.

## [0.20.0] – 01/01/2027 – Luyện nghe 6 bước
- Thêm mục "Luyện nghe 6 bước" ở trang Luyện, dùng lại 104 bài nghe của 52 Bộ đề lớp 9 (không thêm bài nghe mới). Có lối sang từ trang đề HSG lớp 9 và từ trang kết quả bài thi.
- Sáu bước: nghe thử rồi trả lời (tối đa hai lần nghe); nghe kèm lời, chạm vào từ để tra nghĩa, nghe riêng từng câu; nghe lại không có lời, đánh dấu câu chưa nghe ra; chép chính tả năm câu rồi nói theo; đổi tốc độ 0,75x đến 1,5x; nghe lại sau 2, 4, 7 ngày, đến hạn thì nhắc.
- Lời bài nghe và đáp án chỉ gửi sau khi nộp bước 1. Đang thi dở đề nào thì bài nghe của đề đó tạm khóa. Kết quả không tính vào điểm thi hay Kho câu sai. Bản ghi giọng ở bước nói theo chỉ nằm trên máy học sinh.
- Mốc thời gian 2.016 câu ở `content/listening`. Kết quả lưu trong nhật ký học tập. Không có migration.

## [0.19.0] – 01/01/2027 – Từ vựng theo chủ đề lớp 6, 7, 8, 9
- Thêm mục "Từ vựng theo chủ đề" ở trang Luyện: 1.021 từ, chia theo lớp 6, 7, 8, 9, mỗi lớp 12 chủ đề theo 12 Unit sách Global Success, mỗi chủ đề ba nhóm 6 đến 8 từ.
- Mỗi nhóm học qua 5 bước: Gặp từ, Nhớ lại, Luyện, Nghe chép, Tự viết. Máy chủ chấm bước Tự viết và hẹn ôn sau 1, 3, 7, 14, 30 ngày; đến hạn thì nhắc ở đầu trang.
- Có hình cho từ vẽ được, phiên âm, câu ví dụ song ngữ, họ từ, mẫu câu, mẹo nhớ, nút nghe thường và nghe chậm; mục tiêu mỗi ngày; bài kiểm tra 15 câu cuối chủ đề (giữ điểm cao nhất); phiếu A4 để in; trang "Cách học từ vựng".
- Kết quả lưu trong nhật ký học tập. Không có migration.

## [0.18.0] – 01/01/2027 – Tọa độ thì (lớp 9)
- Thêm chuyên đề "Tọa độ thì: tổng hợp các thì" cuối chặng Các thì lớp 9 (khối 9 có 26 chuyên đề): chọn thì bằng hai câu hỏi, mốc ở đâu và nhìn việc đó thế nào. Có bảng bấm được đủ 12 thì, chủ động và bị động, kèm hình, công thức, ví dụ có nút nghe; 33 câu luyện tập và bài kiểm tra 15 câu.
- Bài ôn tập chặng 1 lớp 9 thay một câu since/for bằng một câu của chuyên đề mới. Kết quả đã lưu giữ nguyên. Không có migration.

## Học liệu Bộ đề 32–100 lớp 6 – 01/01/2027 (không đổi mã ứng dụng)
- HSG6-BD32 … HSG6-BD100 → Bộ đề 32 … 100 lớp 6: sáu mươi chín đề, mỗi đề 60 câu trong 11 bài, 75 phút, 3 kĩ năng (Kiến thức ngôn ngữ, Đọc, Viết), có đáp án, giải thích, bản dịch và câu đọc mẫu. Chưa có phần Nghe.

## [0.17.1] – 01/01/2027 – So sánh lớp 7
- Chuyên đề So sánh hơn và so sánh nhất, So sánh bằng và không bằng (lớp 7) có bảng đổi kiểu so sánh và trò ghép từ thành câu như lớp 6, 12 câu mới. Chuyên đề so sánh bằng có thêm bảng so sánh số lượng (as many, as much, more, the most).
- Thêm lý thuyết: kém hơn (less ... than), so sánh số lượng với danh từ (more, fewer, less; as many, as much ... as). Bài tập, đáp án và kết quả đã lưu giữ nguyên. Không có migration.

## [0.17.0] – 31/12/2026 – Ôn luyện ngữ pháp lớp 8, lớp 9
- Thêm khối lớp 8 và lớp 9, mỗi khối 25 chuyên đề xếp thành 5 chặng, đủ các phần như lớp 7: 33 câu luyện tập chia ba mức, bài kiểm tra 15 câu có xếp loại cho mỗi chuyên đề, bài ôn tập 10 câu cho mỗi chặng.
- Mười một chuyên đề về thì (lớp 8: 5, lớp 9: 6) có công thức cần nhớ, biểu đồ, công thức ghép mảnh và bài giải mẫu như lớp 6. Biểu đồ có thêm các kiểu: đang dở dang trong quá khứ, việc xen vào, kéo dài đến nay, trải nghiệm, kết quả bây giờ.
- Đề HSG lớp 8, lớp 9, mục Kiến thức ngôn ngữ, có lối sang ngữ pháp cùng khối lớp. Câu tự điền không còn bị chấm sai vì khoảng trắng trước dấu phẩy. Không có migration.
- Trang trình chiếu đề: luôn hiện tổng thời lượng bài nghe khi phát (trước đây đôi khi thiếu nếu trình duyệt tải file quá nhanh).

## [0.16.0] – 31/12/2026 – Ôn luyện ngữ pháp lớp 7
- Thêm khối lớp 7: 25 chuyên đề xếp thành 4 chặng (Câu và danh từ; Các thì; Hỏi đáp và lời khuyên; So sánh và nối câu), đủ các phần như lớp 6. Mỗi chuyên đề có 33 câu luyện tập chia ba mức và bài kiểm tra 15 câu riêng; mỗi chặng có bài ôn tập 10 câu.
- Bài kiểm tra chuyên đề có xếp loại: đạt khi đúng từ 12/15 câu và mỗi mức đúng từ 3/5 câu.
- Đề HSG lớp 7, mục Kiến thức ngôn ngữ, có lối sang ngữ pháp lớp 7. Không có migration.
- Sáu chuyên đề về thì của lớp 7 có công thức cần nhớ, biểu đồ thời gian, công thức ghép mảnh và bài giải mẫu như lớp 6.

## [0.15.2] – 31/12/2026 – Ghép câu so sánh
- Chuyên đề So sánh hơn và So sánh nhất (lớp 6) có thêm bảng "Một câu gốc, bốn kiểu so sánh": đổi kiểu so sánh và tính từ, xem phần thay đổi trong câu Việt và câu Anh, nghe đọc mẫu.
- Mỗi chuyên đề có thêm trò ghép từ thành câu (6 câu, mỗi câu một từ thừa), nhắc đúng lỗi khi ghép sai. Phần này chỉ để luyện, không ghi vào kết quả học tập.
- Thêm mục lý thuyết so sánh bằng và không bằng (as ... as, not as ... as). Không có migration.

## [0.15.1] – 31/12/2026 – Công thức và biểu đồ cho chặng Các thì lớp 6
- Sáu chuyên đề của chặng 3 có thêm: công thức cần nhớ, biểu đồ thời gian (hoặc thang tần suất), công thức ghép mảnh cho câu khẳng định, phủ định, câu hỏi, bảng cách thêm -s/-es, -ing, -ed theo từng trường hợp và một bài giải mẫu ba bước.
- Phần Công thức và các mục lý thuyết trùng nội dung được thay bằng bảng, biểu đồ mới. Bài tập, đáp án và kết quả đã lưu giữ nguyên. Không có migration.

## [0.15.0] – 31/12/2026 – Ôn luyện ngữ pháp lớp 6
- Thêm mục "Ôn luyện ngữ pháp" ở trang Luyện, ngang hàng với Ôn luyện HSG; có lối sang từ mục Kiến thức ngôn ngữ của đề HSG lớp 6. Hiện có lớp 6; lớp 7, 8, 9 chưa có học liệu nên chưa hiện nút chọn.
- 25 chuyên đề xếp thành 5 chặng từ dễ đến khó. Mỗi chuyên đề có sơ đồ tóm tắt, lý thuyết, công thức, ví dụ song ngữ có nút nghe, từ cần đọc đúng (IPA), lỗi sai thường gặp và bài tập ba mức. Mỗi chặng có bài ôn tập 10 câu.
- Máy chủ chấm bài; đáp án và giải thích chỉ hiện sau khi nộp. Kết quả lưu trong nhật ký học tập. Không có migration.

## Học liệu Bộ đề 1–56 lớp 8 – 31/12/2026 (không đổi mã ứng dụng)
- HSG8-BD01 … HSG8-BD56 → Bộ đề 1 … 56 lớp 8: năm mươi sáu đề, mỗi đề 60 câu trong 11 bài, 75 phút, 3 kĩ năng (Kiến thức ngôn ngữ, Đọc, Viết), có đáp án, giải thích, bản dịch và câu đọc mẫu. Đề gốc không có phần Nghe.

## Học liệu Bộ đề 1–50 lớp 7 – 31/12/2026 (không đổi mã ứng dụng)
- HSG7-BD01 … HSG7-BD50 → Bộ đề 1 … 50 lớp 7: năm mươi đề, mỗi đề 60 câu trong 11 bài, 75 phút, 3 kĩ năng (Kiến thức ngôn ngữ, Đọc, Viết), có đáp án, giải thích, bản dịch và câu đọc mẫu. Đề gốc không có phần Nghe.

## Học liệu Bộ đề 40 Ôn thi vào 10 THPT – 31/12/2026 (không đổi mã ứng dụng)
- V10-BD40 → Bộ đề 40: 40 câu, 60 phút, 8 bài, theo cấu trúc đề tuyển sinh tỉnh Lạng Sơn năm học 2025–2026, có đáp án, giải thích, bản dịch và câu đọc mẫu.

## Học liệu Bộ đề 39 Ôn thi vào 10 THPT – 31/12/2026 (không đổi mã ứng dụng)
- V10-BD39 → Bộ đề 39: 40 câu, 60 phút, 7 bài, theo cấu trúc đề tuyển sinh tỉnh Lạng Sơn năm học 2024–2025, có đáp án, giải thích, bản dịch và câu đọc mẫu.

## Học liệu Bộ đề 38 Ôn thi vào 10 THPT – 31/12/2026 (không đổi mã ứng dụng)
- V10-BD38 → Bộ đề 38: 40 câu, 60 phút, theo cấu trúc đề tuyển sinh tỉnh Lạng Sơn năm học 2026–2027 (8 bài, thêm dạng tìm phần gạch chân sai và chọn câu viết đúng), có đáp án, giải thích, bản dịch và câu đọc mẫu.

## Học liệu Bộ đề 9–37 Ôn thi vào 10 THPT – 31/12/2026 (không đổi mã ứng dụng)
- V10-BD09 … V10-BD37 → Bộ đề 9 … 37: hai mươi chín đề, mỗi đề 40 câu, 60 phút, 3 kĩ năng, biên soạn lại theo cấu trúc đề ôn luyện năm học 2020–2021 và 2021–2022, có đáp án, giải thích, bản dịch và câu đọc mẫu.

## [0.14.0] – 31/12/2026 – Nhánh Ôn thi vào 10 THPT
- Thêm nhánh "Ôn thi vào 10 THPT" ngang hàng với Ôn HSG lớp 6, 7, 8, 9: mục riêng ở trang Luyện, nút lọc riêng ở ngân hàng đề, nhãn "Vào 10 THPT" ở trang đề, kho câu sai và báo cáo của giáo viên. Bộ đề của nhánh có `grade = 10`; tài khoản, lớp học và bài học vẫn là lớp 6–9. Không có migration.
- V10-BD01 … V10-BD08 → Bộ đề 1 … 8 của nhánh: mỗi đề 40 câu, 60 phút, 3 kĩ năng, biên soạn lại theo cấu trúc đề tuyển sinh năm học 2015–2016 đến 2020–2021, có đáp án, giải thích, bản dịch và câu đọc mẫu.
- Bài kiểm tra đầu vào không lấy câu của nhánh này.
- Bài ôn luyện được giáo viên giao mở thẳng bộ đề đó, thay vì mở ngân hàng đề.

## Học liệu Bộ đề 43–52 lớp 9 – 31/12/2026 (không đổi mã ứng dụng)
- HSG9-BD47 … HSG9-BD56 → Bộ đề 43 … 52: mười đề tổng hợp, mỗi đề 73 câu trong 11 bài, đủ 4 kĩ năng, 105 phút, có đáp án, giải thích, bản dịch và câu đọc mẫu. Lời bài nghe tự viết, giọng máy đọc sẵn thành 20 file MP3; không dùng bản thu của tài liệu gốc.

## Học liệu Bộ đề 33–42 lớp 9 – 31/12/2026 (không đổi mã ứng dụng)
- HSG9-BD37 … HSG9-BD46 → Bộ đề 33 … 42: mười đề tổng hợp, mỗi đề 73 câu trong 11 bài, đủ 4 kĩ năng, 105 phút, có đáp án, giải thích, bản dịch và câu đọc mẫu. Lời bài nghe tự viết, giọng máy đọc sẵn thành 20 file MP3; không dùng bản thu của tài liệu gốc.

## [0.13.10] – 31/12/2026 – Phát bài nghe khi trình chiếu
- Trang trình chiếu đề (giáo viên, quản trị): bài nghe có nút Phát/Tạm dừng, Lùi 10 giây, Nghe từ đầu, không giới hạn lượt. Chuyển câu trong cùng bài nghe thì vẫn phát tiếp. Bài chưa có file nghe thì báo rõ.
- Không có migration.

## Học liệu Bộ đề 23–32 lớp 9 – 31/12/2026 (không đổi mã ứng dụng)
- HSG9-BD27 … HSG9-BD36 → Bộ đề 23 … 32: mười đề tổng hợp, mỗi đề 73 câu trong 11 bài, đủ 4 kĩ năng, 105 phút, có đáp án, giải thích, bản dịch và câu đọc mẫu. Lời bài nghe tự viết, giọng máy đọc sẵn thành 20 file MP3; không dùng bản thu của tài liệu gốc.

## Học liệu phần Nghe cho Bộ đề 1–12 lớp 9 – 31/12/2026 (không đổi mã ứng dụng)
- HSG9-BD05 … HSG9-BD16 có thêm 2 bài nghe (5 câu trắc nghiệm, 6 câu điền từ): Bộ đề 1, 2 có 80 câu, Bộ đề 3–12 có 73 câu, đủ 4 kĩ năng, 105 phút. Lời bài nghe tự viết, giọng máy đọc sẵn thành 24 file MP3. Câu hỏi cũ giữ nguyên. Cả 22 Bộ đề lớp 9 đều đã có phần Nghe.

## [0.13.9] – 31/12/2026 – Phần Nghe cho Bộ đề 13–22 lớp 9
- Mười đề HSG9-BD17 … HSG9-BD26 có thêm 2 bài nghe (5 câu trắc nghiệm, 6 câu điền từ): 73 câu, đủ 4 kĩ năng, 105 phút. Lời bài nghe tự viết, giọng máy đọc sẵn thành file MP3 (`public/audio/hsg9`); không dùng bản thu của tài liệu gốc.
- Quản trị › Đề HSG: chọn file có phần Nghe để thêm vào bộ đề đã phát hành. Điểm, bài làm cũ và Kho câu sai giữ nguyên; bài cũ xem lại vẫn đúng số câu lúc làm. Đang có học sinh làm dở thì báo và chưa thêm.
- Đề có phần Nghe vẫn mở "Luyện từng câu" và "Luyện theo kĩ năng" cho các bài khác; bài nghe làm trong bài thi.
- Điểm cao nhất ở danh sách đề và báo cáo lớp tính theo điểm tối đa của chính lượt đó.
- File nghe tải lỗi hoặc máy tự dừng (có cuộc gọi): cho nghe tiếp, không mất thêm lượt. Chuyển sang bài khác rồi quay lại, số lượt nghe hiện đúng.
- Đường dẫn file nghe chỉ gửi khi bấm nghe; hai lần bấm cùng lúc không vượt số lượt.
- Không có migration.

## Học liệu Bộ đề 13–22 lớp 9 – 31/12/2026 (không đổi mã ứng dụng)
- HSG9-BD17 … HSG9-BD26 → Bộ đề 13 … 22: mười đề tổng hợp, mỗi đề 62 câu trong 9 bài, đủ 3 kĩ năng (Kiến thức ngôn ngữ, Đọc, Viết), có đáp án, giải thích, bản dịch và câu đọc mẫu; rà soát độc lập cả 620 câu. Phần Nghe bổ sung sau.

## Học liệu Bộ đề 3–12 lớp 9 – 30/12/2026 (không đổi mã ứng dụng)
- HSG9-BD07 … HSG9-BD16 → Bộ đề 3 … 12: mười đề tổng hợp, mỗi đề 62 câu trong 9 bài, đủ 3 kĩ năng (Kiến thức ngôn ngữ, Đọc, Viết), có đáp án, giải thích, bản dịch và câu đọc mẫu; rà soát độc lập cả 620 câu.

## [0.13.8] – 30/12/2026 – Bộ đề phải có từ 3 kĩ năng trở lên
- Mục Bộ đề chỉ còn đề có từ 3 kĩ năng. Bộ đề 1–4 lớp 9 (1–2 kĩ năng) đổi thành chuyên đề và chuyển sang mục kĩ năng: Đọc hiểu; Ngữ pháp, từ vựng (bài viết lại câu nằm ở Kĩ năng viết); Phát âm, trọng âm; Viết.
- Đánh số lại Bộ đề lớp 9 từ 1: HSG9-BD05 là Bộ đề 1, HSG9-BD06 là Bộ đề 2 (mã đề giữ nguyên). Danh sách xếp theo số; giao diện gọi đề bằng tên thay cho mã.
- Vẫn làm được cả chuyên đề có tính giờ, chấm điểm ở cuối mục kĩ năng tương ứng; kết quả cũ giữ nguyên.
- Không có migration.

## [0.13.7] – 30/12/2026 – Bảng 44 âm IPA (phát hành 30/12/2026)
- Mục Luyện có thêm **Phát âm: bảng âm IPA**: 44 âm tiếng Anh, mỗi âm có mẹo khẩu hình, 3 từ mẫu (nghe thường, nghe chậm, Chạm để Nói).
- **Nghe phân biệt 12 cặp âm dễ nhầm** (/l/ – /n/, /θ/ – /s/, /iː/ – /ɪ/…): nghe từ rồi chọn; không tính điểm, không lưu kết quả. Máy không có giọng tiếng Anh thì báo rõ, không chấm.
- Trang Từ điển: các nhóm âm dễ nhầm bấm vào được, mở đúng phần luyện.
- Nút "Chạm để Nói" đổi sang màu cam đậm để chữ dễ đọc hơn.
- Không có migration.

## Học liệu Bộ đề 5, 6 lớp 9 – phát hành 30/12/2026 (không đổi mã ứng dụng)
- HSG9-BD05 → Bộ đề 5, HSG9-BD06 → Bộ đề 6: hai đề tổng hợp, mỗi đề 69 câu trong 10 bài (Phát âm, Trọng âm, Chọn đáp án đúng, Cấu tạo từ, Tìm và sửa lỗi sai, Giới từ, Điền từ vào đoạn văn, Đọc hiểu, Viết lại câu, Viết lại câu với từ cho sẵn); rà soát độc lập 3 lượt.

## [0.13.6] – 30/12/2026 – Bộ đề 3, 4 lớp 9 (phát hành 30/12/2026); chấm câu viết thiếu dấu cách sau dấu phẩy
- HSG9-PA01 → Bộ đề 3 – Phát âm, trọng âm (30 câu); HSG9-VT01 → Bộ đề 4 – Kĩ năng viết (18 câu, có 1 bài viết đoạn văn do giáo viên chấm): thêm bản dịch, phiên âm, câu đọc mẫu, giải thích toàn bài, bổ sung cách trả lời đúng; rà soát độc lập 3 lượt.
- Chấm tự động: "2015,we have" được coi như "2015, we have".
- Không có migration.

## [0.13.5] – 30/12/2026 – Cập nhật lời giải tại chỗ; bộ đề lớp 9 chia theo kĩ năng
- Trang Quản trị › Đề HSG: chọn lại file của bộ đề đã có để **cập nhật lời giải** (giải thích, bản dịch, câu đọc mẫu, tên bài, thêm cách trả lời đúng), kể cả bộ đã phát hành và đã có học sinh làm. Câu hỏi, phương án, đáp án, điểm, bài đọc không đổi được; kết quả, Kho câu sai, lịch sử ôn tập giữ nguyên. Điểm các lượt đã nộp không tính lại.
- Bộ đề tên "Bộ đề N" luôn nằm ở mục Bộ đề, các bài bên trong tự hiện ở mục kĩ năng. Hai bộ lớp 9 đổi tên thành Bộ đề 1 (Đọc hiểu), Bộ đề 2 (Ngữ pháp, từ vựng), chia thành 8 bài: Kiến thức ngôn ngữ 4, Đọc 3, Viết 1.
- HSG9-NP01 câu 32 giữ nguyên câu hỏi như bản đang phát hành để không làm sai kết quả đã có.
- Không có migration.

## Học liệu lớp 9: bản dịch và câu đọc mẫu – chủ dự án duyệt 30/12/2026 (không đổi mã ứng dụng)
- HSG9-NP01 (40 câu), HSG9-DH01 (24 câu): thêm bản dịch từng câu, câu đọc mẫu, bản dịch 3 bài đọc và giải thích toàn bài cho 8 phần, đủ điều kiện mở "Luyện từng câu".

## [0.13.4] – 30/12/2026 – Bỏ dòng "Bộ đề thử nghiệm" ở bộ đề đã phát hành
- Trang vào đề, phòng thi, báo cáo lớp của giáo viên và file Excel trước đây luôn ghi "đang chờ giáo viên rà soát", kể cả khi bộ đề đã phát hành. Nay chỉ hiện với bộ đề ở trạng thái "Thử nghiệm".
- Ghi chú nguồn của bộ đề đã phát hành không còn cụm "chờ giáo viên duyệt".
- Trang Quản trị › Đề HSG: nhập lại file cùng mã để **thay một bản nháp chưa có dữ liệu của học sinh** (có hỏi xác nhận, ghi nhật ký). Bộ đã phát hành hoặc đã có lượt làm bài vẫn không ghi đè được.
- HSG9-NP01, HSG9-DH01: bổ sung cách trả lời đúng còn thiếu, xếp lại vị trí đáp án của 5 câu trắc nghiệm, sửa lời giải.
- Không có migration.

## Học liệu Bộ đề 30–31 – phát hành 30/12/2026 (không đổi mã ứng dụng)
- Thêm Bộ đề 30 (97 câu), Bộ đề 31 (99 câu) lớp 6; rà soát độc lập toàn bộ 196 câu. Đủ 31 Bộ đề từ tài liệu nguồn.

## Học liệu Bộ đề 27–29 – phát hành 30/12/2026 (không đổi mã ứng dụng)
- Thêm Bộ đề 27 (102 câu), Bộ đề 28 (71 câu), Bộ đề 29 (82 câu) lớp 6; rà soát độc lập toàn bộ 255 câu.

## Học liệu Bộ đề 24–26 – phát hành 30/12/2026 (không đổi mã ứng dụng)
- Thêm Bộ đề 24 (74 câu), Bộ đề 25 (117 câu), Bộ đề 26 (93 câu) lớp 6; rà soát độc lập toàn bộ 284 câu.

## Học liệu Bộ đề 21–23 – phát hành 30/12/2026 (không đổi mã ứng dụng)
- Thêm Bộ đề 21 (66 câu), Bộ đề 22 (84 câu), Bộ đề 23 (70 câu) lớp 6; rà soát độc lập toàn bộ 220 câu.

## Học liệu Bộ đề 18–20 – phát hành 29/12/2026 (không đổi mã ứng dụng)
- Thêm Bộ đề 18 (63 câu), Bộ đề 19 (96 câu), Bộ đề 20 (78 câu) lớp 6; rà soát độc lập toàn bộ 237 câu.

## Học liệu Bộ đề 15–17 – phát hành 29/12/2026 (không đổi mã ứng dụng)
- Thêm Bộ đề 15 (94 câu), Bộ đề 16 (77 câu), Bộ đề 17 (93 câu) lớp 6; rà soát độc lập toàn bộ 264 câu.

## Học liệu Bộ đề 12–14 – phát hành 29/12/2026 (không đổi mã ứng dụng)
- Thêm Bộ đề 12 (86 câu), Bộ đề 13 (48 câu), Bộ đề 14 (60 câu) lớp 6; rà soát độc lập toàn bộ 194 câu.

## Học liệu Bộ đề 9–11 – phát hành 29/12/2026 (không đổi mã ứng dụng)
- Thêm Bộ đề 9 (100 câu), Bộ đề 10 (69 câu), Bộ đề 11 (52 câu) lớp 6; rà soát độc lập toàn bộ 221 câu.

## [0.13.3] – 29/12/2026 – Luyện theo kĩ năng
- Mục Phát âm – trọng âm, Kiến thức ngôn ngữ, Kĩ năng đọc, Kĩ năng viết tự lấy các bài từ những Bộ đề đang mở, gom theo dạng bài, ghi rõ nguồn (Bộ đề, Bài). Bộ đề giữ nguyên, không sao chép câu hỏi; Bộ đề phát hành sau tự có bài ở các mục này.
- Mỗi bài mở chế độ "Luyện từng câu" của riêng bài đó, có nút sang bài tiếp theo cùng kĩ năng. Đang thi dở Bộ đề nào thì bài của bộ đó tạm khóa.
- Không có migration.

## [0.13.2] – 29/12/2026
- Trang Ôn luyện HSG: bỏ mục "Mọi dạng bài". Vào trang mở sẵn "Bộ đề" (đủ các dạng bài); 4 mục theo dạng bài giữ nguyên. Em đang làm dở đề dạng khác thì mở đúng dạng đó; khối chưa có Bộ đề làm được thì mở dạng bài đang có đề. Không có migration.

## Học liệu – 29/12/2026 (không đổi mã ứng dụng)
- Thêm Bộ đề 6 (110 câu), Bộ đề 7 (75 câu), Bộ đề 8 (82 câu) lớp 6; rà soát độc lập 2 lượt toàn bộ 267 câu.
- Thêm Bộ đề 3 (101 câu), Bộ đề 4 (74 câu), Bộ đề 5 (100 câu) lớp 6 ở `content/hsg6/`. Đã rà soát độc lập theo nguyên tắc: trắc nghiệm một đáp án đúng nhất, tự luận nhận đủ cách trả lời đúng tương đương.

## [0.13.1] – 29/12/2026 – Bộ đề HSG lớp 6 và "Luyện từng câu"
**Học sinh**
- Bộ đề mới có nút "Luyện từng câu": kiểm tra đáp án từng câu, xem giải thích chi tiết, bản dịch tiếng Việt, nghe phát âm (giọng máy, tốc độ 1.0x và 0.7x), phiên âm từ vựng. Kiểm tra hết các câu của một bài thì xem được giải thích chi tiết toàn bài (kèm bản dịch bài đọc).
- Đang thi dở bộ đề nào thì chế độ luyện của bộ đề đó tạm khóa. Luyện không tính điểm, không thêm câu vào Kho câu sai; câu đang có trong Kho câu sai được tính là lượt có hỗ trợ.
- Trang kết quả cũng có bản dịch, phát âm và giải thích toàn bài.
- Smart Review trên màn hình rất hẹp (320px): phương án dài không còn bị xuống dòng.
- Bài sửa lỗi chấp nhận cách viết "từ sai → từ đúng".

**Học liệu** (`content/hsg6/`, Bộ đề 1–2 được duyệt phát hành 29/12/2026)
- HSG6-BD01 (Bộ đề 1, 115 câu), HSG6-BD02 (Bộ đề 2, 86 câu): biên soạn lại theo dạng bài của 31 đề do giáo viên cung cấp.
- Bộ đề 1–2: sửa 11 điểm theo góp ý ngày 29/12 (câu nhiều đáp án, quy tắc -es và -ves, thống nhất cách chấm).
- Rà lại 201 câu theo nguyên tắc: trắc nghiệm một đáp án đúng nhất; tự luận nhận đủ các cách trả lời đúng và tương đương (khuôn nhập đề cho tối đa 200 cách trả lời mỗi câu, trước là 10).

**Kỹ thuật**
- Khuôn nhập đề có thêm `translationVi`, `speakEn`, `summaryVi`, `passageVi` (không bắt buộc). Không có migration.
- API `POST /api/v1/exams/{code}/practice`, `GET …/practice/summary`. Đề không có đủ bản dịch (kể cả HSG6-01 dùng cho kiểm tra đầu vào) không mở chế độ luyện.

## Chuẩn bị migration production v0.13 – 28/12/2026 (không đổi mã ứng dụng)
- File nâng cấp `docs/sql/nang-cap-0016-0017.sql` sinh lại với `SET LOCAL lock_timeout = '5s'` (bảng bận → dừng sạch, không treo website). SHA-256 `49123c60d32453ed2c8f407aad66aa093548310ce3a32f3e3020fbcf132297ca`.
- Thêm `docs/sql/kiem-tra-du-lieu-0016-0017.sql` (trước/sau) và `kiem-tra-sau-0016-0017.sql` (chỉ đọc).
- Công cụ sao lưu v1.3: `-Mode RehearseMigration` – diễn tập file nâng cấp trên CSDL sao từ bản khôi phục, mô phỏng quyền production, thử lock_timeout, kiểm tra dữ liệu/quyền trước–sau, chạy lặp, rollback ứng dụng. CI chạy trên Windows PowerShell 5.1, PowerShell 7 và PostgreSQL 19.
- Unit test: file nâng cấp trùng công cụ sinh, có lock_timeout, mã băm migration; công cụ dùng đúng SHA-256 và câu kiểm tra.
- Công cụ v1.3: `-Mode CheckRecordingKey` (thử giải mã bản ghi đã sao lưu bằng khóa đã cất – không hiển thị khóa, không ghi bản giải mã; .NET AesGcm hoặc Windows CNG cho PowerShell 5.1, có mẫu chuẩn do Node.js tạo); `StorageList`/`StorageVerify` đối chiếu kích thước + MD5 với Supabase Storage.
- `.gitattributes`: giữ nguyên byte các file `docs/sql/*.sql` khi checkout trên Windows.

## Công cụ sao lưu Windows v1.2 – 28/12/2026 (không đổi mã ứng dụng)
- Sửa: mã kiểm tra bảng tính từ cách in bản ghi (`x::text`) phụ thuộc locale máy chủ → báo KHÁC giả khi khôi phục từ Supabase (Linux) vào PostgreSQL trên Windows (bảng có ô một từ như “nhà”). Nay dùng `row_to_json` từng dòng (json-v2); file số liệu cũ vẫn so bằng cách cũ, không tự coi là đạt.
- Sao lưu đếm lại sau `pg_dump`; bảng thay đổi trong lúc sao lưu → bản sao lưu không đạt.
- Thêm `-Mode Compare` (chỉ đọc): đối chiếu từng dòng theo khóa chính, mã từng cột, tách “khác thật” với “chỉ khác cách in”.
- Thêm `-RestoreLocale C` để so đúng mã kiểu cũ của bản sao lưu tạo bằng công cụ 1.0–1.1.
- SelfTest: nguồn locale C + dữ liệu một từ tiếng Việt/IPA; trên Windows tái hiện lỗi cũ và xác nhận bản sửa; CI thêm job tương thích PostgreSQL 17 → 19.

## Công cụ sao lưu Windows v1.1 – 28/12/2026 (không đổi mã ứng dụng)
- `scripts/windows/edulingua-backup.ps1` v1.1: thêm `-Mode SelfTest` (tự kiểm tra toàn bộ quy trình trên PostgreSQL của máy, dữ liệu mẫu, tự dọn); kiểm tra SHA-256 **bắt buộc** trước khôi phục và khi kiểm tra file; **dừng sao lưu** nếu không đặt/kiểm tra được quyền riêng tư của thư mục.
- CI: job `windows-backup-tool` chạy SelfTest trên Windows bằng Windows PowerShell 5.1 và PowerShell 7.
- `docs/BACKUP-RESTORE.md`: thêm bước SelfTest (A4.5), quy tắc SHA-256 và quyền thư mục.

## [0.13.0] – 27/12/2026 – Smart Review: ôn tập thông minh, khắc phục lỗi sai cá nhân hóa
Xem `docs/V0.13-SMART-REVIEW.md`, `docs/V0.13-ALGORITHM.md`, `docs/V0.13-DATABASE-MIGRATION.md`, `docs/V0.13-TEST-REPORT.md`.

**Học sinh**
- Câu làm sai (bài thi, kiểm tra đầu vào, Kho câu sai cũ) được ôn lại theo lịch: ngay → 1 → 3 → 7 → 14 → 30 ngày. Đúng lần thứ 6 khi đến hạn thì "đã ghi nhớ". Sai thì ôn lại từ đầu, lịch sử vẫn giữ. Ôn sớm hay làm lại trong cùng buổi không nhảy mốc.
- Hôm nay có thẻ "Ôn tập thông minh": Đến hạn, Quá hạn, Mới làm sai, Đã ghi nhớ, thời gian dự kiến, nút "Bắt đầu ôn tập".
- Trang Smart Review: phiên 5/10/20/tất cả; tab và bộ lọc; bảng "Kiến thức em cần củng cố" có ngưỡng tính rõ ràng.
- Phiên ôn mỗi màn hình một câu. Đáp án, giải thích chỉ hiện sau khi nộp. Có lần ôn tiếp theo theo giờ Việt Nam. Luyện thêm câu tương tự lấy từ bộ đề đã xuất bản, không tạo câu mới, không dùng AI.
- Mất mạng khi nộp: câu trả lời không bị ghi, bấm lại chỉ tính một lần.

**Giáo viên**
- Gắn nhãn kiến thức (nhóm, chủ điểm) cho câu hỏi. Chỉ đổi nhãn, không sửa đề. Có nhật ký.
- Trang "Phân tích lỗi sai" của lớp mình: nhóm hay sai, câu sai nhiều, tiến độ ôn từng học sinh (theo tên, không xếp hạng), gợi ý ôn cho cả lớp.

**Đợt hoàn thiện cuối (PR #23)**
- Mốc 1 ngày: sớm nhất là thời điểm muộn hơn giữa 00:00 hôm sau và 20 giờ sau lần đúng (đúng 23:59 → 19:59 hôm sau mới lên mốc). Các mốc 3, 7, 14, 30 ngày giữ ngày lịch.
- Kho câu sai giữ nguyên URL. Câu đang cần ôn thu gọn đáp án, có hai nút "Tự làm lại" và "Xem đáp án và lời giải". Xem lời giải (hoặc trả lời sai) thì các lượt trong 12 giờ là lượt có hỗ trợ: ghi nhận, không tăng mốc. Trạng thái này ghi ở máy chủ.
- Câu sai cũ đã khắc phục trước Smart Review không tự vào lịch ôn. Chúng nằm trong lịch sử, có nút "Đưa vào lịch ôn"; làm sai lại thì tự kích hoạt. Câu đang có lịch ôn mà làm đúng lại trong bài thi vẫn giữ lịch.
- Một quy tắc "câu đủ điều kiện ôn" dùng chung cho mọi màn hình. Bộ đề về bản nháp hoặc lưu trữ thì câu tạm rời Smart Review; nộp câu đó giữa phiên được trả 409, lịch không đổi.
- Sau rollback về v0.12.1 rồi bật lại v0.13: câu bản cũ ghi sai được tự đưa về mốc 0.
- Giao diện:
  - thẻ Hôm nay: Cần ôn hôm nay, Mới làm sai, Đang củng cố, Đã ghi nhớ;
  - danh sách câu có mã đề, số câu, phương án;
  - bảng kiến thức tách số câu, lượt, lượt đúng, lượt sai (điện thoại: dạng thẻ);
  - tiến độ x/6, ngày giờ ôn tiếp;
  - tổng kết phiên có nút Ôn tiếp và Về Hôm nay;
  - câu nghe không có nút câu tương tự;
  - thanh điều hướng điện thoại không che nội dung (320–414px, phóng to 200%).
- Migration bổ sung 0017 (không sửa 0016). Diễn tập 9 nhóm dữ liệu và kiểm tra tương thích, rollback: `docs/rehearsal/`.

**CSDL** (migration 0016 + 0017, chỉ bổ sung): cột lịch ôn trên `mistake_entries`, cột nhãn trên `exam_questions`, bảng `review_events`; 0017: `review_enrolled_at`, `review_origin`, `synced_wrong_count`, `assisted_until`, `review_events.assisted`. Dữ liệu cũ giữ nguyên. **Phải chạy migration trước khi merge** (xem tài liệu migration).

**Kiểm thử:** thêm unit (thuật toán, phân loại, quyền), tích hợp (19 trường hợp), E2E (`smart-review`, `smart-review.mobile`).

## [0.12.1] – 27/12/2026 – Tối ưu tốc độ và trải nghiệm điện thoại
Xem `docs/V0.12.1-PERFORMANCE-REPORT.md` (đo trước/sau, nguyên nhân, mục chưa đạt).

**Tốc độ**
- Khu học sinh không còn khung chờ khi mở trang: nội dung chính (lời chào, việc hôm nay, nút "Tiếp tục học") hiện cùng lúc với trang. Khi chuyển trang trên mạng chậm có thanh tiến trình mảnh ở đầu trang.
- Phông chữ: chỉ bảng chữ Latin + tiếng Việt. Lần đầu mở, trang đang xem không đổi phông giữa chừng (hết vẽ lại cả trang); phông thiết kế D dùng từ trang kế tiếp và các lần sau.
- Từ điển: danh sách từ có sẵn khi mở trang (hết xê dịch bố cục), phần "Chạm để Nói" chỉ tải khi mở.
- Trình đọc truyện: ảnh bìa tải ngay cùng trang, ưu tiên thấp.
- Trang chủ, Kho truyện: bớt truy vấn trùng, truy vấn độc lập chạy song song, không tải nội dung truyện chỉ để đếm.
- Lighthouse điện thoại (trung vị 5 lần): trang chủ 82 → 98, Kho truyện 85 → 99, Ôn luyện HSG 85 → 98, Từ điển 87 → 96, Trình đọc 86 → 92; LCP trang chủ 3,89 → 0,90 giây.

**Khả năng tiếp cận**
- Trình đọc truyện, Từ điển đạt 100: nút nghe câu, luyện câu 24 px; độ tương phản số câu bài tập; tên đọc được của nút khớp chữ hiển thị; thứ tự tiêu đề.

**Kiểm thử:** thêm unit (phông), tích hợp (truy vấn), E2E (`perf-regressions`, `pwa-upgrade-0.12`: cập nhật service worker 0.12.0 → 0.12.1 giữ truyện đã tải).

## [0.12.0] – 26/12/2026 – Giao diện thiết kế D, bảo mật, ổn định
Gom toàn bộ thay đổi v0.12 (PR #9–#21). Các mục dưới đây theo thứ tự mới nhất trước.

### v0.12: hoàn thiện giao diện, củng cố bảo mật, ổn định hệ thống
Xem `docs/V0.12-AUDIT.md`, `docs/V0.12-TEST-REPORT.md`, `docs/V0.12-RELEASE-CHECKLIST.md`.

**Bảo mật**
- Cookie phiên tự có cờ `Secure` khi chạy HTTPS, kể cả khi quên đặt `COOKIE_SECURE`.
- Đăng xuất xóa thêm bộ nhớ đệm HTTP của trình duyệt (phù hợp máy dùng chung).
- Giới hạn tạo tài khoản: tối đa 300 tài khoản/giờ từ một IP.
- Đăng nhập sai nhiều từ một IP (≥ 100 lần/15 phút): mỗi lần thử bị làm chậm 2 giây. Không khóa cả IP, để trường học dùng chung mạng không bị khóa oan. Khóa 15 phút cho từng tài khoản sau 5 lần sai vẫn giữ.
- Trang lỗi tiếng Việt thân thiện (`error.tsx`, `global-error.tsx`): không hiện thông tin kỹ thuật; nút "Thử lại" tải lại dữ liệu.

**Giao diện theo thiết kế D**
- Đổi ở thành phần dùng chung để mọi trang đồng bộ:
  - màu nhấn và liên kết: xanh ngọc đậm;
  - nút chính: chàm;
  - nút hành động: cam quả hồi;
  - bỏ dải chuyển màu;
  - ô nhập chữ 16px, cao 44px (iPhone không tự phóng to);
  - nhãn 12px.
- Đầu trang chung `MountainHero` (nền chàm, dãy núi, linh vật Hồi, số liệu thật) cho Ôn luyện HSG, Luyện nói, Kho truyện, Từ điển. Nhãn phân hệ chuyển sang tiếng Việt.
- Đường quay lại trang mẹ trên các trang phân hệ.
- **Xác nhận tại chỗ** trước các thao tác quan trọng: khóa tài khoản; lưu trữ hoặc gỡ xuất bản truyện, đề, bài học; bỏ câu ngân hàng đề; xóa bản ghi âm, bài nói.

**Giáo viên, quản trị**
- Thanh điều hướng giáo viên hiện ở mọi độ rộng. Trước đây thanh này ẩn dưới 1024px và gãy chữ ở 1366px.
- Bảng dữ liệu cuộn ngang trên điện thoại thay vì bóp cột.
- Sửa thông báo lỗi thời trên trang tổng quan giáo viên.

**Điện thoại, khả năng tiếp cận**
- Không tràn ngang ở 9 độ rộng từ 320 đến 1920px.
- Đầu trang học sinh vừa ở 1024px.
- Vùng bấm ≥ 44px cho nút biểu tượng và liên kết quay lại.
- Viền tiêu điểm vàng trên nền chàm.
- Nút menu tài khoản có tên đọc được cho trình đọc màn hình ("Tài khoản: tên").
- Không tràn ngang khi phóng to 200%.

**Đợt hoàn thiện cuối**
- Nút xác nhận (ConfirmAction): khóa nút và hiện "Đang xử lý…" trong lúc chờ máy chủ, bấm lặp không gửi thêm yêu cầu; lỗi thì báo lỗi và cho bấm lại.
- Gợi ý cài ứng dụng chuyển xuống cuối trang chủ học sinh: trang không còn giật bố cục khi tải (CLS 0,091 → 0).
- Nhãn tiếng Việt: "Phòng thi • mã đề" (thay "OLYMPIAD EXAM"), "Không gian Quản trị".
- Đo Lighthouse 13.9.1 tại chỗ (xem `docs/V0.12-TEST-REPORT.md` §4): trang chủ, Kho truyện chưa đạt mục tiêu tham khảo ≥ 85 điểm trên điện thoại mô phỏng.

**Kiểm thử:**
- Thêm E2E: `confirm-action` (hủy, Esc, lỗi máy chủ, mạng chậm + bấm lặp), `account-switch` (hai học sinh dùng chung máy), `zoom-200` (phóng to 200%).
- Kết quả chạy đầy đủ: xem `docs/V0.12-TEST-REPORT.md` và GitHub Actions của PR #21.

### Mục "Xứ Lạng" mở ứng dụng riêng Discover Lang Son AI
- Theo quyết định của chủ dự án (25/12), Khám phá Xứ Lạng đã tách thành web riêng: https://discover-langson-ai.vercel.app
- **Học sinh bấm vào ứng dụng ở tab mới:**
  - mục "Xứ Lạng" trên thanh điều hướng (máy tính và điện thoại);
  - thẻ "Khám phá Xứ Lạng" ở trang chủ và Kho truyện.
- An toàn khi mở tab mới: có `rel="noopener noreferrer"`, không gửi thông tin học sinh trên địa chỉ, trình đọc màn hình đọc "(mở ứng dụng ở tab mới)".
- **Không xóa dữ liệu:**
  - các chặng Xứ Lạng cũ, bài nói đã nộp, hộ chiếu và trang giáo viên chấm vẫn giữ nguyên;
  - học sinh vào lại từ Thư viện, mục "Chặng Xứ Lạng trong EduLingua", có số chặng đã khám phá thật.
- **Kiểm thử:**
  - unit test điều hướng;
  - E2E kiểm tra liên kết ngoài (href, tab mới, rel) trên điện thoại, máy tính và thẻ trang chủ;
  - E2E vẫn kiểm tra đầy đủ các chặng cũ.
- **Rà soát độc lập** phát hiện 5 điểm cần sửa, đã sửa cả 5:
  - các chặng cũ không còn lối vào cho học sinh;
  - thiếu cập nhật tài liệu;
  - mã thừa;
  - trình đọc màn hình đọc "tab mới" hai lần;
  - thiếu kiểm thử rel và điều hướng máy tính.

### Đề HSG lớp 9: thêm bộ Phát âm & trọng âm và bộ Kĩ năng viết
- **HSG9-PA01 – Phát âm & trọng âm (30 câu):** biên soạn mới. Mỗi câu có phiên âm IPA của cả 4 từ, quy tắc cần nhớ và lý do từng phương án.
- **HSG9-VT01 – Kĩ năng viết (18 câu):** viết lại câu, viết lại với từ cho sẵn, sắp xếp câu, và 1 đoạn văn do giáo viên chấm (có hướng dẫn chấm).
- **Sửa chấm điểm:** khoảng trắng trước dấu câu ("… is ?", "you , I") không còn làm sai đáp án đúng. Có unit test.
- **Phân loại:** unit test kiểm tra 4 bộ đề lớp 9 được xếp đúng dạng bài:
  - PA01 → Phát âm, trọng âm;
  - NP01 → Kiến thức ngôn ngữ;
  - DH01 → Kĩ năng đọc;
  - VT01 → Kĩ năng viết.
- **Rà soát độc lập** (agent riêng) phát hiện 9 lỗi, đã sửa cả 9:
  - 1 câu trọng âm có hai đáp án;
  - 3 câu sắp xếp thiếu thứ tự đúng khác;
  - 4 câu thiếu cách viết đúng;
  - 2 lời giải thích chưa chính xác.
- Hai bộ chưa nhập vào dữ liệu thật; khi nhập sẽ ở trạng thái Bản nháp.

### Trang Ôn luyện HSG theo thiết kế D; thêm bước rà soát độc lập
- **Đầu trang mới:**
  - nền chàm có dãy núi;
  - lời giới thiệu ngắn về cách luyện;
  - 3 số liệu thật: bộ đề luyện được, câu cần ôn lại, bộ đề đang soạn;
  - linh vật Hồi.
- **3 lối tắt nổi lên đầu trang:**
  - Khung chương trình;
  - Kho câu làm sai, có huy hiệu đỏ báo số câu;
  - Lịch sử làm bài.
- **Bộ lọc** khối và dạng bài gom vào một khung trắng, có nhãn "Khối", "Dạng bài".
- **Thẻ bộ đề:**
  - tên to hơn, thông tin cỡ chữ thường;
  - nút cam "Vào phòng thi" / "Tiếp tục bài";
  - trong mỗi dạng bài, bộ đề luyện được xếp trước bộ đang soạn.
- **Sửa nội dung:** thông báo cuối trang tự tính số bộ đề đang mở và đang soạn, thay câu viết cứng "8 bộ đề còn lại" đã lỗi thời.
- **Quy trình (CLAUDE.md):** thêm bước "Rà soát độc lập trước khi mở PR". Một agent riêng đọc diff để tìm lỗi logic, bảo mật, nội dung và giao diện.

### v0.12 phần 3: Trang chủ "Hôm nay" theo thiết kế D
- **Đầu trang:**
  - nền chàm có dãy núi;
  - ngày, lớp, lời chào "Chào {tên}!";
  - chuỗi ngày học thật (khi chưa có: "Học hôm nay để bắt đầu chuỗi ngày");
  - trình độ;
  - linh vật Hồi (vui mừng khi xong hết việc hôm nay).
- **Thẻ "Việc tiếp theo":**
  - việc chưa làm đầu tiên của lộ trình, kèm lý do;
  - thanh tiến độ việc hôm nay;
  - nút cam lớn "Tiếp tục học".
- **Mục "Hôm nay":**
  - danh sách việc hôm nay có trạng thái ✓ Xong / Chưa làm;
  - ngay dưới là bài thầy cô giao (hạn nộp, lớp, nút Làm ngay) và ô tham gia lớp.
- **Kỹ năng và Dành cho em:**
  - không lặp lại việc đã có ở mục Hôm nay;
  - nếu lộ trình chỉ có các việc đó, ghi rõ và hiện lý do hệ thống chọn chúng;
  - chưa làm bài kiểm tra đầu vào thì hiện 6 kỹ năng sẽ được đánh giá, không vẽ số liệu giả.
- **Lối tắt:** 4 phân hệ dạng ô màu có biểu tượng, gọn hơn ảnh lớn (2 cột trên điện thoại).
- **Chữ to hơn** (tiêu đề mục 2xl, nội dung cỡ thường), nút cao ≥ 44px. Không tràn ngang ở 390px.
- **Giữ nguyên toàn bộ chức năng:**
  - nhiệm vụ, bài được giao, tham gia lớp;
  - kiểm tra đầu vào, tiến độ kỹ năng, đề xuất có lý do;
  - Khám phá Xứ Lạng, sổ từ.
- **Kiểm thử:** 117 E2E đạt (cập nhật tiêu đề trang chủ trong `public-auth.spec`).

### Ôn luyện HSG: màu riêng cho từng dạng bài
- Mỗi dạng bài có màu và biểu tượng riêng:
  - Phát âm, trọng âm: tím 🔊
  - Kiến thức ngôn ngữ: xanh dương 🧩
  - Kĩ năng đọc: xanh lá 📖
  - Kĩ năng viết: vàng cam ✍️
  - Bộ đề: đỏ hồng 🏆
- Màu được dùng ở nút lọc (tô đậm khi đang chọn), tiêu đề nhóm, viền trái và nhãn của từng thẻ bộ đề.
- Nút lọc khối và dạng bài to hơn.
- Chữ đậm trên nền nhạt, đủ tương phản. Biểu tượng không được đọc bằng trình đọc màn hình (`aria-hidden`).
- Không tràn ngang trên điện thoại 390px.

### Ôn luyện HSG: chia theo khối và dạng bài, bỏ chia theo mức độ
- Theo góp ý giáo viên (24/12): bỏ bộ lọc mức độ (Nhận biết… Vận dụng cao), thay bằng 5 dạng bài:
  - Phát âm, trọng âm;
  - Kiến thức ngôn ngữ;
  - Kĩ năng đọc;
  - Kĩ năng viết;
  - Bộ đề.
- Vẫn lọc theo khối (Lớp 6–9). Mỗi nút dạng bài có số bộ đề của khối đang chọn.
- Khi chọn "Mọi dạng bài", danh sách chia thành từng nhóm dạng bài có tiêu đề.
- Dạng bài **tự suy ra từ câu hỏi**, không thêm cột CSDL, không đổi dữ liệu production (`src/lib/exam-category.ts`):
  - đề có ít nhất 3 trong 4 phần (Nghe, Kiến thức ngôn ngữ, Đọc, Viết) là "Bộ đề";
  - còn lại theo phần có nhiều câu nhất; câu mục Ngữ âm, Trọng âm tính là "Phát âm, trọng âm";
  - đề đang soạn (chưa có câu) thì đoán theo tên.
- Thẻ bộ đề hiện dạng bài thay cho mức độ.
- Kiểm thử: 12 unit test phân loại, kiểm tra tích hợp với CSDL, E2E lọc theo dạng bài.

### Đề thi: phông Times New Roman, tô đỏ cấu trúc, chữ rõ hơn
- **Phông chữ:** nội dung đề (câu hỏi, phương án, bài đọc, lời giải) dùng Times New Roman.
  - Áp dụng ở các trang: làm bài, trình chiếu, kết quả, kho câu làm sai, bài làm của học sinh (giáo viên xem).
  - Máy không có Times New Roman (Android, Linux) dùng phông có chân tương đương.
  - Phông có sẵn trên máy nên không phải tải thêm.
  - Nút bấm, tiêu đề phần và phiên âm IPA giữ phông cũ.
- **Tô đỏ cấu trúc:** công thức dạng "No sooner + had + S + V3 + than…" trong lời giải, "Vì sao đúng/sai" và "Ngữ pháp cần nhớ" được tô đỏ đậm (#B00000, tương phản cao trên nền sáng).
  - Thuật toán nằm trong `src/lib/structure-highlight.ts`, có unit test.
  - Không phải sửa dữ liệu đề.
- **Chữ rõ hơn:** chữ trong vùng đề đậm màu hơn (#111827). Lời giải chi tiết tăng cỡ từ nhỏ lên cỡ thường.
- **Phương án sai:** khi hiện đáp án lúc trình chiếu, phương án đúng có viền xanh kèm ✓, các phương án sai có viền và chữ đỏ kèm ✗. Trang kết quả đánh dấu tương tự.
- **Dạng sửa lỗi (từ trong [ ]):**
  - khi chưa hiện đáp án, chỗ sai in đậm, gạch chân;
  - khi đã hiện đáp án, chỗ sai chuyển đỏ, gạch ngang, kèm từ sửa đúng màu xanh ngay trong câu.
- **Tô đỏ cả khung cấu trúc viết bằng dấu "…"**, ví dụ "Hardly had… when…", "neither… nor…" trong phần lý do sai.
- **Chữ to và thoáng hơn** (theo góp ý "chữ chi chít"):
  - Trang làm bài: câu hỏi cỡ 2xl, phương án cỡ xl, nút cao 64px; bài đọc cỡ xl, giãn dòng rộng.
  - Trình chiếu: câu hỏi 3xl (toàn màn hình 5xl), phương án 2xl (4xl), lời giải 2xl.
  - Lời giải chi tiết cỡ lg trở lên.
  - Khoảng cách giữa các khối rộng hơn.
  - Đã kiểm tra trên điện thoại 390px: không tràn ngang.
- **Kiểm thử:** E2E kiểm tra phông của trang làm bài và trang trình chiếu; unit test cho phần tô đỏ cấu trúc và dạng sửa lỗi.

### Sửa lỗi bảo mật: mật khẩu có thể hiện trên thanh địa chỉ khi đăng nhập trên máy chậm
- **Lỗi (P1):** form đăng nhập có các ô `name="identifier"` và `name="password"` nhưng không khai báo phương thức gửi. Nếu em bấm "Đăng nhập" trước khi trang tải xong JS (máy yếu, mạng 3G), trình duyệt tự gửi form theo cách mặc định là `GET /login?identifier=…&password=…`. Khi đó:
  - mật khẩu nằm trên thanh địa chỉ, lịch sử trình duyệt và nhật ký máy chủ;
  - em vẫn không đăng nhập được.

  Đã tái hiện trên code cũ. Đây cũng là nguyên nhân kiểm thử Safari iPhone thỉnh thoảng hỏng.
- **Sửa** (form đăng nhập và đăng ký):
  - nút gửi bị khóa cho đến khi JS sẵn sàng (`useHydrated`);
  - form đặt `method="post"` để phòng hờ;
  - chữ đã gõ trước khi JS tải xong được giữ lại, không bị xóa trắng.
- **Kiểm thử:** E2E `login-hydration` giữ JS lại, gõ và bấm sớm, rồi kiểm tra nút bị khóa, chữ được giữ, đăng nhập thành công và URL không bao giờ chứa `password=`. Kiểm thử này hỏng trên code cũ và đạt trên code đã sửa.
- **Việc nên làm thêm:** nếu đã có ai đăng nhập theo cách trên, mật khẩu có thể còn trong lịch sử trình duyệt hoặc nhật ký truy cập của Vercel. Nên nhắc học sinh dùng máy chung đổi mật khẩu.
### Đề HSG 9: 2 bộ thử biên soạn lại và công cụ tách đề từ HTML
- **`content/hsg9/`:** 2 bộ đề thử, biên soạn lại theo dạng đề tham khảo của nhà trường, không chứa văn bản gốc:
  - HSG9-NP01, ngữ pháp & từ vựng, 40 câu;
  - HSG9-DH01, đọc hiểu, 3 bài đọc viết mới, 24 câu.

  Mỗi câu có đáp án, giải thích, lý do đúng, lý do sai của từng phương án, ngữ pháp và từ vựng. Đã kiểm tra: đúng khuôn nhập, không trùng với đề đang có, không trùng nguyên văn với file gốc (độ giống cao nhất 0,69, chỉ do cùng điểm ngữ pháp).
- **`npm run exam:extract`:** tách ngân hàng câu hỏi từ file HTML gốc. Chỉ đọc JSON, không chạy mã trong file. Kết quả ghi vào `content/raw/` (gitignore) và có thống kê câu trùng. Công cụ tự đánh số lại các chỗ trống "(56)" bị lặp trong file gốc.
- **Kiểm thử:** 3 ca unit cho công cụ tách đề.
- **Chưa nhập vào CSDL production.** Chờ giáo viên duyệt nội dung và chủ dự án đồng ý.

### Sửa thông báo "Đã duyệt" ở trang Đề đầu vào
- Sau khi giáo viên bấm Duyệt, câu vừa duyệt rời khỏi danh sách "Chờ duyệt", kéo theo cả dòng thông báo trong thẻ câu hỏi. Lỗi này làm giáo viên không thấy xác nhận, và làm một kiểm thử E2E chập chờn (khoảng 1/4 lần chạy, lần đầu đỏ trên main sau PR #10).
- Thông báo giờ hiện ở đầu trang (`BankFlash`), nằm ngoài danh sách, nên giữ được sau khi trang làm mới. Kiểm thử đã chạy lặp 10 lần, đều đạt.

### Ôn luyện HSG: nhập đề, giải thích chi tiết, chế độ trình chiếu
**Cần nâng cấp CSDL** (`docs/sql/nang-cap-0015.sql`, migration `0015_hsg_explanation_detail`): thêm 3 cột và 1 chỉ mục, không xóa hay sửa dữ liệu cũ. Phải chạy **trước** khi gộp code.
- **Nhập đề từ JSON** (khuôn `docs/HSG-IMPORT-FORMAT.md`, file mẫu `docs/samples/hsg-import-sample.json`):
  - mỗi câu bắt buộc có đáp án, giải thích tiếng Việt, lý do đúng và lý do sai của **từng** phương án sai; có thể kèm ngữ pháp và từ vựng liên quan;
  - xem trước trước khi ghi;
  - không ghi đè mã đề đã có;
  - **bỏ câu trùng** trong file và với mọi đề đã có, so theo dấu vân tay nội dung đã chuẩn hóa;
  - nhập trên trang Quản trị › Đề HSG, hoặc bằng lệnh `npm run exam:import`.
- **Bản nháp ẩn với học sinh:** đề vừa nhập luôn ở trạng thái Bản nháp. Bản nháp đã có câu hỏi và đề đã lưu trữ không hiện ở Ngân hàng đề và không mở được. Quản trị phát hành, ngừng phát hành hoặc lưu trữ; mỗi thao tác ghi nhật ký.
- **Tự luyện:** màn kết quả và Kho câu sai hiện phần giải thích chi tiết. Đáp án và giải thích vẫn **chỉ gửi xuống sau khi nộp bài** (có kiểm thử).
- **Giáo viên trình chiếu** (`/teacher/hsg`, `/admin/hsg`; quyền mới `exam.present` cho giáo viên và quản trị):
  - hiện từng câu, nút Hiện/Ẩn đáp án và Hiện/Ẩn giải thích, toàn màn hình, phím ← →;
  - đáp án không có sẵn trong trang mà chỉ tải về từng câu khi bấm "Hiện"; học sinh gọi API này nhận lỗi 403.
- **Kiểm thử mới:**
  - unit: khuôn nhập và chống trùng (7 ca), RBAC (2 ca);
  - integration: 7 ca nhập, phát hành, ẩn đáp án, trình chiếu;
  - E2E: một luồng từ quản trị nhập đề, giáo viên trình chiếu, học sinh bị chặn, đến phát hành.
- **Sửa một kiểm thử chập chờn của v0.11.1:** ca dọn phần bài nói nộp dở trước đây đếm cả phần của các file kiểm thử khác chạy song song.

### v0.12.0 phần 1: nền tảng giao diện (thiết kế chốt D)
Thiết kế đã được duyệt ngày 22/12/2026: màu và linh vật của phương án C, nhịp điệu của A, bố cục gọn của B. Không thay đổi CSDL.
- **Màu và chữ:** chàm, ngọc núi, hoa hồi, vàng lúa, tím thổ cẩm (token mới `cham`, `ngoc`, `ngoc-dam`, `hoi`, `hoi-press`, `lua`, `thocam`, `nen`, `ke`). Nền, chữ chính, chữ phụ và thanh trên đổi sang tông chàm. Tiêu đề dùng Lexend thay Plus Jakarta Sans. Viền tiêu điểm đổi sang tím thổ cẩm.
- **Linh vật Hồi:** component `Hoi` vẽ bằng SVG, đủ 7 trạng thái. Mặc định là hình trang trí, không đọc ra cho trình đọc màn hình.
- **Điều hướng 5 mục:** Hôm nay · Hành trình · Luyện · Thư viện · Xứ Lạng. Các phân hệ cũ giữ nguyên địa chỉ; khi em ở trang con, mục cha vẫn được đánh dấu. Vùng bấm của thanh dưới ≥ 44 px.
- **Trang mới, số liệu lấy từ CSDL:**
  - `/student/journey`: lộ trình đề xuất và tiến độ kỹ năng;
  - `/student/practice`: bài của thầy cô, HSG, luyện nói, kiểm tra đầu vào;
  - `/student/library`: truyện, từ điển, sổ tay, học ngoại tuyến.
- **Kiểm thử:**
  - unit: điều hướng (16 ca) và linh vật (3 ca);
  - E2E: kiểm tra 5 mục ở các chiều rộng 320, 360, 375, 390, 412, 430 px (không tràn ngang, vùng bấm ≥ 44 px);
  - cập nhật E2E điều hướng cũ theo 5 mục mới.

## [0.11.1] – 21/12/2026 – Rà soát chất lượng, sửa lỗi ghi âm và cập nhật ngoại tuyến
Báo cáo đầy đủ: [docs/AUDIT-v0.11.1.md](docs/AUDIT-v0.11.1.md). Không thay đổi CSDL (không có migration).

### Sửa lỗi
- **P0 – Bài nói Xứ Lạng dài hơn khoảng 140 giây không nộp được** (WAV 180 giây = 5 760 044 byte, vượt giới hạn 4,5 MB của Vercel):
  - bản ghi được chia thành các phần ≤ 1 MB, mỗi phần mã hóa ngay khi tới máy chủ;
  - máy chủ ghép lại và kiểm tra SHA-256 cùng định dạng WAV;
  - chất lượng âm thanh giữ nguyên, không cần gói trả phí.
- **P1 – Mất mạng khi nộp bài nói không còn làm mất bản ghi:**
  - bản ghi lưu ngay trên máy (IndexedDB, gắn với tài khoản), tải lại trang vẫn khôi phục;
  - có nút "Nộp lại"; khi mạng chập chờn, từng phần tự thử lại.
- **P1 – Nộp trùng:** bấm nhiều lần hoặc hai thiết bị cùng nộp chỉ tạo **một** bài nói.
- **P1 – Service worker:** bản mới chỉ kích hoạt khi đã tải đủ trang ngoại tuyến và tệp của nó. Tải dở thì trình duyệt giữ nguyên bản đang chạy.
- P2 – Trình duyệt cũ không có `crypto.randomUUID` (Safari < 15.4) vẫn ghi âm và nộp được.
- P2 – Bản ghi chưa nộp tự xóa khi đăng xuất, tránh để lại trên máy dùng chung.

### Bảo vệ dữ liệu
- Thêm cơ chế lưu trữ bài nói, **mặc định tắt**, nhà trường bật bằng biến môi trường:
  - `TOUR_TALK_RETENTION_DAYS`: xóa bài chưa chấm sau N ngày;
  - `TOUR_TALK_REVIEWED_RETENTION_DAYS`: xóa tệp âm thanh của bài đã chấm sau N ngày, giữ điểm và nhận xét;
  - phần nộp dở quá 24 giờ được tự dọn.
- Giáo viên sửa điểm: nhật ký giữ điểm cũ để đối chiếu, không ghi nội dung nhận xét.

### Hiệu năng & chất lượng mã
- Thêm `scripts/load-test.ts` (chỉ chạy với localhost). Đã chạy 5 mức 30–320 người dùng mô phỏng, kết quả ở `docs/perf/load-test-2026-12-21.md`.
- Chuyển truy vấn của trang ngân hàng câu đầu vào vào service (trước đây trùng ở 2 trang).

### Kiểm thử
- Thêm:
  - kích thước bản ghi và cách chia phần ở 5, 30, 60, 120, 150, 180 giây;
  - nộp thật ở cả 6 mốc (integration);
  - thiếu phần, sai SHA-256, nộp đồng thời, dùng phần của người khác;
  - dọn phần nộp dở; chính sách lưu trữ; sửa điểm;
  - service worker trong môi trường giả lập (bản cũ thất bại 2 ca, bản sửa đạt);
  - E2E mất mạng khi nộp.
- Kế hoạch v0.12.0 (chưa triển khai, chờ duyệt): [docs/PLAN-v0.12.0.md](docs/PLAN-v0.12.0.md).

## [0.11.0] – 21/12/2026 – Discover Lang Son – Khám phá Xứ Lạng
Learn English through Local Culture. Phân hệ dự thi Ngày hội Tiếng Anh.

### Học sinh
- **Trang Khám phá Xứ Lạng** (`/student/discover-lang-son`):
  - ảnh bìa minh họa riêng với núi đá, ruộng lúa và dải hoa văn thổ cẩm;
  - **sơ đồ khám phá** có điểm bấm được (sơ đồ minh họa, không theo tỉ lệ);
  - **My Lang Son Passport**;
  - thẻ các chặng.
- **Lối vào** từ trang chủ học sinh và Kho truyện.
- **5 bài mẫu:** Welcome to Hung Son, A Bowl of Grass Jelly, A Postcard from Bac Son, Following the Festival, More Than a Song.
- Mỗi bài là một truyện của Kho truyện, nên **dùng lại** sẵn:
  - chữ chạy theo giọng đọc, nghe cả bài, từng câu, nghe lặp, chỉnh tốc độ;
  - dịch từng câu hoặc cả bài;
  - chạm từ để tra nghĩa, IPA và lưu sổ từ; flashcard;
  - câu hỏi đọc hiểu và từ vựng chấm tự động, giải thích có dẫn chứng;
  - lưu tiến độ, tải học ngoại tuyến, giao bài và báo cáo của giáo viên.
- **Trang chặng:**
  - học theo 4 bước, từ khóa của chặng;
  - nguồn tham khảo và ghi chú đối chiếu, trạng thái giáo viên đã duyệt nguồn.
- **Be a Local Tour Guide – Em là hướng dẫn viên:**
  - tình huống, câu hỏi gợi ý, từ khóa, mẫu câu;
  - bài nói mẫu theo trình độ A1–B1, nghe bằng giọng máy;
  - ghi âm tối đa 3 phút, nghe lại, thu lại, nộp cho giáo viên;
  - lịch sử luyện tập, kèm điểm rubric và nhận xét.
- **Hộ chiếu:** dấu "Khám phá" khi hoàn thành bài theo tiêu chí chung; dấu "Hướng dẫn viên" khi bài nói được chấm từ 15/25 trở lên. Mở trang không được dấu. Có thống kê số từ của bài đã lưu.

### Giáo viên / Quản trị
- Trang **Xứ Lạng** (`/teacher/discover-lang-son`, `/admin/discover-lang-son`):
  - nghe và chấm bài nói theo rubric Nội dung – Từ vựng – Ngữ pháp – Phát âm – Độ trôi chảy (1–5), viết nhận xét, xuất Excel;
  - xác nhận đã đối chiếu nguồn (sửa thông tin thì phải xác nhận lại);
  - sửa thông tin địa phương và hoạt động hướng dẫn viên;
  - tải ảnh thật của địa danh, bắt buộc ghi nguồn và quyền dùng;
  - gắn truyện mới thành bài địa phương.
- Giáo viên chỉ thấy, nghe và chấm bài của học sinh lớp mình. Mỗi lần nghe hoặc chấm đều ghi nhật ký.

### Bảo mật & dữ liệu
- Quyền mới: `discover.talk` (học sinh), `discover.author` và `discover.review` (giáo viên, quản trị viên).
- Bài nói mã hóa AES-256-GCM, không công khai, không có điểm phát âm tự động. Bản sao lưu file có thêm bài nói và ảnh bìa.
- Nội dung AI soạn được nạp ở trạng thái **Chờ duyệt**. Bài lễ hội chỉ khẳng định điều nguồn ghi: nguồn không ghi ngày rước về riêng nên bài không ghi ngày này.

### Kiểm thử & triển khai
- Unit, integration và E2E mới: nội dung 5 bài (dẫn chứng có thật trong bài, số câu dịch khớp), quy tắc hộ chiếu, rubric, phân quyền, luồng nộp và chấm bài nói đầy đủ, không tràn chữ ở 360px, đa trình duyệt.
- Migration `0014_discover_lang_son` (chỉ thêm). `scripts/migration-sql.ts --discover`. Hướng dẫn: [docs/RELEASE-v0.11.0.md](docs/RELEASE-v0.11.0.md).

## [0.10.1] – 20/12/2026 – Lộ trình cá nhân hóa & trang chủ học sinh mới
Phục vụ dự thi Ngày hội Tiếng Anh. Azure Speech vẫn tạm hoãn.

### Học sinh
- **Lộ trình cá nhân hóa** nối kết quả kiểm tra đầu vào với bài học, truyện, từ vựng, bài tập:
  - kỹ năng yếu được ưu tiên trước; mỗi kỹ năng có bài học, truyện hợp trình độ, luyện phát âm hoặc ôn câu sai tương ứng;
  - bài thầy cô giao luôn đứng đầu (càng gần hạn càng trước);
  - chưa làm kiểm tra đầu vào → việc đầu tiên là làm bài kiểm tra, không có thanh tiến độ giả.
- **Giải thích vì sao đề xuất:** mỗi đề xuất có mục "Vì sao em nên làm bài này?" với số liệu thật (điểm kỹ năng, số câu đã làm, số từ đến hạn…).
- **Trang chủ mới:** Nhiệm vụ hôm nay (3 việc, đánh dấu khi làm xong), Tiến độ từng kỹ năng (điểm đầu vào cộng bài học, bài tập truyện 30 ngày gần đây; vạch đen là mốc đầu vào), Lộ trình của em. Bỏ các nhiệm vụ cố định cũ.
- **Từ sai ở bài kiểm tra đầu vào** tự vào sổ từ để ôn. Câu đề HSG làm sai tự vào kho câu sai.

### Giáo viên / Quản trị
- **Ngân hàng câu đầu vào theo khối 6–9 và 3 mức độ khó** (menu "Đề đầu vào"): 72 câu + 8 bài đọc/nghe do AI soạn nháp, **chờ duyệt**. Thầy cô xem, sửa, duyệt, bỏ câu. Câu đã duyệt thay đề HSG ở kỹ năng tương ứng của khối đó. Mọi thao tác ghi nhật ký.
- Quyền mới `placement.review` (giáo viên, quản trị viên).

### An toàn dữ liệu & PWA
- **Chỉ số câu theo cách chia câu cũ không còn ghi nhầm câu:** trình duyệt gửi kèm phiên bản cách chia câu khi ghi tiến độ và gửi bản ghi âm. Máy chủ từ chối (422, báo rõ "tải lại trang") nếu phiên bản khác. Dữ liệu cũ thiếu phiên bản chỉ bị từ chối ở 2 truyện đã đổi cách chia câu ngày 18/12; truyện khác vẫn nhận.
- **Máy dùng chung:** bài làm dở (bài học, kiểm tra đầu vào) lưu theo từng tài khoản và tự xóa khi đăng xuất.
- **Bộ nhớ đệm ứng dụng** đổi tên theo số phiên bản → bản cũ tự xóa khi cập nhật (trước đây giữ mãi tên 17/12). Có kiểm thử bắt buộc hai số khớp nhau.
- Mất mạng khi nộp bài học: thông báo rõ bài làm vẫn giữ trên máy.

### Kiểm thử
- Kiểm thử đa trình duyệt: Firefox, WebKit (Safari máy tính) và Safari iPhone chạy trên CI (`PW_CROSS_BROWSER=1`).
- E2E mới: duyệt ngân hàng câu, trang chủ lộ trình, không tràn chữ ở trang mới (360px).

### Triển khai
- Migration `0013_placement_bank` (chỉ thêm). `scripts/migration-sql.ts` có thêm tùy chọn `--placement-bank` để nạp câu hỏi trong cùng giao dịch. Hướng dẫn: [docs/RELEASE-v0.10.1.md](docs/RELEASE-v0.10.1.md).

## [0.10.0] – 20/12/2026 – GĐ1 dự thi: Kiểm tra đầu vào & hồ sơ năng lực
Kế hoạch: tài liệu "EduLingua – Kế hoạch dự thi Ngày hội Tiếng Anh" (7 giai đoạn, mốc tháng 3/2027).

### Học sinh
- **Bài kiểm tra đầu vào** (`/student/placement`), khoảng 20–25 phút, 6 kỹ năng: Từ vựng, Ngữ pháp, Đọc hiểu, Nghe, Phát âm – trọng âm, Viết câu.
- **Câu từ vựng sinh tự động từ từ điển** theo CEFR A1–B2: 3 câu mỗi bậc, phương án nhiễu cùng bậc. Không đủ phương án nhiễu thì bỏ câu, không bịa. Các kỹ năng còn lại lấy từ ngân hàng đề HSG tự biên soạn, bỏ câu tự luận.
- **Hồ sơ năng lực:**
  - điểm từng kỹ năng tính từ câu trả lời thật;
  - 3 mức: Cần củng cố (dưới 50%), Đạt, Tốt (từ 80%);
  - nhãn "sơ bộ" khi kỹ năng có dưới 4 câu;
  - vốn từ ước lượng (bậc cao nhất mà mọi bậc từ A1 đều đúng ít nhất 2/3);
  - danh sách kỹ năng cần ưu tiên.
- **Máy không phát được bài nghe:** học sinh đánh dấu bỏ qua, phần Nghe **không tính điểm** và được ghi rõ trên kết quả. Chỉ được bỏ qua phần Nghe.
- Bài làm dở lưu tạm trên máy; số lượt nghe do máy chủ đếm.
- Trang Hành trình có ô tóm tắt năng lực.

### Giáo viên
- Trang **Hồ sơ năng lực lớp** (`/teacher/classes/[id]/skills`): bảng từng học sinh × kỹ năng, trung bình lớp, số học sinh cần củng cố mỗi kỹ năng.

### Bảo mật
- Quyền mới `placement.take` (chỉ học sinh).
- Đề gửi xuống không có đáp án, lời giải, lời thoại bài nghe.
- Học sinh khác → 404; giáo viên chỉ xem lớp mình.

### Triển khai
- Migration `0012_placement` (chỉ thêm).
- **Cách nâng cấp mới không cần mật khẩu `postgres`:** `scripts/migration-sql.ts` sinh một file SQL (`docs/sql/nang-cap-0011-0012.sql`) để dán vào Supabase SQL Editor. File chạy trong 1 giao dịch, tự kiểm tra trạng thái trước, ghi sổ migration như `db:migrate`, và cấp quyền cho `edulingua_app` trên bảng mới. Hướng dẫn: [docs/RELEASE-v0.10.0.md](docs/RELEASE-v0.10.0.md).
- `ListeningPlayer` nhận địa chỉ API tùy chọn, dùng chung cho đề HSG và kiểm tra đầu vào.

## [0.9.0] – 18/12/2026 – Giáo viên soạn bài học (giai đoạn 1/6 của v0.9)
Kế hoạch: tài liệu "EduLingua v0.9.0 – Kế hoạch triển khai" (tóm tắt trong [docs/PLAN-v0.9.md](docs/PLAN-v0.9.md)).

### Giáo viên
- **Trang mới "Bài học"** (`/teacher/lessons`): tạo bài nháp, soạn câu hỏi, xem trước như học sinh, xuất bản / về nháp / lưu trữ.
- **6 loại câu:** trắc nghiệm, điền từ (nhiều đáp án đúng, không phân biệt hoa thường), nối từ, sắp xếp câu (giữ được cụm từ bằng dấu `/`), đọc hiểu (đoạn văn + câu trắc nghiệm/điền từ), tự luận (số từ tối thiểu, điểm tối đa).
- Mỗi câu gắn kỹ năng riêng (mặc định theo bài) – dữ liệu cho báo cáo điểm mạnh/yếu ở bản sau.
- **Chống ghi đè** khi mở 2 tab (`409 VERSION_CONFLICT`). Sửa bài đã xuất bản không làm mất bài làm cũ (lượt làm lưu kèm đề và đáp án lúc chấm).
- **Xem bài làm học sinh lớp mình, chấm tự luận, nhận xét.**
- **Giao bài học cho lớp** trong trang lớp (phân hệ "Bài học của thầy cô"); chỉ giao được bài đã xuất bản của chính mình.

### Học sinh
- **Trang "Bài học của thầy cô"** (`/student/lessons`) và trang làm bài. Bài được giao dẫn thẳng tới bài học.
- Làm trên điện thoại: chạm để sắp xếp câu (không cần kéo thả), thanh tiến độ, bài làm dở lưu tạm trên máy.
- Nộp xong thấy điểm, đáp án và lời giải; phần tự luận hiện "chờ thầy cô chấm", không tự cho điểm.

### Bảo mật
- Quyền mới `lesson.author` (giáo viên), `lesson.take` (học sinh); quản trị viên không đọc bài làm học sinh.
- Giáo viên chỉ thấy bài của mình (bài người khác → 404); học sinh chỉ làm bài đã xuất bản của giáo viên dạy lớp em.
- Đáp án và lời giải không gửi xuống máy học sinh trước khi nộp; máy chủ chấm; khóa câu trả lời lạ bị bỏ.
- Ghi nhật ký: `lesson.create`, `lesson.update`, `lesson.published`, `lesson.draft`, `lesson.archived`, `lesson.grade`.

### CSDL
- Migration `0011_lessons`: thêm bảng `lessons`, `lesson_attempts`, thêm giá trị `LESSONS` vào `learning_module`. **Chỉ thêm, không sửa dữ liệu cũ.** Chưa chạy trên production.

### Kiểm thử mới
- Đơn vị: chấm 6 loại câu, bản công khai không lộ đáp án, xáo trộn ổn định, chuẩn hóa câu trả lời, phân quyền.
- Tích hợp: 14 ca (phân quyền giáo viên/học sinh, chống ghi đè, xuất bản, nộp bài, chấm tự luận, sửa sau khi có bài làm, giao bài).
- E2E: luồng đầy đủ giáo viên soạn → giao → học sinh làm → giáo viên chấm; điện thoại 360 px không tràn chữ.

## [0.8.11] – 17/12/2026 – Hoàn thiện và ổn định (không có tính năng mới)
Theo kế hoạch đã duyệt ([docs/PLAN-v0.9.md](docs/PLAN-v0.9.md), quyết định 1A).

### Tách câu lời thoại
- **Lỗi:** lời dẫn bị tách thành câu riêng, ví dụ *"Reduce, reuse, recycle!" / he shouted…* và *"Should we go inside?" / Tuan asked…*.
- **Sửa:** quy tắc tách câu v2 giữ lời dẫn cùng lời thoại. Chỉ 2 truyện thay đổi:
  - Phiên chợ Xanh: 22 → 21 câu;
  - Bí mật ngọn hải đăng: 27 → 26 câu.
- **Lệnh mới `npm run db:remap-sentences[:dry]`** chuyển dữ liệu đã có sang số thứ tự câu mới:
  - bản dịch: gộp, chỉ giữ "đã duyệt" khi mọi phần đã duyệt và còn khớp câu gốc;
  - tiến độ đọc: câu gộp được tính khi đủ mọi phần;
  - bản ghi đọc câu: đổi chỉ số câu.

  Lệnh chạy trong một giao dịch, chạy lại an toàn và có ghi nhật ký. Không xóa dữ liệu học tập.
- **Mốc thời gian:** mốc căn theo cách chia câu cũ được báo "cần căn lại" thay vì tô sai.
- **Gói ngoại tuyến tải trước đó:** tự chuyển chỉ số câu khi đọc.
- **Học liệu mẫu:** bản dịch cập nhật theo bản giáo viên đã duyệt trên production.

### Học liệu ngoại tuyến an toàn
- **Thay giọng đọc giữa chừng:** máy chủ từ chối trả audio khác với mã phiên bản được hỏi (`409 AUDIO_CHANGED`). Máy học sinh tự tải lại thông tin truyện, nên không bao giờ lưu audio mới dưới mã cũ.
- **Cập nhật gói lỗi giữa chừng** (mất mạng, hết dung lượng, lỗi ghi): **bản cũ còn nguyên**, audio dở dang bị dọn, có thông báo rõ.
- **Service worker:** tăng phiên bản để máy đã cài nhận mã mới. Có kiểm thử nâng cấp từ service worker v0.8.9.

### Mạng yếu (tải lần đầu)
- **Phông chữ:** chỉ nạp bảng chữ Latin + tiếng Việt, bớt khoảng 65 KB, giao diện không đổi. Phiên âm IPA giữ đủ bộ chữ.
- **Lần đầu mở ứng dụng:** phông chữ được tải sau khi trang tải xong. Chữ hiện trước bằng phông của máy rồi đổi sang phông EduLingua.
- **Trang đọc truyện:**
  - các bảng chỉ mở khi bấm (tra từ, luyện đọc, đọc nhại, ghi âm) được tải riêng, rồi tải sẵn ở chế độ nền để vẫn dùng được khi mất mạng;
  - ảnh bìa trang trí tải sau.
- **Kết quả đo** (3G chậm giả lập 400 ms / 400 kbit/s, CPU ×4, máy chủ thử HTTP/1.1):

  | Chỉ số | Trước | Sau |
  |---|---|---|
  | Bấm được | 11,0 s | **6,7 s** |
  | Chữ hiện | 3,1 s | 1,8 s |
  | Dữ liệu trước khi bấm được | 451 KB | 213 KB |

  Chưa đo trên Vercel thật (HTTP/2).

### Giao diện điện thoại màn hình hẹp (lỗi người dùng báo trên Xiaomi 11T)
- **Lỗi:** ở trang giới thiệu, nút **"Học thử miễn phí"** bị đẩy lố ra ngoài mép phải màn hình, nên chữ "phí" bị cắt. Cụ thể, ở màn hình 393px nút nằm từ 295px tới 427px; nút "Vào không gian học tập" cũng bị như vậy ở màn hình 360px.
- **Sửa:**
  - dưới 420px chỉ hiện biểu tượng logo;
  - các nút không bị xuống dòng;
  - nút chọn trình độ ở trang đăng ký tự xuống hàng thay vì ép chữ "Chưa rõ" thành 2 dòng.
- **Kiểm thử mới `text-overflow.mobile.spec.ts`:** ở màn hình 360px, 393px và cỡ chữ 115%, kiểm tra không có nút hay liên kết nào:
  - lố ra ngoài màn hình;
  - tràn chữ;
  - nút ngắn bị xuống dòng.

  Đã xác nhận kiểm thử này **báo lỗi trên bản cũ** và **đạt trên bản sửa**.

### Rà soát và vận hành
- **Kiểm thử mới `link-audit.spec.ts`:** đi theo mọi liên kết của học sinh, giáo viên, quản trị và kiểm tra:
  - không có trang lỗi;
  - không có **nút bấm không có tác dụng**;
  - không có liên kết rỗng.

  Bộ rà có ca tự kiểm tra rằng nó bắt được nút chết.
- **Lịch xóa bản ghi âm quá hạn:** chạy mỗi ngày trên Vercel (`vercel.json`, `/api/v1/cron/purge-recordings`). Chỉ chạy khi đúng `CRON_SECRET`, có ghi nhật ký.
- **Tài liệu mới:**
  - [docs/PHONE-TEST.md](docs/PHONE-TEST.md): thử trên điện thoại thật;
  - [docs/RELEASE-v0.8.11.md](docs/RELEASE-v0.8.11.md): các bước triển khai production.

## [0.8.10] – 16/12/2026 – Sửa lỗi: audio cũ phát với chữ chạy mới sau khi giáo viên thay giọng đọc
- **Lỗi (được báo khi rà soát mã, đã tái hiện bằng kiểm thử):**
  - Service worker lấy audio đã tải theo đường dẫn không có phiên bản.
  - Sau khi giáo viên thay giọng đọc, máy học sinh đã tải truyện vẫn phát **audio cũ** – kể cả khi đang có mạng (đo được 19,6 giây thay vì audio mới 21,6 giây) – trong khi mốc chữ chạy là bản mới.
  - Tải lại truyện cũng lấy lại audio cũ.
- **Sửa:**
  - Mỗi audio có **mã phiên bản** trong đường dẫn (`/audio?v=…`). Bộ đệm chỉ trả đúng phiên bản được yêu cầu, nên không bao giờ phát nhầm.
  - Tải truyện luôn lấy thẳng từ máy chủ và xóa audio các phiên bản cũ của truyện.
  - Mỗi gói học liệu có **mã phiên bản nội dung** (lời, audio, mốc, bản dịch):
    - trang đọc truyện nhắc "bản trên máy đã cũ" và có nút cập nhật;
    - trang Học ngoại tuyến hiện "Có bản mới", có nút **Cập nhật** từng truyện hoặc **Cập nhật tất cả**.
  - Audio đã lưu bởi bản trước (không có mã phiên bản) bị bỏ khi service worker mới kích hoạt; gói cũ được đánh dấu "tải lại".
- **Kiểm thử:**
  - E2E `pack-version.spec.ts`: trượt trên mã cũ, đạt trên mã mới. Bao gồm đang có mạng, cập nhật, và học ngoại tuyến với audio + mốc mới khớp nhau.
  - Tích hợp: mã phiên bản ổn định khi không có thay đổi; đổi khi thay audio, thay mốc, duyệt bản dịch.

## [0.8.9] – 16/12/2026 – PWA học ngoại tuyến, Karaoke hoàn thiện, bản dịch đã duyệt, trang kiểm tra cấu hình
### PWA
- **Cài đặt:**
  - Cài lên màn hình chính Android/iPhone, chạy độc lập (`display: standalone`).
  - Biểu tượng mới (thường + maskable cho Android + biểu tượng iPhone).
  - Trang hướng dẫn cài `/install`, tự nhận biết iPhone/Android, có nút cài trực tiếp khi trình duyệt cho phép.
  - Lời nhắc cài đặt ở trang chủ, ẩn được.
- **Học ngoại tuyến:**
  - Tải truyện về máy gồm văn bản, bản dịch đã duyệt, mốc chữ chạy và audio.
  - Mất mạng → trang **Học ngoại tuyến**: đọc, nghe, tua, chữ chạy, dịch.
  - Tiến độ lưu trên máy và tự đồng bộ khi có mạng, chỉ cho tài khoản đăng nhập gần nhất (xóa khi đăng xuất).
- **Quản lý dung lượng:** xem dung lượng, xóa từng truyện / xóa tất cả, xin giữ bộ nhớ lâu dài.
- **Service worker:** KHÔNG lưu trang cá nhân, API riêng tư, thông tin đăng nhập, bản ghi âm (có kiểm thử tự động).
### Karaoke
- Nút **Nghe lại câu**.
- Chế độ **Toàn bài / Từng câu**:
  - lặp **1, 2, 3, 5** lần;
  - **khoảng nghỉ giữa câu** 0–5 giây do học sinh chọn.
- **Bật/tắt đổi màu chữ.**
- **Tùy chọn cá nhân:** tốc độ, chế độ nghe, lặp, nghỉ, đổi màu, chế độ dịch. Lưu theo **từng tài khoản** trên máy, nên máy dùng chung không lẫn tùy chọn.
- Luyện đọc nhại lặp 1/2/3/5 lần.
- **Điện thoại:**
  - Thanh điều khiển gọn, phần "Tùy chọn" thu gọn được, nút chạm cao ≥ 44 px.
  - Nút bị khóa cho tới khi trang sẵn sàng. Trên mạng yếu không còn lần bấm "mất tác dụng" – lỗi này được phát hiện khi kiểm thử 3G.
### Bản dịch
- Học sinh mặc định **chỉ thấy bản dịch đã duyệt**.
- Quản trị viên có thể bật cho học sinh xem bản dịch tham khảo (kèm nhãn). Bảng `app_settings`, migration 0010 chỉ thêm bảng, có ghi nhật ký.
- Câu gốc thay đổi → bản dịch bị ẩn với học sinh, giáo viên thấy "cần duyệt lại" kèm câu gốc cũ. Có nút **Duyệt lại** hoặc sửa rồi duyệt, và bộ lọc "Chỉ hiện câu cần xử lý".
### Trang quản trị "Kiểm tra cấu hình" (`/admin/system`)
- Trạng thái Supabase Storage, Azure Speech, Azure Translator, migration CSDL. Mỗi mục chưa cấu hình có cách khắc phục.
- **Kiểm tra kết nối thật:**
  - lưu trữ: ghi–đọc–xóa tệp thử;
  - Azure Speech: cấp token;
  - Translator: dịch thử.
- Số truyện có audio / có mốc từng từ; số câu dịch đã duyệt / nháp / cần duyệt lại / chưa có.
- **Không bao giờ hiển thị khóa** (đã kiểm thử, kể cả trong thông báo lỗi).
### Kiểm thử
- 217 unit + tích hợp; E2E mới: PWA, Karaoke tùy chọn, quản trị, khả năng dùng trên điện thoại.
- **Màn hình 320/375 px:** không tràn ngang trên 9 trang học sinh.
- **Máy yếu (CPU chậm 6 lần):** chữ chạy lệch trung vị 9 ms, 95% ≤ 19 ms so với audio thật.
- **3G chậm + CPU ×4, trình đọc truyện:**

| | Nội dung hiện | Bấm được |
|---|---|---|
| Lần đầu | 3,0 giây | 10,9 giây |
| Lần sau | 0,7 giây | 1,3 giây |

## [0.8.8] – 16/12/2026 – Kho truyện: chữ chạy đồng bộ từng từ, bản dịch tiếng Việt, luyện đọc nhại
### Đồng bộ từng từ với giọng đọc (thay cơ chế ước lượng)
- **Nguyên nhân chữ chạy nhanh hơn giọng đọc:**
  - Audio: chia thời lượng theo độ dài chữ (`estimateWordTimes`).
  - Giọng máy: bộ hẹn giờ ước lượng chạy khi thiết bị không báo vị trí từ.
  - Cả hai đã bị **xóa**.
- Nay chỉ dùng mốc thời gian THẬT, tính 1 lần, lưu CSDL (bảng `story_audio_timings`) và dùng lại:
  - Azure TTS: sự kiện WordBoundary.
  - Audio giáo viên tải lên: forced alignment = nhận dạng có mốc từng từ (Azure Fast Transcription) + căn với văn bản bằng quy hoạch động. Xử lý số, năm, viết tắt, từ ghép, tên riêng nhận dạng lệch chính tả.
- Không đủ mốc → tô theo câu kèm ghi chú. Audio chưa có mốc → không tô sáng, ghi rõ lý do.
- Giọng máy của thiết bị: tô từng từ chỉ theo sự kiện vị trí thật. Thiết bị không báo vị trí → tô theo câu và ghi rõ.
- Karaoke:
  - Từ đã đọc màu xanh ngọc; từ đang đọc nền vàng, chữ đậm (không đổi độ rộng chữ, nên không xô bố cục); câu đang đọc nền sáng nhẹ.
  - Chuyển màu mượt, tôn trọng "giảm chuyển động"; tự cuộn theo câu.
  - Cập nhật thẳng DOM mỗi khung hình theo `audio.currentTime`, nên đúng khi tạm dừng, tua, phát lại, đổi tốc độ.
- Tốc độ 0.5x / 0.65x / 0.75x / 0.85x (mặc định) / 1.0x / 1.2x, ghi nhớ trên máy. Có nút "Nghe câu" (tự dừng cuối câu).
### Bản dịch tiếng Việt
- Mỗi câu có 3 nút: Nghe câu, Luyện nói, Dịch.
- 3 chế độ, máy ghi nhớ lựa chọn:
  - Chỉ tiếng Anh.
  - Dịch từng câu (mặc định – chỉ hiện tiếng Anh).
  - Song ngữ.
- Bản dịch lưu CSDL (`story_translations`), không dịch lại khi bấm.
- 5 truyện mẫu có 122 câu dịch đề xuất (nháp). Giáo viên sửa và duyệt tại Kho truyện → Giọng đọc & bản dịch → Quản lý (ghi nhật ký).
- Dịch máy tạo bản nháp khi cấu hình Azure Translator.
- Câu gốc bị sửa → bản dịch cũ bị ẩn với học sinh.
### Luyện đọc nhại (Shadowing)
- Nghe từng câu (1–3 lần), tự dừng, ghi âm và nghe lại giọng mình.
- Chấm phát âm chỉ khi có AI thật.
- Học sinh bấm khi sẵn sàng để sang câu tiếp.
### Dùng chung, quyền, dữ liệu
- Thành phần `src/components/learning/` (karaoke, tốc độ, shadowing) và thuật toán `src/lib/word-timing.ts`.
- Quyền mới `story.translate`, `story.audio_sync` (giáo viên, quản trị viên).
- Lệnh `npm run story:sync` xử lý nhiều truyện một lần.
- Migration 0009 chỉ **thêm 2 bảng**. Mã mới vẫn chạy khi production chưa migrate (không bản dịch, tô theo câu). Health có `schema.storySync`.
- Diễn tập nâng cấp: dữ liệu cũ giữ nguyên (mã băm trước/sau giống hệt).
### Kiểm thử
- 209 unit + tích hợp, 64 E2E.
- **Đo với audio thật** (giọng espeak-ng đọc 39 từ, có dấu câu, viết tắt, tên riêng, số, năm, khoảng nghỉ; MP3; mốc chuẩn = nơi âm thanh thật bắt đầu). Bộ đo nghe tín hiệu đang phát bằng WebAudio.

| Tốc độ | Trung vị (ms) | 95% số từ ≤ (ms) |
|---|---|---|
| 0.5x | ~66 | ~85 |
| 0.65x | ~45 | ~58 |
| 0.75x | ~35 | ~51 |
| 0.85x | ~24 | ~45 |
| 1.0x | ~5 | ~16 |
| 1.2x | ~15 | ~29 |

- 100% số từ ≤ 200 ms. Điện thoại (390 px): 0.5x / 0.85x / 1.2x tương tự.
- **Chưa kiểm chứng với Azure thật** (chưa có khóa): độ chính xác mốc từ Azure TTS / Fast Transcription chưa được đo.

## [0.8.7] – 16/12/2026 – Sửa lỗi flashcard trên CI, thống nhất tiêu chí hoàn thành, đồng bộ ngoại tuyến toàn ứng dụng
### Sửa lỗi
- **Flashcard (CI đỏ ở `e2e/exam.spec.ts:98`)**: lỗi thật, không phải do kiểm thử chậm. Nếu học sinh lật thẻ trong lúc kết quả đang được lưu, thẻ bị lật ngược lại; sang thẻ mới vẫn ở trạng thái chưa lật nên nút “Chưa nhớ” bị khóa. Đã tái hiện bằng mạng chậm 800 ms (bản cũ trượt đúng như CI). Sửa: khóa đồng bộ khi đang lưu; không lật được thẻ khi đang lưu; hiển thị “Đang lưu kết quả…”; luôn sang đúng thẻ kế tiếp (đúng thẻ, chưa lật). Không tăng timeout, không bỏ test, không dùng thời gian chờ cố định.
- **Ôn thẻ khi mất mạng**: kết quả được lưu vào hàng đợi trên máy và gửi sau theo đúng thời điểm ôn. Máy chủ khóa dòng, bỏ bản gửi trùng hoặc cũ hơn, nên không bao giờ áp dụng 2 lần.
- **Thời gian đọc bị cộng quá thời gian thực khi đồng hồ máy học sinh sai hoặc nhảy** (phát hiện khi kiểm thử 2 tab): nay thời gian đọc được tính từ lúc mở truyện, nên tổng không vượt thời gian thực đã trôi qua. Kiểm thử: bản cũ cộng 120 giây cho 5 giây thực, bản mới ≤ 5 giây; đọc ngoại tuyến 3 phút rồi gửi sau 1 giờ vẫn được cộng ≈ 180 giây.
### Tiêu chí hoàn thành truyện thống nhất (`src/lib/story-completion.ts`)
- Dùng chung cho trang học sinh, API, báo cáo giáo viên, Excel và nhật ký hoạt động. Hoàn thành = (nghe hết **hoặc** xem hết + đủ thời gian đọc tối thiểu) **và** (truyện có bài tập → đã nộp bài).
- Trước đây trang học sinh báo “Đã đọc xong” chỉ vì đã xem hết các câu, trong khi giáo viên/Excel báo chưa hoàn thành. Nay thẻ truyện hiện “Hoàn thành ✓” hoặc “Còn: …” (việc còn thiếu).
- Hoạt động `story.complete` chỉ ghi 1 lần, khi đạt tiêu chí; “xem hết” ghi riêng là `story.viewed_all`.
### Đồng bộ ngoại tuyến toàn ứng dụng
- Khu học sinh có bộ đồng bộ chung: kết quả học còn chờ được gửi khi có mạng lại ở **bất kỳ trang nào**, kèm thông báo số mục đang chờ.
- Không còn âm thầm xóa tín hiệu cũ hơn 72 giờ: tín hiệu vẫn được gửi, máy chủ trả lời rõ “không cộng thời gian”, và học sinh thấy thông báo.
### An toàn dữ liệu
- Rào chắn xóa CSDL kiểm thử **từ chối** khi không kết nối/đăng nhập được CSDL chính để so sánh. Trước đây trường hợp này bị bỏ qua và vẫn xóa. Chỉ cho phép khi máy chủ khẳng định CSDL chính không tồn tại.
### Kiểm thử
- 239/239 (191 unit + tích hợp, 48 E2E). Mỗi lỗi có kiểm thử trượt trên mã cũ. Không đổi cấu trúc CSDL (không migration mới).

## [0.8.6] – 16/12/2026 – Xuất bản được truyện mẫu trên production
- **Lỗi phát hiện khi kiểm tra website thật**: 5 truyện mẫu trên production ở trạng thái DRAFT, `rights_confirmed = false` (dữ liệu từ bản đầu). Xuất bản yêu cầu “đã xác nhận quyền sử dụng”, nhưng dấu này chỉ đặt được khi giáo viên tải truyện mới → quản trị viên **không có cách nào** xuất bản; học sinh thấy “Đã xuất bản 0”, mở truyện báo 404.
- Trang Quản trị → Truyện: truyện chưa được xác nhận có ô **“Tôi xác nhận nhà trường có quyền sử dụng nội dung này cho học sinh (nguồn: …)”**; phải đánh dấu mới xuất bản được. Lưu xác nhận và ghi nhật ký người xác nhận (`story.published`, `rightsConfirmedBy`). API: `confirmRights: true`; thiếu xác nhận → 409 `RIGHTS_REQUIRED`. Giáo viên vẫn không được xuất bản.
- Không tự xuất bản, không sửa CSDL production – quản trị viên tự quyết định.
- Kiểm thử: +1 tích hợp, +1 E2E. Tổng 221/221.

## [0.8.5] – 16/12/2026 – Tiến độ học tập chính xác, an toàn dữ liệu, hiệu năng
Mỗi lỗi dưới đây đã được **xác nhận bằng kiểm thử chạy trên mã v0.8.4** (kiểm thử trượt), rồi sửa (kiểm thử đạt).
### Sửa lỗi tiến độ học tập
- **Cộng thời gian khi học sinh không hoạt động** (truyện không có audio): `!audioRef.current?.paused` = `true` khi không có thẻ audio → luôn coi là “đang phát”. E2E: 10 phút không thao tác → v0.8.4 tạo 20 tín hiệu, v0.8.5 ≤ 4 (dừng sau 2 phút).
- **Mất tiến độ khi nhiều câu được ghi đồng thời** (`markSentenceRead` đọc–gộp–ghi đè): 22 câu đồng thời → v0.8.4 chỉ còn 4 câu. Nay một câu lệnh nguyên tử gộp tập câu trong CSDL; “bắt đầu/xem hết” ghi đúng 1 lần.
- **Cộng trùng thời gian khi mở nhiều tab**: 3 tín hiệu đồng thời → v0.8.4 cộng 90 giây thay vì 30. Nay khóa dòng, tab sau chỉ được cộng phần chênh lệch thời gian thực.
- **Truyện chưa có bài tập không bao giờ “hoàn thành”** (`completed = đọc hết && có lượt làm`). Nay không yêu cầu bài tập khi truyện chưa có bài tập.
- **Lỗi bị nuốt im lặng**: bỏ `.catch(() => {})` khi lưu tiến độ; lỗi tải bài tập trước đây làm phần bài tập biến mất như “truyện chưa có bài tập” → nay báo rõ + nút Thử lại.
- **Lưu tạm tiến độ bằng IndexedDB** (`src/lib/progress-queue.ts`): ghi trước, gửi sau, tự đồng bộ khi có mạng; tách theo tài khoản (máy chủ từ chối 409 nếu phiên đã đổi người → không ghi nhầm); chống gửi trùng (khóa cố định, Web Locks, máy chủ idempotent; tín hiệu lưu tạm tính theo thời điểm xảy ra); chỉ lưu slug/số câu/số giây/thời điểm – **không lưu âm thanh**; tự sửa nếu CSDL cục bộ hỏng.
- **5 trạng thái tách riêng**: Đã mở truyện • Đã xem nội dung • Đã nghe đọc mẫu • Đã luyện đọc thành tiếng • Đã hoàn thành bài tập. “Đã xem” (câu hiển thị 2,5 giây) **không còn được coi là bằng chứng đã đọc**: hoàn thành = nghe hết đọc mẫu, hoặc xem hết **và** thời gian đọc thật ≥ mức tối thiểu theo số từ (≤ 250 từ/phút); “đã nghe” chỉ tính khi phát ≥ 60% câu (tua qua không tính); ghi âm không còn tính là “đã đọc”. Giáo viên thấy cảnh báo “xem nhanh”. Excel thêm 4 cột trạng thái.
### An toàn dữ liệu
- `db:reset`, kiểm thử tích hợp, E2E: rào chắn chung `destructive-guard.ts` – không chỉ dựa vào `NODE_ENV`: chỉ máy chủ cục bộ (hoặc xác nhận tên CSDL), từ chối Supabase/Neon/AWS…, Vercel/production, và **CSDL có tài khoản thật** (không phải `@edulingua.local`). Phát hiện & sửa 5 kiểm thử cũ tạo tài khoản `@test.vn`.
- `db:migration-check`: so **định danh thật của máy chủ** (system_identifier + tên CSDL) thay vì chuỗi kết nối – trỏ nhầm cùng CSDL bằng chuỗi khác (127.0.0.1/localhost, thêm tham số) bị từ chối.
- Cập nhật học liệu không ghi đè giáo viên: mọi lệnh ghi là “so sánh rồi ghi” (giáo viên lưu xen giữa → giữ bản giáo viên, báo “đang được chỉnh sửa”); bỏ qua mục từ đã sửa tay/đã duyệt (cột mới `edited_at`, điền bù từ nhật ký) và truyện do giáo viên tạo. v0.8.4 điền lại ô giáo viên cố ý xóa – đã chứng minh bằng kiểm thử.
- Migration `0008_progress_stages_edited` (chỉ thêm cột + điền bù), diễn tập trên bản sao CSDL v0.8.4: 22/22 bảng giữ nguyên (`docs/MIGRATION-REHEARSAL-v0.8.5.md`).
### Hiệu năng (số liệu trong `docs/PERFORMANCE.md` mục 6)
- Header `Server-Timing` (thời gian CSDL, số truy vấn) cho mọi API; log yêu cầu chậm; công cụ `npm run perf:seed`, `npm run perf:api`.
- Báo cáo đọc truyện lớp 151 HS × 20 truyện × 3 lượt: tổng hợp trong SQL – 654 → 163 ms; trang giáo viên 28,6 MB → 2,1 MB HTML (chia trang 30 HS, ô bảng không dùng SVG), 2,75 → 0,39 s.
- Ghi tiến độ: 7–9 → 3–4 truy vấn (ở trễ 100 ms: 731 → 316 ms).
- Đo điện thoại + 3G chậm giả lập (`e2e/perf-mobile.spec.ts`): nội dung hiện ≤ 1,3 s; lần đầu trang chủ 660 KB (phông chữ 274 KB – chưa đổi vì thuộc Design System, có đề xuất).
### Kiểm thử
- 31 ca mới: hàng đợi lưu tạm (6), tiến độ đồng thời/nhiều tab/ngoại tuyến/truyện không bài tập/5 trạng thái/SQL = JS (9), rào chắn xóa CSDL (5), giáo viên sửa học liệu khi đang cập nhật (4), E2E mất mạng–có mạng, không hoạt động, 2 tab, đổi tài khoản cùng máy, truyện chưa có bài tập, lỗi tải bài tập (6), đo mạng yếu (1).

## [0.8.4] – 16/12/2026 – An toàn dữ liệu & triển khai thực tế
### An toàn dữ liệu khi cập nhật
- **Sửa lỗi nghiêm trọng của `db:seed`**: trước đây chạy lại sẽ **ghi đè** mật khẩu, vai trò, trạng thái, họ tên của tài khoản mẫu; đặt lại giáo viên phụ trách/bỏ lưu trữ lớp mẫu; ghi đè chủ đề nói, truyện, mục từ điển, bộ đề (kể cả trạng thái xuất bản) và **xóa câu hỏi “thừa”** của bộ đề – thao tác có thể xóa dây chuyền bài làm của học sinh.
- Tách riêng:
  - `db:seed` / `db:seed:accounts` – tài khoản & lớp mẫu **chỉ thêm khi chưa có**; production bị chặn nếu không đặt `SEED_DEMO_PASSWORD`.
  - `db:update-content` – chỉ học liệu: thêm mục thiếu, điền ô trống, bổ sung dẫn chứng, sửa **7 lỗi đã xác định** (`content-fixes.ts`) **chỉ khi CSDL còn nguyên văn bản cũ**; nội dung GV/quản trị đã sửa → “bỏ qua (đã được chỉnh sửa)”. Không xóa, không đổi trạng thái xuất bản. Chạy trong một giao dịch: lỗi giữa chừng → hủy toàn bộ. Ghi nhật ký `content.update`.
  - `db:update-content:dry` (`--dry-run`) – xem trước chính xác những gì sẽ đổi, không ghi gì.
- `db:migration-check` – diễn tập migration trên bản sao: so số dòng + mã băm từng cột của mọi bảng trước/sau.
- Diễn tập thật migration 0007 trên CSDL v0.8.2 có dữ liệu sử dụng: 22/22 bảng giữ nguyên (`docs/MIGRATION-REHEARSAL-v0.8.3.md`).
- Nhận xét sao cũ (trước v0.8.3) hiển thị “x/5 sao (đánh giá trước v0.8.3)” thay vì “Rubric –”.
### Hiệu năng (đo thực tế – `docs/PERFORMANCE.md`)
- Đo website thật: 1 truy vấn `select 1` mất **1,49–1,64 giây** (5 lần) → mở kết nối mới tới CSDL ở vùng khác (~250 ms/lượt đi–về). Website đang chạy bản cũ hơn v0.8.2.
- Giữ kết nối CSDL rảnh 5 phút (trước: 10 giây), keep-alive, tự phục hồi khi pooler đóng kết nối.
- Giảm lượt đi–về nối tiếp: Kết quả bài thi lớp 13 → 4; Trang lớp 6 → 3; Kết quả đọc truyện 5 → 3; Chi tiết đọc truyện 5 → 3 (quyền giáo viên vẫn kiểm tra trước khi trả dữ liệu).
- `/api/v1/health` thêm `version`; `?detail=1` cho vùng hàm, vùng CSDL, thời gian lấy kết nối và từng lượt đi–về.
### Tài liệu
- `docs/BACKUP-RESTORE.md` (sao lưu/diễn tập/khôi phục từng bước, Windows & macOS), viết lại `SETUP-SUPABASE-STORAGE.md`, `SETUP-AZURE-SPEECH.md` cho người không chuyên; quy trình nâng cấp trong `DEPLOYMENT.md`.
### Kiểm thử
- Thêm `content-update-safety.test.ts` (7 ca): dấu vân tay md5 mọi bảng người dùng không đổi sau `update-content` và `db:seed`; dry-run không ghi; giữ nội dung GV đã sửa; idempotent; chặn seed trên production; lỗi giữa chừng hủy toàn bộ.

## [0.8.3] – 16/12/2026 – Sửa lỗi trạng thái đọc, giao diện bài tập, rubric kể lại, triển khai
### Sửa lỗi
- **Giáo viên thấy “Chưa mở truyện” dù học sinh đã nộp bài**: nguyên nhân – tiến độ đọc chỉ được tạo khi nghe audio/ghi âm, đọc thầm và nộp bài không được ghi. Nay: mở trang truyện, đọc thầm (câu hiện ≥ 90% trong 2,5 giây) và nộp bài đều cập nhật; trạng thái tính từ dữ liệu thật: *Chưa bắt đầu / Đã mở truyện / Đang đọc / Đã đọc hết*. Migration `0007` điền `opened_at` cho dữ liệu cũ (không xóa dữ liệu).
- 3 trạng thái câu sau khi nộp: **Đúng** (xanh, ✓) • **Sai** (đỏ, ✗) • **Chưa trả lời** (cam). Đáp án đúng và lựa chọn của học sinh được tô màu và gắn nhãn riêng (“✓ Đáp án đúng”, “✗ Em chọn”).
- Cảnh báo trước khi nộp: “Còn N câu chưa trả lời” kèm số câu từng phần, chọn *Làm tiếp* hoặc *Vẫn nộp bài*.
- Rà soát dấu câu, chính tả, định dạng: sửa khoảng trắng thừa trước dấu chấm (3 câu đề HSG8), thêm dấu chấm cuối lời giải thích, sửa 2 lời giải thích trích **sai nguyên văn** truyện *The Clever Crow* (CSDL chỉ cập nhật khi còn đúng bản cũ). Thêm kiểm thử tự động cho các lỗi này.
### Giao diện học sinh
- Trang truyện có ảnh minh họa, thanh tiến độ “Đã hoàn thành X/9 câu”, số câu đã làm trên từng thẻ.
- Thẻ kết quả: điểm **Đọc hiểu** và **Từ vựng** tách riêng, lời động viên theo kết quả; nút *Xem lại câu sai*, *Đọc lại truyện*, *Ôn từ sai* (mở Từ điển), *Làm lại bài*.
- Mỗi câu có **dẫn chứng trong truyện** + nút “Xem trong truyện” (cuộn tới và tô sáng câu).
- Thời gian đọc: đếm khi trang đang mở và học sinh thực sự hoạt động (tối đa 60 giây/lần gửi, không vượt thời gian thực).
### Giáo viên
- Bảng *Kết quả đọc truyện*: trạng thái đọc, thời gian đọc, tỷ lệ hoàn thành, đọc hiểu, từ vựng, phát âm (**chỉ khi đã được chấm thật**), số lần làm, kết quả tốt nhất/gần nhất, mức tiến bộ; thẻ tổng hợp theo truyện.
- **Rubric kể lại 4 tiêu chí** (mỗi tiêu chí 1–4): Nội dung & mức độ hiểu truyện • Từ vựng • Ngữ pháp • Mạch lạc & diễn đạt; nhận xét, **sửa nhận xét** (ghi nhật ký bản trước), học sinh thấy rubric.
- **Xuất Excel** kết quả đọc truyện của lớp (2 trang tính).
### Triển khai & hiệu năng
- Khung chờ (loading) cho khu học sinh/giáo viên; bộ đếm ngày hoạt động dùng chung trong một lượt tải.
- Chấm phát âm: bản ghi > 30 giây không gửi Azure (giới hạn dịch vụ) – báo rõ; ghi âm câu tối đa 30 giây.
- Hướng dẫn từng bước: `docs/SETUP-SUPABASE-STORAGE.md`, `docs/SETUP-AZURE-SPEECH.md`.
- Kiểm thử mới: ma trận phân quyền HS/GV/Admin (trang + API), không tràn ngang ở 360/390/768/1366px.
- Migration `0007_reading_status_rubric`.

## [0.8.2] – 16/12/2026 – Lưu trữ lâu dài, bài tập truyện, giáo viên nhận xét, CI
### Lưu trữ file (Object Storage)
- Bộ lưu trữ 2 chế độ: `local` (ổ đĩa) và `s3` (Supabase Storage / Cloudflare R2 / AWS S3 / MinIO) – bắt buộc khi chạy Vercel. File riêng tư, chỉ đọc qua API có phân quyền; bản ghi âm mã hóa AES-256-GCM **trước** khi gửi lên bộ lưu trữ; phát audio truyện hỗ trợ tua (HTTP Range) trên cả hai chế độ.
- Chạy trên Vercel mà chưa cấu hình S3 → báo lỗi rõ ràng (không ghi vào ổ đĩa tạm rồi mất). Trạng thái lưu trữ hiện ở Admin và `/api/v1/health`.
- Sao lưu / khôi phục: `npm run storage:backup|storage:restore` (kiểm tra SHA-256; bản ghi vẫn mã hóa trong bản sao lưu).
- Thời hạn lưu trữ & quyền xóa áp dụng cả bản ghi kể lại.
### Bài tập truyện (5 truyện)
- Mỗi truyện: 5 câu đọc hiểu, 4 câu từ vựng (trắc nghiệm/điền từ – chấm tự động, giải thích sau khi nộp), kể lại câu chuyện (viết có đếm từ & từ khóa gợi ý, ghi âm tùy chọn). Lưu mọi lượt làm, làm lại nhiều lần. Phần kể lại **không tự chấm điểm**.
- Đáp án không gửi xuống trình duyệt trước khi nộp. Seed không ghi đè nội dung/bài tập/trạng thái đã có.
### Giáo viên – kết quả đọc truyện
- *Lớp → Kết quả đọc truyện*: bảng học sinh × truyện (tiến độ đọc, số bản ghi, điểm bài tập, trạng thái nhận xét); trang chi tiết: nghe bản ghi đọc thành tiếng & kể lại, xem từng câu, **nhận xét + đánh giá 1–5 sao** → học sinh thấy trên trang truyện.
- Chỉ học sinh trong lớp mình (GV khác → 404); mỗi lần nghe bản ghi ghi nhật ký `recording.teacher_listen`.
### Khác
- Ảnh minh họa Stitch luôn dùng 17 file WebP trong repo (bỏ phụ thuộc liên kết `lh3.googleusercontent.com`, bỏ khỏi CSP); kiểm thử bảo đảm đủ file.
- Sửa cảnh báo build: truy cập ổ đĩa động làm Vercel đóng gói cả dự án vào hàm máy chủ.
- `npm run azure:check` để kiểm tra khóa Azure thật.
- GitHub Actions `.github/workflows/ci.yml`.
- Migration `0006_story_exercises`.

## [0.8.1] – 16/12/2026 (bổ sung)
- Giảm số lượt truy vấn CSDL nối tiếp khi bắt đầu làm bài và mở phòng thi (chạy song song): 10 → 7 lượt đi–về.
- Hướng dẫn triển khai Vercel: cùng vùng CSDL, lưu trữ file (`docs/DEPLOYMENT.md`); biến `DB_LOG=1` để đo truy vấn.
- Phòng thi hiện khung chờ “Đang mở phòng thi…” ngay khi bấm làm bài. Đo thời gian mở đề: bản đóng gói 0,2–0,4 giây; chế độ phát triển (`npm run dev`) lần đầu ~2,4 giây do biên dịch trang. README hướng dẫn dùng `npm run build && npm start` khi chạy thật.

## [0.8.1] – 15/12/2026 – Từ điển thông minh & Gia sư phát âm (kiểu ELSA)
### Bảo toàn & đối soát dữ liệu
- Sửa lỗi v0.8.0 làm **mất 19 nghĩa/từ loại** (vd. *patient* “bệnh nhân”, *waste* động từ/tính từ) khi từ đã có trong bộ biên soạn → khôi phục; từ điển 3.027 mục. Chi tiết: `docs/VOCAB-DATA-AUDIT.md`.
- Quy tắc nhập mới: chỉ điền ô trống, **không ghi đè** dữ liệu đã có, báo danh sách khác biệt; nhập lại không sinh trùng.
- Đối soát CEFR (A1 899, A2 801, B1 715, B2 600, 12 từ biên soạn không thuộc Oxford 3000 chưa có CEFR) và giải thích chênh lệch với cột gốc.
- Xuất 3 dòng Excel lỗi: `docs/data/oxford3000-dong-loi-can-sua.xlsx` (không tự đoán dữ liệu thiếu). Lệnh `vocab:import --errors-out`.
### “Chạm để Nói” dùng chung
- Thành phần `PronunciationPractice` dùng chung cho Từ điển, Sổ tay, bảng tra từ trong truyện và luyện đọc câu: chọn giọng Anh-Anh/Anh-Mỹ, nghe chuẩn/chậm, ghi âm, nghe lại, kết quả theo **từ – âm tiết – âm vị IPA** kèm mẹo khẩu hình tiếng Việt, luyện lại nhiều lần, **lịch sử & so sánh** (lần đầu → gần nhất, cao nhất – chỉ tính lần có điểm thật), xóa từng bản ghi.
- Bảng `word_recordings` (mã hóa AES-256-GCM), quyền `pronunciation.practice` (Học sinh).
### Azure Pronunciation Assessment
- Chấm theo giọng đã chọn (en-GB/en-US), đọc kết quả âm tiết; thông báo rõ khi **lỗi mạng, quá thời gian, khóa sai/hết hạn (401/403), hết hạn mức nhà cung cấp (429)**, chưa cấu hình.
- **Hạn mức**: `PRONUNCIATION_DAILY_LIMIT_PER_USER` (mặc định 100/24 giờ), `PRONUNCIATION_MONTHLY_LIMIT` (20.000/tháng toàn trường); vượt hạn mức → lưu bản ghi, không gọi dịch vụ. Nhật ký `ai_usage_events`, hiển thị ở Admin.
- **Thời hạn lưu trữ** `RECORDING_RETENTION_DAYS` (mặc định 180 ngày, BRD ≤ 12 tháng) + lệnh `npm run recordings:purge`; học sinh tự xóa bản ghi/lịch sử của mình.
- ⚠ **Chưa kiểm thử với khóa Azure thật** – chức năng chấm điểm AI chưa được coi là hoàn thành.
### Giao diện từ điển
- Lọc CEFR (A1–B2) và từ loại; tra **Anh–Việt / Việt–Anh** (tiếng Việt có hoặc không dấu); **gợi ý khi gõ** (phím mũi tên/Enter); phân trang “Xem thêm” 20 mục/lần; nút “Chạm để Nói” và “Lưu vào sổ tay” nổi bật; hiển thị nghĩa câu ví dụ.
### Quản lý học liệu (Giáo viên `/teacher/vocabulary`, Quản trị `/admin/vocabulary`)
- Tìm, thêm, sửa (IPA Anh-Anh/Anh-Mỹ, nghĩa, định nghĩa, câu ví dụ, nghĩa ví dụ, CEFR); chống trùng; lọc thiếu dữ liệu, chưa duyệt, nguồn; tỷ lệ hoàn thiện; **nhập/xuất Excel** (cùng định dạng cột).
- Quản trị viên **duyệt từng mục** (`reviewed_by`, `reviewed_at`); giáo viên sửa mục đã duyệt → về “chờ duyệt”. Nhật ký `vocab.*` ghi giá trị cũ/mới.
- Tài liệu nguồn gốc & quyền sử dụng: `docs/CONTENT-SOURCES.md`. Ghi công tác giả Kim Loan (phiên âm, nghĩa tiếng Việt bộ 3000 từ) trên trang Từ điển.
- Chưa làm: AI đề xuất định nghĩa/câu ví dụ (cần khóa LLM; phải ở trạng thái chờ duyệt).
- Migration `0005_pronunciation_practice`.

## [0.8.0] – 15/12/2026 – Từ điển 3.000 từ Oxford
### Thêm
- Nhập **2.997 từ Oxford 3000** (A1–B2) từ bảng do nhà trường cung cấp: từ, phiên âm IPA, loại từ, trình độ CEFR, nghĩa tiếng Việt. Từ điển hiện có **3.008 mục**.
- 112 từ đã có trong bộ biên soạn (có định nghĩa, câu ví dụ, IPA Anh-Anh/Anh-Mỹ) được giữ nguyên và bổ sung CEFR, không tạo trùng.
- Lệnh `npm run vocab:import -- <file.xlsx> [--save-seed]` để nhập/cập nhật bảng từ vựng Excel (tự tìm dòng tiêu đề, báo các dòng lỗi, nhập lại không tạo trùng). Cài đặt mới tự nạp bộ từ qua `npm run setup`.
- Giao diện từ điển, thẻ ôn tập, bảng tra từ trong truyện: nhãn loại từ tiếng Việt, nhãn CEFR, hiển thị “IPA” khi nguồn chỉ có một phiên âm; ẩn định nghĩa/ví dụ khi chưa có.
- Migration `0004_dictionary_cefr` (cột `cefr`, `source`; định nghĩa, ví dụ, IPA Mỹ không bắt buộc).
### Dữ liệu cần lưu ý
- Bỏ qua 3 dòng lỗi trong file gốc: STT 795 “original” (thiếu phiên âm, nghĩa), STT 1933 và STT 2264 (mất từ vựng).
- Phiên âm trong file trộn kiểu Anh-Anh và Anh-Mỹ; nghĩa tiếng Việt theo bảng tổng hợp gốc – tất cả để trạng thái **chờ giáo viên rà soát**.

## [0.7.0] – 15/12/2026 – Giai đoạn 4 (đợt 4): Kho truyện tương tác & luyện đọc thành tiếng
### Thêm
- **Đọc truyện, chữ chạy theo lời đọc**: từ đang đọc sáng màu, câu đang đọc có nền; tốc độ 0.8x/1.0x/1.2x; nghe từng câu. Có audio giáo viên → phát audio (mốc thời gian ước lượng theo độ dài từ, ghi rõ); không có → giọng máy của trình duyệt (bám theo sự kiện từng từ nếu trình duyệt hỗ trợ).
- **Chạm vào từ** để tra nghĩa, IPA, nghe, lưu sổ tay (tự nhận dạng số nhiều, quá khứ, V-ing).
- **Luyện đọc thành tiếng** từng câu và **luyện riêng từng từ**: ghi âm ngay trên trình duyệt (WAV 16 kHz), nghe lại so với giọng mẫu. Có dịch vụ Azure Pronunciation Assessment → điểm tổng, chính xác/trôi chảy/đầy đủ, tô màu từng từ, bảng **từng âm IPA** kèm mẹo khẩu hình tiếng Việt, nút “Luyện riêng từ này”. Chưa cấu hình → báo rõ, lưu bản ghi, “Chấm lại” sau; không có điểm giả.
- Bản ghi âm **mã hóa AES-256-GCM** trên đĩa; chỉ chủ bản ghi nghe lại được.
- **Tiến độ đọc** theo câu, hiển thị trên thẻ truyện.
- **Giáo viên tải truyện** (nội dung + audio tùy chọn + nguồn gốc + xác nhận quyền sử dụng) → **Quản trị viên duyệt/xuất bản/gỡ/lưu trữ**; ghi nhật ký `story.*`.
- 5 truyện mẫu có nội dung (3 truyện tự viết, 2 truyện phạm vi công cộng do nhóm tự kể lại).
- Quyền mới `story.read_aloud` (Học sinh); migration `0003_story_read_aloud`; biến môi trường `STORAGE_DIR`, `RECORDING_ENCRYPTION_KEY`, `AI_SPEECH_*` (azure).
- API: `GET|POST /stories`, `PATCH /stories/by-id/:id/status`, `GET /stories/:slug/audio` (hỗ trợ tua), `GET|POST /stories/:slug/recordings`, `POST /stories/:slug/progress`, `GET /recordings/:id/audio`, `POST /recordings/:id/assess`.

## [0.6.0] – 15/12/2026 – Giai đoạn 4 (đợt 3): Đề HSG đủ 4 kỹ năng
### Thêm
- **Đề HSG 4 phần**: Nghe – Kiến thức ngôn ngữ – Đọc – Viết. Đề chia thành các nhóm câu (bài nghe, bài đọc, đoạn văn điền từ, viết lại câu, viết đoạn văn); phòng thi có thanh chuyển phần, hiển thị bài đọc cạnh câu hỏi.
- **Bài nghe**: phát file audio của giáo viên, hoặc giọng máy của trình duyệt nếu chưa có file (ghi rõ “giọng máy”). **Server đếm lượt nghe** (tối đa 2), lời thoại chỉ hiện sau khi nộp bài.
- **Bài viết đoạn văn** (tự luận): đếm số từ, tự lưu; sau khi nộp điểm hiển thị “tạm tính – chờ giáo viên chấm”.
- **Giáo viên chấm bài viết** theo thang điểm (bước 0,25) kèm nhận xét; tổng điểm cập nhật; học sinh thấy điểm và nhận xét. Báo cáo lớp và Excel đánh dấu bài “Chờ chấm bài viết”. Ghi nhật ký `grading.essay`.
- **Khung chương trình Tiếng Anh 6–9** (Global Success): tên Unit, chủ đề, ngữ pháp trọng tâm – trang cho học sinh và giáo viên. Mỗi câu hỏi gắn mã Unit (vd. G8-U9).
- Đề HSG6-01 (28 câu, 60 phút) và HSG8-01 (38 câu, 90 phút) soạn lại đủ 4 phần – tự biên soạn, chờ giáo viên rà soát. Điểm từng phần trên trang kết quả.
- Migration `0002_four_part_exams` (bảng `exam_question_groups`, loại câu ESSAY, trạng thái chấm, lượt nghe; điểm đổi sang số thực để chấm 0,25).
- API: `POST /attempts/:id/listen`, `POST /teacher/classes/:id/attempts/:attemptId/grade`.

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
