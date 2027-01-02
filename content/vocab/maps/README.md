# Mind map từ vựng

`family.json` (họ từ), `topic.json` (chủ đề) và `rhyme.json` (cùng vần) là bản ứng dụng đọc. **Không sửa tay**; sửa `src/family*.txt`, `src/topic*.txt`, `src/rhyme*.txt` rồi chạy `python3 -I content/vocab/maps/src/build.py`.

- `# slug|ghi chú`: mở một sơ đồ; sơ đồ chủ đề thêm `|tên nhóm`, ghi chú là một câu tiếng Anh nối các từ kèm bản dịch. Từ tiếng Anh nằm trong ghi chú đặt giữa `**`.
- `từ|từ loại|/IPA/|nghĩa|hình hoặc -|câu ví dụ có *từ*|bản dịch|cách viết khác cũng nhận (không bắt buộc, ngăn bằng ;)`. Dòng đầu là từ gốc ở giữa, 3 đến 8 dòng sau là các từ quanh nó.

Mức CEFR tự lấy từ danh sách Oxford 3000 của web; từ không có mức là từ cùng họ được thêm ngoài danh sách. Chỉ xếp vào một họ khi các từ thật sự cùng gốc nghĩa, không xếp theo mặt chữ (`actual` không thuộc họ `act`). Sơ đồ chủ đề gom danh từ, động từ, tính từ hay đi cùng nhau trong một tình huống; **không** để từ đồng nghĩa hoặc quá giống nhau chung một sơ đồ vì học sinh dễ nhớ lẫn. Từ ở giữa chỉ là tên chủ đề nên được trùng với sơ đồ khác.

Sơ đồ cùng vần thêm `|/âm chung/` ở dòng mở đầu và một dấu `_` trước phần cùng vần của mỗi từ (`br_eak`). Xếp theo **âm**, không theo mặt chữ; `build.py` tự kiểm tra phiên âm có kết thúc bằng âm chung. Kiểu này luyện phát âm và chính tả nên được lấy lại từ của họ từ và chủ đề.

`build.py` cũng ghi các từ ngoài Oxford và ngoài bộ biên soạn lớp 6-9 vào `src/server/db/seed-data/mind-map-words.json`. Các từ này vào Từ điển khi chạy `npm run db:update-content`, với nguồn `mind-map`, chờ giáo viên duyệt và chưa có mức CEFR. Từ đã có nghĩa khác trong bảng nghĩa bài nghe thì ghi đủ nghĩa vào `content/listening/senses-mind-map.json`.

Nghĩa, câu ví dụ và cách nhóm tự soạn, không chép từ sách.

Hình ở `public/vocab`, xem `content/vocab/README.md`.
