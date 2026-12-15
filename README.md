# EduLingua 6–9 – Học tiếng Anh & Ôn luyện học sinh giỏi THCS

> Khám phá – Luyện tập – Tiến bộ – Chinh phục.

Website học tiếng Anh cho học sinh lớp 6–9, giáo viên và quản trị viên. Phiên bản hiện tại: **0.3.0 – Giai đoạn 3 (Nền tảng)**. Xem tiến độ chi tiết ở [PROGRESS.md](PROGRESS.md).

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
- **File lưu ở đâu**: thư mục `STORAGE_DIR` (mặc định `./storage`, không công khai qua URL). Cần sao lưu thư mục này cùng CSDL.
- **Bản ghi âm học sinh** được mã hóa AES-256-GCM bằng `RECORDING_ENCRYPTION_KEY` (`npm run setup` tự tạo). Mất khóa = không mở lại được bản ghi cũ – hãy cất khóa an toàn.
- **Chấm phát âm từng âm (kiểu ELSA)** cần Azure Speech – Pronunciation Assessment. Tạo tài nguyên *Speech* trên Azure, điền vào `.env`:
  ```
  AI_SPEECH_PROVIDER=azure
  AI_SPEECH_API_KEY=<khóa>
  AI_SPEECH_REGION=southeastasia
  ```
  Khi chưa điền, học sinh vẫn ghi âm, nghe lại và so với giọng mẫu; hệ thống báo “chưa cấu hình” và **không tạo điểm**. Cấu hình xong, bấm “Chấm lại” trên bản ghi cũ để chấm.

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
| `npm run db:migrate`, `db:seed`, `db:reset` | Migration / dữ liệu mẫu / làm lại CSDL dev |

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
- [CHANGELOG.md](CHANGELOG.md)
