# Hướng dẫn cấu hình Supabase Storage cho EduLingua (dành cho người không chuyên)

**Mục đích:** để audio truyện và bản ghi âm của học sinh **được lưu lâu dài**. Vercel (nơi chạy website) không có ổ cứng cố định – file lưu trên đó sẽ mất. Vì vậy cần một "kho file" riêng: **Supabase Storage**.
**Thời gian:** khoảng 20 phút. **Chi phí:** gói Free của Supabase có dung lượng lưu file miễn phí giới hạn (xem bảng giá Supabase trước khi dùng nhiều).

## Giải thích vài từ
| Từ | Nghĩa |
|---|---|
| Bucket | Một "thư mục lớn" trong kho file |
| Access key / Secret key | Cặp "tên đăng nhập + mật khẩu" để website ghi file vào kho. **Tuyệt mật** |
| Biến môi trường (Environment Variable) | Ô cấu hình bí mật trên Vercel – website đọc được, người ngoài không thấy |
| Redeploy | Khởi động lại website để nhận cấu hình mới |

## Chuẩn bị
- [ ] Tài khoản Supabase đang chứa CSDL EduLingua (đăng nhập https://supabase.com/dashboard)
- [ ] Tài khoản Vercel quản lý website EduLingua
- [ ] Một file ghi chép **cá nhân** (không chia sẻ) để chép tạm 6 giá trị ở bảng dưới

| # | Giá trị | Lấy ở bước | Ghi vào đây |
|---|---|---|---|
| 1 | Tên bucket | 1 | `edulingua-files` |
| 2 | Endpoint | 2 | |
| 3 | Region | 2 | |
| 4 | Access key ID | 2 | |
| 5 | Secret access key | 2 | |
| 6 | Khóa mã hóa bản ghi | 3 | |

---

## Bước 1 – Tạo bucket (kho chứa) riêng tư
1. Mở https://supabase.com/dashboard → bấm vào dự án EduLingua.
2. Menu bên trái → biểu tượng **Storage**.
3. Bấm **New bucket**.
4. **Name**: gõ `edulingua-files`.
5. **Public bucket**: để **TẮT** (rất quan trọng – bản ghi giọng nói học sinh không được công khai).
6. Bấm **Create bucket** (hoặc **Save**).

✅ Kiểm tra: danh sách bucket có `edulingua-files`, không có nhãn "Public".

## Bước 2 – Lấy địa chỉ và cặp khóa S3
1. Vẫn trong **Storage** → tìm mục **Settings** / **Configuration** của Storage → phần **S3 Connection** (hoặc **S3 Configuration**).
2. Nếu thấy công tắc **Enable connection via S3 protocol** đang tắt → bật lên, bấm **Save**.
3. Chép **Endpoint** vào ô #2. Dạng: `https://<mã-dự-án>.storage.supabase.co/storage/v1/s3` (nếu trang hiển thị dạng `https://<mã-dự-án>.supabase.co/storage/v1/s3` thì chép đúng như vậy).
4. Chép **Region** vào ô #3 (ví dụ `ap-southeast-1`).
5. Phần **S3 Access Keys** → **New access key** → mô tả: `edulingua-vercel` → **Create access key**.
6. Chép ngay **Access key ID** (#4) và **Secret access key** (#5). Khóa bí mật **chỉ hiện một lần**; nếu lỡ đóng cửa sổ, xóa khóa đó và tạo khóa mới.

⚠️ Cặp khóa này có toàn quyền với kho file: không gửi qua Zalo/Facebook/email, không dán vào mã nguồn hay GitHub.

## Bước 3 – Tạo khóa mã hóa bản ghi âm
Bản ghi giọng nói được **mã hóa trước khi cất vào kho** – cần một khóa riêng (64 ký tự).
- Trên máy có mã nguồn EduLingua, mở cửa sổ lệnh tại thư mục dự án và chạy:
  ```
  node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
  ```
- Chép dòng kết quả (64 ký tự 0–9, a–f) vào ô #6.

⚠️ **Cất khóa này ở nơi an toàn lâu dài** (két mật khẩu/sổ của nhà trường). Mất khóa = không mở lại được các bản ghi đã lưu. **Không đổi khóa** khi đã có bản ghi.

## Bước 4 – Nhập cấu hình vào Vercel
1. Mở https://vercel.com → chọn dự án EduLingua → **Settings** → **Environment Variables**.
2. Thêm lần lượt từng dòng (ô *Key* = tên, ô *Value* = giá trị; tích **Production**):

| Key (gõ chính xác) | Value |
|---|---|
| `STORAGE_DRIVER` | `s3` |
| `S3_BUCKET` | `edulingua-files` |
| `S3_ENDPOINT` | ô #2 |
| `S3_REGION` | ô #3 |
| `S3_ACCESS_KEY_ID` | ô #4 |
| `S3_SECRET_ACCESS_KEY` | ô #5 |
| `S3_FORCE_PATH_STYLE` | `true` |
| `RECORDING_ENCRYPTION_KEY` | ô #6 |

3. Bấm **Save** sau mỗi dòng.
4. Vào **Deployments** → bản trên cùng → nút **⋯** → **Redeploy** → xác nhận. Chờ chữ **Ready** (1–3 phút).

## Bước 5 – Kiểm tra
1. Mở `https://<tên-miền-website>/api/v1/health` → phải thấy `"storage":{"driver":"s3","ok":true}`.
2. Đăng nhập **Quản trị** → trang Tổng quan: dòng **“Lưu trữ file”** màu xanh.
3. Thử thật:
   - Học sinh vào **Từ điển** → chọn một từ → **Chạm để Nói** → ghi âm → bấm nghe lại được.
   - Trên Supabase → Storage → `edulingua-files` → thư mục `recordings/` có file `.bin` mới. Tải file đó về **không nghe được** – đúng thiết kế (đã mã hóa).
   - Giáo viên tải truyện có file mp3 → Quản trị duyệt → học sinh bấm **Nghe đọc**, kéo thanh thời gian được.

## Gặp lỗi?
| Hiện tượng | Nguyên nhân thường gặp | Cách sửa |
|---|---|---|
| Website báo “Chưa cấu hình nơi lưu file…” | Chưa có `STORAGE_DRIVER=s3` hoặc chưa Redeploy | Kiểm tra Bước 4, Redeploy |
| `InvalidAccessKeyId` / `SignatureDoesNotMatch` | Sai khóa, thừa dấu cách, sai Region | Chép lại khóa; Region đúng như trang Supabase |
| `NoSuchBucket` | Sai tên bucket | `S3_BUCKET` phải đúng `edulingua-files` |
| Health báo `"ok":false` | Thiếu một trong các biến trên | Đối chiếu bảng Bước 4 |
| Nghe lại bản ghi báo lỗi giải mã | Đã đổi `RECORDING_ENCRYPTION_KEY` | Đặt lại đúng khóa cũ |

## Sao lưu file định kỳ (khuyến nghị mỗi tháng và trước mỗi lần nâng cấp)
Làm trên máy Windows của chủ dự án theo `docs/BACKUP-RESTORE.md`, **Phần F** (công cụ `scripts/windows/edulingua-backup.ps1`: lấy danh sách file từ CSDL, tải thủ công hoặc bằng rclone, kiểm tra đủ file + SHA-256). Bản ghi âm vẫn mã hóa; khóa `RECORDING_ENCRYPTION_KEY` cất riêng.
Người phụ trách kỹ thuật (máy có mã nguồn và `.env`) vẫn có thể dùng `npm run storage:backup -- <thư-mục>` / `npm run storage:restore -- <thư-mục>`.

## Thời hạn lưu & quyền xóa
- Học sinh tự xóa bản ghi của mình → file trên kho bị xóa ngay.
- Bản ghi cũ hơn `RECORDING_RETENTION_DAYS` (mặc định 180 ngày) bị xóa khi chạy `npm run recordings:purge`.
