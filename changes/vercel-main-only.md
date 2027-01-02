---
type: patch
title: Chỉ đăng bản chính thức lên Vercel
---
- Vercel chỉ đăng khi mã vào `main`, bỏ qua các nhánh nháp, để không hết 100 lần đăng mỗi ngày của gói miễn phí. PR không còn đường link xem thử.
- Giao diện, đề thi và kết quả học không đổi. Không có migration, không cần `db:update-content`.

## PROGRESS
- **Đã làm:** `git.deploymentEnabled` trong `vercel.json`, ghi chú ở `docs/DEPLOYMENT.md`.
- **Đã kiểm tra:** đối chiếu tài liệu Vercel; thử mẫu tên nhánh bằng minimatch (`main` được đăng, `claude/*` và `release/*` không).
- **Còn thiếu:** nhánh tạo từ trước bản này cần ghép `main` mới nhất thì mới hết tự đăng.
