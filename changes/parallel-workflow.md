---
type: patch
title: Quy trình làm nhiều PR cùng lúc
---
- Mỗi PR ghi thay đổi vào một tệp riêng trong `changes/`; mỗi đợt gom các PR vào một nhánh phát hành, `npm run release` đổi số phiên bản một lần. Không đổi giao diện, không có migration.

## PROGRESS
- **Đã làm:** quy tắc làm song song trong `CLAUDE.md` mục 6, thư mục `changes/`, lệnh `npm run release` (`scripts/release.ts`).
- **Đã kiểm tra:** kiểm thử đơn vị `tests/unit/release.test.ts` chạy trên nội dung thật của 5 tệp; chạy thử trọn một đợt hai PR trên bản sao. Rà soát độc lập (AI): sửa 8 chỗ, gồm nguy cơ đưa lên trang bản chưa kiểm tra chung và thiếu bước cho PR có migration.
- **Còn thiếu:** chưa dùng cho một đợt phát hành thật.
