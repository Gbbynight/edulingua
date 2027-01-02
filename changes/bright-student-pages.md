---
type: minor
title: Trang Hôm nay và Hành trình sáng hơn, có tranh minh họa
---
- **Hành trình:** nền tranh bình minh Mẫu Sơn thay cho nền tối; đường mòn nối bốn chặng; mỗi chặng một thẻ màu có thanh tiến độ và lối vào riêng; sáu ô kĩ năng đổi sang màu nhạt.
- **Hôm nay:** tranh hai bạn học sinh; một việc nên làm trước; ba thẻ Ôn câu sai, Tuần này của em, Việc hôm nay; dải bốn chặng thu nhỏ; lối tắt có màu.
- Thẻ Smart Review chỉ nói về lượt ôn hôm nay, chọn 5, 10 hoặc 20 câu. Số liệu cả kho và lời báo câu tạm ẩn nằm ở trang Smart Review.
- Bài thầy cô giao sắp đến hạn được đưa lên trước; ô nhập thêm mã lớp thu gọn.
- Không có migration, không cần `db:update-content`.

## PROGRESS
- **Đã làm:** `TodayCards`, `ReviewTodayCard`, `JourneyMap`, `SkillPicker`, `weekDays`; bốn ảnh nén ở `public/images/student` (ảnh AI do chủ dự án cung cấp, 73–167 KB).
- **Đã kiểm tra:** unit; E2E nhãn bản đồ không đè nhau ở 320–1440 px qua từng chặng; các E2E liên quan trang Hôm nay.
- **Rà soát độc lập:** không có lỗi bảo mật, phân quyền. Đã sửa: nút chính bị cắt khi tên hoặc mô tả dài; thẻ đè lời chào trên máy tính bảng; số bài được giao đếm thiếu; mất lời báo "Đã tham gia lớp"; lời nhắn câu tạm ẩn và chuỗi ngày; số liệu bốn chặng tải sau nội dung chính. Thêm `e2e/today.mobile.spec.ts`.
- **Còn thiếu:** huy hiệu, trợ lý AI trong các bản tham khảo chưa làm (chờ duyệt phạm vi).
