---
type: minor
title: Phần Nghe cho 100 Bộ đề lớp 6
---
- Mỗi Bộ đề HSG lớp 6 (1–100) có thêm **2 bài nghe ngắn, 10 câu** ở đầu đề: nghe và chọn đáp án (6 câu), nghe và điền một từ hoặc một số (4 câu). Hội thoại hai người rất ngắn, đọc chậm, nghe hai lần; thời gian làm bài thêm 15 phút. Lời bài nghe viết mới, giọng máy đọc. Câu hỏi cũ giữ nguyên, chỉ đánh lại số thứ tự bài.
- Mục **Kĩ năng nghe** có thêm lớp 6: 200 bài nghe luyện theo 6 bước, chạm vào từ để xem nghĩa.
- Quản trị › Đề HSG: chọn nhiều file của các đề đã có thì **thêm phần Nghe cho tất cả trong một lượt** (trước đây phải làm từng đề). Chỉ làm khi mọi câu cũ trong file khớp hẳn với đề đang có; đề khác nội dung thì bỏ qua và báo rõ.
- Không có migration, không cần `db:update-content`. Sau khi lên bản mới, quản trị viên chọn 100 file `content/hsg6/HSG6-BD*.json` để thêm phần Nghe vào các đề đang phát hành.

## PROGRESS
- **Đã làm:** 200 bài nghe, 1.000 câu hỏi lớp 6 (lời, câu hỏi, câu dẫn chứng, lí do sai, bản dịch, từ mới), 200 file giọng đọc, mốc từng câu (`timings-6.json`), nghĩa từ mới (`glossary-6.json`, `senses-6.json`); thêm phần Nghe hàng loạt ở trang quản trị.
- **Đã kiểm tra:** hai lượt rà soát độc lập đọc đủ 100 bộ (sửa khoảng 50 chỗ: câu hỏi hai đáp án, lí do sai chưa đúng, bản dịch, tiếng Anh chưa tự nhiên), một lượt rà soát mã (sửa 10 chỗ); máy nhận dạng giọng nói nghe lại 200 file và so với lời; so 100 đề với bản cũ: câu cũ giống hệt, chỉ khác số thứ tự bài; test, build, E2E điện thoại 390px đạt.
- **Còn thiếu:** giọng đọc là giọng máy; chưa có giáo viên xác nhận chuyên môn. Chưa thêm phần Nghe vào 100 đề đang phát hành trên trang (làm sau khi lên bản mới).
