---
type: patch
title: Trang Luyện nhiều màu, có tranh minh họa
---
- Trang Luyện có tranh ba bạn học nhóm ở đầu trang; mỗi phần luyện là một thẻ màu riêng, cả thẻ là vùng bấm.
- Chia hai nhóm cho dễ tìm: “Bài của thầy cô và ôn thi”, “Luyện từng phần”. Đủ mười mục, giữ nguyên tên, mô tả, số liệu và đường dẫn.
- Chú cáo cầm la bàn đứng ở thẻ Kiểm tra đầu vào (màn hình từ 768 px).
- Nút xác nhận thao tác quan trọng: khi lỗi mạng, con trỏ bàn phím luôn quay về nút để bấm lại (trước đây thỉnh thoảng mất).
- Không có migration, không cần `db:update-content`.

## PROGRESS
- **Đã làm:** thiết kế lại trang Luyện theo mẫu Word của chủ dự án; thành phần mới `PracticeCards`; tranh cắt từ mẫu (`public/images/student/luyen*.webp`).
- **Đã kiểm tra:** E2E mới `practice.mobile.spec.ts` ở 9 cỡ màn hình 320–1900 px (đủ mười lối vào đúng thứ tự, không tràn, tranh không đè chữ, tên lớp rất dài vẫn nằm trong thẻ). Rà soát độc lập: 3 điểm nhỏ về tương phản, giảm chuyển động và kiểm thử, đã sửa.
- **Còn thiếu:** tranh cắt từ ảnh mẫu rộng 664 px nên hơi mềm trên màn hình nét cao; có ảnh gốc thì thay. Trang Thư viện vẫn kiểu danh sách cũ.
