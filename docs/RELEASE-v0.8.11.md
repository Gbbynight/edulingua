# Triển khai v0.8.11 lên production – các bước cho người quản trị

v0.8.11 **không có migration CSDL**, nhưng có một bước chuyển dữ liệu nhỏ. Lý do: quy tắc tách câu thay đổi ở 2 truyện:
- *Phiên chợ Xanh*: từ 22 thành 21 câu;
- *Bí mật ngọn hải đăng*: từ 27 thành 26 câu.

Bản dịch, tiến độ đọc và bản ghi đọc câu của 2 truyện này cần chuyển sang số thứ tự câu mới.

**Cần sự đồng ý của người phụ trách trước khi làm bước 3 và bước 4.**

## Bước 1 – Sao lưu CSDL production
Làm theo [BACKUP-RESTORE.md](BACKUP-RESTORE.md), giống lần nghiệm thu ngày 17/12/2026, và lưu file `.dump` mới.

## Bước 2 – Triển khai mã mới
Đẩy mã lên nhánh `main`. Vercel tự triển khai.

Chờ bản mới báo **Ready**, rồi mở `https://edulingua-gbbynight.vercel.app/api/v1/health` và kiểm tra `"version":"0.8.11"`.

⚠️ Từ lúc bản mới chạy cho tới khi xong bước 4, 2 truyện trên tạm thời **ẩn bản dịch của các câu sau chỗ gộp**. Lý do: website tự nhận ra bản dịch không còn khớp câu gốc nên ẩn đi, không hiện sai. Vì vậy hãy làm bước 3–4 ngay sau đó.

## Bước 3 – Xem trước (không ghi gì)
Trong PowerShell, đặt `DATABASE_URL` của production giống lần nghiệm thu: dán ẩn bằng `Read-Host -AsSecureString`, không gõ mật khẩu ra màn hình. Sau đó chạy:
```
npm run db:remap-sentences:dry
```

**Kết quả mong đợi:**
- `green-eco-market: 22 → 21 câu; gộp 1 chỗ; bản dịch gộp 1 (giữ đã duyệt 1, cần duyệt lại 0), lùi chỉ số 5 …`
- `the-secret-of-the-lighthouse: 27 → 26 câu; gộp 1 chỗ; bản dịch gộp 1 (giữ đã duyệt 1, cần duyệt lại 0), lùi chỉ số 20 …`

## Bước 4 – Chuyển thật
```
npm run db:remap-sentences
```

**Kiểm tra sau khi chạy:**
- **Bản dịch:** đăng nhập giáo viên → **Kho truyện** → *Phiên chợ Xanh* → mục bản dịch phải ghi **21/21 câu • đã duyệt 21**. Câu 16 là *"Reduce, reuse, recycle!" he shouted with a big smile.*, bản dịch đi kèm là *“Giảm thiểu, tái sử dụng, tái chế!” Nam hô to với nụ cười thật tươi.*
- **Hải đăng:** tương tự, phải ghi **26/26 câu • đã duyệt 26**.
- **Chạy lại an toàn:** chạy lại lệnh thì thấy *"Dữ liệu đã theo quy tắc tách câu v2 – không cần chuyển"*.

Bước này không xóa tiến độ, điểm hay file ghi âm nào. Tất cả nằm trong một giao dịch: lỗi giữa chừng thì không có gì thay đổi.

## Bước 5 – Bật lịch xóa bản ghi âm quá hạn (180 ngày)
1. Tạo một chuỗi ngẫu nhiên dài bằng lệnh sau, rồi chép kết quả. **Không gửi chuỗi này cho ai.**
   ```
   node -e "console.log(require('crypto').randomBytes(24).toString('hex'))"
   ```
2. Vào Vercel → dự án **edulingua** → **Settings** → **Environment Variables** → thêm biến:
   - **Key:** `CRON_SECRET`
   - **Value:** chuỗi vừa tạo
   - **Type:** Secret
   - **Environments:** Production
3. Redeploy.
4. Kiểm tra: Vercel → **Settings** → **Cron Jobs** phải có `/api/v1/cron/purge-recordings`, chạy mỗi ngày lúc 20:00 UTC (03:00 giờ Việt Nam).
   - Mỗi lần chạy ghi một dòng `recordings.purge` vào **Nhật ký hệ thống**.
   - Chưa đặt `CRON_SECRET` thì lịch chạy bị từ chối và không xóa gì.

## Bước 6 – Thử trên điện thoại thật
Theo [PHONE-TEST.md](PHONE-TEST.md).
