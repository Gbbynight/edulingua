# Học liệu Ôn luyện ngữ pháp

- `grade6.json` đến `grade9.json`: bản ứng dụng đọc. **Không sửa tay**; sửa trong `src/` rồi chạy `python3 -I content/grammar/src/build.py 6` (hoặc `7`, `8`, `9`).
- `src/grade6-source.json`: tài liệu gốc (25 chuyên đề, 225 câu trắc nghiệm).
- `src/grade7-source.json`: tài liệu gốc (25 chuyên đề, mỗi chuyên đề 60 câu luyện tập và 15 câu kiểm tra). `src/grade7-chon.json`: 30 câu luyện tập được chọn cho mỗi chuyên đề, 2 câu cho mỗi kĩ năng ở mỗi mức.
- `src/grade8-source.json`, `src/grade8-chon.json`: lớp 8, cùng dạng với lớp 7. `src/grade8-ra-soat.txt`: các chỗ sửa thêm sau khi rà soát, nối vào khối cùng số.
- `src/grade9-source.json`: tài liệu gốc lớp 9 đã bỏ phần câu hỏi (câu gốc chỉ thay tên người, danh từ). Câu hỏi viết mới nằm ở `src/grade9-cau-*.txt`.
- `src/grade9-them.json`: chuyên đề tự soạn, không có trong tài liệu gốc (số 26: Tọa độ thì). Nội dung ở `src/grade9-26.txt`, `src/grade9-cau-26.txt`; bảng bấm được ở `src/lib/tense-grid.ts`.
- `src/grade9-27.txt`, `src/grade9-cau-27.txt`: chuyên đề tự soạn số 27 (Giới từ: vai trò trong câu và cụm cố định), khai báo ở `src/grade9-them.json`.
- Phần bấm được của các bài giới từ lớp 6–9 (hình tháp at/on/in, tranh đối chiếu, trục thời gian, ghép câu, luyện trộn): `src/lib/prepositions.ts`, khóa theo `lớp/slug`.
- Chuyên đề tự soạn: `src/grade7-26.txt` (everyone, nobody, something), `src/grade7-27.txt` (nhìn trước, ngó sau), `src/grade8-26.txt` (danh từ đứng trước danh từ), `src/grade8-27.txt` (the với nơi chốn và nhóm người), `src/grade8-28.txt` (no longer, any more, hardly), `src/grade9-28.txt` (hòa hợp chủ ngữ và động từ), `src/grade8-29.txt` (động từ nối, like và as), `src/grade8-30.txt` (be able to, have to, had better), `src/grade8-31.txt` (make, keep, find + tân ngữ + tính từ), `src/grade9-29.txt` (đảo ngữ), `src/grade9-31.txt` (where, when, why, which thay cả ý), `src/grade9-30.txt` (used to), khai báo ở `src/gradeN-them.json`; câu hỏi nằm cuối mỗi tệp. Phần bấm được của các bài này và của bài mạo từ lớp 6, từ nối lớp 8, V-ing lớp 9: `src/lib/agreement.ts`, `src/lib/noun-check.ts`, `src/lib/sentence-forms.ts`.
- `src/gradeN-path.json`: thứ tự học, chia chặng, và các chuyên đề gộp hoặc tách (`combined`).
- `src/grade6-mo-dau.txt`: chuyên đề tự soạn đầu lớp 6 (Cách đặt câu đúng), khai báo ở `combined` với `from` rỗng; bảng so câu và trò ghép từ ở `src/lib/sentence-building.ts`.
- `src/grade6-co.txt`: chuyên đề tự soạn There is, there are (khóa `there-be`), khai báo ở `combined` với `from` rỗng.
- Ba bài mệnh đề quan hệ lớp 9: hai câu hỏi chọn từ nối ở `src/lib/relative-steps.ts`; khung đổi câu, luyện trộn, nối hai câu ở `src/lib/sentence-forms.ts`, `src/lib/agreement.ts`.
- `src/gradeN-*.txt`: phần biên soạn thêm và phần sửa tài liệu gốc.

- `src/gradeN-cong-thuc.json`: công thức ghép, biểu đồ, bài giải mẫu của các chuyên đề về thì (khóa là số chuyên đề gốc). Mảnh ghép: `s` chủ ngữ, `x` be/trợ động từ, `n` not, `v` động từ, `a` trạng từ, `w` từ để hỏi, `o` phần còn lại, `q` dấu hỏi. Trong ghi chú và lời giải, phần tiếng Anh đặt trong `*...*`.

## Định dạng file .txt
Mỗi khối mở đầu bằng `# <số chuyên đề gốc hoặc khóa>`. Mỗi dòng: mã, dấu cách, nội dung. Phần ngăn bằng ` :: `, ý ngăn bằng ` | `.

| Mã | Ý nghĩa |
|---|---|
| `M` | Sơ đồ: tiêu đề :: khi nào => dùng gì => ví dụ \| … |
| `T` / `On` | Thêm mục lý thuyết / thay mục lý thuyết gốc thứ n |
| `Dn` | Thay lý do của lỗi sai gốc thứ n |
| `F` | Công thức :: cách dùng :: ví dụ |
| `V` | Ví dụ tiếng Anh (`*phần cần chú ý*`) :: bản dịch :: câu máy đọc (nếu khác) |
| `K` | Từ và IPA, ngăn bằng ` ; ` |
| `E` | Câu sai -> câu đúng :: lý do |
| `Wn` | Lý do sai của từng lựa chọn, câu gốc n |
| `Xn.prompt`, `Xn.explanation`, `Xn.A` | Sửa đề, giải thích, lựa chọn của câu gốc n |
| `R` / `U` / `A` | Câu tự điền nhận biết / thông hiểu / vận dụng: đề :: đáp án \|\| đáp án khác :: giải thích |
| `CR` / `CU` / `CA` | Câu trắc nghiệm thêm (khối gộp): đề :: `*đúng \| sai ~ lý do` :: giải thích |
| `C` / `Y` | Trong khối `on-tap-n`: trắc nghiệm / tự điền, phần đầu là slug chuyên đề để xem lại |

Lớp 7, 8, 9 (tài liệu dạng ngân hàng câu, giải thích theo kĩ năng thay cho `Wn`, `Xn`):

| Mã | Ý nghĩa |
|---|---|
| `S` | Dấu hiệu nhận biết |
| `Zn` | Thay lỗi sai gốc thứ n: câu sai -> câu đúng :: lý do |
| `F` một phần | Giữ công thức gốc, chỉ thêm ví dụ |
| `L` | Kĩ năng :: giải thích dùng cho mọi câu của kĩ năng |
| `H` / `Y` | Kĩ năng :: gợi ý trong ngoặc sau đề / lời dẫn thay cho "Câu này sai" |
| `B` | Phần cần chú ý trong từng ví dụ gốc, ngăn bằng ` \| `; nhiều phần trong một câu ngăn bằng ` ; ` |
| `N` | Số ví dụ :: bản dịch thay thế |
| `P qNN.prompt` | Thay câu trong đề |
| `G` | Kĩ năng (hoặc `@`) :: cũ => mới :: các câu cần sửa (`*` là tất cả). `^cũ` chỉ khớp cả lựa chọn; `~cũ` là biểu thức chính quy; `@opt` chỉ sửa lựa chọn không đúng |

Câu hỏi lớp 9 (`grade9-cau-*.txt`): mỗi chuyên đề 5 kĩ năng `@ tên :: giải thích`, mỗi kĩ năng 9 dòng `q` theo thứ tự: 2 nhận biết, 2 thông hiểu, 2 vận dụng, 3 kiểm tra (mỗi mức một câu).
- `q câu có {đúng|sai|sai|sai}`; thêm `tiếng Việt => ` ở đầu cho câu vận dụng, hoặc `“lời nói” >> ` cho câu tường thuật.
- Viết gọn: `{=since}` dùng bộ lựa chọn trong `SETS`; `{to:visit,visiting}`, `{ing:…}`, `{has:…}` … dùng mẫu trong `MACROS` của `build.py`.
- Vị trí đáp án rải đều trong từng phần, thứ tự ngẫu nhiên nhưng cố định theo mã chuyên đề.

`build.py` dừng và báo dòng lỗi khi thiếu phần, trùng lựa chọn, thiếu lý do sai hoặc lệch ví dụ gốc.

## Ghi chú cho lớp 7, 8, 9: so sánh
Chuyên đề so sánh dùng lại cách làm ở lớp 6 (`src/lib/comparison.ts`, `ComparisonBuilder`, `SentencePuzzle`): đi từ câu gốc, chỉ thêm phần so sánh vào tính từ hoặc trạng từ. Khi khối lớp có nội dung liên quan, bổ sung:
- So sánh của trạng từ: *Long eats as quickly as Manh; more quickly than; less quickly than; the most quickly*. Trạng từ đuôi -ly dùng more, most (không viết *quicklier*); *fast, hard, early* thêm -er, -est; *well → better → best*.
- So sánh số lượng với danh từ: *as much money as, as many books as; more, fewer, less ... than*. Much, little, less đi với danh từ không đếm được; many, few, fewer đi với danh từ đếm được số nhiều.
- *not as ... as* cùng nghĩa với *less ... than*.
