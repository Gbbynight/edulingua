---
type: patch
title: Nhập hàng loạt phần Nghe lớp 7
---

- **100 file Bộ đề lớp 7** nhập được phần Nghe bằng cách chọn nhiều file một lượt, như lớp 6 và lớp 8. Trước đó trang bỏ qua vì ghi chú nguồn trong file khác với đề đang có.

## PROGRESS

- Không đổi CSDL, không cần `db:update-content`. Ghi chú nguồn trong `content/hsg7/HSG7-BD*.json` trở lại như đề đã phát hành; `listening7.py` không sửa ghi chú này nữa. Câu hỏi, lời bài nghe, file nghe không đổi.
- 100 Bộ đề lớp 7 trên trang đã được nhập phần Nghe (02/01/2027).
- `tests/unit/hsg7-content.test.ts` kiểm tra ghi chú nguồn giữ nguyên.
