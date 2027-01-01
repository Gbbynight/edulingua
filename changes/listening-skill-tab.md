---
type: minor
title: Mục Kĩ năng nghe
---
- Trang Ôn luyện HSG có thêm nút **Kĩ năng nghe**, đặt song song với Phát âm, Kiến thức ngôn ngữ, Đọc, Viết. Mục này gom 200 bài nghe của 100 Bộ đề lớp 9 theo hai dạng (nghe chọn đáp án, nghe điền từ), bấm vào là luyện 6 bước.
- Bộ đề giữ nguyên: không sao chép, không sửa câu hỏi, file nghe, số lần nghe, giờ làm hay cách chấm. Đang thi dở đề nào thì bài nghe của đề đó khóa.
- Khối chưa có bài nghe (lớp 6, 7, 8, Ôn thi vào 10) thì ẩn nút, có bài là nút tự hiện. Không có migration, không cần `db:update-content`.

## PROGRESS
- **Đã làm:** nút và danh sách Kĩ năng nghe, đọc từ bài nghe sẵn có trong Bộ đề.
- **Đã kiểm tra:** typecheck, lint, kiểm thử đơn vị và tích hợp, E2E ở 390 px; phần Nghe, chấm điểm và xếp loại Bộ đề không bị sửa dòng nào. Rà soát độc lập: 1 lỗi (số trên nút có thể lệch danh sách khi lời bài nghe khác file mốc) và 3 góp ý nhỏ, đã sửa.
- **Còn thiếu:** lớp 6, 7, 8 và Ôn thi vào 10 chưa có bài nghe.
