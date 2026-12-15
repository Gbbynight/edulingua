# ACCEPTANCE-CRITERIA – Tiêu chí nghiệm thu

Mỗi tiêu chí ghi cách kiểm chứng. ✅ = đã đạt và có kiểm thử tự động ở Giai đoạn 3.

## A. Giai đoạn 3 – Nền tảng

| Mã | Tiêu chí | Cách kiểm chứng | KQ |
|---|---|---|---|
| AC-01 | Trang giới thiệu hiển thị 4 phân hệ, liên kết `#modules`, `#placement`, `#roles` hoạt động, nút CTA dẫn tới đăng ký | E2E `public-auth.spec` | ✅ |
| AC-02 | Học sinh tự đăng ký với khối 6–9, trình độ, đồng ý xử lý dữ liệu bắt buộc; mã lớp tùy chọn | E2E + integration | ✅ |
| AC-03 | Không thể tự đăng ký vai trò GV/Admin (trường `role` bị bỏ qua) | unit `validation` | ✅ |
| AC-04 | Đăng nhập đúng → chuyển đúng không gian theo vai trò; sai → thông báo tiếng Việt, không tiết lộ tài khoản tồn tại | E2E + integration | ✅ |
| AC-05 | Sau 5 lần sai trong 15 phút → khóa tạm (HTTP 429) | integration | ✅ |
| AC-06 | Truy cập `/student|/teacher|/admin` khi chưa đăng nhập → `/login?next=…`, đăng nhập xong quay lại đúng trang | E2E | ✅ |
| AC-07 | Sai vai trò → trang `/forbidden` (trang) / HTTP 403 (API); chưa đăng nhập → HTTP 401 | E2E `rbac.spec` | ✅ |
| AC-08 | Giáo viên không xem/giao bài cho lớp của giáo viên khác (404) | integration + E2E | ✅ |
| AC-09 | API thay đổi dữ liệu từ Origin lạ bị từ chối (403 BAD_ORIGIN) | E2E | ✅ |
| AC-10 | Cookie phiên httpOnly, SameSite=Lax; header CSP/X-Frame-Options/Permissions-Policy | E2E | ✅ |
| AC-11 | Khóa tài khoản / đổi vai trò thu hồi phiên ngay; admin không tự khóa, luôn còn ≥1 admin | integration + E2E | ✅ |
| AC-12 | Trang chủ học sinh: mọi số liệu lấy từ CSDL (streak, nhiệm vụ hôm nay, sổ tay, bài GV giao, số học liệu); tài khoản mới hiển thị 0 | integration + E2E | ✅ |
| AC-13 | Điều hướng thật giữa Hành trình và 4 phân hệ trên desktop (thanh trên) và mobile 390px (thanh đáy), có `aria-current` | E2E | ✅ |
| AC-14 | Không tràn ngang trên mobile 390px ở 5 trang chính | E2E `mobile.spec` | ✅ |
| AC-15 | Tra từ điển (Anh hoặc Việt), hiển thị IPA UK/US đúng ký hiệu, lưu/bỏ lưu sổ tay | E2E + integration | ✅ |
| AC-16 | Mất mạng hiển thị trạng thái rõ ràng; có mạng lại báo đã kết nối | E2E | ✅ |
| AC-17 | Chức năng chưa triển khai hiển thị thông báo "Giai đoạn 4", không có nút bấm chết, không có điểm giả | Rà soát thủ công + E2E | ✅ |
| AC-18 | GV tạo lớp → HS tham gia bằng mã → GV giao bài → HS thấy bài trên trang chủ | E2E | ✅ |
| AC-19 | Admin cấp tài khoản, khóa/mở khóa, xem nhật ký, xem ma trận RBAC | E2E | ✅ |
| AC-20 | `lint`, `typecheck`, `build` không lỗi | CI | ✅ |

## A2. Giai đoạn 4 – đợt 1 (Ôn HSG, Flashcard)

| Mã | Tiêu chí | Cách kiểm chứng | KQ |
|---|---|---|---|
| AC-21 | Chỉ đề có câu hỏi và trạng thái IN_REVIEW/PUBLISHED mới làm được; đề khác 409 | integration + E2E | ✅ |
| AC-22 | Đáp án/giải thích không được gửi xuống trình duyệt khi bài chưa nộp | integration | ✅ |
| AC-23 | Đồng hồ theo hạn nộp của server; hết giờ không lưu thêm được, bài tự nộp với đáp án đã lưu | integration + E2E | ✅ |
| AC-24 | Tự lưu sau mỗi câu; tải lại trang không mất bài; mất mạng lưu trên máy (IndexedDB), có mạng tự đồng bộ | E2E | ✅ |
| AC-25 | Chấm đúng trắc nghiệm & điền từ (không phân biệt hoa/thường, khoảng trắng); nộp 2 lần không chấm lại | unit + integration | ✅ |
| AC-26 | Kết quả hiển thị điểm hệ 10, đáp án đúng, giải thích từng câu; câu sai vào Kho câu sai, làm đúng lần sau thì rời kho | integration + E2E | ✅ |
| AC-27 | Học sinh khác / giáo viên không xem, sửa, nộp được bài của học sinh (404/403) | integration + E2E | ✅ |
| AC-28 | Flashcard: chỉ chấm sau khi lật thẻ; Nhớ → +bậc (3 ngày), Chưa nhớ → 1 ngày | integration + E2E | ✅ |

## A3. Giai đoạn 4 – đợt 2 (Báo cáo giáo viên)

| Mã | Tiêu chí | Cách kiểm chứng | KQ |
|---|---|---|---|
| AC-29 | Trang kết quả lớp: đã nộp/sĩ số, tỷ lệ hoàn thành, điểm TB, chưa làm, phổ điểm, câu nhiều HS sai, tỷ lệ đúng từng câu – khớp dữ liệu thật | unit + integration + E2E | ✅ |
| AC-30 | Tải Excel 3 trang tính, tên file không dấu, số liệu khớp màn hình; có ghi nhật ký | integration + E2E (đọc lại file) | ✅ |
| AC-31 | GV khác / HS không xem được báo cáo, bài làm (404/403); HS rời lớp → GV mất quyền xem | integration + E2E | ✅ |
| AC-32 | Bài giao đề HSG hiển thị số HS đã nộp sau thời điểm giao | integration + E2E | ✅ |

## B. Giai đoạn 4–5 (theo BRD 6.3 – sẽ đo thực tế)

| Mã | Tiêu chí | Cách kiểm chứng |
|---|---|---|
| AC-30 | Quy trình luyện nói 5 bước hoàn chỉnh cho 3 chủ đề (A1–B1 + một số B2) | E2E với micro giả lập + kiểm tra GV |
| AC-31 | Thời gian trả kết quả chấm phát âm từ đơn < 1,0 s (p95) trên hạ tầng chuẩn | Báo cáo PoC + đo tải |
| AC-32 | Độ chính xác STT ≥ 90% (WER ≤ 10%) với giọng HS THCS, môi trường ít ồn | Bộ dữ liệu có nhãn |
| AC-33 | Khi AI chưa cấu hình/lỗi: bài được lưu, trạng thái rõ, thử lại được, không có điểm | Integration + E2E |
| AC-34 | GV sửa điểm từng tiêu chí và điểm tổng; lịch sử hiệu chỉnh được lưu | E2E |
| AC-35 | Bài làm & ghi âm lưu IndexedDB khi mất mạng, tự đồng bộ khi có mạng | E2E offline |
| AC-36 | Ghi âm mã hóa AES-256 khi lưu; tự xóa sau 12 tháng; yêu cầu xóa thực hiện được | Integration + kiểm tra file |
| AC-37 | 500 HS đồng thời làm bài/thu âm không bị ngắt | k6/Artillery |
| AC-38 | Đủ định mức học liệu MVP, có nguồn gốc & đã rà soát | Danh mục học liệu ký duyệt |
| AC-39 | Xuất báo cáo Excel/PDF cho cả kết quả Luyện nói & Kho truyện | E2E + so sánh |
