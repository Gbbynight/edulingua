# Cấu hình Supabase Storage cho EduLingua trên Vercel (từng bước)

Vercel không có ổ đĩa lâu dài, nên audio truyện và bản ghi âm học sinh phải lưu ở **Object Storage**.
EduLingua dùng giao thức S3, Supabase Storage hỗ trợ giao thức này. Nếu CSDL đã ở Supabase thì dùng luôn cùng dự án.

> Khóa S3 của Supabase có **toàn quyền trên mọi bucket** và bỏ qua RLS → chỉ đặt ở biến môi trường máy chủ (Vercel), **không** đặt trong mã nguồn, không dùng biến `NEXT_PUBLIC_*`, không đưa lên GitHub.

## Bước 1 – Tạo bucket riêng tư
1. Đăng nhập https://supabase.com/dashboard → chọn dự án của trường.
2. Menu trái **Storage** → **New bucket**.
3. Tên: `edulingua-files` • **Public bucket: TẮT** (để riêng tư) → **Create**.
   Không cần tạo thư mục; EduLingua tự tạo `story-audio/` và `recordings/`.

## Bước 2 – Bật kết nối S3 và tạo khóa
1. **Storage** → **Configuration** (hoặc **Settings**) → mục **S3 Connection / S3 Configuration**.
2. Bật **Enable connection via S3 protocol** (nếu đang tắt).
3. Ghi lại 2 giá trị hiển thị trên trang:
   - **Endpoint**: dạng `https://<project-ref>.storage.supabase.co/storage/v1/s3`
     (nếu trang chỉ hiển thị `https://<project-ref>.supabase.co/storage/v1/s3` thì dùng đúng địa chỉ đó).
   - **Region**: vùng của dự án, ví dụ `ap-southeast-1`.
4. Mục **S3 Access Keys** → **New access key** → đặt mô tả `edulingua-vercel` → **Create**.
5. Sao chép **Access key ID** và **Secret access key** ngay (khóa bí mật chỉ hiện một lần).

## Bước 3 – Khai báo biến môi trường trên Vercel
Vercel → Project → **Settings** → **Environment Variables** → thêm (môi trường *Production*, và *Preview* nếu dùng):

| Tên biến | Giá trị |
|---|---|
| `STORAGE_DRIVER` | `s3` |
| `S3_BUCKET` | `edulingua-files` |
| `S3_ENDPOINT` | Endpoint ở Bước 2 |
| `S3_REGION` | Region ở Bước 2 |
| `S3_ACCESS_KEY_ID` | Access key ID |
| `S3_SECRET_ACCESS_KEY` | Secret access key |
| `S3_FORCE_PATH_STYLE` | `true` |
| `RECORDING_ENCRYPTION_KEY` | 64 ký tự hex – tạo bằng `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` |

Lưu ý `RECORDING_ENCRYPTION_KEY`: **cất giữ cẩn thận** (ví dụ trong két mật khẩu của trường). Mất khóa = không mở lại được các bản ghi đã lưu. Không đổi khóa khi đã có dữ liệu.

## Bước 4 – Triển khai lại và kiểm tra
1. Vercel → **Deployments** → **Redeploy** bản mới nhất.
2. Mở `https://<tên-miền>/api/v1/health` → phải thấy `"storage":{"driver":"s3","ok":true}`.
3. Đăng nhập Admin → trang Tổng quan: dòng **“Lưu trữ file”** màu xanh, ghi `Object Storage (S3) – bucket edulingua-files`.
4. Thử thật:
   - Giáo viên tải một truyện ngắn kèm file mp3 → Admin duyệt → học sinh mở truyện, bấm **Nghe đọc**, kéo thanh thời gian (tua) được.
   - Học sinh vào Từ điển → **Chạm để Nói** → ghi âm → nghe lại được. Trên Supabase (Storage → `edulingua-files` → `recordings/`) thấy file `.bin` – đây là file **đã mã hóa**, tải về không nghe được (đúng thiết kế).
5. Nếu lỗi: trang web hiện thông báo “Chưa cấu hình nơi lưu file…” → kiểm tra lại tên biến; lỗi `SignatureDoesNotMatch`/`InvalidAccessKeyId` → sai khóa hoặc sai Region; lỗi `NoSuchBucket` → sai tên bucket.

## Sao lưu định kỳ
Từ một máy có mã nguồn và file `.env` chứa các biến trên:
```
npm run storage:backup -- ./backup-2026-12-16
```
Lệnh tải mọi file được CSDL tham chiếu về thư mục (bản ghi vẫn mã hóa) kèm `manifest.json` (mã SHA-256). Sao lưu CSDL (Supabase → Database → Backups) cùng thời điểm. Khôi phục: `npm run storage:restore -- ./backup-2026-12-16`.

## Xóa dữ liệu & thời hạn lưu trữ
- Học sinh tự xóa bản ghi của mình trên giao diện; file trên Supabase bị xóa ngay.
- Bản ghi cũ hơn `RECORDING_RETENTION_DAYS` (mặc định 180 ngày) bị xóa khi chạy `npm run recordings:purge`. Trên Vercel có thể chạy lệnh này hằng ngày bằng GitHub Actions có lịch (cron) với các biến môi trường bí mật (Secrets) của repository.
