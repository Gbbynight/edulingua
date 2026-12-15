# CHANGELOG

## [0.3.0] – 15/12/2026 – Giai đoạn 3: Nền tảng
### Thêm
- Next.js 16 + TypeScript + Tailwind v4; token Design System Adventure Path; font tự host (Be Vietnam Pro, Plus Jakarta Sans, JetBrains Mono, Noto Sans Mono cho IPA).
- PostgreSQL + Drizzle: 13 bảng (users, sessions, audit_logs, classes, class_members, assignments, speaking_topics, speaking_topic_levels, stories, exam_sets, dictionary_entries, notebook_entries, learning_activities), migration `0000_init`.
- Xác thực phiên cookie httpOnly + Argon2id, khóa tạm sau 5 lần sai, RBAC 3 vai trò, chống CSRF theo Origin, header bảo mật, nhật ký hệ thống.
- Trang: landing, đăng nhập, đăng ký, trang chủ học sinh, 4 hub phân hệ, chi tiết chủ đề nói, sổ tay, không gian giáo viên (lớp, giao bài), Admin (tài khoản, nhật ký, ma trận RBAC), forbidden, 404, privacy.
- 15 endpoint REST `/api/v1`.
- Seed: 5 tài khoản thử nghiệm, lớp mẫu, 3 chủ đề nói, 5 truyện (khung), 10 đề (khung), 125 mục từ điển.
- Script tải & nén ảnh Stitch (`npm run assets:fetch`); ảnh nhúng base64 → WebP.
- Kiểm thử: 34 unit, 10 integration, 17 E2E (desktop + mobile 390px).
- Tài liệu: CLAUDE.md, README, PROGRESS, docs/* (audit, traceability, architecture, plan, acceptance, test report, deployment).

### Điều chỉnh so với Stitch
Xem `docs/PROJECT-AUDIT.md` mục 3 (bỏ chọn vai trò khi đăng nhập, bỏ nút Google chưa cấu hình, thay truyện có bản quyền, bỏ số liệu cứng…).
