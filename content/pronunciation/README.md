# Học phát âm

24 bài trong mục **Luyện → Học phát âm** (`/student/practice/sounds`), giọng Anh – Anh.

- `src/*.txt`: nguồn soạn bài, mỗi chặng một tệp. Chỉ sửa ở đây.
- `src/build.py`: dựng `lessons.json`, tự tính đáp án và lời giải thích từ phiên âm, báo lỗi khi một câu không có đúng một đáp án hoặc một từ có hai phiên âm.
- `src/make_audio.py`: tạo file nghe ở `public/audio/pronunciation`, ghi `src/audio-check.json` (kết quả nghe lại lượt đầu).
- `src/refine_audio.py`: đọc lại những từ khó và chấm lần cuối. `src/pair-check.json` là điểm của các file đang dùng: [chênh với từ dễ nhầm, log xác suất của chính từ đó].

## Khi sửa nội dung

1. Sửa tệp `src/*.txt`.
2. Chạy `python3 content/pronunciation/src/build.py` (thêm đường dẫn `britfone.main.3.0.1.csv` để đối chiếu phiên âm với từ điển Britfone, giấy phép MIT).
3. Từ hoặc câu mới, hay phiên âm đã đổi: xóa file mp3 cũ, chạy `make_audio.py`, rồi `refine_audio.py … --check`. Từ có điểm chênh dưới 1 thì chạy `refine_audio.py` cho riêng từ đó; vẫn thấp thì đổi sang cặp từ khác, đừng để học sinh nghe phải từ lẫn nhau. Kiểm thử `tests/unit/pronunciation-lessons.test.ts` báo lỗi nếu thiếu file nghe.

## Giọng đọc

Kokoro-82M (Apache-2.0), giọng `bf_isabella`. Từ được đọc từ chính phiên âm trong bài, rồi Whisper nghe lại và chọn bản nhận ra đúng. Đây là giọng máy, không phải bản thu của người bản xứ.
Hai từ trong một cặp phải nghe ra khác nhau vì phần Thử tai chấm theo file này.
