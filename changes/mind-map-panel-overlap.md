---
type: patch
title: Thẻ nghĩa không còn che sơ đồ mind map
---
- Trên máy tính và máy tính bảng, thẻ nghĩa nằm cạnh sơ đồ nên không che từ nào, kể cả màn hình thấp. Trên điện thoại, trang tự cuộn để ô em vừa chọn không nằm dưới thẻ.

## PROGRESS
- **Đã làm:** bố cục hai cột từ 768px, tự cuộn tới ô đang chọn. Không có migration, không cần `db:update-content`.
- **Đã kiểm tra:** E2E đo thẻ và từng ô ở 1366x600, 1024x600, 768x1024, 844x390, 390x844, 360x640; chữ không tràn ô ở 360, 390, 768, 1024px; rà soát độc lập, đã sửa ba lỗi tìm được.
- **Còn thiếu:** chưa thử trên điện thoại thật khi bàn phím đang mở.
