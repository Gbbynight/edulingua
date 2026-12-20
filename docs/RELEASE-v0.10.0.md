# Đưa v0.10.0 lên website thật (gồm cả v0.9.0)

Bản này gộp 2 phần chưa lên website:
- **v0.9.0**: giáo viên soạn bài học;
- **v0.10.0 – GĐ1 dự thi**: kiểm tra đầu vào, hồ sơ năng lực.

CSDL cần 2 migration là `0011_lessons` và `0012_placement`. Cả hai **chỉ thêm** 3 bảng mới và 2 giá trị mới cho danh sách phân hệ. Chúng không sửa, không xóa dữ liệu nào đang có.

**Thứ tự:** nâng cấp CSDL trước, gộp mã sau. Mã cũ vẫn chạy bình thường khi CSDL đã có thêm bảng mới. Vì vậy không có lúc nào website báo lỗi thiếu bảng.

## Bước 1 – Sao lưu (khuyến nghị)

Làm theo [BACKUP-RESTORE.md](BACKUP-RESTORE.md) phần B.

Nếu không kết nối được do sai mật khẩu `postgres`, xem mục "Cách B" ở dưới. Cách B chạy trong một giao dịch: lỗi ở bất kỳ câu nào thì CSDL không thay đổi gì. Nhưng chỉ bản sao lưu mới phục hồi được nếu sau này phát hiện vấn đề.

## Bước 2 – Nâng cấp CSDL

**Cách A – PowerShell** (cần chuỗi kết nối `postgres` đúng mật khẩu):

```powershell
$env:DATABASE_URL = $DB      # $DB đã nhập ẩn ở bước sao lưu
npm run db:migrate
```

(Chuỗi kết nối phải là của `edulingua_app`, vì tài khoản này là chủ sở hữu các bảng.)

**Cách B – Supabase SQL Editor** (không cần mật khẩu, không cần PowerShell):

1. Mở file `docs/sql/nang-cap-0011-0012.sql` trong mã nguồn. File này sinh bằng lệnh:
   ```
   npx tsx scripts/migration-sql.ts 0011_lessons edulingua_app
   ```
2. Vào Supabase → dự án EduLingua → **SQL Editor** → **New query**.
3. Dán **toàn bộ** nội dung file vào, bấm **Run**.
4. **Kết quả đúng:** một dòng `Xong: đã nâng cấp 0011_lessons, 0012_placement`.

Nếu hiện lỗi *"CSDL không ở đúng trạng thái mong đợi"*, nghĩa là **không có gì thay đổi**. Hãy chụp màn hình gửi người phụ trách kỹ thuật.

Các bảng của EduLingua thuộc tài khoản `edulingua_app`, không thuộc `postgres`. Lần chạy đầu ngày 20/12 báo lỗi *must be owner of type learning_module* và không thay đổi gì. Vì vậy file tạm cho `postgres` hoạt động dưới danh nghĩa `edulingua_app` trong giao dịch, rồi thu hồi quyền tạm này ngay.

File đã được thử trên PostgreSQL 16, dựng đúng tình huống này: tài khoản quản trị không phải superuser, các bảng thuộc tài khoản website. Kết quả:
- bảng mới thuộc `edulingua_app`;
- danh sách phân hệ có thêm `LESSONS` và `PLACEMENT`;
- quyền tạm được thu hồi;
- chạy lần 2 tự từ chối;
- `db:migrate` chạy sau đó không làm lại gì.

## Bước 3 – Đưa mã lên

Gộp yêu cầu gộp (Pull request) trên GitHub vào `main`. Vercel tự triển khai.

Mở `https://edulingua-gbbynight.vercel.app/api/v1/health` và kiểm tra:
- `"version":"0.10.0"`;
- `"db":"ok"`.

## Bước 4 – Kiểm tra nhanh trên website

- **Học sinh:** trang Hành trình có ô **"Năng lực của em theo từng kỹ năng"** → làm bài kiểm tra đầu vào → thấy hồ sơ.
- **Giáo viên:** trang lớp có nút **Hồ sơ năng lực**, và menu có trang **Bài học**.
