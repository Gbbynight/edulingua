# EduLingua 6–9 – Học tiếng Anh & Ôn luyện học sinh giỏi THCS

> Khám phá – Luyện tập – Tiến bộ – Chinh phục.

Website học tiếng Anh cho học sinh lớp 6–9, giáo viên và quản trị viên. Phiên bản hiện tại: **0.13.0** (Smart Review – ôn tập thông minh, khắc phục lỗi sai cá nhân hóa – xem [CHANGELOG.md](CHANGELOG.md)). Xem tiến độ chi tiết ở [PROGRESS.md](PROGRESS.md).

## Công nghệ
Next.js 16 (App Router) + React 19 + TypeScript • Tailwind CSS v4 • PostgreSQL 16 + Drizzle ORM • Argon2id • Vitest • Playwright. Chi tiết: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Cài đặt nhanh (máy phát triển)

Yêu cầu: Node.js ≥ 20.9, PostgreSQL ≥ 14.

```bash
# 1. Cài thư viện
npm install

# 2. Tạo tài khoản & CSDL PostgreSQL (file SQL có sẵn)
psql -U postgres -f database/create-database.sql

# 3+4. Tạo file .env, tạo bảng, nạp dữ liệu mẫu – một lệnh
npm run setup

# 5. Tải ảnh minh họa Stitch về máy chủ (khuyến nghị – xem mục "Ảnh minh họa")
npm run assets:fetch

# 6. Chạy
npm run dev               # http://localhost:3000 (chế độ phát triển – lần đầu mở mỗi trang sẽ chậm vài giây do biên dịch)

# Dùng thật / thử với học sinh: chạy bản đóng gói (nhanh hơn nhiều)
npm run build && npm start
```

## Kiểm thử tự động (GitHub Actions)
Mỗi lần đẩy mã lên `main` hoặc mở Pull Request, workflow `.github/workflows/ci.yml` chạy: lint, TypeScript, unit + integration (PostgreSQL 16 thật, S3 giả lập), build, E2E Playwright (desktop + mobile). Xem kết quả ở tab **Actions** của repository.

## Tài khoản thử nghiệm (dữ liệu giả lập)

Mật khẩu mặc định: `EduLingua@2026` (đổi bằng biến `SEED_DEMO_PASSWORD`; **không dùng ở production**).

| Vai trò | Email | Ghi chú |
|---|---|---|
| Quản trị viên | `admin@edulingua.local` | Admin Portal, RBAC, nhật ký |
| Giáo viên | `gv.lananh@edulingua.local` | Phụ trách lớp mẫu **8A1 – Đội tuyển HSG** (mã `HSG8A1EL`) |
| Giáo viên | `gv.quanghuy@edulingua.local` | Chưa có lớp – dùng để kiểm thử phạm vi dữ liệu |
| Học sinh lớp 8 | `hs.minhanh@edulingua.local` | Thuộc lớp 8A1, có 1 bài được giao |
| Học sinh lớp 6 | `hs.baokhang@edulingua.local` | Chưa thuộc lớp nào |

## Kho truyện: audio, ghi âm & chấm phát âm
- **Tải truyện**: giáo viên vào *Kho truyện* (`/teacher/stories`) dán nội dung, có thể kèm file audio đọc mẫu (mp3/m4a/ogg/wav ≤ 25 MB), khai báo nguồn gốc và xác nhận quyền sử dụng. Quản trị viên duyệt ở `/admin/stories`; học sinh chỉ đọc được truyện đã xuất bản. **Không tải sách/tạp chí có bản quyền khi chưa được phép.**
- **File lưu ở đâu** (`STORAGE_DRIVER`):
  - `local` (mặc định): thư mục `STORAGE_DIR` (`./storage`) trên máy chủ có ổ đĩa (VPS, máy trường).
  - `s3`: Object Storage tương thích S3 (Supabase Storage, Cloudflare R2, AWS S3…) – **bắt buộc khi chạy Vercel**. Tạo bucket **riêng tư**, điền `S3_*` trong `.env` / Vercel (xem `.env.example`). Trang Admin và `/api/v1/health` báo trạng thái lưu trữ.
  - File không có URL công khai; chỉ đọc qua API sau khi kiểm tra quyền. Bản ghi âm được mã hóa trước khi gửi lên bộ lưu trữ.
  - Sao lưu / khôi phục file: `npm run storage:backup -- <thư-mục>` / `npm run storage:restore -- <thư-mục>` (kèm sao lưu CSDL và cất giữ `RECORDING_ENCRYPTION_KEY`).
- **Bản ghi âm học sinh** được mã hóa AES-256-GCM bằng `RECORDING_ENCRYPTION_KEY` (`npm run setup` tự tạo). Mất khóa = không mở lại được bản ghi cũ – hãy cất khóa an toàn.
- **Chấm phát âm từng âm (kiểu ELSA)** cần Azure Speech – Pronunciation Assessment. Tạo tài nguyên *Speech* trên Azure, điền vào `.env`:
  ```
  AI_SPEECH_PROVIDER=azure
  AI_SPEECH_API_KEY=<khóa>
  AI_SPEECH_REGION=southeastasia
  ```
  Khi chưa điền, học sinh vẫn ghi âm, nghe lại và so với giọng mẫu; hệ thống báo “chưa cấu hình” và **không tạo điểm**. Cấu hình xong, bấm “Chấm lại” trên bản ghi cũ để chấm.
  Kiểm tra khóa thật trước khi dùng: `npm run azure:check -- mau.wav "The water was too low." en-US` (file WAV 16 kHz mono ghi giọng người đọc đúng câu).
- **Bài tập truyện**: mỗi truyện có 5 câu đọc hiểu, 4 câu từ vựng (chấm tự động) và phần kể lại (viết và/hoặc ghi âm – giáo viên nhận xét, đánh giá 1–5 sao). Giáo viên xem ở *Lớp → Kết quả đọc truyện*: tiến độ, nghe bản ghi đọc/kể lại của học sinh lớp mình (mỗi lần nghe đều ghi nhật ký).

## Smart Review – ôn tập thông minh (v0.13)
- Học sinh: thẻ "Ôn tập thông minh" ở Hôm nay; trang `/student/review` (lịch ôn 1–3–7–14–30 ngày, tab, bộ lọc, "Kiến thức em cần củng cố", luyện thêm câu tương tự từ bộ đề đã xuất bản). Kho câu sai cũ giữ nguyên.
- Giáo viên: *Đề HSG → Nhãn kiến thức* để gắn nhóm, chủ điểm cho câu hỏi; *Lớp → Phân tích lỗi sai* cho lớp mình.
- Thuật toán và ngưỡng: `docs/V0.13-ALGORITHM.md`. Triển khai CSDL (chạy migration trước khi merge): `docs/V0.13-DATABASE-MIGRATION.md`.

## Từ điển & quản lý từ vựng
- Học sinh: `/student/dictionary` – lọc CEFR/từ loại, tra Anh–Việt/Việt–Anh, gợi ý khi gõ, “Chạm để Nói” ở từng từ (cả trong Sổ tay và khi chạm từ trong truyện).
- Giáo viên `/teacher/vocabulary`, Quản trị `/admin/vocabulary`: thêm/sửa/duyệt từ, lọc thiếu dữ liệu, nhập/xuất Excel.
- Nhập Excel bằng lệnh: `npm run vocab:import -- file.xlsx [--errors-out loi.xlsx]`. Nguyên tắc: **chỉ điền ô trống, không ghi đè**, nhập lại không tạo trùng. Đối soát dữ liệu: `docs/VOCAB-DATA-AUDIT.md`; nguồn gốc: `docs/CONTENT-SOURCES.md`.
- Hạn mức chấm phát âm & lưu trữ (trong `.env`): `PRONUNCIATION_DAILY_LIMIT_PER_USER`, `PRONUNCIATION_MONTHLY_LIMIT`, `RECORDING_RETENTION_DAYS`. Đặt lịch chạy hằng ngày: `npm run recordings:purge` (vd. cron `0 2 * * *`).

## Ảnh minh họa
Ảnh 3D của Stitch được lưu trên `lh3.googleusercontent.com` (liên kết có thể hết hạn). Lệnh `npm run assets:fetch` tải ảnh về `public/images/stitch/` và nén sang WebP (nhẹ hơn ~95%, phù hợp mạng yếu). Khi chưa tải, website dùng tạm liên kết gốc; nếu ảnh lỗi, hiển thị khối màu của phân hệ thay vì ảnh vỡ. **Nên chạy sớm và commit thư mục ảnh.**

## Lệnh thường dùng

| Lệnh | Mục đích |
|---|---|
| `npm run dev` / `build` / `start` | Phát triển / đóng gói / chạy production |
| `npm run lint`, `npm run typecheck` | Kiểm tra mã |
| `npm test` | Unit + Integration (dùng `TEST_DATABASE_URL`, **xóa sạch** CSDL test) |
| `npm run test:e2e` | Playwright E2E (cần `npm run build` trước; tự khởi động server cổng 3100 trên CSDL test) |
| `npm run db:generate` | Sinh migration khi đổi `src/server/db/schema.ts` |
| `npm run db:migrate` | Chạy migration (sao lưu trước – `docs/BACKUP-RESTORE.md`) |
| `npm run db:migration-check` | Diễn tập migration trên **bản sao** CSDL (`REHEARSAL_DATABASE_URL`), chứng minh không mất dữ liệu |
| `npm run db:update-content:dry` / `db:update-content` | Xem trước / cập nhật học liệu – **không** đụng tài khoản, lớp, điểm, tiến độ, bản ghi âm, nội dung GV đã sửa |
| `npm run db:seed` (`db:seed:accounts`) | Máy dev: tài khoản & lớp mẫu (**chỉ thêm khi chưa có**) + học liệu |
| `npm run db:reset` | Xóa sạch & làm lại CSDL **dev** – tự từ chối nếu không phải CSDL thử nghiệm cục bộ chỉ có tài khoản `@edulingua.local` |
| `npm run perf:seed` | Tạo dữ liệu giả lập lớn (151 HS × 20 truyện × 3 lượt) trên CSDL đo riêng `PERF_DATABASE_URL` |
| `npm run perf:api -- <url>` | Đo thời gian thực tế từng API (trung vị, số truy vấn CSDL qua `Server-Timing`) |

Nếu máy đã có sẵn Chromium khác phiên bản Playwright: `PW_CHROMIUM_EXECUTABLE=/đường/dẫn/chrome npm run test:e2e`.

## Tài liệu
- [CLAUDE.md](CLAUDE.md) – nguyên tắc làm việc
- [PROGRESS.md](PROGRESS.md) – tiến độ & kết quả kiểm thử
- [docs/PROJECT-AUDIT.md](docs/PROJECT-AUDIT.md) – rà soát Stitch & tài nguyên
- [docs/REQUIREMENTS-TRACEABILITY.md](docs/REQUIREMENTS-TRACEABILITY.md) – đối chiếu BRD
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) – kiến trúc, ERD, API, ma trận quyền
- [docs/IMPLEMENTATION-PLAN.md](docs/IMPLEMENTATION-PLAN.md) – kế hoạch giai đoạn
- [docs/ACCEPTANCE-CRITERIA.md](docs/ACCEPTANCE-CRITERIA.md) – tiêu chí nghiệm thu
- [docs/TEST-REPORT.md](docs/TEST-REPORT.md) – báo cáo kiểm thử
- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) – triển khai máy chủ
- [docs/BACKUP-RESTORE.md](docs/BACKUP-RESTORE.md) – sao lưu, diễn tập & khôi phục CSDL trước migration
- [docs/PERFORMANCE.md](docs/PERFORMANCE.md) – tốc độ trên Vercel: số liệu đo & cách khắc phục
- [docs/SETUP-SUPABASE-STORAGE.md](docs/SETUP-SUPABASE-STORAGE.md) – cấu hình lưu trữ file trên Vercel (từng bước)
- [docs/SETUP-AZURE-SPEECH.md](docs/SETUP-AZURE-SPEECH.md) – cấu hình chấm phát âm Azure (từng bước)
- [CHANGELOG.md](CHANGELOG.md)
