---
type: patch
title: 200 bài Ngữ âm lớp 9
---
- Mục Phát âm, trọng âm lớp 9 thêm **200 bài, 1.000 câu**, chia 20 chuyên đề: 8 chuyên đề phát âm, 8 chuyên đề trọng âm và 4 chuyên đề "Vào đề" theo đúng cấu trúc phần Ngữ âm của đề HSG tỉnh Lạng Sơn (2 câu phát âm, 3 câu trọng âm).
- Câu nào cũng có phiên âm cả 4 từ, nghĩa, quy tắc và lý do từng phương án sai. 100 Bộ đề lớp 9 giữ nguyên.
- Không có migration, không cần `db:update-content`. Bài chỉ hiện với học sinh sau khi quản trị viên nhập 20 file HSG9-PA02 … PA21 và phát hành.

## PROGRESS
- **Đã làm:** 20 file chuyên đề, dựng từ `content/hsg9/src/phonetics.json`.
- **Đã kiểm tra:** đối chiếu phiên âm với nhiều từ điển, kiểm thử tự động từng câu (đúng một từ khác, dấu trọng âm khớp âm tiết), không trùng câu với các đề đã có. Hai lượt rà soát độc lập đọc đủ 1.000 câu: không có đáp án sai; đã sửa 5 phiên âm, hơn 30 nghĩa từ, lý do của một số từ và 26 quy tắc viết chưa chặt; thay 1 câu dễ tranh cãi và các từ nhấn khác nhau giữa Anh và Mỹ.
- **Còn thiếu:** giáo viên chưa rà soát; chưa nhập và phát hành trên trang.
