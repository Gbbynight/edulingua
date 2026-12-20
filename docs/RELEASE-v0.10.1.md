# Đưa v0.10.1 lên website thật

v0.10.1 gồm: lộ trình học cá nhân hóa, trang chủ học sinh mới, ngân hàng câu đầu vào theo khối và độ khó, các sửa lỗi an toàn dữ liệu (PWA, chỉ số câu, máy dùng chung) và kiểm thử đa trình duyệt.

CSDL cần 1 migration là `0013_placement_bank`. Migration này **chỉ thêm** 2 bảng mới (`placement_bank_groups`, `placement_bank_items`). Nó không sửa, không xóa dữ liệu nào đang có.

Cùng lúc, file nâng cấp nạp **72 câu hỏi và 8 bài đọc/nghe** của ngân hàng câu đầu vào:
- Đây là **bản nháp do AI soạn**, ở trạng thái **Chờ duyệt**.
- Câu chờ duyệt **không** xuất hiện trong bài kiểm tra của học sinh. Thầy cô duyệt ở menu **Đề đầu vào** thì câu đó mới được dùng.
- Nếu một kỹ năng ở một khối chưa có câu nào được duyệt, bài kiểm tra vẫn dùng đề HSG như v0.10.0.

**Thứ tự:** nâng cấp CSDL trước, gộp mã sau. Mã v0.10.0 vẫn chạy bình thường khi CSDL đã có thêm 2 bảng mới.

## Bước 1 – Nâng cấp CSDL qua Supabase SQL Editor

1. Mở file `docs/sql/nang-cap-0013.sql` trong mã nguồn. File này sinh bằng lệnh:
   ```
   npx tsx scripts/migration-sql.ts 0013_placement_bank edulingua_app --placement-bank
   ```
2. Vào Supabase → dự án EduLingua → **SQL Editor** → **New query**.
3. Dán **toàn bộ** nội dung file vào, bấm **Run**.
4. **Kết quả đúng:** một dòng `Xong: đã nâng cấp 0013_placement_bank`, cột `so_cau_dau_vao` = 72, cột `cho_duyet` = 72.

Nếu hiện lỗi *"CSDL không ở đúng trạng thái mong đợi"*, nghĩa là **không có gì thay đổi**. Hãy chụp màn hình gửi người phụ trách kỹ thuật.

File chạy theo cách giống bản v0.10.0:
- toàn bộ trong một giao dịch;
- chạy dưới danh nghĩa `edulingua_app` (chủ sở hữu các bảng), quyền tạm thu hồi ngay;
- các câu hỏi dùng `ON CONFLICT DO NOTHING`, không ghi đè.

Đã thử trên PostgreSQL 16 với tài khoản quản trị không phải superuser:
- 2 bảng mới thuộc `edulingua_app`; cấu trúc giống hệt khi chạy `db:migrate` (so sánh `pg_dump`);
- 72 câu (4 khối) và 8 bài đọc/nghe, tất cả Chờ duyệt; 5 tài khoản giữ nguyên;
- quyền tạm đã thu hồi;
- chạy lần 2 tự từ chối;
- `db:migrate` chạy sau đó không làm lại gì.

## Bước 2 – Đưa mã lên

Gộp yêu cầu gộp (Pull request) `release/v0.10.1` trên GitHub vào `main`. Vercel tự triển khai.

Mở `https://edulingua-gbbynight.vercel.app/api/v1/health` và kiểm tra:
- `"version":"0.10.1"`;
- `"db":"ok"`.

## Bước 3 – Kiểm tra nhanh trên website

- **Học sinh:** trang Hành trình có **Nhiệm vụ hôm nay**, **Tiến độ từng kỹ năng**, **Lộ trình của em**. Mỗi đề xuất có mục **"Vì sao em nên làm bài này?"**.
- **Giáo viên:** menu có **Đề đầu vào**. Bảng phủ kỹ năng ghi "HSG" ở ô chưa có câu nào được duyệt.

## Lưu ý về bộ nhớ đệm của ứng dụng (PWA)

Từ bản này, tên bộ nhớ đệm trùng số phiên bản ứng dụng. Khi học sinh mở website sau cập nhật, các tệp của bản cũ được tự xóa. Audio truyện đã tải để học ngoại tuyến **không** bị xóa.
