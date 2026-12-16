# Biên bản diễn tập migration v0.8.3 (0007_reading_status_rubric) trên bản sao CSDL

Ngày: 16/12/2026 • Môi trường: PostgreSQL 16 (máy thử nghiệm) • Người thực hiện: nhóm phát triển
**Chưa thực hiện trên CSDL production** – chờ nhà trường đồng ý.

## 1. Tạo CSDL nguồn ở trạng thái v0.8.2
- Lấy đúng mã nguồn v0.8.2 (commit `581c035`/`f57272e`) chạy `db:migrate` (0000–0006) + `db:seed`.
- Phát sinh dữ liệu sử dụng **bằng chính các chức năng của v0.8.2**: học sinh đọc 12 câu truyện, 2 lượt bài tập (1 lượt có ghi âm kể lại), giáo viên nhận xét 4 sao; 1 bài thi HSG8-01 đã nộp (35 câu vào kho câu sai); 5 từ trong sổ tay + 1 lượt ôn; 1 bản ghi âm phát âm; 14 lượt hoạt động; 1 học sinh đã đổi mật khẩu; 3.027 mục từ.

## 2. Sao lưu → khôi phục
| Bước | Kết quả |
|---|---|
| `pg_dump -Fc --no-owner --no-privileges` | 226 KB, 0,09 giây |
| `pg_restore` sang CSDL mới | **23/23 bảng giống hệt** (số dòng + md5 toàn bộ dữ liệu từng bảng) |
| Chỉ `-n public -n drizzle` (cách dùng cho Supabase) | 23/23 bảng giống hệt; cảnh báo `schema "public" already exists` – vô hại |

## 3. `npm run db:migration-check` trên bản sao
```
Migration đã có trên bản sao: 7
Đã chạy 1 migration mới trong 7 ms
ai_usage_events 0→0 ✔ • assignments 1→1 ✔ • audit_logs 1→1 ✔ • class_members 1→1 ✔ • classes 1→1 ✔
dictionary_entries 3027→3027 ✔ • exam_attempts 1→1 ✔ • exam_question_groups 15→15 ✔ • exam_questions 66→66 ✔
exam_sets 10→10 ✔ • learning_activities 14→14 ✔ • mistake_entries 35→35 ✔ • notebook_entries 5→5 ✔ • sessions 0→0 ✔
speaking_topic_levels 9→9 ✔ • speaking_topics 3→3 ✔ • stories 5→5 ✔ • story_exercise_attempts 2→2 ✔
story_progress 3→3 ✔ • story_recordings 0→0 ✔ • users 5→5 ✔ • word_recordings 1→1 ✔
Cột mới: story_exercise_attempts.teacher_rubric, story_progress.opened_at, story_progress.seconds_spent, story_progress.last_active_at
✔ Không mất, không thay đổi dữ liệu cũ.
```
- `opened_at` được điền cho 3/3 dòng tiến độ cũ; `seconds_spent` = 0 (không bịa thời gian đọc trước đây).
- Mã v0.8.3 đọc dữ liệu cũ đúng: trạng thái “Đang đọc” (12 câu), 2 lượt làm; nhận xét 4 sao cũ hiển thị “4/5 sao (đánh giá trước v0.8.3)” (bổ sung ở v0.8.4).

## 4. `npm run db:update-content` trên bản sao (sau migration)
- Dry-run: liệt kê 5 truyện × 9 câu bổ sung dẫn chứng + 7 lỗi đã xác định; **dữ liệu toàn CSDL không đổi** (so `pg_dump`).
- Áp dụng: **14 bảng dữ liệu người dùng giống hệt trước khi cập nhật**; mật khẩu học sinh đã đổi giữ nguyên; thêm 1 dòng nhật ký `content.update`; vẫn 3.027 mục từ.
- Chạy lại lần 2: “Học liệu đã đầy đủ – không có thay đổi”.

## Kết luận
Migration 0007 và cập nhật học liệu **an toàn với dữ liệu hiện có**. Khi nhà trường đồng ý, làm theo `docs/BACKUP-RESTORE.md` (Phần B → C → D) trên production.
