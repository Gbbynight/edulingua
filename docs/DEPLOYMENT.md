# DEPLOYMENT – Hướng dẫn triển khai lên máy chủ

## 1. Cấu hình đề xuất (máy chủ thử nghiệm cho giáo viên)
- VPS 2 vCPU / 4 GB RAM / 40 GB SSD, Ubuntu 24.04 (đủ cho giai đoạn nền tảng; đánh giá lại sau kiểm thử tải 500 HS ở GĐ5).
- Node.js 22 LTS, PostgreSQL 16, Nginx hoặc Caddy (HTTPS), PM2 hoặc systemd.

## 2. Cài đặt

```bash
# PostgreSQL
sudo -u postgres psql -c "CREATE USER edulingua WITH PASSWORD '<mat_khau_manh>';"
sudo -u postgres psql -c "CREATE DATABASE edulingua OWNER edulingua;"

# Mã nguồn
git clone <repo> /opt/edulingua && cd /opt/edulingua
npm ci
cp .env.example .env   # điền giá trị bên dưới
npm run db:migrate
SEED_DEMO_PASSWORD='<mat_khau_thu_nghiem>' npm run db:seed   # chỉ máy chủ thử nghiệm (chỉ thêm tài khoản còn thiếu)
# Production: KHÔNG tạo tài khoản mẫu – chỉ nạp học liệu: npm run db:update-content
npm run assets:fetch   # tải ảnh Stitch (hoặc commit sẵn public/images/stitch)
npm run build
```

`.env` production:
```
DATABASE_URL=postgres://edulingua:<mat_khau>@localhost:5432/edulingua
APP_URL=https://edulingua.<ten-mien>
COOKIE_SECURE=true
SESSION_TTL_HOURS=168
NODE_ENV=production
```

## 3. Chạy dịch vụ (systemd)

`/etc/systemd/system/edulingua.service`:
```ini
[Unit]
Description=EduLingua 6-9
After=network.target postgresql.service

[Service]
WorkingDirectory=/opt/edulingua
EnvironmentFile=/opt/edulingua/.env
ExecStart=/usr/bin/npx next start -p 3000
Restart=always
User=edulingua

[Install]
WantedBy=multi-user.target
```
`sudo systemctl enable --now edulingua`

## 4. Reverse proxy (Caddy – tự cấp HTTPS)
```
edulingua.<ten-mien> {
  encode zstd gzip
  reverse_proxy 127.0.0.1:3000
}
```
Nginx: nhớ chuyển `X-Forwarded-For`, `X-Forwarded-Host`, `Host` (dùng cho kiểm tra Origin và nhật ký IP).

## 5. Sao lưu
```bash
# /etc/cron.d/edulingua-backup – 2:00 sáng hằng ngày, giữ 14 bản
0 2 * * * postgres pg_dump -Fc edulingua > /var/backups/edulingua/$(date +\%F).dump && find /var/backups/edulingua -mtime +14 -delete
```
Khôi phục: `pg_restore -d edulingua --clean /var/backups/edulingua/<ngay>.dump`. Nên sao chép bản sao lưu ra máy chủ khác.

## 6. Cập nhật phiên bản (từ v0.8.4)
**Luôn theo thứ tự:** sao lưu → diễn tập trên bản sao → migration → cập nhật học liệu → triển khai mã mới. Chi tiết từng bước: [BACKUP-RESTORE.md](BACKUP-RESTORE.md).
```bash
pg_dump -Fc -n public -n drizzle "$DATABASE_URL" -f truoc-nang-cap-$(date +%F).dump   # 1. sao lưu
REHEARSAL_DATABASE_URL=<ban_sao> npm run db:migration-check                         # 2. diễn tập trên bản sao
git pull && npm ci && npm run db:migrate                                             # 3. migration (chỉ thêm cột/bảng)
npm run db:update-content:dry && npm run db:update-content                           # 4. xem trước → cập nhật học liệu
npm run build && sudo systemctl restart edulingua                                    # 5. triển khai mã mới
```
| Lệnh | Dùng khi | Đụng tới dữ liệu người dùng? |
|---|---|---|
| `db:migrate` | Có migration mới | Không (đã diễn tập: dữ liệu cũ giữ nguyên) |
| `db:update-content` (`:dry` = xem trước) | Cập nhật học liệu mẫu, dẫn chứng, sửa lỗi đã xác định | **Không** – chỉ thêm mục thiếu, điền ô trống, sửa lỗi khi còn nguyên bản cũ |
| `db:seed` | Chỉ máy dev/thử nghiệm | Chỉ **thêm** tài khoản/lớp mẫu còn thiếu – không sửa tài khoản đã có; bị chặn trên production nếu không đặt `SEED_DEMO_PASSWORD` |
| `db:reset` | Chỉ máy dev | **XÓA SẠCH** – không bao giờ chạy trên production. Từ v0.8.5 tự từ chối với máy chủ không cục bộ, dịch vụ CSDL trực tuyến, production/Vercel, hoặc khi có tài khoản thật |
| `db:migration-check` | Trước mỗi migration | Không – chạy trên **bản sao**; từ chối nếu bản sao trùng CSDL đang dùng (so định danh máy chủ) |
| `perf:seed` / `perf:api` | Đo hiệu năng | `perf:seed` xóa & tạo dữ liệu giả lập trên CSDL đo riêng (`PERF_DATABASE_URL`, có rào chắn); `perf:api` chỉ đọc + ghi tiến độ của tài khoản thử nghiệm |

## 6b. Xuất bản truyện mẫu (lần đầu)
Truyện mẫu có thể ở trạng thái **Bản nháp** và chưa xác nhận quyền sử dụng. Đăng nhập **Quản trị** → **Truyện** → ở từng truyện: đọc nguồn, đánh dấu ô **“Tôi xác nhận nhà trường có quyền sử dụng nội dung này…”** → **Xuất bản**. Học sinh thấy truyện ngay (Kho truyện: “Đã xuất bản” tăng lên).

## 7. Kiểm tra sau triển khai
- `curl https://<ten-mien>/api/v1/health` → `{"status":"ok","db":"ok",...}`
- Đăng nhập 3 vai trò thử nghiệm; kiểm tra header bảo mật (securityheaders.com).
- Đổi mật khẩu tài khoản thử nghiệm hoặc khóa chúng trước khi cho học sinh thật sử dụng.


## Triển khai trên Vercel – lưu ý hiệu năng & lưu trữ

**Chỉ `main` được đăng (từ v0.34.1):** `vercel.json` đặt `git.deploymentEnabled` để Vercel bỏ qua mọi nhánh khác `main`. Gói miễn phí giới hạn 100 lần đăng mỗi ngày cho cả tài khoản, và trước đây mỗi lần đẩy mã lên bất kỳ nhánh nào đều tính. PR không còn đường link xem thử; kiểm tra bằng CI và chạy trên máy (`npm run dev`). Không thay bằng "Ignored Build Step": bản bị bỏ qua theo cách đó [vẫn tính vào giới hạn](https://vercel.com/docs/project-configuration/project-settings#ignored-build-step). Nhánh tạo từ trước v0.34.1 cần ghép `main` mới nhất thì mới hết tự đăng.

> **Đo ngày 16/12/2026:** website trên Vercel đang chạy phiên bản **cũ hơn v0.8.2** (Vercel chưa tự triển khai từ GitHub) và mỗi truy vấn CSDL mất ~1,5 giây khi mở kết nối mới → xem [PERFORMANCE.md](PERFORMANCE.md). Trước khi triển khai v0.8.3 trở lên **phải chạy migration 0007 và 0008** (v0.8.5) (mã mới đọc cột mới) theo mục 6.

**Đặt máy chủ web cùng vùng với CSDL.** Mỗi trang cần 3–6 lượt truy vấn CSDL nối tiếp. Nếu hàm Vercel ở Mỹ (mặc định `iad1`) mà CSDL ở Singapore, mỗi lượt mất ~200 ms → mở phòng thi 1–2 giây, lần đầu (khởi động nguội) thêm ~1,5 giây. Kiểm tra nhanh: mở `/api/v1/health` – `dbLatencyMs` nên < 20 ms khi đã “ấm”.
- CSDL ở Singapore (khuyến nghị cho học sinh Việt Nam): Vercel → Project → Settings → Functions → **Function Region = Singapore (sin1)**, rồi Redeploy.
- Dùng chuỗi kết nối **pooler** của nhà cung cấp (Supabase cổng 6543 / Neon “pooled”) cho `DATABASE_URL`.

**Hướng dẫn từng bước:** [SETUP-SUPABASE-STORAGE.md](SETUP-SUPABASE-STORAGE.md) • [SETUP-AZURE-SPEECH.md](SETUP-AZURE-SPEECH.md)

**Lưu trữ file (từ v0.8.2):** Vercel không có ổ đĩa lâu dài → đặt `STORAGE_DRIVER=s3` và các biến `S3_*`. Ví dụ Supabase Storage (cùng dự án với CSDL):
1. Supabase → Storage → tạo bucket **riêng tư** `edulingua-files`.
2. Storage → Settings → S3 Connection: bật S3, tạo Access key.
3. Vercel → Settings → Environment Variables: `STORAGE_DRIVER=s3`, `S3_BUCKET=edulingua-files`, `S3_ENDPOINT=https://<project-ref>.storage.supabase.co/storage/v1/s3`, `S3_REGION=<vùng project>`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`, `S3_FORCE_PATH_STYLE=true` → Redeploy.
4. Mở trang Admin: dòng “Lưu trữ file” phải xanh; `/api/v1/health` có `"storage":{"driver":"s3","ok":true}`.
Nếu chưa cấu hình mà chạy trên Vercel, website báo lỗi rõ ràng khi tải audio/ghi âm thay vì âm thầm làm mất file.

Biến môi trường bắt buộc trên Vercel: `DATABASE_URL`, `APP_URL` (địa chỉ https của website), `COOKIE_SECURE=true`, `RECORDING_ENCRYPTION_KEY` (64 ký tự hex).
