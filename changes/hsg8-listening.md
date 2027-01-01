---
type: minor
title: Phần Nghe cho 100 Bộ đề HSG lớp 8
---
- Cả 100 Bộ đề học sinh giỏi lớp 8 có thêm phần Nghe: 2 bài, 11 câu (chọn đáp án và điền từ), lời viết mới, giọng Anh Anh do máy đọc. Mức dễ hơn lớp 9: bài ngắn hơn, đọc chậm hơn, từ vựng lớp 8. Thời gian làm bài tăng từ 75 lên 85 phút.
- 200 bài nghe này cũng có ở mục Kĩ năng nghe lớp 8 và Luyện nghe 6 bước (nghe kèm lời, chép từng câu, chạm vào từ để xem nghĩa).
- Trang Luyện nghe 6 bước có nút chọn lớp.
- Không đổi cơ sở dữ liệu. Sau khi lên trang phải nhập lại 100 file `content/hsg8/*.json` ở Quản trị > Đề HSG để thêm câu nghe; câu cũ và kết quả của học sinh giữ nguyên.

## PROGRESS
- **Đã làm:** soạn 200 bài nghe, 1.100 câu hỏi cho HSG8-BD01 đến BD100; 200 file MP3; mốc câu `content/listening/timings-8.json`; bảng nghĩa từ `glossary-8.json`; nút chọn lớp ở trang Luyện nghe.
- **Đã kiểm tra:** giải lại độc lập cả 1.100 câu chỉ từ lời bài nghe, khớp đáp án 100%; máy nhận dạng nghe lại 200 file và đối chiếu với lời; kiểm thử đơn vị, tích hợp, E2E.
- **Còn thiếu:** giáo viên chưa rà soát chuyên môn; chưa có người nghe trọn 200 file; chưa thử trên điện thoại thật.
