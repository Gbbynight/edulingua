# Báo cáo rà soát v0.11.1 (21/12/2026)

Mức độ:
- **P0**: mất dữ liệu hoặc chặn học tập;
- **P1**: sai điểm, sai phân quyền, gián đoạn đáng kể;
- **P2**: rủi ro có điều kiện hoặc trải nghiệm kém;
- **P3**: cải tiến.

Cột "Bằng chứng" là tên kiểm thử tự động. Trạng thái "Đã sửa" chỉ dùng khi đã có kiểm thử hồi quy chạy đạt.

## Tổng hợp

| # | Mức | Vấn đề | Trạng thái |
|---|---|---|---|
| 1 | P0 | Bài nói dài hơn khoảng 140 giây không nộp được (vượt giới hạn 4,5 MB của Vercel) | Đã sửa |
| 2 | P1 | Cập nhật service worker dở dang làm mất trang ngoại tuyến đang dùng | Đã sửa |
| 3 | P1 | Mất mạng khi nộp bài nói thì mất bản ghi (chỉ nằm trong bộ nhớ trang) | Đã sửa |
| 4 | P1 | Bấm nộp nhiều lần hoặc hai thiết bị cùng nộp có thể tạo bài nói trùng | Đã sửa |
| 5 | P2 | Máy cũ (Safari < 15.4) không có `crypto.randomUUID` → lỗi khi ghi xong | Đã sửa |
| 6 | P2 | Bài nói chưa có chính sách lưu trữ / xóa | Đã có cơ chế; **chờ nhà trường quyết định** thời hạn |
| 7 | P2 | Giáo viên sửa điểm thì mất dấu vết điểm cũ | Đã sửa (nhật ký giữ điểm cũ) |
| 8 | P2 | Bản ghi chưa nộp còn trên máy dùng chung sau khi đăng xuất | Đã sửa (xóa khi đăng xuất, có ghi chú cho học sinh) |
| 9 | P2 | Hiệu năng: một máy chủ 2 nhân bão hòa ở khoảng 80 yêu cầu/giây (200–320 người dùng mô phỏng) | Đã ghi nhận, đề xuất ở v0.12 |
| 10 | P3 | Truy vấn CSDL đặt trực tiếp trong trang (ngân hàng câu đầu vào, trùng ở 2 trang) | Đã chuyển vào service |
| 11 | P3 | Nộp lại bài kiểm tra đầu vào sau khi mất mạng hiện "Bài đã nộp" thay vì kết quả | Chưa sửa (dữ liệu đúng, chỉ là thông báo) |
| 12 | P3 | Giáo viên sửa bài học khi học sinh đang làm: máy chủ từ chối đúng (409), nhưng câu trả lời nháp theo phiên bản cũ không chuyển sang bản mới | Chưa sửa (ghi rõ trên thông báo) |
| 13 | P3 | Trang chủ học sinh tính hoàn thành truyện 2 lần (lộ trình và Xứ Lạng) | Chưa sửa (đề xuất gộp ở v0.12) |
| 14 | P3 | `StoryReader.tsx` dài 738 dòng, gộp nhiều trách nhiệm | Đề xuất tách ở v0.12 |

## Chi tiết

### 1. P0 – Nộp bài nói 3 phút vượt giới hạn Vercel
- **Cách tái hiện:**
  - Ghi âm 180 giây → WAV 16 kHz mono 16-bit = 44 + 180 × 32 000 = **5 760 044 byte**.
  - Vercel chặn thân yêu cầu lớn hơn 4 500 000 byte (lỗi 413) trước khi tới mã của ứng dụng.
  - Ngưỡng nằm giữa 140 và 141 giây.
- **Bằng chứng:** `tests/unit/chunked-upload.test.ts` › "xác minh lỗi: … 5 760 044 byte > 4,5 MB".
- **Cách sửa:** nộp theo **từng phần ≤ 1 MB**.
  - Mỗi phần được mã hóa AES-256-GCM ngay khi tới máy chủ.
  - Bước "hoàn tất" ghép các phần, kiểm tra SHA-256 và định dạng WAV, rồi lưu bản mã hóa.
  - Giữ nguyên chất lượng âm thanh, không cần gói trả phí, không cần thay đổi CSDL.
  - Phần nộp dở quá 24 giờ được lịch chạy hằng ngày tự dọn.
- **Kiểm thử:**
  - Integration: 5, 30, 60, 120, 150 và 180 giây (thời lượng đúng, tệp đã mã hóa, phần tạm đã xóa).
  - Unit: mỗi phần ≤ 1 MB ở cả 6 mốc.
  - E2E: ghi âm thật với micro giả lập, rồi nộp.
- **Tương thích ngược:** đường nộp một lần cũ vẫn giữ cho trình duyệt còn mã cũ, giới hạn 4 MB và báo lỗi rõ ràng.

### 2. P1 – Service worker kích hoạt dù tải bản mới chưa đủ
- **Cách tái hiện:** mất mạng khi trình duyệt đang cài bản mới.
  - Bản cũ bỏ qua lỗi tải và vẫn kích hoạt (`skipWaiting`).
  - Bước kích hoạt xóa bộ đệm của bản cũ.
  - Kết quả: không còn trang ngoại tuyến.
- **Bằng chứng:** `tests/unit/sw-install.test.ts` chạy `public/sw.js` trong môi trường giả lập. Với sw.js cũ: **2 ca thất bại** ("mất mạng khi tải trang ngoại tuyến", "thiếu một tệp JS"). Với bản sửa: đạt.
- **Cách sửa:**
  - Trang `/offline` và mọi tệp JS/CSS của nó là bắt buộc (`addAll`). Thiếu một tệp thì cài đặt thất bại và trình duyệt giữ bản đang chạy.
  - Biểu tượng và trang `/install` không bắt buộc.

### 3. P1 – Mất bản ghi khi mất mạng
- **Cách sửa:**
  - Bản ghi chưa nộp được lưu ngay vào IndexedDB của máy (khóa gắn với tài khoản).
  - Tải lại trang hoặc đóng trình duyệt vẫn khôi phục được.
  - Gửi từng phần có thử lại khi mạng chập chờn.
  - Chỉ xóa bản ghi trên máy sau khi máy chủ xác nhận đã nhận.
- **Bằng chứng:** E2E "mất mạng khi nộp bài nói…": tắt mạng → nộp báo lỗi, không tạo bài → tải lại trang → bản ghi còn → bật mạng → nộp thành công, đúng 1 bài.

### 4. P1 – Nộp trùng
- **Cách sửa:** bước hoàn tất khóa theo mã lượt nộp (`pg_advisory_xact_lock`) và kiểm tra tệp đích. Gọi lại thì trả về đúng bài đã có.
- **Bằng chứng:** integration "bấm nộp nhiều lần / hai thiết bị gửi cùng lượt → chỉ MỘT bài nói" (2 lệnh hoàn tất đồng thời).

### 6. P2 – Đề xuất chính sách lưu bài nói
| Loại | Đề xuất | Biến môi trường |
|---|---|---|
| Bài chưa chấm | Xóa sau 180 ngày kể từ khi nộp (giống bản ghi luyện đọc) | `TOUR_TALK_RETENTION_DAYS=180` |
| Bài đã chấm | Xóa **tệp âm thanh** sau 365 ngày kể từ khi chấm (hết năm học); **giữ điểm và nhận xét** làm minh chứng | `TOUR_TALK_REVIEWED_RETENTION_DAYS=365` |
| Phần nộp dở | Xóa sau 24 giờ | (luôn bật) |

- Khi chưa đặt biến thì **không xóa gì**, vì đây là quyết định của nhà trường.
- Học sinh vẫn tự xóa được bài chưa chấm. Bài đã chấm được giữ làm minh chứng tiến bộ.
- **Bằng chứng:** integration "chưa bật chính sách → không xóa gì" và "bật chính sách: …".

### 9. P2 – Hiệu năng
Kết quả đo: `docs/perf/load-test-2026-12-21.md`. Công cụ `scripts/load-test.ts` từ chối chạy với địa chỉ không phải localhost.
- Từ 30 đến 100 người dùng mô phỏng: p95 dưới 0,6 giây, 0% lỗi.
- Từ 200 người dùng: CPU 2 nhân bão hòa ở khoảng 80 yêu cầu/giây, p95 1,6 giây (200) và 4,3 giây (320), vẫn 0% lỗi.
- Đây **không phải** số đo trên Vercel + Supabase (Vercel tự mở thêm máy chủ, nhưng Supabase gói miễn phí giới hạn số kết nối).
- **Chưa kiểm chứng:** điện thoại cấu hình thấp thật, mạng 3G thật. Thử giả lập 3G bằng Playwright chưa cho số đo đáng tin nên không ghi vào báo cáo.

## Các luồng nghiệp vụ đã rà soát (không phát hiện lỗi mới)
- **Hai thiết bị cùng tài khoản:** tiến độ đọc gộp đúng (kiểm thử `progress-concurrency` sẵn có). Bài nói có mã lượt riêng nên không trùng.
- **Học sinh chuyển lớp, giáo viên ngừng phụ trách:** quyền nghe/chấm tính theo lớp **hiện tại**. Giáo viên cũ mất quyền ngay, giáo viên mới thấy lịch sử của học sinh (có ghi nhật ký).
- **Làm lại sau khi đã chấm:** bài mới ở trạng thái "chờ chấm". Dấu hộ chiếu đã đạt vẫn giữ. Điểm cũ còn trong lịch sử.
- **Điều kiện hoàn thành và dấu hộ chiếu:** dùng chung tiêu chí của Kho truyện, đã có kiểm thử.
- **Nội dung truyện đổi khi đã có bài làm:** có kiểm tra phiên bản cách chia câu (v0.10.1). Bài học tăng phiên bản thì từ chối bài nộp theo bản cũ.
- **Phân quyền:** mọi API đều có `permission` hoặc kiểm tra phạm vi trong service. Hai API nghe bài nói và ảnh bìa chỉ yêu cầu đăng nhập, phần còn lại kiểm tra trong service và đã có kiểm thử chặn sai người.
- **Nhật ký:** không ghi nội dung nhận xét, câu trả lời hay âm thanh. Nhật ký sửa điểm chỉ ghi điểm cũ và điểm mới.

## Phụ lục – Kiểm thử E2E toàn bộ trên máy thử nghiệm (21/12)
- Lần chạy đầu: 113 đạt, 1 lỗi. Ca lỗi là `dictionary.spec.ts` "gõ từ khi trang chưa sẵn sàng".
  - Nguyên nhân: ca kiểm thử giữ lại **mọi** tệp trong `_next/static/chunks`, kể cả CSS. CSS chặn hiển thị nên trang không bao giờ tới DOMContentLoaded.
  - Đã kiểm chứng: ca này lỗi cả khi dùng `sw.js` của bản main, nên không do thay đổi của v0.11.1.
  - Cách sửa: chỉ giữ tệp `.js`, đúng như chú thích của ca kiểm thử. Không tăng thời gian chờ, không bỏ ca.
  - Kết quả: chạy lặp 3 lần trên desktop và mobile-390 đều đạt.
- Ghi nhận thêm (P3, có từ trước): hai ca "Chạm để Nói" và "quản lý từ vựng" **không chạy lặp được** trên cùng một CSDL (`--repeat-each`).
  - Lần sau gặp dữ liệu do lần trước để lại, ví dụ mục từ đã được duyệt.
  - Khi chạy bộ đầy đủ một lần, hai ca này đều đạt.
