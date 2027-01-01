---
type: patch
title: Bộ đề 53–100 lớp 9
---
- HSG9-BD57 … HSG9-BD104 → Bộ đề 53 … 100 lớp 9: bốn mươi tám đề, mỗi đề 73 câu trong 11 bài, 105 phút, đủ 4 kĩ năng (Nghe, Kiến thức ngôn ngữ, Đọc, Viết), có đáp án, giải thích, bản dịch và câu đọc mẫu. Mỗi đề có 2 bài nghe giọng máy đọc.
- Trang Luyện nghe 6 bước thêm 96 bài: có mốc từng câu, chạm từ nào cũng có nghĩa (bổ sung 191 từ vào bảng nghĩa).
- Không có migration, không cần `db:update-content`. Các đề chỉ hiện với học sinh sau khi quản trị viên nhập và phát hành.

## PROGRESS
- **Đã làm:** 48 đề theo khuôn 73 câu của các Bộ đề lớp 9 đã có, điểm kiến thức theo tài liệu chủ dự án cung cấp; câu hỏi, 144 bài đọc và 96 bài nghe viết mới, không dùng bản thu trong sách. Tổng số Bộ đề lớp 9 là 100.
- **Đã kiểm tra:** kiểm thử tự động (cấu trúc, đáp án mẫu, bản dịch, câu trích đúng nguyên văn, lời nghe và file nghe, mốc câu, nghĩa của mọi từ trong bài nghe, không trùng câu với mọi đề đang có); rà soát độc lập (AI) ba lượt toàn bộ 48 đề: lượt 1 sửa 478 chỗ, lượt 2 sửa 189 chỗ, lượt 3 sửa 13 chỗ. Các sự kiện chính trong bài đọc, bài điền từ đã tra cứu trên mạng ở lượt 1 và 2; một số chi tiết phụ chưa tra được nguồn. Máy nhận dạng giọng nói nghe lại cả 96 file, lời khớp với đề.
- **Sau khi triển khai:** vào Quản trị › Đề HSG, nhập 48 file `HSG9-BD57.json` … `HSG9-BD104.json` trong `content/hsg9` rồi phát hành.
- **Còn thiếu:** giáo viên chưa rà soát chuyên môn; giọng nghe là giọng máy.
