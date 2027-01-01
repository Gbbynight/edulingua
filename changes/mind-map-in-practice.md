---
type: patch
title: Mind map từ vựng ra trang Luyện
---
- Trang Luyện có thêm mục "Từ vựng bằng mind map", nằm ngay dưới "Từ vựng theo chủ đề". Khi có sơ đồ đến hạn ôn, mục này báo số sơ đồ cần ôn hôm nay.
- Trang Từ vựng theo chủ đề bỏ khung lớn, chỉ còn một liên kết nhỏ ở cuối trang. Kết quả và lịch ôn của học sinh giữ nguyên.

## PROGRESS
- **Đã làm:** chuyển lối vào mind map từ trang Từ vựng theo chủ đề ra trang Luyện; địa chỉ trang và dữ liệu không đổi. Không có migration, không cần `db:update-content`.
- **Đã kiểm tra:** E2E `vocab-maps`, `vocab-maps-due` (báo sơ đồ đến hạn), `vocab-topics` trên điện thoại 390px.
- **Còn thiếu:** giáo viên rà soát nội dung sơ đồ.
