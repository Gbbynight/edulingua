# Đối soát dữ liệu từ vựng (v0.8.1)

Nguồn: `3000_TỪ_VỰNG_TIẾNG_ANH_OXFORD_HOÀN_CHỈNH.xlsx` (nhà trường cung cấp; **tác giả: Kim Loan**), 3.000 dòng dữ liệu.

## 1. Số lượng

| Hạng mục | Số mục |
|---|---|
| Dòng trong file | 3.000 |
| Dòng lỗi, bị bỏ qua (xem mục 3) | 3 |
| Dòng hợp lệ | 2.997 |
| Sau khi gộp dòng trùng **hoàn toàn** trong file (`modern` adj. ×2, `used` adj. ×2) | 2.995 |
| Trùng với bộ biên soạn lớp 6–9 (cùng từ, cùng từ loại) → giữ bản biên soạn, chỉ bổ sung CEFR | 93 |
| Thêm mới từ Oxford | **2.902** |
| Bộ từ biên soạn lớp 6–9 (có định nghĩa, ví dụ, IPA Anh-Anh/Anh-Mỹ) | 125 |
| **Tổng từ điển** | **3.027** |

**Thay đổi so với v0.8.0 (3.008 mục):** +19 mục. Ở v0.8.0, khi một từ đã có trong bộ biên soạn thì toàn bộ dòng Oxford bị bỏ qua, kể cả khi Oxford có thêm **từ loại/nghĩa khác** – làm mất nghĩa (vd. `patient` biên soạn chỉ có tính từ “kiên nhẫn”, Oxford có thêm danh từ “bệnh nhân”). v0.8.1 sửa quy tắc: nếu dòng Oxford có từ loại chưa có trong bộ biên soạn → thêm mục riêng. 19 từ được khôi phục: balance, benefit, cheap, exercise, experiment, family, online, patient, plastic, schedule, search, ship, sleep, stress, subject, through, transport, volunteer, waste.

## 2. Đối soát CEFR

| CEFR | Cột “Trình độ” trong file | Trong từ điển (v0.8.0) | Trong từ điển (v0.8.1) |
|---|---|---|---|
| A1 | 753 | 892 | 899 |
| A2 | 753 | 793 | 801 |
| B1 | 766 | 711 | 715 |
| B2 | 727 | 600 | 600 |
| Trống | 1 (“Lỗi dữ liệu”) | 12 | 12 |

**Vì sao số theo CEFR khác cột “Trình độ”:** nhiều dòng ghi trình độ riêng cho từng từ loại trong cột “Loại từ”, vd. `fear | n. A2, v. | B1` (danh từ A2, động từ B1). Hệ thống lấy **trình độ thấp nhất** của từ (A2) để học sinh gặp từ ở cấp độ sớm nhất → một phần từ chuyển từ B1/B2 sang A1/A2. Đây là quy tắc có chủ đích, không mất dữ liệu (từ loại vẫn giữ nguyên).

**12 mục không có CEFR** = 12 từ của bộ biên soạn lớp 6–9 **không thuộc Oxford 3000**: classmate, curious, distraction, facts, lighthouse, motivation, pronunciation, sustainable, texts, timetable, vocabulary, windmill. Hệ thống không tự đoán trình độ; giáo viên gán trên trang *Quản lý từ vựng* (lọc “Chưa có CEFR”).

## 3. Ba dòng lỗi trong file (không tự suy đoán)

| Dòng Excel | STT | Dữ liệu gốc | Lý do |
|---|---|---|---|
| 798 | 795 | `original` \| `adj. A2,` \| (trống) \| A2 \| (trống) | Lệch cột: thiếu phiên âm, loại từ, nghĩa |
| 1936 | 1933 | `n.` \| (trống) \| B1 \| “Lỗi dữ liệu, cần kiểm tra lại” | Mất từ vựng |
| 2267 | 2264 | `adv.` \| `-` \| `-` \| B1 \| “trạng từ” | Mất từ vựng |

File để giáo viên sửa: **`docs/data/oxford3000-dong-loi-can-sua.xlsx`** (giữ nguyên dữ liệu gốc, có cột trống “Giáo viên sửa”). Sau khi sửa, thêm trên trang Quản lý từ vựng hoặc nhập lại Excel.

## 4. Nguyên tắc nhập (bảo toàn dữ liệu)

1. Cùng từ + cùng từ loại đã có → chỉ **điền ô trống** (IPA Anh-Mỹ, định nghĩa, ví dụ, nghĩa ví dụ, CEFR). Ô đã có mà khác file → **không ghi đè**, báo “khác biệt” (vd. `three`: đang có “số ba”, file “ba”).
2. Từ đã có trong bộ biên soạn, file không thêm từ loại mới → giữ nguyên, chỉ bổ sung CEFR.
3. Từ mới hoặc có từ loại mới → thêm mục, trạng thái **chờ duyệt**.
4. Dòng trùng hoàn toàn trong file → gộp (giữ CEFR thấp nhất, nối nghĩa nếu khác).
5. Nhập lại cùng file nhiều lần → 0 mục mới, 0 ô thay đổi (đã có kiểm thử tự động).

Từ đồng âm đánh số trong file (`last1`, `close1`, `tear1/tear2`, `can2`, `wind2`) được bỏ số; vì khác từ loại nên vẫn là các mục riêng, không gộp mất nghĩa.

## 5. Chất lượng dữ liệu cần rà soát
- Phiên âm trộn kiểu Anh-Anh và Anh-Mỹ (vd. `/trænsˈfɔːrm/`, `/fɪər/`) → hiển thị là “IPA”, không ghi “UK”.
- Nghĩa tiếng Việt lấy nguyên bảng gốc, nhiều từ chỉ có 1 nghĩa ngắn.
- ~2.900 mục Oxford chưa có định nghĩa tiếng Anh, câu ví dụ, nghĩa ví dụ, IPA Anh-Mỹ riêng.
- Toàn bộ 3.027 mục đang **chờ duyệt** (chưa mục nào được giáo viên xác nhận).

## 6. Cập nhật 18/12/2026 – đối soát lại với file gốc và xử lý dòng lỗi
- So từng dòng file gốc (3.000 dòng, STT 1–3.000 liền mạch) với dữ liệu đã nhập: 2.997 dòng khớp hoàn toàn cả 5 cột, đúng thứ tự; không dòng nào bị sót ngoài 3 dòng lỗi ở mục 3.
- **Dòng 798 (STT 795) `original`**: đã thêm trên production qua trang *Quản lý từ vựng* (nguồn "manual", **chờ duyệt**): tính từ, A2 (theo file), IPA `/əˈrɪdʒənl/` (theo Oxford Learner's), nghĩa "nguyên bản, ban đầu, gốc" (**bản nháp do AI soạn**, cần giáo viên/tác giả rà soát). Từ điển production: 3.028 mục. Dữ liệu seed cho cài đặt mới chưa đổi (3.027).
- **Dòng 1936 (STT 1933, `n.`, B1) và 2267 (STT 2264, `adv.`, B1)**: file gốc mất hẳn từ vựng; không xác định được từ nào. Đối chiếu danh sách Oxford 3000: mọi từ Oxford 3000 đều có trong file (một số viết khác: icecream, oclock, alright, anymore, percent, disc, enquiry, nobody), **trừ `match`** (n./v., A1) – không khớp với 2 dòng B1 trên. Vẫn chờ tác giả/nhà trường xác nhận.
- **`match`** (n., v., A1, IPA `/mætʃ/`): theo yêu cầu, đã thêm trên production qua trang Quản trị (nguồn "manual", **chờ duyệt**); nghĩa "trận đấu; hợp với, khớp với" là **bản nháp do AI soạn**. Từ điển production: 3.029 mục.
