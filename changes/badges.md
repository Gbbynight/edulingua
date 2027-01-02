---
type: minor
title: Bộ sưu tập huy hiệu và linh vật chú cáo
---
- Sáu huy hiệu, tính từ kết quả học thật của từng em: **Thử sức** (nộp đề thi thử đầu tiên), **Đều đặn** (học 7 ngày liên tiếp), **Kiên trì** (học đủ 30 ngày), **Chính xác** (ôn đúng 30 câu từng sai), **Khám phá** (luyện đủ 6 kĩ năng), **Đỉnh Mẫu Sơn** (xong cả bốn chặng).
- Kết quả có từ trước được tính luôn. Huy hiệu đã nhận thì không mất. Ngày học chỉ tính khi em có làm bài; mở xem hay tra từ thì không tính.
- Trang Hôm nay cho em biết còn mấy ngày nữa thì nhận huy hiệu Đều đặn.
- Linh vật mới của web là **chú cáo** đeo ba lô, quàng khăn thổ cẩm, thay bông hoa hồi ở bản đồ Hành trình, trang Hôm nay, đầu các trang luyện và trang báo lỗi. Hoa hồi giữ làm hoa văn huy hiệu, lịch tuần.
- Không có migration, không cần `db:update-content`.

## PROGRESS
- **Đã làm:** `lib/badges.ts`, `badge.service.ts`, `BadgeShelf`, `Fox` (ảnh AI do chủ dự án cung cấp, 20–59 KB); cập nhật `CLAUDE.md`, `docs/REQUIREMENTS-TRACEABILITY.md` theo phê duyệt của chủ dự án ngày 02/01/2027.
- **Đã kiểm tra:** unit (mốc, giữ huy hiệu), integration (dữ liệu thật, không tính xem trang là ngày học), E2E số huy hiệu qua từng chặng.
- **Rà soát độc lập:** không có lỗi bảo mật, phân quyền. Đã sửa: huy hiệu Khám phá, Đỉnh Mẫu Sơn có thể mất khi số liệu đổi; chỉ mở xem chủ đề cũng được tính ngày học; lời nhắc sai với em đã nhận huy hiệu từ lâu.
- **Còn thiếu:** chưa hiện ngày nhận; XP và thử thách chưa làm (chờ duyệt).
