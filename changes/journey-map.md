---
type: minor
title: Trang Hành trình mới – bốn chặng lên đỉnh Mẫu Sơn
---
- Trang **Hành trình** có bản đồ "Bốn chặng lên đỉnh Mẫu Sơn": Kiểm tra đầu vào, Ôn câu sai, Luyện kĩ năng, Thi thử. Linh vật Hồi đứng ở chặng em đang học; xong chặng nào thì chặng đó có dấu tích vàng.
- **Xong chặng khi:** làm xong bài đầu vào; ôn đúng 30 câu đã làm sai (có ít hơn 30 câu thì ôn hết); luyện mỗi kĩ năng ít nhất một bài; nộp một đề. Không chặng nào bị khóa, kết quả có từ trước vẫn được tính.
- Nút "Việc nên làm trước" nằm ngay màn hình đầu, dẫn thẳng tới việc của chặng đang học. Có lối tắt ôn nhanh 10 câu sai.
- Mục **Kĩ năng của em** thêm hàng nút chọn **Lớp 6, 7, 8, 9**: chọn một lần, sáu ô kĩ năng đều mở bài của lớp đó; trang nhớ lớp đã chọn trên thiết bị.
- Luyện từng câu (Phát âm, Kiến thức ngôn ngữ, Đọc, Viết) nay được ghi vào nhật ký học tập: tính vào chuỗi ngày học và chặng 3. Chỉ bấm xem đáp án thì không tính.
- Không có migration, không cần `db:update-content`.

## PROGRESS
- **Đã làm:** `lib/journey.ts` (quy tắc), `journey.service.ts` (số liệu thật), `JourneyMap`, `SkillPicker`; `exam-practice.service` ghi hoạt động `practice.answer`. Danh sách "Lộ trình đề xuất" kèm lý do không còn ở trang Hành trình, vẫn có ở trang Hôm nay.
- **Đã kiểm tra:** unit, integration (tách số liệu giữa hai học sinh), E2E từng chặng ở 320–1440 px: nhãn không đè nhau, không tràn.
- **Còn thiếu:** bài luyện từng câu Đọc, Viết, Phát âm làm trước bản này không được lưu nên không tính lại được. Chặng 2 khi kho có dưới 30 câu sai: nếu sau đó em làm sai thêm thì chặng này mở lại cho tới đủ 30 câu.
