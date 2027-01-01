# Kế hoạch và trạng thái Bộ đề 41–100 (V10-BD41 … V10-BD100)

Người dùng đã đồng ý: 60 đề theo ma trận, đặc tả 2026-2027 của Lạng Sơn; 40 đề sát đề chính thức ("thường"),
20 đề nhỉnh hơn một chút ("nâng": 41, 42 và 45, 48, 51 … 96). Được phép gộp và đăng lên web khi đã soát thật kĩ, không còn lỗi.

## Trạng thái
- 41, 42: xong, đã có một lượt giải độc lập.
- Các đề khác: đề nào có `src/sets/NN.txt` là đã soạn. Xem bảng "Đã soát" ở cuối tệp để biết đề nào đã giải lại độc lập.
- Chưa đề nào trong 41–100 được nhập lên web.

## Việc còn lại theo thứ tự
1. Soạn nốt `src/sets/NN.txt`, chạy `python3 kit10_txt.py NN` trong `src/` (không được còn cảnh báo `!!`, `??`).
2. Sửa danh sách mã đề trong `tests/unit/vao10-content.test.ts` đến V10-BD100, chạy `npx vitest run tests/unit/vao10-content.test.ts`.
3. So câu gần trùng với đề cũ vào 10, đề HSG 6–9 và giữa các đề mới.
4. Cho một agent riêng giải đề khi chưa thấy đáp án, rồi đối chiếu đáp án, giải thích, bản dịch; sửa hết lỗi.
5. Hoàn tất PR, phát hành theo `changes/README.md`, rồi nhập từng `V10-BDnn.json` ở trang `/admin/hsg` và bấm phát hành.

## Định dạng `src/sets/NN.txt` (đáp án đúng đứng đầu, máy tự xáo)
- `#T` thường / nâng.
- `#G` 4 câu ngữ pháp (2 nhận biết, 2 thông hiểu), `#V` 4 câu từ vựng (giới từ, từ, cụm động từ, giao tiếp): `câu ___|đúng|sai|sai|sai|quy tắc|lí do 1;lí do 2;lí do 3|dịch`
- `#W` 4 câu dạng từ: `câu ___. (GỐC)|đáp án|quy tắc|dịch`
- `#C` bài điền từ, chỗ trống `{mứcđúng/sai/sai/sai;quy tắc^lí do^lí do^lí do}`, mức 1,1,1,2,2,3; `#CV` bản dịch có (1)…(6).
- `#R`, `#RV` bài đọc và bản dịch (cùng số đoạn); `#Q` 6 câu hỏi: `mức câu hỏi|đúng|sai|sai|sai|trích nguyên văn hoặc ~giải thích|dịch`, mức 1,1,1,2,2,3.
- `#E` 4 câu tìm lỗi, bốn phần gạch chân `*…*`, phần sai viết `*sai>đúng*`.
- `#K` 4 câu dựng câu, `#X` 4 câu viết lại: `câu gốc → mở đầu ___|các đáp án, {a/b}, {/có hoặc không}, // ngăn các cách viết|quy tắc|dịch`
- Ngữ âm lấy tự động từ `make_sounds10.py`.

## Chủ đề (C: bài điền từ, R: bài đọc; n: đề nâng)
56 C viết nhật kí, R rừng · 57n C núi lửa, R thăm bảo tàng · 58 C Trung thu, R trò chơi điện tử · 59 C học từ vựng, R vườn thú ·
60n C gốm Bát Tràng, R điện mặt trời · 61 C thú cưng, R Singapore · 62 C ôn thi, R ông đưa thư · 63n C quản lí thời gian, R nông dân dùng công nghệ ·
64 C luật giao thông, R đồng phục · 65 C dã ngoại, R đồng hồ thông minh · 66n C hổ, R nhà sàn · 67 C nghe nhạc, R Sa Pa · 68 C sơ cứu, R Marie Curie ·
69n C an toàn mạng, R chợ nổi · 70 C uống nước, R thư tay và email · 71 C chia sẻ việc nhà, R Đà Nẵng · 72n C giao tiếp khác văn hóa, R nữ thợ máy ·
73 C thư viện, R cắm trại gặp bão · 74 C chụp ảnh, R ô nhiễm không khí · 75n C vườn trên mái, R Edison · 76 C giỗ Tổ, R việc làm hè · 77 C câu lạc bộ tiếng Anh, R đồ ăn nhanh ·
78n C trà, R bạn trên mạng · 79 C kết bạn, R lúa gạo · 80 C đạp xe đi học, R Vạn Lí Trường Thành · 81n C voi, R tiếng ồn · 82 C tiết kiệm điện, R trò chơi tuổi thơ ·
83 C kéo co, R nghề giáo · 84n C ngôn ngữ biến mất, R đồng bằng sông Cửu Long · 85 C tiệc sinh nhật, R điện thoại ở trường · 86 C yoga, R du lịch Úc · 87n C người quét rác, R chống nóng ·
88 C Đà Lạt, R làm khách lịch sự · 89 C máy tính, R vận động viên · 90n C rác thời trang, R nhạc công khiếm thị · 91 C tiếng cười, R học sinh New Zealand ở Việt Nam · 92 C bữa tối gia đình, R drone ·
93n C sa mạc, R phố cổ Hà Nội · 94 C bảo vệ mắt, R chuyến đi nông trại · 95 C phòng bão, R cà phê · 96n C chữ viết tay, R rừng ngập mặn · 97 C làm vườn với bà, R London ·
98 C giúp người già, R phim và sách · 99 C cờ vua, R rác nhựa đại dương · 100 C mục tiêu cấp ba, R thành phố tương lai

## Đã soát
| Đề | Giải độc lập | Đã sửa lỗi | Đã lên web |
| --- | --- | --- | --- |
| 41, 42 | rồi | rồi | chưa |
| 43–100 | chưa | chưa | chưa |
