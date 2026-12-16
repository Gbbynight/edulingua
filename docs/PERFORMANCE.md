# Tốc độ website trên Vercel – số liệu đo & nguyên nhân (v0.8.4)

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
