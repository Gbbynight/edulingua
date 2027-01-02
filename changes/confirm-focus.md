---
type: patch
title: Con trỏ quay về nút xác nhận sau khi lỗi mạng
---
- Nút xác nhận thao tác quan trọng (lưu trữ, xóa, khóa): khi lỗi mạng, con trỏ bàn phím luôn quay về nút để bấm lại; trước đây thỉnh thoảng bị mất.
- Không có migration, không cần `db:update-content`.

## PROGRESS
- **Đã làm:** đặt lại con trỏ trong effect sau khi nút mở khóa, thay cho requestAnimationFrame.
- **Đã kiểm tra:** E2E `confirm-action.spec.ts` chạy lặp 12 lần.
- **Còn thiếu:** không có.
