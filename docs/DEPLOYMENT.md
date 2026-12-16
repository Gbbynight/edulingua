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
SEED_DEMO_PASSWORD='<mat_khau_thu_nghiem>' npm run db:seed   # chỉ máy chủ thử nghiệm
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

## 6. Cập nhật phiên bản
```bash
git pull && npm ci && npm run db:migrate && npm run build && sudo systemctl restart edulingua
```

## 7. Kiểm tra sau triển khai
- `curl https://<ten-mien>/api/v1/health` → `{"status":"ok","db":"ok",...}`
- Đăng nhập 3 vai trò thử nghiệm; kiểm tra header bảo mật (securityheaders.com).
- Đổi mật khẩu tài khoản thử nghiệm hoặc khóa chúng trước khi cho học sinh thật sử dụng.


## Triển khai trên Vercel – lưu ý hiệu năng & lưu trữ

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
