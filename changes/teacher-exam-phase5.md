---
type: patch
title: Đăng đề cho giáo viên: kiểm thử tổng, chữ trình chiếu lớn hơn trên TV
---
- Trình chiếu chữa bài: chữ tự lớn theo bề ngang màn hình, để học sinh ngồi cuối lớp đọc được trên TV. Trước đây chữ trên TV 4K vẫn chỉ bằng chữ trên máy tính. Nút A− và A+ vẫn dùng như cũ.
- Giáo viên mở đường dẫn bài của em chưa nộp thì về trang kết quả lớp, không còn gặp trang báo lỗi.
- Cập nhật thư viện `ws` lên bản đã vá hai lỗi bảo mật (thư viện đi kèm phần chấm giọng nói, hiện chưa bật).
- Không đổi cơ sở dữ liệu, không cần chạy lệnh cập nhật.

## PROGRESS
- **Đã làm:** Giai đoạn 5 của chức năng đăng đề: kiểm thử quyền truy cập, đề 105 câu, cả lớp 45 em cùng làm, màn hình từ máy tính bảng tới TV 4K, trợ năng, số lần bấm của giáo viên; kiểm thử Firefox, Safari, khổ iPhone trên GitHub.
- **Đã kiểm tra:** 4.487 kiểm thử đơn vị và tích hợp đạt; 25 kiểm thử trình duyệt của chức năng đăng đề đạt; lint, typecheck, build đạt; cả lớp 45 em cùng nộp đề 50 câu trên máy kiểm thử đủ bài, đúng điểm; rà soát độc lập không thấy lỗ hổng lộ đáp án.
- **Còn thiếu:** chưa thử trên điện thoại thật, TV thật, với giáo viên thật; chưa gọi AI thật (phần AI đang khóa).
