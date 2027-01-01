---
type: minor
title: Học phát âm
---
- Mục "Phát âm: bảng âm IPA" ở trang Luyện thành **Học phát âm**: 24 bài từ nguyên âm đơn, nguyên âm đôi, phụ âm đến âm cuối, đuôi -s, -ed và trọng âm. Bảng 44 âm và 12 cặp âm vẫn ở cuối trang để tra cứu.
- Mỗi bài có hình miệng và lưỡi, mẹo đọc cho người Việt, cặp từ dễ nhầm, phần thử tai, cách đoán âm từ chữ viết, câu nói theo, nút Chạm để Nói và bài tập theo dạng đề thi. Máy chấm, có giải thích và lưu kết quả tốt nhất.
- Từ và câu trong bài có file nghe giọng Anh – Anh (giọng máy), nghe được cả khi điện thoại không có giọng tiếng Anh.

## PROGRESS
- **Đã làm:** 24 bài, 190 câu bài tập, 827 từ và 72 câu có file nghe; không migration, không cần `db:update-content`. Cách soạn: `content/pronunciation/README.md`.
- **Đã kiểm tra:** phiên âm đối chiếu từ điển Britfone; đáp án do `build.py` tính từ phiên âm; từng file nghe được hai mô hình Whisper nghe lại, hai từ trong mỗi cặp nghe ra khác nhau (`pair-check.json`); unit, integration, E2E ở khung 390px.
- **Còn thiếu:** giáo viên chưa rà soát nội dung; giọng đọc là giọng máy, chưa có người bản xứ hay giáo viên nghe lại; chưa thử trên điện thoại thật.
