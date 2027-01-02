---
type: patch
title: Hộp hỏi nộp bài luôn hiện trước mắt học sinh
---
- Bài thầy cô giao: bấm **Nộp bài** khi đang ở cuối trang thì hộp hỏi nộp bài hiện ngay dưới thanh đầu trang. Trước đây hộp nằm khuất trên đầu trang nên em tưởng nút không chạy.

## PROGRESS
- **Đã làm:** sửa vị trí hộp hỏi nộp bài ở trang làm đề của giáo viên. Không đổi CSDL, không cần `db:update-content`.
- **Đã kiểm tra:** làm và nộp đề mẫu 20 câu trên trang chạy thật (bản 0.37.0) bằng tài khoản học sinh giả lập, điểm 3,5/10 khớp cách tính tay; kiểm thử E2E điện thoại 390px cho lỗi này.
- **Còn thiếu:** chưa thử trên điện thoại thật.
