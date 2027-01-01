---
type: minor
title: Nhập và phát hành nhiều đề HSG cùng lúc
---
- Quản trị › Đề HSG: chọn nhiều file JSON một lần (tối đa 200). Hệ thống kiểm tra từng file trước, báo file lỗi, câu trùng, đề đã có; bấm một nút để nhập mọi đề mới ở trạng thái Bản nháp. Đề đã có được bỏ qua, không bị ghi đè.
- Khung “Phát hành nhiều đề”: chọn tất cả, chọn theo lớp, chọn các đề vừa nhập hoặc tích từng đề trong bảng, rồi xác nhận một lần.
- Kiểm tra câu trùng chỉ tải các câu cần so thay vì cả kho câu hỏi.
- Không có migration, không cần `db:update-content`.

## PROGRESS
- **Đã làm:** nhập nhiều file (`BulkExamImport`), chọn và phát hành nhiều đề (`ExamSelection`, `PUT /api/v1/admin/exams/publish`), nhật ký ghi riêng từng đề.
- **Đã kiểm tra:** kiểm thử đơn vị, tích hợp và E2E (điện thoại 390px), gồm mất mạng giữa chừng, file lỗi, trùng mã, sai quyền; chạy thử với 50 file `HSG7-BD51` … `BD100` trên CSDL mẫu. Rà soát độc lập (AI): sửa 6 chỗ, gồm đề đã lưu nhưng mất phản hồi bị báo là bỏ qua, và hai file trùng câu nhau tạo đề thiếu câu.
- **Còn thiếu:** thay bản nháp và cập nhật lời giải vẫn làm từng file, vì cần xem trước và xác nhận riêng.
