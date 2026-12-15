# PROGRESS – Theo dõi tiến độ EduLingua 6–9

Cập nhật: **15/12/2026** • Phiên bản: **0.3.0** • Giai đoạn hiện tại: **3 – Nền tảng: HOÀN THÀNH**

| Giai đoạn | Trạng thái |
|---|---|
| 1. Phân tích tài liệu | ✅ `docs/PROJECT-AUDIT.md`, `docs/REQUIREMENTS-TRACEABILITY.md` |
| 2. Thiết kế kỹ thuật | ✅ `docs/ARCHITECTURE.md`, `docs/IMPLEMENTATION-PLAN.md`, `docs/ACCEPTANCE-CRITERIA.md` |
| 3. Nền tảng | ✅ 15/12/2026 |
| 4. Phát triển chức năng | ⏳ Bắt đầu bằng PoC chấm phát âm |
| 5. Kiểm thử & hoàn thiện | ⏳ |

## Kết quả kiểm thử Giai đoạn 3
Lint ✅ • TypeScript ✅ • Build ✅ • Unit 34/34 ✅ • Integration 10/10 ✅ • E2E 17/17 ✅ (desktop + mobile 390px) • `npm audit` 0 lỗ hổng.
Chi tiết, danh sách 10 lỗi đã phát hiện & sửa: [docs/TEST-REPORT.md](docs/TEST-REPORT.md).

## Chức năng đã hoạt động thực tế (có CSDL, có kiểm thử)
- **Trang giới thiệu** theo Stitch Adventure Path, bổ sung mục Kiểm tra xếp lớp & Dành cho Giáo viên.
- **Đăng ký học sinh** (khối 6–9, trình độ, mã lớp, email phụ huynh, đồng ý xử lý dữ liệu bắt buộc) và **đăng nhập** (Argon2id, khóa tạm sau 5 lần sai, tự nhận vai trò, quay về trang đang xem).
- **Phân quyền RBAC ở Backend** cho trang & API; giáo viên chỉ thấy lớp mình; chống CSRF theo Origin; header bảo mật; nhật ký hệ thống.
- **Trang chủ học sinh**: chuỗi ngày học, nhiệm vụ hôm nay, lộ trình chặng, 4 thẻ phân hệ, sổ tay, bài GV giao, tham gia lớp – toàn bộ từ dữ liệu thật.
- **Điều hướng 4 phân hệ** (thanh trên desktop, thanh đáy mobile, chế độ VI / VI–EN):
  - Luyện nói: 3 chủ đề BRD, lọc cấp độ, tìm kiếm, Bước 1 từ vựng + IPA + nghe (giọng máy trình duyệt).
  - Kho truyện: thư viện 5 truyện (khung), lọc Level 1–3.
  - Ôn HSG: 10 bộ đề (khung), lọc khối & mức độ.
  - Từ điển IPA: tra Anh/Việt 125 từ, IPA UK/US, nghe 1.0x/0.7x, lưu/bỏ lưu sổ tay; trang Sổ tay với lịch ôn 1-3-7-30.
- **Không gian Giáo viên**: tạo lớp/đội tuyển, mã tham gia, danh sách học sinh, giao bài có hạn nộp.
- **Admin Portal**: thống kê tài khoản, cấp tài khoản, đổi vai trò, khóa/mở (thu hồi phiên), nhật ký, ma trận RBAC, trạng thái cấu hình AI.
- Thông báo trạng thái **mất mạng / kết nối lại**; trang `/forbidden`, 404, `/privacy` (dự thảo).

## Còn cần hoàn thiện
**Giai đoạn 4 (theo thứ tự):** PoC chấm phát âm → Luyện nói bước 2–5 (ghi âm, STT, AI, nói lại, IndexedDB) → Kho truyện (nội dung, audio, Read Aloud, câu hỏi) → Từ điển (1.000 từ, Chạm để Nói, âm vị) → Ôn HSG (câu hỏi, làm bài, chấm, giải thích, Mistake Bank, rubric AI) → Placement Test, flashcard, lịch sử → GV: tiến độ, nghe ghi âm, sửa điểm AI, xuất Excel/PDF → Admin: CMS, giám sát AI/chi phí, sao lưu.

**Thiếu sót của nền tảng hiện tại:** quên/đổi mật khẩu, hồ sơ cá nhân, yêu cầu xóa dữ liệu, mã hóa AES-256 bản ghi âm (chưa có ghi âm), đăng nhập Google.

## Hạn chế kỹ thuật & rủi ro
1. **Ảnh minh họa Stitch chưa được tải về**: môi trường phát triển bị chặn truy cập `lh3.googleusercontent.com`. Website đang trỏ tạm liên kết gốc (hiển thị được trên trình duyệt có Internet nếu liên kết chưa hết hạn). Cần chạy `npm run assets:fetch` sớm.
2. Học liệu: 125/1.000 từ, IPA & nghĩa **chưa được giáo viên rà soát**; 10 đề và 5 truyện mới là khung (trạng thái "Đang biên soạn").
3. Nghe phát âm dùng giọng máy của trình duyệt – chất lượng khác nhau theo thiết bị; không phải audio bản xứ.
4. Chỉ số IPA (<0,5–1 s, ≥90%) và 500 HS đồng thời **chưa được đo** – không cam kết trước PoC/kiểm thử tải.
5. E2E mới chạy trên Chromium; chưa thử Safari/iOS thật.
6. XP/huy hiệu/thử thách chưa tính – chờ phê duyệt phạm vi.

## Cần quyết định từ phía nhà trường
Phân công rà soát học liệu • Phê duyệt gamification • Nhà cung cấp AI cho PoC • Đăng nhập Google Workspace • Rà soát pháp lý thông báo dữ liệu • Ảnh bìa truyện "The Windmill Dream".

## Nhật ký giai đoạn
- **15/12/2026 – GĐ3**: Khởi tạo repo, chuyển Design System sang Tailwind v4, 33 route, 13 bảng CSDL + migration, seed học liệu khởi tạo, 61 kiểm thử tự động. Xem [CHANGELOG.md](CHANGELOG.md).
