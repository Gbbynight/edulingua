# ARCHITECTURE – Kiến trúc kỹ thuật EduLingua 6–9

## 1. Lựa chọn công nghệ

| Lớp | Lựa chọn | Ưu điểm | Hạn chế | Lý do |
|---|---|---|---|---|
| Web (Frontend + BFF) | **Next.js 16 App Router, React 19, TypeScript strict** | SSR nhanh trên máy yếu (HTML render sẵn), Server Component đọc CSDL trực tiếp, một codebase cho UI + API | Phiên bản mới thay đổi nhanh (vd. `middleware` → `proxy`) | Đúng đề xuất; giảm JS gửi xuống thiết bị học sinh |
| Styling | **Tailwind CSS v4** + token Design System trong `globals.css` | Port trực tiếp class Stitch, CSS biên dịch nhỏ | Cú pháp v4 khác v3 | Giữ nguyên thị giác Stitch |
| API | Route Handlers `/api/v1/*` + lớp `api()` kiểm tra Origin/phiên/quyền | REST rõ ràng, dễ kiểm thử | Không realtime | Đủ cho MVP; realtime STT dùng WebSocket ở GĐ4 nếu cần |
| CSDL | **PostgreSQL 16** + **Drizzle ORM** + `pg` | SQL rõ ràng, migration SQL thuần, không cần binary engine | Ít "magic" hơn Prisma | Triển khai được trên VPS rẻ, không phụ thuộc tải binary |
| Xác thực | Phiên tự quản lý: token ngẫu nhiên 256-bit trong cookie httpOnly, DB lưu SHA-256; mật khẩu **Argon2id** | Thu hồi phiên tức thì (khóa tài khoản, đổi vai trò), không lộ token khi lộ DB | Phải tự bảo trì | Kiểm soát hoàn toàn, phù hợp yêu cầu bảo mật cho học sinh |
| Kiểm thử | Vitest (unit + integration trên PostgreSQL thật), Playwright (E2E desktop + mobile 390px) | Kiểm thử luồng thật, có kiểm tra phân quyền | E2E cần build trước | Theo yêu cầu mục X |
| Ảnh & font | WebP tự host, `@fontsource` | Không phụ thuộc CDN, nhẹ | Cần bước tải ảnh | Mạng yếu |
| Dịch vụ AI (GĐ4) | Service Python (FastAPI) riêng cho Pronunciation PoC + nhà cung cấp cloud qua adapter | Thư viện xử lý giọng nói mạnh ở Python | Thêm 1 dịch vụ | Chỉ thêm khi PoC chứng minh cần |
| Lưu file (GĐ4) | Ổ đĩa máy chủ/MinIO (S3-compatible), mã hóa AES-256-GCM trước khi lưu | Rẻ, có thể chuyển S3 | Cần sao lưu | BRD 6.1 |
| Ngoại tuyến (GĐ4) | IndexedDB lưu nháp bài làm + bản ghi âm, đồng bộ khi có mạng | Không mất bài | Phức tạp xung đột | BRD 6.1 |

## 2. Sơ đồ hệ thống

```
Trình duyệt (HS/GV/Admin)
   │  HTTPS, cookie el_session (httpOnly, SameSite=Lax, Secure)
   ▼
Reverse proxy (Nginx/Caddy) ── TLS, nén, cache tĩnh
   ▼
Next.js (Node 20+)
   ├─ src/proxy.ts ............ chặn sớm khi chưa có cookie (/student, /teacher, /admin)
   ├─ Server Components ....... requireRole() → services → PostgreSQL
   ├─ /api/v1/* ............... api({ permission }) → zod → services → PostgreSQL
   └─ services/* .............. nghiệp vụ, nhận db làm tham số (test được)
   ▼
PostgreSQL 16 ── sao lưu hằng ngày (pg_dump)
(GĐ4) AI Gateway: hàng đợi chấm bài, quota/HS/ngày, cache bài mẫu, fallback khi API lỗi
```

## 3. Cấu trúc thư mục

```
design/stitch-original/   Mã Stitch gốc (không sửa)
docs/                     Tài liệu dự án, docs/source = BRD & yêu cầu gốc
drizzle/                  Migration SQL
e2e/                      Playwright
scripts/                  migrate, seed, reset-db, fetch-stitch-assets
src/app/                  Route: / (landing), (auth)/login|register, student/*, exam/[attemptId] (phòng thi), teacher/*, admin/*, api/v1/*
src/components/           ui/, shell/, student/, teacher/, admin/, auth/
src/lib/                  rbac, validation (zod), learning (thuật toán thuần), nav, assets
src/server/               db (schema, client, seed), auth (password, session, current), services/*, http.ts
tests/unit, tests/integration
```

## 4. Mô hình dữ liệu (ERD – giai đoạn nền tảng)

```
users ─┬─< sessions
       ├─< audit_logs (actor_id)
       ├─< classes (teacher_id) ─┬─< class_members >── users (student_id)
       │                         └─< assignments (created_by → users)
       ├─< notebook_entries >── dictionary_entries
       └─< learning_activities
speaking_topics ─< speaking_topic_levels (band A1_A2 | B1_B2 | C1_C2, vocabulary jsonb)
stories, exam_sets   (khung học liệu, trạng thái DRAFT/IN_REVIEW/PUBLISHED/ARCHIVED)
exam_sets ─< exam_questions (MCQ | TEXT, answer jsonb – chỉ đọc ở server)
users ─< exam_attempts (IN_PROGRESS | SUBMITTED, answers, results, score, deadline_at do server đặt)
users ─< mistake_entries >── exam_questions (wrong_count, resolved)
```

Bảng chính: `users(role, status, grade, level, consent_accepted_at, guardian_email)`, `sessions(id = sha256(token), expires_at)`, `audit_logs(action, subject, meta)`, `classes(join_code unique)`, `assignments(module, resource_ref, due_at)`, `learning_activities(module, kind, activity_date)` – nguồn tính chuỗi ngày học.

Đã bổ sung (v0.4.0): `exam_questions`, `exam_attempts`, `mistake_entries`. Còn lại ở GĐ4: `speaking_attempts`, `recordings (encrypted_path, expires_at ≤ 12 tháng)`, `ai_jobs (status: QUEUED/PROCESSING/DONE/FAILED/NOT_CONFIGURED)`, `ai_scores`, `teacher_overrides`, `story_contents`, `placement_results`, `consent_records`, `deletion_requests`.

## 5. Danh mục API (v1)

| Phương thức & đường dẫn | Quyền | Mô tả |
|---|---|---|
| `POST /api/v1/auth/register` | công khai | Học sinh tự đăng ký (bắt buộc đồng ý dữ liệu, mã lớp tùy chọn) |
| `POST /api/v1/auth/login` | công khai | Đăng nhập; khóa 15 phút sau 5 lần sai; trả `redirectTo` theo vai trò |
| `POST /api/v1/auth/logout` | công khai | Hủy phiên |
| `GET /api/v1/auth/me` | đã đăng nhập | Người dùng + danh sách quyền |
| `GET /api/v1/health` | công khai | Trạng thái DB, cấu hình AI (không lộ khóa) |
| `GET /api/v1/student/dashboard` | `assignment.read_own` | Số liệu trang chủ học sinh |
| `POST /api/v1/classes/join` | `class.join` | Tham gia lớp bằng mã |
| `GET /api/v1/dictionary/search?q=&log=1` | `learning.use` | Tra từ (Anh/Việt) |
| `GET/POST/DELETE /api/v1/notebook` | `notebook.manage_own` | Sổ tay từ vựng |
| `POST /api/v1/notebook/review` | `notebook.manage_own` | Chấm thẻ flashcard Nhớ/Chưa nhớ |
| `POST /api/v1/exams/:code/attempts` | `exam.take` | Bắt đầu / tiếp tục lượt làm bài (409 nếu đề chưa mở) |
| `GET /api/v1/attempts/:id` | `exam.take` | Đề + bài làm (không kèm đáp án khi chưa nộp); 404 nếu không phải bài của mình |
| `PATCH /api/v1/attempts/:id` | `exam.take` | Tự lưu câu trả lời (409 TIME_UP / ALREADY_SUBMITTED) |
| `POST /api/v1/attempts/:id/submit` | `exam.take` | Nộp & chấm (gọi lại an toàn) |
| `GET /api/v1/mistakes` | `exam.take` | Kho câu làm sai (v0.13: câu đang cần ôn không kèm đáp án) |
| `GET /api/v1/review/summary`, `GET /api/v1/review/session`, `POST /api/v1/review/answer`, `GET /api/v1/review/similar`, `GET /api/v1/review/listen`, `POST /api/v1/review/reveal`, `POST /api/v1/review/enroll` | `exam.take` | Smart Review (v0.13) |
| `PUT /api/v1/teacher/questions/[id]/knowledge` | `question.tag` | Gắn nhãn kiến thức (v0.13) |
| `GET /api/v1/teacher/classes/:id/report?exam=CODE&format=json\|xlsx` | `report.export_own_class` | Kết quả đề của lớp; xlsx = tải Excel (404 nếu không phải lớp mình) |
| `GET /api/v1/teacher/classes/:id/attempts/:attemptId` | `grading.review_own_class` | Bài làm chi tiết của HS trong lớp |
| `GET/POST /api/v1/teacher/classes` | `class.manage_own` | Lớp của tôi / tạo lớp |
| `GET /api/v1/teacher/classes/:id` | `class.read_members_own` | Chi tiết lớp (404 nếu không phải lớp mình) |
| `POST /api/v1/teacher/classes/:id/assignments` | `assignment.manage_own_class` | Giao bài |
| `GET/POST /api/v1/admin/users` | `user.manage` | Danh sách / cấp tài khoản |
| `PATCH /api/v1/admin/users/:id` | `user.manage` | Đổi vai trò / khóa (thu hồi phiên; chặn tự khóa, chặn mất admin cuối) |
| `GET /api/v1/admin/audit-logs` | `audit.read` | Nhật ký |

Định dạng lỗi thống nhất: `{ "error": { "code", "message" (tiếng Việt), "details"? } }` với mã 400/401/403/404/409/413/422/429/500.

## 6. Ma trận phân quyền
Nguồn duy nhất: `src/lib/rbac.ts` (hiển thị trực tiếp ở `/admin`).

| Quyền | HS | GV | Admin |
|---|:-:|:-:|:-:|
| Dùng 4 phân hệ học tập | ✔ | ✔ | |
| Sổ tay cá nhân, tham gia lớp, xem bài được giao | ✔ | | |
| Làm bài thi thử, xem kết quả & kho câu sai của mình | ✔ | | |
| Quản lý lớp mình, xem học sinh lớp mình, giao bài | | ✔ | |
| Xem kết quả & bài làm, xuất Excel/PDF lớp mình (✔); duyệt/sửa điểm AI (GĐ4) | | ✔ | |
| Đề xuất học liệu | | ✔ | ✔ |
| Quản lý tài khoản, kiểm duyệt học liệu, nhật ký, giám sát hệ thống | | | ✔ |

Nguyên tắc: Admin **không** mặc định đọc bài làm/ghi âm học sinh (tối thiểu quyền).

## 7. Bảo mật
- Argon2id (m=19 MiB, t=2), so sánh thời gian tương đương khi tài khoản không tồn tại.
- Phiên: token 256-bit, chỉ lưu SHA-256; thu hồi khi khóa/đổi vai trò.
- CSRF: SameSite=Lax + kiểm tra `Origin` cho mọi POST/PUT/PATCH/DELETE.
- Header: CSP (không `unsafe-eval` ở production, `frame-ancestors 'none'`), X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy (micro chỉ cho chính site), HSTS (production).
- Chống open-redirect (`safeNextPath`), giới hạn kích thước JSON, validate zod mọi đầu vào.
- Nhật ký: đăng nhập, đăng nhập lỗi, đăng ký, tạo lớp, tham gia lớp, giao bài, thao tác admin.
- GĐ4: mã hóa bản ghi âm AES-256-GCM khi lưu; xóa tự động sau 12 tháng; dữ liệu gửi AI không kèm danh tính.

## 8. Kiến trúc AI (thiết kế cho GĐ4 – chưa triển khai)
Tách rõ 4 năng lực, mỗi năng lực một adapter và trạng thái riêng:
1. **TTS** – hiện dùng Web Speech API của trình duyệt (giọng máy, miễn phí, ghi rõ trên UI); GĐ4 thay bằng audio mẫu thu âm/TTS cloud có cache.
2. **STT** – chuyển giọng nói thành chữ (transcript), không dùng để chấm phát âm.
3. **Pronunciation Assessment** – chấm theo âm vị (GOP/forced alignment). Ứng viên PoC: Azure Pronunciation Assessment, SpeechSuper/SpeechAce, mô hình mở wav2vec2-phoneme + forced alignment tự host. Chọn sau khi đo độ trễ, độ chính xác trên giọng học sinh Việt, chi phí/1.000 lượt.
4. **LLM chấm Viết/Nói theo rubric** – chỉ cho phần tự luận; quota/HS/ngày; cache bài mẫu.

Khi chưa cấu hình hoặc lỗi: lưu bài → `ai_jobs.status = NOT_CONFIGURED | FAILED` → UI hiển thị "Chờ AI chấm"/"AI gặp lỗi, đã lưu bài" + nút thử lại; **không sinh điểm**. Điểm AI luôn cho giáo viên hiệu chỉnh.
