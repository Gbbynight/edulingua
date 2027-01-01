---
type: patch
title: Luyện nghe tra được nghĩa mọi từ
---
- Luyện nghe 6 bước, bước "Nghe kèm lời": chạm vào từ nào trong 104 bài nghe cũng ra nghĩa. Trước đây khoảng một phần năm số từ báo "chưa có trong từ điển".
- Chạm vào dạng biến đổi ("made", "came", "children", "bigger") thì hiện từ gốc kèm ghi chú, ví dụ: "made" là quá khứ và phân từ hai (V3) của "make". Từ vừa có nghĩa riêng vừa là quá khứ ("left", "lost") có thêm ghi chú.
- Hơn 50 từ hay gặp trước đây chỉ hiện một nghĩa ít dùng nay hiện đủ nghĩa: "book" là quyển sách (trước chỉ có "đặt chỗ"), "ring" là gọi điện (trước chỉ có "nhẫn"), "like" là thích (trước chỉ có "giống như").
- Tên riêng, số đếm, số thứ tự và chữ cái được ghi rõ.
- Sửa lỗi tra nhầm từ gốc: "notes" ra "note" (trước ra "not"), "hated" ra "hate" (trước ra "hat"), "uses" ra "use" (trước ra "us").
- Bảng tra từ trong Kho truyện dùng chung nên cũng được bổ sung. Từ nằm ngoài từ điển Oxford 3000 thì chưa lưu vào sổ tay được.

## PROGRESS
- **Đã làm:** `content/listening/glossary.json` (nghĩa, phiên âm Anh – Anh của từ ngoài từ điển), `src/lib/word-forms.ts` (dạng bất quy tắc, so sánh, số), `content/listening/senses.json` (đủ nghĩa cho từ nhiều nghĩa), `src/lib/word-lookup.ts` (thứ tự tra). Không có migration, không cần `db:update-content`.
- **Đã kiểm tra:** `tests/unit/word-lookup.test.ts` chạm mọi từ của 104 bài nghe; đề mới có từ thiếu nghĩa thì kiểm thử này báo lỗi. Phiên âm đối chiếu với bộ từ điển mở ipa-dict (giọng Anh).
- **Còn thiếu:** sổ tay và trang Từ điển vẫn hiện nghĩa cũ của từ nhiều nghĩa, vì nghĩa đó nằm trong CSDL; nghĩa lấy theo từ, chưa chọn theo ngữ cảnh từng câu; giáo viên chưa rà soát.
