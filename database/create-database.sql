-- =====================================================================
-- EduLingua 6–9 – Tạo tài khoản & cơ sở dữ liệu PostgreSQL (máy phát triển)
-- Chạy bằng tài khoản quản trị postgres, ví dụ:
--   psql -U postgres -f database/create-database.sql
-- Hoặc mở pgAdmin / SQL Shell (psql), dán và chạy từng lệnh.
-- Đổi 'edulingua_dev' nếu muốn mật khẩu khác (nhớ sửa cả trong file .env).
-- =====================================================================
CREATE USER edulingua WITH PASSWORD 'edulingua_dev' CREATEDB;
CREATE DATABASE edulingua OWNER edulingua;
CREATE DATABASE edulingua_test OWNER edulingua;

-- Các bảng KHÔNG tạo ở đây. Sau khi chạy file này, trong thư mục dự án chạy:
--   npm run db:migrate   (tạo bảng từ drizzle/0000_init.sql)
--   npm run db:seed      (dữ liệu mẫu + tài khoản thử nghiệm)
