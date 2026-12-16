# Cấu hình Azure Speech (chấm phát âm) cho EduLingua (từng bước)

EduLingua dùng **Azure AI Speech – Pronunciation Assessment** để chấm phát âm theo từ, âm tiết, âm vị IPA.
Khi chưa cấu hình, học sinh vẫn ghi âm và nghe lại được, nhưng **không có điểm** (hệ thống không tạo điểm giả).

## Bước 1 – Tạo tài nguyên Speech
1. Đăng nhập https://portal.azure.com (cần tài khoản Azure; tài khoản giáo dục/miễn phí đều được).
2. **Create a resource** → tìm **Speech** (Azure AI services → *Speech service*) → **Create**.
3. Điền:
   - **Subscription / Resource group**: chọn hoặc tạo mới, ví dụ `rg-edulingua`.
   - **Region**: **Southeast Asia** (`southeastasia`) – gần Việt Nam, giảm độ trễ.
   - **Name**: ví dụ `edulingua-speech`.
   - **Pricing tier**: **Free F0** để thử nghiệm (có hạn mức giờ âm thanh miễn phí mỗi tháng) hoặc **Standard S0** khi dùng chính thức. Xem bảng giá hiện hành trên trang giá Azure Speech trước khi chọn.
4. **Review + create** → **Create** → chờ triển khai xong → **Go to resource**.

## Bước 2 – Lấy khóa và vùng
Trong tài nguyên vừa tạo → **Keys and Endpoint** → sao chép **KEY 1** và **Location/Region** (ví dụ `southeastasia`).
Khóa là bí mật: chỉ đặt ở biến môi trường máy chủ, không đưa vào mã nguồn/GitHub, không dùng `NEXT_PUBLIC_*`.

## Bước 3 – Khai báo biến môi trường
Trên Vercel (Settings → Environment Variables) hoặc file `.env` của máy chủ:

| Tên biến | Giá trị |
|---|---|
| `AI_SPEECH_PROVIDER` | `azure` |
| `AI_SPEECH_API_KEY` | KEY 1 |
| `AI_SPEECH_REGION` | `southeastasia` |
| `PRONUNCIATION_DAILY_LIMIT_PER_USER` | ví dụ `100` (lượt chấm / học sinh / 24 giờ) |
| `PRONUNCIATION_MONTHLY_LIMIT` | ví dụ `20000` (tổng lượt / tháng toàn trường – kiểm soát chi phí) |

Redeploy (Vercel) hoặc khởi động lại máy chủ.

## Bước 4 – Kiểm tra bằng khóa thật
1. Trang Từ điển: khung trạng thái chuyển thành **“Chấm phát âm: đã bật”**.
2. Kiểm tra trực tiếp bằng dòng lệnh (máy có mã nguồn + `.env`):
   ```
   npm run azure:check -- mau.wav "The water was too low." en-US
   ```
   `mau.wav`: giọng người thật đọc đúng câu, định dạng WAV PCM 16 kHz mono (có thể lấy bằng cách ghi âm trên web rồi tải file nghe lại). Lệnh in điểm tổng, từng từ, từng âm vị do Azure trả về.
3. Trên web: Từ điển → “Chạm để Nói” → ghi âm một từ → phải thấy vòng điểm %, các âm IPA tô màu, mẹo khẩu hình.

## Giới hạn & lưu ý
- Mỗi bản ghi gửi chấm **tối đa 30 giây** (giới hạn của Azure cho chấm phát âm qua REST API). EduLingua tự dừng ghi âm câu ở 30 giây; bản ghi dài hơn được lưu nhưng không gửi chấm.
- Thông báo lỗi trên web: khóa sai/hết hạn (401/403), hết hạn mức nhà cung cấp (429), mất mạng/quá thời gian → bản ghi vẫn lưu, bấm **“Chấm lại”** sau.
- Hạn mức nội bộ (Bước 3) chặn trước khi gọi Azure; Admin xem số lượt đã dùng trong tháng ở trang Tổng quan.
- Bản ghi âm gửi tới Azure để chấm rồi lưu (đã mã hóa) trong kho lưu trữ của trường; cần nêu trong thông báo quyền riêng tư gửi phụ huynh.
