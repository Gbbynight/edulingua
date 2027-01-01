# Mốc câu cho chế độ Luyện nghe 6 bước

`timings.json`: mỗi bài nghe trong `public/audio/hsg9` một khóa (tên file không có `.mp3`), mỗi dòng là `[lượt nói, lời, bắt đầu, kết thúc]` tính bằng giây.

- Lời lấy nguyên từ `content/hsg9/*.json`. Lượt nói dài hơn 12 từ được tách ở chỗ hết câu và có nghỉ hơi.
- **Đổi lời bài nghe hoặc tạo lại file MP3 thì phải chạy lại** `src/align.py` (cách chạy ghi ở đầu file). Nếu quên, web tự ẩn bài có lời không khớp và `tests/unit/listening.test.ts` báo lỗi.
- Đề mới có phần Nghe: chạy lại để bài nghe có mặt ở trang Luyện nghe.
- Lớp 7: mốc ở `timings-7.json`, do `content/hsg7/src/make_audio.py` ghi thẳng lúc ghép câu, không dùng `align.py`. Nghĩa của từ thêm cho lớp 7 ở `glossary-7.json`, `senses-7.json`.
