---
type: minor
title: 60 bộ đề mới ôn thi vào 10 (Bộ đề 41 đến 100)
---
- Thêm Bộ đề 41 đến 100 ở nhánh Ôn thi vào 10 THPT, soạn mới theo ma trận và bảng đặc tả 2026–2027 của tỉnh Lạng Sơn: mỗi đề 40 câu, 60 phút, 32 câu trắc nghiệm và 8 câu tự viết, có giải thích từng câu. 40 đề sát mức đề chính thức, 20 đề nhỉnh hơn một chút (mức Vận dụng).

## PROGRESS
- **Đã làm:** soạn V10-BD41 đến V10-BD100. Bộ đề 43–100 viết bằng tệp chữ `content/vao10/src/sets/`, tạo JSON bằng `kit10_txt.py`.
- **Đã kiểm tra:** kiểm thử tự động của nhánh vào 10; so câu gần giống với đề vào 10 cũ và đề HSG 6–9, thay khoảng 80 câu; một lượt giải độc lập cả 60 đề khi chưa xem đáp án, sửa các câu có thể có hai đáp án, lời giải và cách viết được chấp nhận; một lượt giải lại riêng các câu đã sửa.
- **Còn thiếu:** giáo viên chưa duyệt. Không có migration, không cần `db:update-content`; sau khi gộp phải nhập và phát hành 60 đề ở trang `/admin/hsg`.
