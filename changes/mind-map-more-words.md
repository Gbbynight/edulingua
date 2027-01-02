---
type: minor
title: Mind map từ vựng thêm 88 chủ đề, lọc mức dễ, vừa, khó
---
- Mind map từ vựng thêm 88 sơ đồ chủ đề hay gặp trong đề thi: môi trường, sức khỏe, công nghệ, giáo dục, cảm xúc và đời sống. Cả ba kiểu hiện có 325 sơ đồ, khoảng 2.100 từ.
- Danh sách sơ đồ có nút lọc **Dễ, Vừa, Khó**. Kết quả học và lịch ôn cũ giữ nguyên.
- Gần 390 từ trong mind map chưa có ở **Từ điển** nay được thêm vào, có phiên âm, nghĩa và câu ví dụ, chờ giáo viên duyệt.
- "Họ từ" đổi tên thành **"Từ cùng gốc"** ở mind map và Từ vựng theo chủ đề, để không đọc nhầm thành "học từ".

## PROGRESS
- **Đã làm:** 88 sơ đồ chủ đề mới (`content/vocab/maps/src/topic4.txt` đến `topic6.txt`), lọc theo mức (`?muc=`), từ ngoài Oxford ghi vào `src/server/db/seed-data/mind-map-words.json`, đổi chữ "Họ từ" thành "Từ cùng gốc" (cả hai câu trong bài ngữ âm HSG9-PA01). Nhập Excel nhận ô trình độ để trống. Không có migration. Cần `db:update-content` để từ mới vào Từ điển trên trang chạy thật; lệnh chỉ thêm mục thiếu.
- **Đã kiểm tra:** kiểm thử tự động, phiên âm đối chiếu từ điển máy, rà soát độc lập nội dung và mã.
- **Còn thiếu:** giáo viên chưa rà soát; chưa thử trên điện thoại thật.
