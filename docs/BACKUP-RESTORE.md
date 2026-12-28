# Sao lưu & khôi phục thử EduLingua trên Windows (bắt buộc trước mỗi lần migration)

> Viết cho người không chuyên lập trình. Làm đúng thứ tự, mỗi lệnh sao chép nguyên văn.
> Thời gian: lần đầu khoảng 40 phút (cài công cụ), các lần sau khoảng 10 phút.
> Công cụ: `scripts/windows/edulingua-backup.ps1` (một file PowerShell, không cần cài Node hay mã nguồn).

## Vì sao phải tự sao lưu?
- Dự án Supabase của EduLingua đang ở gói **Free**: **không có sao lưu tự động**, không khôi phục về thời điểm cũ.
- Vì vậy trước mỗi lần nâng cấp CSDL (migration) phải **tự tạo một file sao lưu trên máy của chủ dự án** và **khôi phục thử** để chắc chắn file dùng được.

Dữ liệu gồm 3 phần, sao lưu riêng:
1. **Cơ sở dữ liệu** (tài khoản, lớp, điểm, tiến độ, học liệu, lịch sử migration…) – Phần B–D.
2. **File trong Storage** (audio truyện, bản ghi âm đã mã hóa, ảnh bìa) – Phần F.
3. **Khóa mã hóa bản ghi âm** `RECORDING_ENCRYPTION_KEY` – cất riêng, Phần F3.

## Quy tắc an toàn (luôn tuân thủ)
- **Không** gửi mật khẩu, chuỗi kết nối, khóa S3 qua chat, email, Zalo; **không** dán vào mã nguồn hay GitHub.
- **Không** gõ mật khẩu/chuỗi kết nối thẳng vào dòng lệnh PowerShell (dòng lệnh được lưu vào lịch sử). Công cụ luôn **hỏi** bằng ô ẩn (hiện dấu `*`) – thông tin này không vào lịch sử, không ghi ra file.
- File sao lưu chứa **dữ liệu học sinh**: chỉ cất trên **thiết bị được mã hóa** (BitLocker), **không** để trong OneDrive/Google Drive/Dropbox hay bất kỳ thư mục tự đồng bộ nào (công cụ tự từ chối các thư mục này), **không** đưa lên GitHub (`.gitignore` đã chặn `*.dump`).
- **Không** khôi phục thử vào CSDL production. Công cụ chỉ cho khôi phục vào PostgreSQL **trên chính máy này** (`localhost`), tên CSDL bắt đầu bằng `edulingua_restore_test`, và từ chối mọi địa chỉ Supabase.
- Các file báo cáo (`*.report.txt`) chỉ có số dòng từng bảng, mã kiểm tra – **không** có mật khẩu hay nội dung dữ liệu – có thể gửi cho người phụ trách kỹ thuật.

---

## Phần A – Chuẩn bị (làm một lần)

### A1. Bật mã hóa ổ đĩa
- **Windows 10/11 Pro**: Start → gõ `BitLocker` → *Manage BitLocker* → bật cho ổ sẽ cất bản sao lưu (hoặc USB riêng: *BitLocker To Go*). Cất **khóa khôi phục BitLocker** ở nơi an toàn (két mật khẩu/giấy niêm phong), không cất cùng USB.
- **Windows Home**: Windows 11: Settings → Privacy & security → **Device encryption**; Windows 10: Settings → Update & Security → **Device encryption** → On (nếu máy hỗ trợ).
- USB/ổ ngoài: định dạng **NTFS** rồi bật BitLocker To Go (ổ exFAT/FAT32 không phân quyền thư mục được).
- Máy có mật khẩu đăng nhập Windows; không dùng chung tài khoản Windows với người khác.

### A2. Cài PostgreSQL 17 (công cụ dòng lệnh + máy chủ để khôi phục thử)
1. Mở trang chính thức: **https://www.postgresql.org/download/windows/** → bấm *Download the installer* (dẫn tới EDB: https://www.enterprisedb.com/downloads/postgres-postgresql-downloads) → chọn **PostgreSQL 17** (hoặc mới hơn), **Windows x86-64**.
2. Chạy bộ cài. Ở màn hình **Select Components** tích:
   - **PostgreSQL Server** (để khôi phục thử ngay trên máy này),
   - **Command Line Tools** (pg_dump, pg_restore, psql),
   - pgAdmin 4: tùy chọn (giao diện xem CSDL); **bỏ** Stack Builder.
3. Khi được hỏi **password** cho tài khoản `postgres`: đặt một mật khẩu **riêng cho máy này** (KHÔNG dùng mật khẩu Supabase), ghi vào két mật khẩu. Cổng để mặc định **5432**. Locale: *Default*.
4. Phiên bản phải **bằng hoặc mới hơn** PostgreSQL của Supabase (hiện là 17). Công cụ tự kiểm tra.

### A3. Mở PowerShell
- Start → gõ **PowerShell** → bấm **Windows PowerShell** (không cần “Run as administrator”).
- Chuyển tới thư mục chứa công cụ, ví dụ:
  ```powershell
  cd C:\EduLingua-CongCu
  ```

### A4. Lấy công cụ
1. Tạo thư mục `C:\EduLingua-CongCu`.
2. Tải file **`edulingua-backup.ps1`** (trong GitHub: thư mục `scripts/windows/`, nút *Download raw file*; hoặc file được gửi kèm hướng dẫn) vào thư mục đó. **Chỉ tải nguyên file**, không mở bằng Notepad để sao chép–dán nội dung (dễ hỏng chữ tiếng Việt và làm công cụ không chạy).
3. Cho phép chạy file vừa tải (Windows chặn file tải từ mạng):
   ```powershell
   Unblock-File .\edulingua-backup.ps1
   ```
4. Kiểm tra công cụ:
   ```powershell
   powershell -ExecutionPolicy Bypass -File .\edulingua-backup.ps1 -Mode Check
   ```
   Kết quả mong đợi: 3 dòng `[OK] pg_dump / pg_restore / psql (PostgreSQL) 17.x` và **“Sẵn sàng”**.
   (`-ExecutionPolicy Bypass` chỉ áp dụng cho lần chạy này, không đổi cài đặt máy.)
5. **Tự kiểm tra toàn bộ công cụ (bắt buộc trước lần sao lưu đầu tiên):**
   ```powershell
   powershell -ExecutionPolicy Bypass -File .\edulingua-backup.ps1 -Mode SelfTest
   ```
   Công cụ hỏi **mật khẩu tài khoản `postgres` của PostgreSQL trên máy này** (đặt khi cài ở A2 – *không phải* mật khẩu Supabase), rồi tự chạy khoảng 30 bước **chỉ trên máy này, với dữ liệu mẫu tự tạo** (không kết nối Supabase): kiểm tra công cụ và mã hóa file, đặt quyền thư mục riêng tư, sao lưu → kiểm tra SHA-256 → khôi phục thử và so từng bảng, file bị sửa/thiếu mã SHA-256 bị chặn, các lớp chặn nhầm production, Storage, không lộ mật khẩu. Xong tự xóa CSDL mẫu và thư mục tạm.
   Kết quả mong đợi: **“TỰ KIỂM TRA ĐẠT: N/N bước”** và file `edulingua-selftest-YYYYMMDD-HHmmss.report.txt` cạnh file công cụ (`C:\EduLingua-CongCu`). Có bước **KHÔNG ĐẠT** → dừng, gửi file báo cáo đó cho người phụ trách kỹ thuật, chưa sao lưu production.

### A5. Chuẩn bị thông tin kết nối Supabase (không gửi cho ai)
1. Mở https://supabase.com/dashboard → dự án **edulingua** → nút **Connect** (đầu trang).
2. Chọn **Session pooler** (cổng **5432**). **Không** dùng *Transaction pooler* (cổng 6543) – công cụ sẽ từ chối.
3. Sao chép chuỗi dạng `postgresql://postgres.<mã>:[YOUR-PASSWORD]@aws-…pooler.supabase.com:5432/postgres` (giữ nguyên chữ `[YOUR-PASSWORD]`).
4. Mật khẩu CSDL: lấy từ két mật khẩu. **Nếu không nhớ, KHÔNG tự đặt lại** (đặt lại làm website mất kết nối cho tới khi cập nhật `DATABASE_URL` trên Vercel) – báo người phụ trách kỹ thuật.

---

## Phần B – Sao lưu cơ sở dữ liệu
Chọn lúc vắng người dùng (tối/cuối tuần) để số liệu không đổi trong lúc sao lưu.
```powershell
powershell -ExecutionPolicy Bypass -File .\edulingua-backup.ps1 -Mode Backup
```
Công cụ hỏi lần lượt:
1. **Thư mục cất bản sao lưu** – Enter để dùng mặc định `C:\Users\<tên>\EduLingua-SaoLuu`, hoặc gõ thư mục trên ổ/USB đã bật BitLocker (vd `E:\EduLingua-SaoLuu`). Tên thư mục phải **không dấu** (vd `C:\EduLingua-SaoLuu`) – công cụ PostgreSQL trên Windows không đọc được đường dẫn có chữ có dấu; nếu tên tài khoản Windows có dấu, đừng dùng mặc định mà gõ `C:\EduLingua-SaoLuu`. Công cụ tự giới hạn quyền thư mục: chỉ tài khoản Windows của bạn (và SYSTEM) mở được, rồi đọc lại quyền để kiểm tra. **Nếu không đặt được quyền** (ổ exFAT/FAT32, ổ mạng, thư mục bị khóa) công cụ **dừng, không sao lưu** – chọn thư mục trên ổ NTFS đã bật BitLocker.
2. **Chuỗi kết nối** – ô ẩn: bấm chuột phải (hoặc Ctrl+V) để dán chuỗi ở A5 rồi Enter. Công cụ in lại máy chủ/tài khoản đã che mã dự án để bạn kiểm tra.
3. **Mật khẩu CSDL** – ô ẩn, gõ hoặc dán rồi Enter.

Công cụ tự làm:
- đếm số dòng + tính mã kiểm tra từng bảng (`public`, `drizzle`);
- chạy `pg_dump` (dạng nén, schema `public` + `drizzle` – đủ bảng ứng dụng và **lịch sử migration** để khôi phục EduLingua; không lấy phần hệ thống của Supabase, không lấy chủ sở hữu/quyền);
- kiểm tra file đọc được (`pg_restore --list`), đủ mọi bảng, có sổ migration;
- tính **SHA-256** (kiểm tra toàn vẹn), ghi báo cáo.

Kết quả trong thư mục sao lưu (tên theo phiên bản + ngày giờ):
| File | Nội dung |
|---|---|
| `edulingua-v0.12.1-YYYYMMDD-HHmm.dump` | bản sao lưu |
| `….dump.sha256` | mã kiểm tra toàn vẹn |
| `….counts.csv` | số dòng + mã kiểm tra từng bảng (để so sau khi khôi phục) |
| `….meta.json` | phiên bản máy chủ, số migration (không có mật khẩu) |
| `….report.txt` | **báo cáo sao lưu** |

Dòng cuối phải là **“SAO LƯU ĐẠT”**.

## Phần C – Kiểm tra file sao lưu (bất cứ lúc nào, vd trước khi dùng)
```powershell
powershell -ExecutionPolicy Bypass -File .\edulingua-backup.ps1 -Mode Verify -BackupFile "C:\Users\<tên>\EduLingua-SaoLuu\edulingua-v0.12.1-YYYYMMDD-HHmm.dump"
```
Mẹo: gõ `-BackupFile "` rồi kéo-thả file vào cửa sổ PowerShell để có đường dẫn. Kết quả: **“SHA-256 khớp”** và **“FILE ĐẠT”**.
File `.dump.sha256` **bắt buộc** đi kèm, cùng thư mục: thiếu file này hoặc mã không khớp → công cụ báo lỗi và **không dùng** bản sao lưu.

## Phần D – Khôi phục thử trên CSDL độc lập (trên máy này)
```powershell
powershell -ExecutionPolicy Bypass -File .\edulingua-backup.ps1 -Mode RestoreTest -BackupFile "…\edulingua-v0.12.1-YYYYMMDD-HHmm.dump"
```
Công cụ hỏi thông tin **PostgreSQL trên máy này** (cài ở A2): máy chủ `localhost` (Enter), cổng 5432 (Enter), tài khoản `postgres` (Enter), CSDL `postgres` (Enter), mật khẩu đặt ở A2.

**Trước khi hỏi thông tin hay đụng tới bất kỳ CSDL nào**, công cụ kiểm tra SHA-256 của file sao lưu: thiếu file `.sha256` hoặc mã không khớp → **dừng, không khôi phục**.

Các lớp chặn nhầm production:
- đích phải là `localhost`/`127.0.0.1`; địa chỉ có `supabase`, `pooler` hoặc máy chủ mạng khác → **từ chối**;
- đích trùng máy chủ nguồn của bản sao lưu → từ chối;
- tên CSDL phải bắt đầu bằng `edulingua_restore_test`; CSDL trùng tên có sẵn mà **không** do công cụ tạo → từ chối, không xóa;
- muốn tạo lại CSDL thử của lần trước phải **gõ đúng tên** để xác nhận.

Công cụ tạo CSDL trống `edulingua_restore_test`, khôi phục, rồi so **từng bảng** với số liệu lúc sao lưu (số dòng + mã kiểm tra md5) và sổ migration. Kết quả mong đợi: **“KHÔI PHỤC THỬ ĐẠT: N/N bảng giống hệt nguồn”**, báo cáo `restore-test-YYYYMMDD-HHmm.report.txt`.
Nếu có bảng “KHÁC”: thường do có người dùng website trong lúc sao lưu → sao lưu lại lúc vắng người và thử lại; vẫn khác → gửi báo cáo cho người phụ trách kỹ thuật.

### D2. Đối chiếu từng dòng khi có bảng “KHÁC” (`-Mode Compare`, chỉ đọc)
Dùng khi khôi phục thử báo bảng KHÁC mà số dòng bằng nhau. Công cụ đọc (không sửa) cả CSDL nguồn và bản khôi phục thử, ghép từng dòng theo **khóa chính**, so bằng biểu diễn thống nhất (đủ mọi cột, NULL khác chuỗi "null", không phụ thuộc ngôn ngữ máy chủ) và mã từng cột:
```powershell
powershell -ExecutionPolicy Bypass -File .\edulingua-backup.ps1 -Mode Compare -Table public.dictionary_entries -BackupFile "…\edulingua-v0.12.1-YYYYMMDD-HHmm.dump" -RestoreDbName edulingua_restore_test
```
- `-Table "*"` để đối chiếu mọi bảng.
- Kết quả cho từng bảng: số dòng mỗi phía, dòng chỉ có ở một phía, **dòng khác thật** (kèm tên cột khác), dòng **chỉ khác cách in kiểu cũ** (dữ liệu giống hệt), mã toàn cột; nếu dòng khác có `updated_at` ở nguồn sau thời điểm sao lưu thì đó là dữ liệu được sửa sau khi sao lưu.
- Không in nội dung dữ liệu: chỉ số đếm, tên cột, mã băm của khóa. Báo cáo `compare-YYYYMMDD-HHmm.report.txt` cạnh file sao lưu.
- Đây là chẩn đoán, **không thay** cho khôi phục thử đạt.

**Mã kiểm tra từ công cụ 1.2 (json-v2).** Công cụ 1.0–1.1 tính mã từ cách PostgreSQL in cả dòng thành chữ. Khi in, PostgreSQL đặt dấu ngoặc kép quanh một ô nếu thấy “khoảng trắng” theo ngôn ngữ (locale) của máy chủ; trên Windows (bảng mã 1252/1258) byte 0xA0 – nằm trong chữ UTF-8 như “à” (“nhà”) hay dấu cách không ngắt – bị coi là khoảng trắng, trên máy chủ Linux của Supabase thì không. Vì vậy cùng dữ liệu nhưng mã khác ở bảng có ô một từ như `dictionary_entries`. Từ 1.2: mã tính từ `row_to_json` của từng dòng (không phụ thuộc locale); sau `pg_dump` công cụ đếm lại, bảng nào đổi trong lúc sao lưu thì bản sao lưu **không đạt**. File số liệu của bản sao lưu cũ vẫn được so bằng cách cũ (không tự coi là đạt). Để so đúng mã kiểu cũ trên Windows, khôi phục thử với `-RestoreLocale C` (CSDL thử dùng locale C như máy chủ Linux; chỉ đổi cách máy chủ phân loại ký tự, không đổi dữ liệu và không bỏ qua bảng/cột nào).

## Phần E – Gửi kết quả
Gửi cho người phụ trách kỹ thuật **chỉ 2 file báo cáo**: `….report.txt` (sao lưu) và `restore-test-….report.txt` (khôi phục thử). **Không** gửi file `.dump`, `.counts.csv`, ảnh chụp màn hình có chuỗi kết nối.

---

## Phần F – Sao lưu file trong Storage
Bucket `edulingua-files` (riêng tư) chứa audio truyện, bản ghi âm đọc/nói của học sinh (**đã mã hóa**), ảnh bìa bài Khám phá.

### F1. Lấy danh sách file cần sao lưu
```powershell
powershell -ExecutionPolicy Bypass -File .\edulingua-backup.ps1 -Mode StorageList
```
Dùng cùng chuỗi kết nối/mật khẩu như Phần B. Tạo `storage-expected-YYYYMMDD-HHmm.csv` (danh sách đường dẫn file + loại, không có nội dung) trong thư mục sao lưu, và cho biết tổng số file.

### F2. Tải file – chọn một cách
**Cách 1 – thủ công (phù hợp khi ít file):**
1. Trong thư mục sao lưu, tạo thư mục `storage-YYYYMMDD-HHmm`.
2. Supabase → **Storage** → bucket `edulingua-files` → mở từng thư mục theo danh sách CSV → chọn file → **Download**. Đặt vào **đúng thư mục con** như trên Supabase (vd `recordings\words\…`).
3. Kiểm tra đủ file và tạo mã SHA-256:
   ```powershell
   powershell -ExecutionPolicy Bypass -File .\edulingua-backup.ps1 -Mode StorageVerify -StorageDir "…\EduLingua-SaoLuu\storage-YYYYMMDD-HHmm"
   ```
   Kết quả: **“SAO LƯU STORAGE ĐẠT”** + file `manifest-sha256.csv`.
   Từ công cụ 1.3, `-Mode StorageList` ghi thêm **kích thước và MD5 (eTag) của từng file trên Supabase** (chỉ đọc); `-Mode StorageVerify` so từng file tải về với nguồn: “Đối chiếu nguồn: N/N file khớp kích thước + MD5”. File khác nguồn → báo **KHÁC NGUỒN**, tải lại file đó.

**Cách 2 – tự động bằng rclone (khi nhiều file):**
1. Tải rclone chính thức: https://rclone.org/downloads/ (Windows, Intel/AMD 64 bit) → giải nén `rclone.exe` vào `C:\EduLingua-CongCu`.
2. Supabase → **Storage** (thanh bên trái) → mục *Configuration* → **S3**: ghi lại *Endpoint*, *Region*; ở *Access keys* tạo **khóa mới chỉ để sao lưu** (đặt tên `sao-luu-ngay…`).
3. Chạy (trong thư mục có `rclone.exe`):
   ```powershell
   $env:Path = "C:\EduLingua-CongCu;$env:Path"
   powershell -ExecutionPolicy Bypass -File .\edulingua-backup.ps1 -Mode StorageBackup
   ```
   Công cụ hỏi chuỗi kết nối CSDL (để lấy danh sách), rồi Endpoint, Region, Access key ID, Secret (ô ẩn). Khóa chỉ nằm trong bộ nhớ lần chạy này (không ghi file cấu hình rclone). Lưu ý: khóa S3 của Supabase có cả quyền ghi; lệnh công cụ dùng (`rclone copy` từ Storage về máy) chỉ **đọc**, tải đúng các file trong danh sách, sau đó tự chạy kiểm tra như F2-3.
4. Xong: **xóa khóa S3 vừa tạo** trên Supabase (Storage → S3 → *Access keys* → xóa).

### F3. Cất khóa mã hóa bản ghi âm (bắt buộc, cất RIÊNG)
- Bản ghi âm trong bản sao lưu vẫn **mã hóa**; mở lại cần `RECORDING_ENCRYPTION_KEY` (64 ký tự) – đã được tạo khi cấu hình Storage (`docs/SETUP-SUPABASE-STORAGE.md`, bước 3) và lưu trong két mật khẩu/sổ của nhà trường.
- Kiểm tra két mật khẩu vẫn còn khóa này. Trên Vercel biến này là biến bí mật – có thể không xem lại được giá trị; **không** tạo khóa mới thay thế (khóa mới không mở được bản ghi cũ).
- **Không** cất khóa trong thư mục sao lưu, không gửi qua chat. Mất khóa = các bản ghi âm đã lưu không mở lại được.
- **Kiểm tra khóa đã cất là đúng (không hiển thị khóa):**
  ```powershell
  powershell -ExecutionPolicy Bypass -File .\edulingua-backup.ps1 -Mode CheckRecordingKey -StorageDir "…\EduLingua-SaoLuu\storage-YYYYMMDD-HHmm"
  ```
  Dán khóa vào ô ẩn. Công cụ thử giải mã từng bản ghi trong bộ nhớ (AES-256-GCM có thẻ xác thực: khóa sai luôn bị từ chối), **không ghi file giải mã**, chỉ in “KHÓA ĐÚNG: mở được N/N” và 8 ký tự đầu của SHA-256 của khóa (để so các bản cất của cùng một khóa; không suy ra được khóa).
- **Nếu chưa có bản cất riêng / khóa đã cất không mở được:** KHÔNG đổi, KHÔNG tạo lại khóa trên Vercel (website hiện vẫn mở được bản ghi cũ bằng khóa đang dùng). Xem Vercel → Settings → Environment Variables: biến không ở chế độ *Sensitive* thì có thể bấm hiện giá trị để chép vào két mật khẩu; ở chế độ *Sensitive* thì không đọc lại được – khi đó cần một phiên bản sau bổ sung chức năng chuyển bản ghi sang khóa mới (giải mã bằng khóa cũ ngay trên máy chủ, mã hóa lại bằng khóa mới mà nhà trường cất được) trước khi có bất kỳ thay đổi khóa nào. Bản ghi âm tự xóa sau thời hạn lưu (`RECORDING_RETENTION_DAYS`, mặc định 180 ngày).

---

## Phần G – Diễn tập migration trên bản khôi phục (`-Mode RehearseMigration`, chỉ máy này)
Cần: Phần B–D đạt; file `nang-cap-0016-0017.sql` tải nguyên file vào **cùng thư mục** với công cụ (SHA-256 `49123c60d32453ed2c8f407aad66aa093548310ce3a32f3e3020fbcf132297ca` – công cụ tự kiểm tra, sai thì dừng).
```powershell
powershell -ExecutionPolicy Bypass -File .\edulingua-backup.ps1 -Mode RehearseMigration -LocalPort 55432 -RestoreDbName edulingua_restore_test_c -BackupFile "C:\EduLingua-SaoLuu\edulingua-v0.12.1-YYYYMMDD-HHmm.dump" -OutDir C:\EduLingua-SaoLuu
```
- Hỏi **mật khẩu tài khoản `postgres` của PostgreSQL trên máy này** (không phải Supabase). Không kết nối Supabase.
- Đóng pgAdmin/kết nối tới CSDL khôi phục thử trước khi chạy (công cụ sao CSDL đó làm mẫu, không sửa nó, không sửa file sao lưu).
- Công cụ tự làm:
  1. kiểm tra SHA-256 file sao lưu và file nâng cấp;
  2. tạo CSDL diễn tập riêng `edulingua_restore_test_dientap` sao từ bản khôi phục, đối chiếu số liệu với file số liệu lúc sao lưu;
  3. mô phỏng quyền production (bảng thuộc `edulingua_app`; người chạy như tài khoản `postgres` của Supabase: không phải quản trị, đọc dữ liệu qua `pg_read_all_data`, với `edulingua_app` chỉ có quyền quản trị – không SET);
  4. ghi nhận trước: quyền, “dấu vân tay” từng bảng, số câu sai đã/chưa khắc phục;
  5. thử `lock_timeout`: giữ khóa bảng câu sai rồi chạy file nâng cấp → phải dừng sau ~5 giây, không đổi gì (mỗi lần chờ khóa một bảng tối đa 5 giây);
  6. chạy file nâng cấp; kiểm tra 16 → 18 migration, dữ liệu cũ giống hệt, các kiểm tra sau đều DAT, câu đã khắc phục ngoài lịch ôn / chưa khắc phục vào lịch ôn theo đúng số liệu, quyền cũ giữ nguyên, quyền tạm đã thu hồi;
  7. chạy lại lần hai → bị từ chối, không đổi gì;
  8. rollback ứng dụng: thử thao tác ghi của bản v0.12.1 trên CSDL mới trong giao dịch rồi hoàn tác;
  9. xóa CSDL diễn tập và vai trò mô phỏng do công cụ tạo (thêm `-KeepRehearsalDb` để giữ lại xem).
- Kết quả mong đợi: **“DIỄN TẬP ĐẠT: N/N bước”**, báo cáo `dien-tap-migration-YYYYMMDD-HHmm.report.txt` trong thư mục sao lưu (chỉ số đếm và mã băm).

## Phần H – Khôi phục production khi có sự cố (chỉ khi thật sự cần, có người phụ trách kỹ thuật)
Khôi phục ghi đè dữ liệu hiện tại; dữ liệu phát sinh sau thời điểm sao lưu sẽ mất. Công cụ PowerShell **không** làm việc này (cố ý chặn mọi đích không phải máy này).
1. Chọn lúc vắng người, báo trước giáo viên, học sinh.
2. Người phụ trách kỹ thuật chạy `pg_restore --clean --if-exists --no-owner --no-privileges --role=edulingua_app` vào CSDL production (bảng phải tiếp tục thuộc tài khoản ứng dụng `edulingua_app`, nếu không website mất quyền truy cập), thông tin kết nối nhập qua biến môi trường của phiên (không gõ vào dòng lệnh), từ file đã qua Phần C–D.
3. Triển khai lại **đúng phiên bản mã nguồn** tương ứng (Vercel → Deployments → bản cũ → *Promote to Production*).
4. Đăng nhập thử bằng tài khoản quản trị và một tài khoản học sinh.

## Phụ lục – Lỡ dán mật khẩu vào dòng lệnh?
Xóa lịch sử lệnh của PowerShell rồi đổi mật khẩu đó (báo người phụ trách kỹ thuật nếu là mật khẩu Supabase):
```powershell
Remove-Item (Get-PSReadLineOption).HistorySavePath
```

---

## Đã kiểm chứng
- **28/12/2026 (công cụ v1.2)** – bảng `public.dictionary_entries` báo KHÁC (số dòng bằng nhau) khi khôi phục từ Supabase (Linux) vào PostgreSQL trên Windows:
  - tái hiện trên Windows thật (CI, kiểm tra tự động mỗi lần cập nhật): nguồn LC_CTYPE `C` → đích `English_United States.1252`, mã kiểu cũ **KHÁC**, 2 dòng mẫu (“nhà”, dấu cách không ngắt) chỉ khác dấu ngoặc kép khi in, dữ liệu từng cột giống hệt; mã json-v2 **khớp**; mã kiểu cũ với `-RestoreLocale C` **khớp**;
  - job CI tương thích phiên bản: sao lưu từ PostgreSQL 17 → khôi phục vào PostgreSQL 19 bằng công cụ dòng lệnh 19 (Linux không tái hiện được lỗi locale);
  - `-Mode Compare` phát hiện đúng 1 dòng bị sửa và đúng cột trong dữ liệu mẫu.
- **28/12/2026 (công cụ v1.1)** – thêm `-Mode SelfTest`; SHA-256 bắt buộc trước khôi phục; dừng sao lưu nếu không đặt được quyền thư mục.
  - SelfTest chạy tự động trong GitHub Actions trên **Windows thật (windows-latest)** bằng **Windows PowerShell 5.1** và **PowerShell 7**, với PostgreSQL cài sẵn trên máy CI và dữ liệu mẫu (job `windows-backup-tool`), mỗi lần cập nhật PR.
  - Lần chạy Windows đầu tiên phát hiện và đã sửa: (1) Windows PowerShell 5.1 làm vỡ câu lệnh SQL có dấu `"` khi chuyển cho psql (ảnh hưởng cả v1.0) → nay câu lệnh đi qua file UTF-8; (2) thư mục còn quyền gán trực tiếp cho Administrators → nay gỡ mọi quyền gán trực tiếp của người khác rồi kiểm tra lại; (3) đọc kết quả psql đúng UTF-8.
  - Chạy thêm bằng PowerShell 7 trên Linux: 29/29 bước đạt (trên Linux bỏ qua các bước quyền thư mục Windows).
  - Chưa thử `-Mode StorageBackup` với rclone (không có Supabase Storage thử).
- **27/12/2026 (v0.13)** – `edulingua-backup.ps1` chạy thử bằng PowerShell 7 trên máy thử với CSDL mô phỏng production (dữ liệu mẫu):
  - sao lưu 34 bảng (gồm sổ migration) → file đọc được, đủ bảng, SHA-256 ghi kèm;
  - khôi phục thử vào CSDL độc lập: **34/34 bảng giống hệt** (số dòng + md5), sổ migration đủ;
  - file bị sửa 1 byte → kiểm tra báo **SHA-256 không khớp**;
  - chặn đúng: đích địa chỉ Supabase, đích trùng máy chủ nguồn, tên CSDL không đúng quy ước (kể cả chữ hoa), CSDL có sẵn không do công cụ tạo, cổng 6543; đích "localhost" nhưng thực ra là máy chủ khác (kiểm tra địa chỉ máy chủ trả lời và schema hệ thống Supabase);
  - trước khi sao lưu kiểm tra tài khoản đọc được mọi bảng/sequence (đã kiểm tra chỉ đọc trên production: tài khoản `postgres` đọc được toàn bộ);
  - mật khẩu không xuất hiện trên màn hình hay trong bất kỳ file báo cáo nào;
  - Storage: danh sách file từ CSDL, phát hiện thiếu file, tạo manifest SHA-256.
  - Chưa chạy được trên Windows PowerShell 5.1 thật và chưa thử `-Mode StorageBackup` với rclone (không có Supabase Storage thử) – lần đầu chạy trên máy Windows, gửi kết quả để xác nhận.
- **16/12/2026 (v0.8.4)** – sao lưu `public` + `drizzle` → khôi phục sang CSDL mới: 23/23 bảng giống hệt (md5). Chi tiết: `docs/MIGRATION-REHEARSAL-v0.8.3.md`, `docs/MIGRATION-REHEARSAL-v0.8.5.md`.
