# Hướng dẫn cấu hình Azure Speech (chấm phát âm) – dành cho người không chuyên

**Mục đích:** bật chức năng **chấm điểm phát âm** (điểm từng từ, từng âm IPA) cho học sinh.
Khi chưa cấu hình: học sinh vẫn ghi âm và nghe lại được, nhưng **không có điểm** – website không bao giờ tự tạo điểm giả.
**Thời gian:** khoảng 20 phút. **Cần:** tài khoản Microsoft và tài khoản Azure (có thể phải nhập thẻ để xác minh, kể cả khi dùng gói miễn phí).

## Giải thích vài từ
| Từ | Nghĩa |
|---|---|
| Azure | Dịch vụ đám mây của Microsoft |
| Speech (Azure AI Speech) | Dịch vụ nhận dạng & chấm phát âm |
| Resource | "Một dịch vụ" bạn tạo trong Azure |
| Key | Mật khẩu để website gọi dịch vụ. **Tuyệt mật** |
| Region | Vùng đặt dịch vụ – chọn gần Việt Nam |
| F0 / S0 | Gói miễn phí (giới hạn) / gói trả theo mức dùng |

## Chuẩn bị
- [ ] Đăng nhập được https://portal.azure.com
- [ ] Tài khoản Vercel quản lý website
- [ ] File ghi chép cá nhân để chép **KEY 1** và **Region**

---

## Bước 1 – Tạo dịch vụ Speech
1. Mở https://portal.azure.com → ô tìm kiếm trên cùng gõ **Speech** → chọn **Speech services** (thuộc *Azure AI services*).
2. Bấm **+ Create**.
3. Điền:
   - **Subscription**: gói Azure của bạn.
   - **Resource group**: bấm *Create new* → gõ `rg-edulingua`.
   - **Region**: **Southeast Asia** (gần Việt Nam nhất).
   - **Name**: `edulingua-speech` (nếu báo trùng, thêm số, ví dụ `edulingua-speech-01`).
   - **Pricing tier**: **Free F0** để thử; khi dùng chính thức với cả trường chọn **Standard S0**. Xem bảng giá Azure Speech trước khi chọn S0.
4. Bấm **Review + create** → **Create**. Chờ thông báo *Your deployment is complete* → **Go to resource**.

## Bước 2 – Lấy khóa và vùng
1. Trong dịch vụ vừa tạo → menu trái **Keys and Endpoint** (thuộc *Resource Management*).
2. Bấm biểu tượng sao chép cạnh **KEY 1** → dán vào file ghi chép.
3. Chép **Location/Region** – dạng chữ thường không dấu cách, ví dụ `southeastasia`.

⚠️ Không gửi khóa qua tin nhắn, không dán vào mã nguồn/GitHub. Nếu nghi lộ khóa: bấm **Regenerate Key 1** rồi cập nhật lại Vercel.

## Bước 3 – Nhập cấu hình vào Vercel
Vercel → dự án EduLingua → **Settings** → **Environment Variables** → thêm (tích **Production**):

| Key (gõ chính xác) | Value | Ý nghĩa |
|---|---|---|
| `AI_SPEECH_PROVIDER` | `azure` | Dùng Azure |
| `AI_SPEECH_API_KEY` | KEY 1 | Khóa |
| `AI_SPEECH_REGION` | `southeastasia` | Vùng – phải **đúng** vùng ở Bước 2 |
| `PRONUNCIATION_DAILY_LIMIT_PER_USER` | `100` | Tối đa lượt chấm/học sinh/ngày |
| `PRONUNCIATION_MONTHLY_LIMIT` | `20000` | Tối đa lượt chấm/tháng cả trường – **kiểm soát chi phí** |

Sau đó **Deployments → ⋯ → Redeploy**, chờ **Ready**.

## Bước 4 – Kiểm tra
1. Mở `https://<tên-miền>/api/v1/health` → thấy `"speech":"configured"`.
2. Đăng nhập học sinh → **Từ điển** → khung trạng thái ghi **“Chấm phát âm: đã bật”**.
3. Chọn một từ → **Chạm để Nói** → đọc rõ → phải thấy **vòng điểm %**, các âm IPA tô màu xanh/vàng/đỏ và mẹo khẩu hình.
4. (Người phụ trách kỹ thuật) kiểm tra bằng dòng lệnh trên máy có mã nguồn và `.env` chứa 3 biến trên:
   ```
   npm run azure:check -- mau.wav "The water was too low." en-US
   ```
   `mau.wav`: giọng người thật đọc đúng câu (WAV 16 kHz, mono).

## Gặp lỗi?
| Thông báo trên website | Nguyên nhân | Cách sửa |
|---|---|---|
| Khóa không hợp lệ (401/403) | Sai KEY hoặc sai Region | Chép lại KEY 1; `AI_SPEECH_REGION` đúng vùng dịch vụ |
| Hết hạn mức nhà cung cấp (429) | Gói F0 dùng hết hạn mức | Chờ sang tháng hoặc chuyển S0 |
| Đã hết lượt chấm hôm nay/tháng này | Chạm giới hạn nội bộ ở Bước 3 | Tăng giới hạn nếu nhà trường đồng ý |
| Bản ghi dài quá 30 giây | Azure chỉ chấm bản ghi ≤ 30 giây | Ghi ngắn hơn (website tự dừng ở 30 giây) |
| Lỗi mạng/quá thời gian | Mạng chập chờn | Bản ghi **vẫn được lưu** – bấm **Chấm lại** sau |

## Lưu ý quyền riêng tư
Bản ghi được gửi tới Microsoft Azure để chấm, sau đó lưu (đã mã hóa) trong kho của trường. Nên nêu điều này trong thông báo gửi phụ huynh/học sinh trước khi bật.
