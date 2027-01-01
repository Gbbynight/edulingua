# Mốc câu cho chế độ Luyện nghe 6 bước

`timings.json` (lớp 9), `timings-8.json` (lớp 8; khối khác thêm tệp `timings-<lớp>.json` và khai báo ở `src/server/services/listening.service.ts`): mỗi bài nghe trong `public/audio/hsg<lớp>` một khóa (tên file không có `.mp3`), mỗi dòng là `[lượt nói, lời, bắt đầu, kết thúc]` tính bằng giây.

- Lời lấy nguyên từ `content/hsg<lớp>/*.json`. Lượt nói dài hơn 12 từ được tách ở chỗ hết câu và có nghỉ hơi.
- **Đổi lời bài nghe hoặc tạo lại file MP3 thì phải chạy lại** `src/align.py` (cách chạy ghi ở đầu file). Nếu quên, web tự ẩn bài có lời không khớp và `tests/unit/listening.test.ts` báo lỗi.
- Đề mới có phần Nghe: chạy lại để bài nghe có mặt ở trang Luyện nghe.
