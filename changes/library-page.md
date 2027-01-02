---
type: patch
title: Trang Thư viện nhiều màu, có tranh minh họa
---
- Trang Thư viện có tranh hai bạn đọc sách ở đầu trang; năm mục là năm thẻ màu có hình nổi lớn (sách truyện, từ điển, sổ tay, máy tính bảng, chú cáo), cả thẻ là vùng bấm.
- Chưa có chặng Xứ Lạng nào được đăng thì không hiện “0/0 chặng”. Tên, mô tả, số liệu, thứ tự và đường dẫn khác giữ nguyên.
- Không có migration, không cần `db:update-content`.

## PROGRESS
- **Đã làm:** dùng chung `HubCards` cho Luyện và Thư viện (bỏ `HubList`), thêm `PictureCard`; tranh và hình tách từ mẫu Word của chủ dự án.
- **Đã kiểm tra:** E2E `practice.mobile.spec.ts` chạy cho cả hai trang ở 9 cỡ màn hình 320–1900 px (đủ lối vào, không tràn, tranh không đè chữ, chữ rất dài vẫn nằm trong thẻ, không chạm hình và mũi tên). Rà soát độc lập: chú cáo đè chữ ở màn hình nhỏ, đã sửa và thêm kiểm thử.
- **Còn thiếu:** tranh cắt từ ảnh mẫu nên hơi mềm trên màn hình nét cao; có ảnh gốc thì thay.
