# CLAUDE.md – Nguyên tắc làm việc xuyên suốt dự án EduLingua 6–9

Tài liệu này dành cho mọi lập trình viên/AI tham gia dự án. Đọc trước khi sửa mã.

## 1. Nguồn sự thật
1. **BRD bản chốt MVP** (`docs/source/BRD-ban-chot-MVP.docx`) – ưu tiên cao nhất về nghiệp vụ.
2. **Yêu cầu xây dựng** (`docs/source/YEU-CAU-XAY-DUNG.md`).
3. **Giao diện Stitch gốc** (`design/stitch-original/`) – nguồn tham chiếu thị giác. **Không sửa** thư mục này.
4. Khi Stitch mâu thuẫn BRD → làm theo BRD, ghi lại trong `docs/PROJECT-AUDIT.md` mục "Điều chỉnh so với Stitch".

## 2. Nguyên tắc bắt buộc
- Không tự cắt chức năng đã thống nhất; không mở rộng ngoài BRD.
- **Không tạo nút bấm không hoạt động.** Chức năng chưa làm hiển thị bằng `PhaseNotice` hoặc nhãn "GĐ4", không giả lập.
- **Không hard-code điểm, tiến độ, XP, kết quả học tập.** Mọi số liệu trên giao diện lấy từ CSDL.
- **AI chưa cấu hình / lỗi**: báo rõ trạng thái, lưu bài, cho thử lại; **không tạo điểm ngẫu nhiên**; không dùng Speech-to-Text để giả lập điểm phát âm IPA.
- XP, huy hiệu, thử thách: chỉ ở mức giao diện mô phỏng cho tới khi được phê duyệt phạm vi.
- Dữ liệu dev/test là dữ liệu giả lập (`*@edulingua.local`), không dùng dữ liệu học sinh thật.

## 3. Bảo mật (học sinh THCS)
- Phân quyền kiểm tra **ở Backend**: trang dùng `requireRole()`, API dùng `api({ permission })`. `src/proxy.ts` chỉ là lớp chặn sớm.
- Ma trận quyền duy nhất: `src/lib/rbac.ts`. Thêm quyền mới → cập nhật ma trận + test `tests/unit/rbac.test.ts`.
- Giáo viên chỉ truy cập lớp mình (`getTeacherClass` trả 404 với lớp của người khác).
- Không đặt khóa API/mật khẩu trong mã Frontend hay biến `NEXT_PUBLIC_*`. Khóa AI chỉ đọc ở server.
- API thay đổi dữ liệu phải kiểm tra Origin (đã có trong `api()`); cookie phiên `httpOnly`, `SameSite=Lax`, `Secure` khi production.
- Mọi thao tác quản trị/xác thực ghi `audit_logs`.

## 4. Quy ước mã
- Mã nguồn, tên biến, commit: **tiếng Anh**. Giao diện, thông báo lỗi, tài liệu: **tiếng Việt**.
- Next.js App Router + TypeScript strict; Tailwind v4 với token trong `src/app/globals.css` (từ Design System).
- Logic nghiệp vụ trong `src/server/services/*` (nhận `db` làm tham số để test được); Route Handler chỉ parse/validate (zod) rồi gọi service.
- Thuật toán thuần đặt trong `src/lib/*` và có unit test.
- Ảnh Stitch dùng qua `<Illustration assetKey=…>`; thêm ảnh mới → khai báo trong `src/lib/stitch-assets.json`.
- IPA dùng class `.ipa` (font Noto Sans Mono có đủ ký hiệu IPA).
- Tôn trọng `prefers-reduced-motion`; không dùng `backdrop-blur` (máy học sinh cấu hình thấp).

## 5. Quy trình mỗi thay đổi
1. Đọc yêu cầu → đối chiếu BRD (`docs/REQUIREMENTS-TRACEABILITY.md`).
2. Viết/cập nhật migration (`npm run db:generate`) nếu đổi schema – **không sửa migration đã phát hành**.
3. Viết test (unit/integration/E2E) cho hành vi mới, đặc biệt phân quyền.
4. Chạy: `npm run lint && npm run typecheck && npm test && npm run build && npm run test:e2e`.
5. **Rà soát độc lập trước khi mở PR:** giao cho một agent riêng (chưa thấy quá trình làm) đọc diff để tìm lỗi logic, lỗ hổng bảo mật/phân quyền, sai nội dung học liệu (đáp án, giải thích, tiếng Anh) và lỗi giao diện (tràn chữ, tương phản, điện thoại 390px). Sửa hết lỗi xác nhận được; ghi tóm tắt kết quả rà soát vào mô tả PR. Không cài công cụ/skill bên ngoài cho bước này.
6. Cập nhật `PROGRESS.md` (kết quả kiểm thử, cái đã chạy thật, cái còn thiếu) và `CHANGELOG.md`.
7. Báo cáo trung thực: đã xong / chưa xong / hạn chế kỹ thuật.
