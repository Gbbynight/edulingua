---
type: minor
title: Học từ vựng bằng mind map, phần họ từ
---
- Mục Từ vựng có thêm **Học bằng mind map**: 113 sơ đồ họ từ, 587 từ, trong đó 343 từ thuộc danh sách Oxford 3000. Mỗi sơ đồ có từ gốc ở giữa và 3 đến 8 từ cùng họ xung quanh, kèm phiên âm, nghĩa, câu ví dụ và ghi nhớ.
- Học theo các bước: xem sơ đồ và nghe đọc, điền lại khi từ bị che, đặt từ vào câu (máy chủ chấm), rồi web nhắc ôn sau 1, 3, 7, 14, 30 ngày.

## PROGRESS
- **Đã làm:** dữ liệu ở `content/vocab/maps`, trang `/student/vocab/so-do`, API `/api/v1/vocab-maps/[slug]`. Không có migration, không cần `db:update-content`.
- **Đã kiểm tra:** phiên âm đối chiếu tự động với từ điển ipa-dict (en_UK), chỗ khác nhau đã xem từng từ.
- **Còn thiếu:** giáo viên chưa rà soát nội dung; sơ đồ theo chủ đề và cùng vần làm ở các phần sau.
