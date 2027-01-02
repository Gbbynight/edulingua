---
type: patch
title: Bấm vào bài đang khóa thì quay lại bài thi dở
---
- Khi học sinh đang thi dở một đề, các bài luyện của đề đó (Kĩ năng nghe, Luyện nghe 6 bước và các kĩ năng khác, lớp 6 đến 9) vẫn khóa để không lộ đáp án, nhưng giờ ghi rõ **"Nộp bài xong sẽ luyện được"** và có dòng **Làm tiếp bài thi**: bấm vào là về đúng bài đang dở. Trước đây bấm vào không có gì xảy ra.
- Không đổi cách chấm, cách khóa hay kết quả. Không có migration, không cần `db:update-content`.

## PROGRESS
- **Đã làm:** thẻ bài bị khóa thành liên kết về phòng thi ở ba danh sách bài luyện.
- **Đã kiểm tra:** typecheck, lint, test, build; E2E điện thoại 390px bấm ổ khóa về đúng lượt thi ở cả ba danh sách.
- **Còn thiếu:** không.
