# Biên bản diễn tập migration v0.8.5 (0008_progress_stages_edited) trên bản sao CSDL

Ngày: 16/12/2026 • PostgreSQL 16 (máy thử nghiệm) • **Chưa thực hiện trên CSDL production** – chờ nhà trường đồng ý.

## Migration 0008 làm gì
- `story_progress.sentences_listened` (mảng số, mặc định rỗng) – tách “đã nghe đọc mẫu” khỏi “đã xem”.
- `dictionary_entries.edited_at`, `edited_by` – đánh dấu mục giáo viên/quản trị sửa tay.
- **Điền bù** `edited_at/edited_by` cho mục đã tạo/sửa trước v0.8.5 theo nhật ký `audit_logs` (`vocab.create`, `vocab.update`) và mục có nguồn `manual` → cập nhật học liệu không điền lại ô họ đã cố ý xóa.
- Không xóa, không sửa dữ liệu cũ nào khác.

## Diễn tập
1. Dựng CSDL bằng **đúng mã v0.8.4** (commit `ef8e9f3`): migrate 0000–0007 + seed; phát sinh dữ liệu bằng chính chức năng v0.8.4 – đọc 10 câu, thời gian đọc, nộp bài tập (có ghi âm kể lại) và giáo viên chấm rubric; **giáo viên xóa trắng ví dụ của 1 mục từ, quản trị sửa nghĩa 1 mục, giáo viên tạo 1 mục mới**; 3.028 mục từ.
2. `pg_dump -Fc -n public -n drizzle` → `pg_restore` sang CSDL mới (bản sao).
3. Kiểm tra rào chắn: đặt `REHEARSAL_DATABASE_URL` = CSDL gốc nhưng viết khác (`127.0.0.1` thay `localhost`, thêm tham số) → **bị từ chối**: “trỏ CÙNG cơ sở dữ liệu … (cùng định danh máy chủ)”. (v0.8.4 chỉ so chuỗi kết nối nên sẽ cho chạy.)
4. `npm run db:migration-check` trên bản sao:
```
Đã xác nhận bản sao là CSDL khác (định danh system_identifier + tên CSDL "reh84_copy").
Migration đã có trên bản sao: 8 • Đã chạy 1 migration mới trong 14 ms
22/22 bảng: số dòng không đổi, mã băm từng cột cũ ✔ giữ nguyên
Cột mới: dictionary_entries.edited_at, dictionary_entries.edited_by, story_progress.sentences_listened
✔ Không mất, không thay đổi dữ liệu cũ.
```
5. Điền bù: đúng **3/3 mục** do giáo viên/quản trị tạo/sửa được đánh dấu, không mục nào khác.
6. `npm run db:update-content` trên bản sao: “Học liệu đã đầy đủ – không có thay đổi”; mục giáo viên đã xóa trắng ví dụ **vẫn trống** (v0.8.4 sẽ điền lại – đã chứng minh bằng kiểm thử); **14 bảng dữ liệu người dùng giống hệt** trước khi chạy.

## Thứ tự nâng cấp production (từ v0.8.3 trở về trước)
Sao lưu → diễn tập trên bản sao → `npm run db:migrate` (áp dụng 0007 và 0008) → `npm run db:update-content:dry` → `npm run db:update-content` → triển khai mã v0.8.5. Chi tiết: `docs/BACKUP-RESTORE.md`.
