# Sao lưu & khôi phục cơ sở dữ liệu (bắt buộc trước mỗi lần migration)

> Áp dụng cho CSDL trên **Supabase**. Viết cho người không chuyên lập trình: làm đúng từng bước, sao chép nguyên lệnh.
> Thời gian: lần đầu khoảng 30 phút (cài công cụ), các lần sau khoảng 5 phút.

## Vì sao phải tự sao lưu?
- Gói **Free** của Supabase **không có bản sao lưu tự động** – Supabase khuyên tự xuất dữ liệu định kỳ và cất ở nơi khác.
- Gói **Pro** có sao lưu hằng ngày (giữ 7 ngày) nhưng **không tải về được**, và khôi phục sẽ ghi đè toàn bộ dữ liệu hiện tại.
- Vì vậy trước mỗi lần nâng cấp (migration), hãy tự tạo **một file sao lưu** trên máy của bạn.

Dữ liệu EduLingua gồm 2 phần, sao lưu riêng:
1. **Cơ sở dữ liệu** (tài khoản, lớp, điểm, tiến độ, học liệu…) – hướng dẫn này.
2. **File** (audio truyện, bản ghi âm đã mã hóa) – lệnh `npm run storage:backup` (xem `SETUP-SUPABASE-STORAGE.md`).

---

## Phần A – Chuẩn bị (làm một lần)

### A1. Cài công cụ PostgreSQL (chỉ phần dòng lệnh)
- **Windows**: vào https://www.postgresql.org/download/windows/ → tải bộ cài (EDB) **phiên bản mới nhất** → khi cài, ở màn hình chọn thành phần **chỉ tích “Command Line Tools”** (bỏ Server, pgAdmin, Stack Builder).
  Sau khi cài, các lệnh nằm ở `C:\Program Files\PostgreSQL\<phiên bản>\bin`. Mở **PowerShell** và chạy thử:
  ```powershell
  & "C:\Program Files\PostgreSQL\17\bin\pg_dump.exe" --version
  ```
  (thay `17` bằng số phiên bản bạn đã cài).
- **macOS**: cài Homebrew rồi chạy `brew install libpq` và `brew link --force libpq`.
- Phiên bản công cụ phải **bằng hoặc mới hơn** phiên bản Postgres của dự án Supabase. Cài bản mới nhất là an toàn.

### A2. Lấy chuỗi kết nối
1. Mở https://supabase.com/dashboard → chọn dự án EduLingua.
2. Bấm nút **Connect** ở đầu trang → chọn **Session pooler** (cổng **5432**). **Không** dùng *Transaction pooler* (cổng 6543) cho sao lưu.
3. Sao chép chuỗi dạng: `postgresql://postgres.<mã-dự-án>:[YOUR-PASSWORD]@aws-…pooler.supabase.com:5432/postgres`
4. Thay `[YOUR-PASSWORD]` bằng mật khẩu CSDL (nếu quên: Project Settings → Database → *Reset database password* – lưu ý phải cập nhật lại `DATABASE_URL` trên Vercel).

> Chuỗi kết nối chứa mật khẩu: không gửi qua tin nhắn, không dán vào mã nguồn hay GitHub.

---

## Phần B – Sao lưu (trước mỗi migration)

Trong PowerShell (Windows) – thay `<CHUỖI_KẾT_NỐI>` bằng chuỗi ở bước A2, giữ nguyên dấu ngoặc kép:
```powershell
$PG = "C:\Program Files\PostgreSQL\17\bin"
$DB = "<CHUỖI_KẾT_NỐI>"
$FILE = "edulingua-$(Get-Date -Format yyyy-MM-dd-HHmm).dump"
& "$PG\pg_dump.exe" $DB -Fc --no-owner --no-privileges -n public -n drizzle -f $FILE
Get-Item $FILE
```
macOS/Linux:
```bash
pg_dump "<CHUỖI_KẾT_NỐI>" -Fc --no-owner --no-privileges -n public -n drizzle -f edulingua-$(date +%F-%H%M).dump
```
Kết quả: một file `edulingua-2026-12-16-1430.dump` (vài trăm KB đến vài MB).
- `-n public -n drizzle` = chỉ lấy dữ liệu của EduLingua (không lấy các phần hệ thống của Supabase).
- **Kiểm tra file sao lưu đọc được**:
  ```powershell
  & "$PG\pg_restore.exe" --list $FILE | Select-Object -First 5
  ```
  Thấy danh sách bảng là được. Cất file vào **2 nơi** (máy tính + Google Drive/USB).

---

## Phần C – Diễn tập migration trên bản sao (khuyến nghị)

Mục đích: chạy thử nâng cấp trên **bản sao**, chứng minh không mất dữ liệu, rồi mới chạy trên CSDL thật.

1. Tạo **một dự án Supabase thứ hai** (miễn phí), đặt tên `edulingua-dien-tap`, cùng vùng. Lấy chuỗi *Session pooler* của dự án này (gọi là `<CHUỖI_BẢN_SAO>`).
2. Khôi phục file sao lưu vào bản sao:
   ```powershell
   & "$PG\pg_restore.exe" --no-owner --no-privileges -d "<CHUỖI_BẢN_SAO>" $FILE
   ```
   Thông báo `schema "public" already exists` là **bình thường** (bỏ qua).
3. Trong thư mục mã nguồn EduLingua, chạy diễn tập:
   ```powershell
   $env:REHEARSAL_DATABASE_URL = "<CHUỖI_BẢN_SAO>"
   npm run db:migration-check
   ```
   Lệnh tự kiểm tra bản sao là **cơ sở dữ liệu khác** bằng định danh thật của máy chủ (không chỉ so chuỗi kết nối) – trỏ nhầm vào CSDL đang dùng sẽ bị từ chối. Cần `DATABASE_URL` (CSDL đang dùng) trong `.env` để đối chiếu; nếu `.env` không trỏ CSDL đang dùng, đặt thêm `$env:PRODUCTION_DATABASE_URL = "<CHUỖI_KẾT_NỐI>"`.
   Lệnh in bảng so sánh từng bảng: số dòng trước → sau, “✔ giữ nguyên”. Dòng cuối phải là
   **“✔ Không mất, không thay đổi dữ liệu cũ”**. Nếu có “✘” → **dừng lại**, không nâng cấp CSDL thật, gửi kết quả cho người phụ trách kỹ thuật.
4. (Tùy chọn) Xem trước cập nhật học liệu trên bản sao:
   ```powershell
   $env:DATABASE_URL = "<CHUỖI_BẢN_SAO>"
   npm run db:update-content:dry
   ```
5. Xong thì có thể xóa dự án diễn tập (Project Settings → General → Delete project).

---

## Phần D – Nâng cấp CSDL thật (chỉ sau khi B và C đạt)
```powershell
$env:DATABASE_URL = "<CHUỖI_KẾT_NỐI>"   # CSDL thật
npm run db:migrate                       # 1. thêm cột/bảng mới
npm run db:update-content:dry            # 2. xem trước học liệu sẽ cập nhật
npm run db:update-content                # 3. cập nhật học liệu (không đụng tài khoản, lớp, điểm, tiến độ, bản ghi âm)
```
**Không** chạy `npm run db:seed` hay `npm run db:reset` trên CSDL thật (`db:reset` xóa sạch dữ liệu; `db:seed` dành cho máy thử nghiệm).
Từ v0.8.5, `db:reset` (và kiểm thử tự động) **tự từ chối** nếu: không phải máy cục bộ, là máy chủ Supabase/Neon/AWS…, chạy trên Vercel/production, hoặc CSDL có bất kỳ tài khoản nào không phải `@edulingua.local` – không chỉ dựa vào `NODE_ENV`.

---

## Phần E – Khôi phục khi có sự cố
Chỉ làm khi thật sự cần (dữ liệu sau thời điểm sao lưu sẽ mất).
1. Chọn lúc không có ai dùng (buổi tối/cuối tuần) và báo trước cho giáo viên, học sinh để không ai ghi thêm dữ liệu trong lúc khôi phục.
2. Khôi phục, xóa dữ liệu hiện tại và nạp lại từ file:
   ```powershell
   & "$PG\pg_restore.exe" --clean --if-exists --no-owner --no-privileges -d "<CHUỖI_KẾT_NỐI>" "edulingua-2026-12-16-1430.dump"
   ```
3. Triển khai lại **đúng phiên bản mã nguồn** tương ứng với file sao lưu (Vercel → Deployments → bản cũ → *Promote to Production*).
4. Mở lại website, đăng nhập thử bằng tài khoản quản trị và một tài khoản học sinh.

---

## Đã kiểm chứng (16/12/2026, v0.8.4)
Trên máy thử nghiệm với CSDL ở trạng thái **v0.8.2** có dữ liệu sử dụng thật (tiến độ đọc, 2 lượt bài tập truyện có nhận xét sao, bài thi HSG, sổ tay từ vựng, bản ghi âm, mật khẩu đã đổi, 3.027 mục từ):
- Sao lưu → khôi phục sang CSDL mới: **23/23 bảng giống hệt** (so mã băm md5 từng bảng), kể cả khi chỉ lấy `public` + `drizzle`.
- `npm run db:migration-check` (migration 0007 của v0.8.3): **22/22 bảng giữ nguyên dữ liệu cũ**, thêm 4 cột mới; `opened_at` được điền cho toàn bộ tiến độ cũ; nhận xét sao cũ vẫn hiển thị.
- `npm run db:update-content` trên bản sao: bổ sung dẫn chứng 45 câu, sửa 7 lỗi đã xác định; **14 bảng dữ liệu người dùng không thay đổi**; chạy lại lần 2 không còn gì để đổi.

Chi tiết: `docs/MIGRATION-REHEARSAL-v0.8.3.md`, `docs/MIGRATION-REHEARSAL-v0.8.5.md` (migration 0008, diễn tập từ CSDL v0.8.4).
