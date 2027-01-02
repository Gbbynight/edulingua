---
type: patch
title: Trang Thư viện nhiều màu, có tranh minh họa
---
- Trang Thư viện cùng phong cách với trang Luyện: tranh góc thư viện có chú cáo ở đầu trang, mỗi phần một thẻ màu, cả thẻ là vùng bấm.
- Chia hai nhóm: “Đọc và học từ”, “Tải về và bài đã nộp”. Giữ nguyên năm mục, tên, mô tả, số liệu và đường dẫn.
- Không có migration, không cần `db:update-content`.

## PROGRESS
- **Đã làm:** dùng chung `HubCards` cho Luyện và Thư viện (bỏ `HubList`); tranh tự vẽ bằng `design/student/thu-vien.py`, ghép chú cáo của chủ dự án.
- **Đã kiểm tra:** E2E `practice.mobile.spec.ts` chạy cho cả hai trang ở 9 cỡ màn hình 320–1900 px (đủ lối vào, không tràn, tranh không đè chữ, chữ rất dài vẫn nằm trong thẻ).
- **Còn thiếu:** không có.
