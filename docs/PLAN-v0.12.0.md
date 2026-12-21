# Kế hoạch v0.12.0 – Nâng cấp giao diện và trải nghiệm học sinh THCS

**Trạng thái:** bản đề xuất, **chưa triển khai**, chờ chủ dự án duyệt thiết kế.
**Mốc dự thi:** Ngày hội Tiếng Anh, tháng 3/2027.

## 1. Mục tiêu
1. Học sinh 11–15 tuổi biết ngay hôm nay cần làm gì, trong khoảng 1 phút. Hiện trang chủ có nhiều khối ngang hàng nhau.
2. Giao diện có bản sắc riêng: sắc Xứ Lạng (xanh núi rừng, xanh ngọc, vàng lúa chín, chàm) dùng thống nhất cho toàn ứng dụng, không chỉ phân hệ Xứ Lạng.
3. Dùng tốt trên điện thoại cấu hình thấp và mạng 3G: trang chủ tải nhanh, chạm dễ, đọc dễ.
4. Không đổi nghiệp vụ, dữ liệu, phân quyền. Không thêm XP toàn ứng dụng khi chưa duyệt. Không có số liệu giả.

## 2. Phạm vi
| Hạng mục | Nội dung |
|---|---|
| A. Hệ thống thiết kế | Token màu, chữ, khoảng cách, bo góc, độ nổi. Chế độ tương phản cao. Cỡ chữ lớn hơn cho máy nhỏ. Bộ biểu tượng thống nhất. Bộ minh họa SVG nhẹ dùng chung (núi, ruộng, thổ cẩm). |
| B. Điều hướng | Thanh dưới trên điện thoại còn 5 mục: Hôm nay · Học · Xứ Lạng · Sổ từ · Tôi. Bỏ trùng lặp giữa thanh trên và thanh dưới. Nút "Tiếp tục bài đang học" luôn ở chỗ dễ thấy. |
| C. Trang chủ "Hôm nay" | Một nhiệm vụ chính nổi bật. Thanh tiến độ ngày. Tối đa 3 việc. Tiến độ kỹ năng gọn trong một thẻ. Các phân hệ chuyển xuống mục "Học". |
| D. Trình đọc truyện | Tách `StoryReader.tsx` (738 dòng) thành phần nghe, phần chữ chạy, phần dịch và phần tra từ. Chế độ "đọc tập trung" ẩn bớt nút. Nút lớn ≥ 44 px. Chữ chạy tương phản tốt. |
| E. Phản hồi khi học | Hiệu ứng hoàn thành nhẹ (tôn trọng chế độ giảm chuyển động). Lời nhận xét cụ thể theo kết quả thật. Màn hình kết quả có bước tiếp theo rõ ràng. |
| F. Trạng thái mạng | Một biểu tượng chung báo: đang ngoại tuyến, đang đồng bộ, đã lưu trên máy. Thông báo lỗi có hướng dẫn cách khắc phục. |
| G. Hiệu năng | Gộp truy vấn hoàn thành truyện (P3 #13). Giảm JS trang chủ. Tải lười phần nặng. Đo trên điện thoại thật và mạng 3G thật trước và sau. |
| H. Trợ năng | Đạt các mục cơ bản WCAG 2.1 AA: tương phản, tiêu điểm bàn phím, nhãn cho trình đọc màn hình, không chỉ dùng màu để báo đúng/sai. |

**Không thuộc phạm vi:**
- XP, huy hiệu, bảng xếp hạng toàn ứng dụng;
- Azure Speech và AI trả phí;
- tính năng giáo viên mới (chỉ làm đồng bộ giao diện);
- viết lại kiến trúc.

## 3. Cách làm
1. **Thiết kế trước, mã sau.** Bộ mockup gồm trang chủ, mục Học, trình đọc truyện, chặng Xứ Lạng, màn hình kết quả và trạng thái ngoại tuyến, mỗi trang có bản điện thoại 360 px và bản máy tính. Chủ dự án duyệt.
2. **Thử với học sinh.** Thử với 3–5 học sinh lớp 6–9 bằng tài khoản giả lập: đo thời gian tìm nhiệm vụ, số lần bấm nhầm, cảm nhận. Ghi nhận kết quả thật, không bịa số liệu.
3. **Làm theo từng PR nhỏ**, mỗi PR có kiểm thử E2E và ảnh trước/sau:
   - PR1: token và thành phần dùng chung;
   - PR2: điều hướng;
   - PR3: trang chủ;
   - PR4: trình đọc truyện;
   - PR5: phản hồi khi học và trạng thái mạng;
   - PR6: hiệu năng và trợ năng.
4. **Đo lại** hiệu năng bằng `scripts/load-test.ts`, cộng với điện thoại thật và 3G thật.

## 4. Tiêu chí nghiệm thu
- Toàn bộ kiểm thử hiện có đều đạt: unit, integration, E2E trên Chromium, Firefox và WebKit.
- Không tràn chữ ở 360 px trên mọi trang học sinh.
- Trang chủ trên điện thoại giả lập 3G: nội dung chính hiện trong ≤ 3 giây (đo thật, có ghi cấu hình).
- Không có số liệu học tập nào không lấy từ CSDL.
- Ảnh chụp trước/sau cho từng trang và báo cáo thử với học sinh.

## 5. Mốc thời gian đề xuất
| Tuần | Việc |
|---|---|
| 1 (cuối 12/2026) | Mockup bản 1. Chủ dự án góp ý. |
| 2 | Mockup bản 2. Thử với học sinh. Chốt thiết kế. |
| 3–4 | PR1–PR3 |
| 5–6 | PR4–PR6. Đo hiệu năng. |
| 7 (giữa 2/2027) | Sửa lỗi, đóng băng tính năng, luyện kịch bản trình diễn 5 phút |

## 6. Việc cần chủ dự án quyết định
1. Duyệt mockup trước khi làm mã.
2. Thời hạn lưu bài nói Xứ Lạng: bật `TOUR_TALK_RETENTION_DAYS` và `TOUR_TALK_REVIEWED_RETENTION_DAYS` trên Vercel, hoặc giữ nguyên.
3. Có thể tổ chức buổi thử với học sinh không, và cần phiếu đồng ý của phụ huynh không.
4. Có ảnh thật của địa danh (tự chụp hoặc được phép dùng) để đưa vào thiết kế không.
