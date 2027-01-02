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
- XP, thử thách: chỉ ở mức giao diện mô phỏng cho tới khi được phê duyệt phạm vi. Huy hiệu đã được chủ dự án duyệt (02/01/2027), tính từ kết quả học thật (`src/lib/badges.ts`).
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
6. Thêm một tệp vào `changes/` ghi nội dung cho `CHANGELOG.md` và `PROGRESS.md` (kết quả kiểm thử, cái đã chạy thật, cái còn thiếu). Tên tệp, định dạng: `changes/README.md`. **Không sửa trực tiếp** hai tệp đó, cũng không đổi số phiên bản.
7. Báo cáo trung thực: đã xong / chưa xong / hạn chế kỹ thuật.

## 6. Làm nhiều phiên cùng lúc
Người dùng thường chạy 2–3 phiên AI song song. Để không xung đột:
- **Mặc định mọi phiên là phiên nội dung:** làm đúng mảng được giao, hoàn tất PR (kể cả rà soát ở mục 5) rồi dừng và báo người dùng. Không tự gộp.
- **Báo chỗ trước khi làm:** lấy `main` mới nhất, xem các PR đang mở, rồi mở ngay một PR nháp (draft) ghi rõ sẽ sửa bài, trang nào và có đổi CSDL không. Trùng với PR đang mở thì báo người dùng trước khi làm. Xong việc thì xem lại lần nữa rồi chuyển PR sang sẵn sàng.
- **Mỗi PR một phiên phụ trách.** Không đẩy lên nhánh của phiên khác. Nhánh của mình có commit lạ trên GitHub thì dừng lại, báo người dùng; không ghi đè.
- **Không sửa trong PR nội dung:** số phiên bản ở `package.json`, `package-lock.json`, `public/sw.js`; `CHANGELOG.md`; `PROGRESS.md`. Chỉ `npm run release` sửa các chỗ này.
- **Không cần cập nhật nhánh mỗi khi `main` đổi.** Phiên gộp sẽ ghép và kiểm tra chung.
- **Giảm chỗ dễ đụng:** chức năng mới đặt ở tệp mới; kiểm thử E2E mới đặt ở tệp `e2e/*.spec.ts` riêng thay vì nối vào cuối tệp cũ. Tệp do `build.py` sinh ra mà xung đột thì ghép phần nguồn rồi chạy lại `build.py`, không ghép tay.
- **Khi người dùng yêu cầu gộp hoặc đưa lên trang,** phiên nhận yêu cầu làm phiên gộp cho đúng các PR được nêu, dù chỉ một PR, và làm đủ các bước phát hành trong `changes/README.md`. Còn PR khác cũng sẵn sàng thì hỏi có đưa vào cùng đợt không.
