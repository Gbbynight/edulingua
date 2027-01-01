---
type: patch
title: Bộ đề 51–100 lớp 7
---
- HSG7-BD51 … HSG7-BD100 → Bộ đề 51 … 100 lớp 7: năm mươi đề, mỗi đề 60 câu trong 11 bài, 75 phút, 3 kĩ năng (Kiến thức ngôn ngữ, Đọc, Viết), có đáp án, giải thích, bản dịch và câu đọc mẫu. Chưa có phần Nghe.
- Không đổi mã ứng dụng. Không có migration, không cần `db:update-content`. Các đề chỉ hiện với học sinh sau khi quản trị viên nhập và phát hành.

## PROGRESS
- **Đã làm:** 50 đề theo dạng bài của đề 51–100 trong tài liệu giáo viên cung cấp; câu hỏi, bài đọc viết mới. Tổng số Bộ đề lớp 7 là 100.
- **Đã kiểm tra:** kiểm thử tự động (cấu trúc, đáp án mẫu, bản dịch, đáp án rải đều, không trùng câu với mọi đề đang có); rà soát độc lập (AI) ba lượt cả 3.000 câu, sửa 321 chỗ ở lượt 1, 99 chỗ ở lượt 2 và 64 chỗ ở lượt 3 (thêm đáp án đúng còn thiếu, thay phương án nhiễu có thể đúng, sửa câu sai sự thật); 500 câu phát âm, trọng âm đối chiếu với hai từ điển phát âm. Không thấy đáp án trắc nghiệm nào chọn sai.
- **Sau khi triển khai:** vào Quản trị › Đề HSG, nhập 50 file `HSG7-BD51.json` … `HSG7-BD100.json` trong `content/hsg7` rồi phát hành.
- **Còn thiếu:** giáo viên chưa rà soát chuyên môn; chưa có phần Nghe.
