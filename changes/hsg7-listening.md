---
type: minor
title: Phần Nghe cho 100 Bộ đề HSG lớp 7
---

- **Bộ đề lớp 7 có phần Nghe:** mỗi đề thêm 2 bài ở đầu đề, gồm một hội thoại (5 câu chọn đáp án) và một bài điền từ (5 chỗ trống). Mỗi đề nay có 70 câu, 85 phút, đủ 4 kĩ năng.
- **Mục Kĩ năng nghe lớp 7:** 200 bài nghe của các Bộ đề cũng luyện được theo 6 bước: nghe kèm lời, chạm từ xem nghĩa, chép từng câu, đổi tốc độ.
- 200 bài viết mới, giọng máy đọc chậm; mỗi câu có dẫn chứng trong bài, lí do sai của từng phương án và bản dịch.

## PROGRESS

- Không đổi CSDL, không cần `db:update-content`. **Bộ đề đã có trên trang phải nhập lại 100 file `content/hsg7/HSG7-BD*.json`** ở Quản trị › Đề HSG để thêm phần Nghe (chọn cả 100 file một lượt); câu cũ và kết quả cũ giữ nguyên. Đề đang có học sinh làm dở thì đợi nộp bài xong mới thêm được.
- Mốc từng câu lấy thẳng lúc ghép file nghe (`content/hsg7/src/make_audio.py`), không qua máy nhận dạng giọng nói. Lớp 7 dùng tệp riêng `timings-7.json`, `glossary-7.json`, `senses-7.json`.
- Kiểm thử: `tests/unit/listening-7.test.ts` (cấu trúc, dẫn chứng có trong lời, mốc khớp file, từ nào cũng có nghĩa), `tests/unit/hsg7-content.test.ts` (không trùng câu với các khối khác), `e2e/hsg7-listening.mobile.spec.ts` (thêm phần Nghe cho đề đã phát hành, rồi làm ở cả hai nơi, 390px).
- Còn thiếu: chưa có xác nhận rà soát chuyên môn của giáo viên.
