# Tốc độ website trên Vercel – số liệu đo & nguyên nhân (v0.8.4 – v0.8.5)

## 1. Đo trên website thật (16/12/2026, 12:10–12:20)
`GET https://edulingua-gbbynight.vercel.app/api/v1/health` – thời gian máy chủ chạy **một** câu truy vấn đơn giản nhất (`select 1`):

| Lần | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| `dbLatencyMs` | 1.502 | 1.485 | 1.601 | 1.519 | 1.642 |

- Cùng vùng (máy chủ và CSDL cùng một trung tâm dữ liệu), con số này chỉ khoảng **1–10 ms**. Trên website thật nó là **~1,5 giây, ổn định cả 5 lần** → không phải "khởi động lạnh" ngẫu nhiên mà là **mở kết nối mới tới CSDL ở xa** mỗi lần.
- Phiên bản đang chạy trên Vercel **cũ hơn v0.8.2** (phản hồi không có trường `storage` – trường này có từ v0.8.2). → Vercel **chưa tự triển khai** từ GitHub; v0.8.3 chưa lên production (nên chưa cần lo lỗi thiếu cột).

## 2. Phân tích nguyên nhân (đo trên máy thử nghiệm, giả lập độ trễ mạng)
Đặt bộ trễ 100 ms/lượt đi–về giữa ứng dụng và PostgreSQL, chạy bản đóng gói production (`npm run build && npm start`):

| Phép đo | Kết quả |
|---|---|
| Mở kết nối mới (không TLS) | ~4 lượt đi–về (413 ms). Supabase có TLS → ~6 lượt |
| Truy vấn trên kết nối sẵn có | 1 lượt đi–về (102 ms) |
| Sau **12 giây** không ai dùng (bản cũ) | 413 ms – kết nối đã bị đóng, phải mở lại |

→ 1,5 giây ÷ ~6 lượt ≈ **250 ms mỗi lượt đi–về** giữa hàm Vercel và Supabase ⇒ **hai bên đang ở hai vùng khác nhau** (ví dụ Vercel mặc định Washington D.C. `iad1`, Supabase ở Singapore).

Nguyên nhân thứ hai (trong mã): thư viện `pg` mặc định **đóng kết nối rảnh sau 10 giây**. Học sinh đọc truyện/làm bài thường dừng > 10 giây giữa hai lần bấm → gần như mỗi lần chuyển trang lại tốn ~1,5 giây mở kết nối.

Nguyên nhân thứ ba: một số trang giáo viên chạy truy vấn **nối tiếp** nhau.

## 3. Đã tối ưu trong mã (v0.8.4)
| Thay đổi | Trước | Sau |
|---|---|---|
| Giữ kết nối rảnh 5 phút (`DB_IDLE_TIMEOUT_MS`, mặc định 300000), bật keep-alive, tự mở lại khi pooler đóng kết nối | Sau 12–30 giây rảnh: 413 ms | 102 ms (không mở lại) |
| Kết quả bài thi của lớp | 13 lượt đi–về nối tiếp | **4** |
| Trang lớp học | 6 | **3** |
| Kết quả đọc truyện của lớp | 5 | **3** |
| Chi tiết đọc truyện của 1 học sinh | 5 | **3** |
| Trang học sinh (trang chủ, kho truyện, truyện, từ điển, HSG, sổ tay) | 2–4 | 2–4 (đã tối ưu từ v0.8.1) |

Cách làm: chạy song song các truy vấn độc lập; quyền giáo viên **vẫn kiểm tra trước khi trả dữ liệu** (sai lớp → 404, không lộ dữ liệu). Toàn bộ 188 kiểm thử đạt.

Ước tính trên Vercel với độ trễ đo được (250 ms/lượt): trang Kết quả bài thi ~**4,8 s → ~1,0 s** (khi kết nối còn giữ). Nếu đặt cùng vùng (mục 4): **dưới 0,2 s**.

## 4. Việc nhà trường cần làm (quan trọng nhất – 5 phút)
1. Supabase → Project Settings → General: xem **Region** của CSDL (ví dụ *Southeast Asia (Singapore)*).
2. Vercel → Project → **Settings → Functions → Function Region**: chọn vùng **trùng** (Singapore = `sin1`). Lưu → **Redeploy**.
3. Sau khi triển khai v0.8.4, mở `https://<tên-miền>/api/v1/health?detail=1` để kiểm tra:
   - `functionRegion` và `dbRegion` cùng khu vực (ví dụ `sin1` ↔ `ap-southeast-1`);
   - `timing.roundTripsMs` phải **dưới 10** (ms). Nếu vẫn ~250 → vùng chưa khớp;
   - `version` = phiên bản đang chạy, `commit` = mã commit GitHub.

## 5. Tự đo lại
- Trên website: mở `/api/v1/health?detail=1` vài lần (cách nhau > 15 giây) – ghi `dbLatencyMs`, `timing`.
- Trên máy: `DB_LOG=1 npm start` in từng câu truy vấn của mỗi trang.

## 6. Đo lại ở v0.8.5 (16/12/2026) – dữ liệu lớn, từng API, mạng yếu
Dữ liệu giả lập khối lượng lớn: `npm run perf:seed` → **151 học sinh trong 1 lớp × 20 truyện × 3 lượt bài tập** (9.000 lượt, 3.000 dòng tiến độ). Bản đóng gói production (`npm run build && npm start`). Số liệu: `npm run perf:api` (trung vị; thời gian máy chủ và số truy vấn lấy từ header `Server-Timing`).

### 6.1. Báo cáo đọc truyện của lớp (151 HS × 20 truyện)
| Đo | v0.8.4 | v0.8.5 |
|---|---:|---:|
| Hàm báo cáo – CSDL cục bộ | 654 ms | **163 ms** |
| Hàm báo cáo – bộ trễ 100 ms + giới hạn băng thông | 54,8 s | **5,4 s** |
| Trang giáo viên “Kết quả đọc truyện” – HTML | 28,6 MB (nén 488 KB), 2,75 s | **2,1 MB (nén 65 KB), 0,39 s** – 30 HS/trang |

Cách làm: tổng hợp lượt làm bài **trong SQL** (1 dòng/học sinh × truyện bằng hàm cửa sổ, không tự-nối; trước đây tải mọi lượt kèm `results` rồi tìm tuần tự), tra cứu bằng Map, **chia trang** danh sách học sinh (tỷ lệ hoàn thành vẫn tính trên cả lớp), ô bảng chỉ dùng chữ (bỏ 6 biểu tượng SVG/ô). Kiểm thử chứng minh tổng hợp SQL = tổng hợp JS (kể cả trùng thời điểm, trùng điểm, câu bỏ trống).

### 6.2. Thời gian từng API – CSDL trễ 100 ms/lượt đi–về (băng thông bình thường)
Mô phỏng Vercel và Supabase khác vùng (đo thật trên website: ~250 ms/lượt → nhân khoảng 2,5 lần). Nếu đặt **cùng vùng** (mục 4), các số dưới đây giảm còn vài chục ms.

|---|---:|---:|---:|---:|---:|
| health | 112 | – | – | 0.2 | 200 |
| HS: auth/me | 112 | 104 | 1 | 0.3 | 200 |
| HS: student/dashboard | 326 | 315 | 14 | 1.4 | 200 |
| HS: stories (danh sách) | 355 | 309 | 3 | 9.9 | 200 |
| HS: stories/[slug]/exercises | 316 | 311 | 3 | 1.7 | 200 |
| HS: progress – ghi 1 câu đã xem | 315 | 310 | 3 | 0.1 | 200 |
| HS: progress – ghi 10 câu (lô) | 316 | 310 | 3 | 0.1 | 200 |
| HS: progress – thời gian đọc | 417 | 410 | 4 | 0.0 | 200 |
| HS: dictionary/search | 326 | 322 | 3 | 0.4 | 200 |
| HS: dictionary/suggest | 212 | 207 | 2 | 1.0 | 200 |
| HS: dictionary/browse | 420 | 414 | 4 | 8.4 | 200 |
| HS: notebook | 214 | 206 | 3 | 0.0 | 200 |
| HS: mistakes | 215 | 206 | 2 | 0.0 | 200 |
| GV: teacher/classes | 211 | 205 | 2 | 0.2 | 200 |
| GV: lớp (chi tiết) | 215 | 207 | 4 | 27.9 | 200 |
| GV: báo cáo đọc truyện (50 HS/trang) | 543 | 531 | 8 | 820.8 | 200 |
| GV: xuất Excel đọc truyện (cả lớp) | 1312 | 1098 | 10 | 222.1 | 200 |
| GV: báo cáo bài thi HSG8-01 | 217 | 207 | 7 | 70.0 | 200 |
| GV: vocabulary/stats | 316 | 310 | 3 | 0.4 | 200 |
| GV: vocabulary (trang 1) | 315 | 309 | 3 | 8.5 | 200 |
| QT: admin/users | 320 | 313 | 3 | 11.7 | 200 |
| QT: admin/audit-logs | 211 | 206 | 2 | 9.4 | 200 |

### 6.3. Cùng phép đo, CSDL cục bộ (ngưỡng tốt nhất)
|---|---:|---:|---:|---:|---:|
| health | 8 | – | – | 0.2 | 200 |
| HS: auth/me | 11 | 1 | 1 | 0.3 | 200 |
| HS: student/dashboard | 22 | 13 | 14 | 1.4 | 200 |
| HS: stories (danh sách) | 7 | 3 | 3 | 9.9 | 200 |
| HS: stories/[slug]/exercises | 8 | 4 | 3 | 1.7 | 200 |
| HS: progress – ghi 1 câu đã xem | 11 | 13 | 3 | 0.1 | 200 |
| HS: progress – ghi 10 câu (lô) | 13 | 7 | 3 | 0.1 | 200 |
| HS: progress – thời gian đọc | 11 | 7 | 4 | 0.0 | 200 |
| HS: dictionary/search | 18 | 14 | 3 | 0.4 | 200 |
| HS: dictionary/suggest | 7 | 2 | 2 | 1.0 | 200 |
| HS: dictionary/browse | 11 | 9 | 4 | 8.4 | 200 |
| HS: notebook | 7 | 2 | 3 | 0.0 | 200 |
| HS: mistakes | 6 | 2 | 2 | 0.0 | 200 |
| GV: teacher/classes | 6 | 2 | 2 | 0.2 | 200 |
| GV: lớp (chi tiết) | 7 | 6 | 4 | 27.9 | 200 |
| GV: báo cáo đọc truyện (50 HS/trang) | 230 | 189 | 8 | 820.8 | 200 |
| GV: xuất Excel đọc truyện (cả lớp) | 731 | 726 | 10 | 222.1 | 200 |
| GV: báo cáo bài thi HSG8-01 | 13 | 7 | 7 | 70.0 | 200 |
| GV: vocabulary/stats | 11 | 4 | 3 | 0.4 | 200 |
| GV: vocabulary (trang 1) | 8 | 4 | 3 | 8.5 | 200 |
| QT: admin/users | 7 | 4 | 3 | 11.7 | 200 |
| QT: admin/audit-logs | 5 | 3 | 2 | 6.4 | 200 |

### 6.4. Ghi tiến độ đọc (học sinh gửi thường xuyên)
| API | v0.8.4 | v0.8.5 |
|---|---|---|
| Ghi câu đã xem/đã nghe | 7 truy vấn nối tiếp (731 ms ở trễ 100 ms) | **3** (316 ms) – một câu lệnh nguyên tử gộp tập câu trong CSDL |
| Ghi thời gian đọc | 9 truy vấn (930 ms) | **4** (417 ms) |
Trình duyệt gửi nền qua hàng đợi (IndexedDB), học sinh không phải chờ.

### 6.5. Điện thoại + mạng 3G chậm (giả lập Chrome DevTools: trễ 400 ms, 400 kbit/s, CPU chậm 4 lần, màn hình 390 px)
| Trang | Hiện nội dung – lần đầu | Tải xong – lần đầu | Dung lượng lần đầu | Hiện nội dung – mở lại | Dung lượng mở lại |
|---|---:|---:|---:|---:|---:|
| Trang chủ học sinh | 0,73 s | 15,1 s | 660 KB | 0,84 s | 18 KB |
| Kho truyện | 1,17 s | 5,4 s | 198 KB | 1,13 s | 16 KB |
| Đọc truyện (The Clever Crow) | 1,22 s | 1,6 s | 44 KB | 1,12 s | 13 KB |
| Từ điển | 0,83 s | 3,6 s | 106 KB | 0,83 s | 11 KB |

- Nội dung hiện sớm (≤ 1,3 s) nhờ máy chủ gửi HTML dần; phần tải sau là phông chữ, JS, ảnh.
- Lần đầu vào trang chủ tốn 660 KB: **phông chữ 274 KB (20 tệp: Be Vietnam Pro 4 độ đậm, Plus Jakarta Sans, JetBrains Mono, Noto Sans Mono – mỗi loại có bản latin/latin-ext/tiếng Việt)**, JS 147 KB, ảnh 194 KB. Sau lần đầu trình duyệt lưu đệm → mở lại chỉ 11–18 KB.
- **Chưa thay đổi** phông chữ vì thuộc Design System (giữ nguyên giao diện). Đề xuất nếu nhà trường đồng ý: bỏ độ đậm ít dùng (Be Vietnam Pro 500/600, JetBrains Mono 500) → giảm khoảng 80–100 KB lần đầu.
- Số liệu chi tiết: `docs/perf/mobile-3g.json` (bài kiểm thử `e2e/perf-mobile.spec.ts`).

### 6.6. Đo trên Vercel sau khi triển khai
- Mọi API trả header `Server-Timing` (DevTools → Network → chọn yêu cầu → Timing): thời gian CSDL và số truy vấn.
- Yêu cầu chậm hơn `SLOW_REQUEST_MS` (mặc định 1000 ms) được ghi log: Vercel → Logs, tìm “[api] chậm”.
- `npm run perf:api -- https://<website>` (cần tài khoản thử nghiệm @edulingua.local trên website đó).
