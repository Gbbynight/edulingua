# Đưa v0.11.0 – Khám phá Xứ Lạng lên website thật

## Gồm những gì
- **Discover Lang Son – Khám phá Xứ Lạng**, có lối vào từ trang chủ học sinh và Kho truyện. Phân hệ gồm:
  - sơ đồ khám phá (minh họa, không theo tỉ lệ);
  - hộ chiếu "My Lang Son Passport";
  - 5 chặng mẫu;
  - hoạt động "Be a Local Tour Guide – Em là hướng dẫn viên".
- Trang giáo viên và quản trị viên **Xứ Lạng** để:
  - chấm bài nói theo rubric 5 tiêu chí và xuất Excel;
  - đối chiếu nguồn tham khảo;
  - sửa thông tin địa phương và hoạt động hướng dẫn viên;
  - tải ảnh thật kèm nguồn;
  - gắn bài mới.

## Cơ sở dữ liệu
Migration `0014_discover_lang_son` **chỉ thêm** 2 bảng: `local_lessons` và `tour_guide_talks`.

File nâng cấp cũng nạp 5 bài mẫu:
- mỗi bài là một truyện ở trạng thái **Chờ duyệt**, kèm thông tin địa phương và bản dịch nháp;
- dùng `ON CONFLICT DO NOTHING`, không ghi đè dữ liệu có sẵn.

Học sinh **chưa thấy** bài nào cho tới khi quản trị viên xuất bản ở Kho truyện. Khi xuất bản phải đánh dấu đã xác nhận bản quyền.

### Bước 1 – Chạy file nâng cấp (Supabase → SQL Editor)
1. Mở file `docs/sql/nang-cap-0014.sql`. File này sinh bằng lệnh:
   ```
   npx tsx scripts/migration-sql.ts 0014_discover_lang_son edulingua_app --discover
   ```
2. Dán **toàn bộ** nội dung file vào SQL Editor rồi bấm **Run**.
3. Supabase có thể hỏi về RLS. Chọn **Run without RLS**, giống 28 bảng hiện có (website kết nối trực tiếp bằng tài khoản `edulingua_app`).
4. **Kết quả đúng:** dòng `Xong: đã nâng cấp 0014_discover_lang_son` và cột `so_bai_xu_lang` = 5.

File đã được thử trên PostgreSQL 16, với tài khoản quản trị không phải superuser:
- bảng mới thuộc `edulingua_app`;
- cấu trúc giống hệt khi chạy `db:migrate` (so sánh `pg_dump`);
- nội dung 5 bài giống hệt dữ liệu mẫu;
- quyền tạm đã thu hồi;
- chạy lần 2 tự từ chối;
- `db:migrate` chạy sau đó không làm lại gì.

### Bước 2 – Gộp mã
Gộp PR vào `main`. Vercel tự triển khai. Mở `/api/v1/health` và kiểm tra `"version":"0.11.0"`.

### Bước 3 – Duyệt và xuất bản bài
1. **Giáo viên:**
   - vào **Xứ Lạng → Bài học địa phương** và đọc nguồn;
   - bấm **"Tôi đã đối chiếu nguồn"**;
   - đọc bài và bản dịch ở Kho truyện.
2. **Quản trị viên:** vào **Kho truyện**, xuất bản từng bài và xác nhận bản quyền. Bài do nhóm phát triển tự soạn.
3. Giao bài cho lớp như truyện bình thường.

## Quy tắc hộ chiếu
- **Dấu Khám phá:** hoàn thành bài theo tiêu chí chung của Kho truyện (xem hết câu, đủ thời gian đọc hoặc nghe, bài tập đạt). Chỉ mở trang thì không được dấu.
- **Dấu Hướng dẫn viên:** bài nói được giáo viên chấm từ 15/25 điểm trở lên. Bài nộp nhưng chưa chấm thì hiện "chờ chấm", chưa có dấu.
- Không có XP toàn ứng dụng, không có điểm phát âm tự động.

## Giới hạn hiện tại
- **Ảnh:** chưa có ảnh thật của địa danh. Trang đang dùng tranh minh họa vẽ riêng, có ghi rõ "minh họa". Giáo viên tải ảnh thật (tự chụp hoặc được phép dùng) ở trang Xứ Lạng, bắt buộc ghi nguồn.
- **Nội dung do AI soạn:** giáo viên cần đọc và duyệt. Hai điểm nên kiểm tra kỹ:
  - nguồn của bài thạch đen;
  - cách gọi tên nghi lễ Then (nên hỏi nghệ nhân địa phương).
- **Bài nói học sinh:** được giữ làm minh chứng, chưa có lịch tự xóa. Bài đã chấm thì học sinh không xóa được.
