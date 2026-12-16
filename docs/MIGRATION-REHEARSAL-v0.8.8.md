# Diễn tập nâng cấp CSDL v0.8.7 → v0.8.8 (16/12/2026)

## Các bước
1. Tạo CSDL mới bằng **mã v0.8.7** (`git worktree` tại commit `ba27c7b`): `db:migrate` (9 migration) và `db:seed`. Kết quả: 5 tài khoản, 3.027 mục từ, 5 truyện.
2. Thêm dữ liệu "đang dùng":
   - tiến độ đọc của học sinh (3 câu, 95 giây);
   - một mục từ do giáo viên sửa (`edited_at`).
3. Chụp mã băm MD5 của toàn bộ bảng `users`, `dictionary_entries`, `stories`, `story_progress`.
4. Dùng **mã v0.8.8** chạy `db:migrate` (áp dụng 0009), rồi `db:update-content`.
5. Chụp lại mã băm.

## Kết quả
- Mã băm **giống hệt** trước/sau: `c63804c2db543de57f5f5a5f56d66a44`. Tài khoản, mục từ, truyện và tiến độ học sinh không đổi.
- Mục từ giáo viên đã sửa được giữ nguyên.
- 10 migration đã áp dụng. Thêm 122 bản dịch nháp (22 + 22 + 27 + 26 + 25 câu). 0 mốc thời gian (chưa có khóa Azure).
- Mã mới chạy trên CSDL **chưa** migrate: trang đọc vẫn hoạt động, chỉ không có bản dịch và không tô sáng theo từ (kiểm thử tích hợp `story-sync.test.ts`). Sửa bản dịch khi chưa migrate báo rõ `MIGRATION_PENDING`.
