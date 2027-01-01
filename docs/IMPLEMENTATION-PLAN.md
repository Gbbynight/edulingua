# IMPLEMENTATION-PLAN – Kế hoạch phát triển theo giai đoạn

| Giai đoạn | Nội dung | Trạng thái |
|---|---|---|
| 1. Phân tích tài liệu | Rà soát Stitch, đối chiếu BRD | ✅ `docs/PROJECT-AUDIT.md` |
| 2. Thiết kế kỹ thuật | Kiến trúc, ERD, API, RBAC, nghiệm thu | ✅ `docs/ARCHITECTURE.md`, `ACCEPTANCE-CRITERIA.md` |
| **3. Nền tảng** | Design System, component, landing, đăng nhập/đăng ký, RBAC, trang chủ HS, điều hướng 4 phân hệ, CSDL & Backend, không gian GV/Admin cơ bản | ✅ **hoàn thành 15/12/2026** (xem PROGRESS) |
| 4. Phát triển chức năng | Theo thứ tự bên dưới | ⏳ tiếp theo |
| 5. Kiểm thử & hoàn thiện | Tải 500 HS, bảo mật, mobile, AI, mất mạng | ⏳ |

## Giai đoạn 4 – thứ tự đề xuất

**4.0 PoC chấm phát âm (làm trước, 1–2 tuần)**
- Bộ dữ liệu thử: ~200 bản ghi giả lập/được đồng ý (từ đơn + câu) của học sinh THCS, có nhãn của giáo viên.
- So sánh ≥ 2 giải pháp: dịch vụ cloud Pronunciation Assessment và mô hình mở tự host (wav2vec2-phoneme + forced alignment).
- Đo: độ trễ p50/p95, tương quan với điểm giáo viên, tỷ lệ phát hiện âm vị sai, chi phí/1.000 lượt, yêu cầu máy chủ.
- Kết quả → quyết định giải pháp Hybrid; cập nhật cam kết chỉ số trong BRD.

**4.1 Luyện nói AI** – ghi âm (MediaRecorder, Opus/WebM), lưu IndexedDB khi mất mạng, upload mã hóa, STT transcript, hàng đợi `ai_jobs`, bước 2–5, lưu từng lần luyện, so sánh lần 1/lần 2, trạng thái "AI chưa cấu hình/lỗi".
**4.2 Kho truyện** – nhập 5 truyện + audio có bản quyền hợp lệ, player 0.8/1.0/1.2x, popup tra từ, Read Aloud, đọc hiểu, ghép từ/cloze, kể lại, tiến độ đọc.
**4.3 Từ điển & IPA** – mở rộng 1.000 từ (GV rà soát), Chạm để Nói, phân rã âm vị, khẩu hình, luyện cặp âm.
**4.4 Ôn luyện HSG** – ngân hàng câu hỏi, 10 đề, làm bài có đồng hồ + tự lưu, chấm tự động, giải thích, AI chấm Viết/Nói theo rubric, Mistake Bank.
**4.5 Tiện ích cá nhân hóa** – Placement Test, lộ trình cá nhân, flashcard, lịch sử, thống kê.
**4.6 Teacher Dashboard** – theo dõi tiến độ, nghe ghi âm, Teacher Override, xuất Excel/PDF, đề xuất học liệu.
**4.7 Admin Portal** – CMS + import/export, kiểm duyệt, giám sát AI/chi phí/quota, sao lưu/khôi phục, quy trình xóa dữ liệu.

Mỗi hạng mục: migration → service + test → API + test phân quyền → UI theo Stitch → E2E → thêm tệp ghi thay đổi vào `changes/`.

## Phụ thuộc cần nhà trường/khách hàng cung cấp
1. Học liệu đã rà soát (1.000 từ, 10 đề, 5 truyện + audio) hoặc phân công giáo viên rà soát bản khởi tạo.
2. Phê duyệt phạm vi gamification (XP, huy hiệu, thử thách).
3. Tài khoản & ngân sách nhà cung cấp AI cho PoC; điều khoản không lưu/không huấn luyện dữ liệu.
4. Thông tin Google Workspace của trường (nếu cần đăng nhập Google).
5. Máy chủ thử nghiệm (đề xuất ở `docs/DEPLOYMENT.md`).
