# Ghi thay đổi của từng PR

Mỗi PR thêm **một tệp** vào thư mục này, tên là phần sau dấu `/` của tên nhánh: nhánh `claude/comparison-grade-8` → `changes/comparison-grade-8.md`, không tạo thư mục con. PR không sửa số phiên bản, `CHANGELOG.md`, `PROGRESS.md`. Nhờ vậy nhiều PR làm cùng lúc không xung đột với nhau.

```md
---
type: patch
title: So sánh trạng từ lớp 8
---
- Nội dung ghi vào CHANGELOG, viết cho người dùng đọc.

## PROGRESS
- **Đã làm:** …
- **Đã kiểm tra:** …
- **Còn thiếu:** …
```

- `type: minor`: thêm mục hoặc chức năng mới. `type: patch`: sửa lỗi, bổ sung nhỏ, học liệu cho mục đã có.
- Ghi rõ có migration hoặc cần `db:update-content` hay không.
- Cần đúng một dòng `## PROGRESS`; không dùng tiêu đề `#`, `##` nào khác. Phần trên dòng đó vào `CHANGELOG.md`, phần dưới vào `PROGRESS.md`.

## Phát hành một đợt (chỉ phiên gộp làm)
Gom mọi PR đã duyệt của đợt vào một nhánh, để CI kiểm tra chúng **cùng nhau một lần** và trang chỉ cập nhật một lần.

1. Xem từng PR: CI đạt, người dùng đã duyệt. PR có tệp mới trong `drizzle/` hoặc cần `db:update-content` thì dừng, báo người dùng làm theo `docs/DEPLOYMENT.md` trước khi đưa lên.
2. Tạo nhánh `release/<ngày>` từ `main` mới nhất, `git merge` lần lượt nhánh của từng PR. Xung đột nhỏ thì sửa ngay trên nhánh phát hành, không đẩy lên nhánh của PR; xung đột về nội dung thì bỏ PR đó khỏi đợt và báo người dùng.
3. Chạy `npm run release -- --dry-run` để xem trước, rồi `npm run release`. Chạy lint, typecheck, test, build.
4. Mở PR phát hành. CI đạt và `main` chưa đổi thì gộp bằng **merge commit** (không squash), để GitHub tự đánh dấu các PR trong đợt là đã gộp. `main` đã đổi thì cập nhật nhánh phát hành và chờ CI lại.
5. Kiểm tra `/api/v1/health` báo đúng phiên bản và các PR của đợt đã đóng.

PR phát hành không cần tệp riêng trong `changes/`. Không gộp thẳng PR nội dung vào `main`: mỗi lần gộp là trang chạy thật cập nhật ngay, trong khi số phiên bản chưa đổi.
