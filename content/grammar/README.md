# Học liệu Ôn luyện ngữ pháp

- `grade6.json`, `grade7.json`: bản ứng dụng đọc. **Không sửa tay**; sửa trong `src/` rồi chạy `python3 -I content/grammar/src/build.py 6` (hoặc `7`).
- `src/grade6-source.json`: tài liệu gốc (25 chuyên đề, 225 câu trắc nghiệm).
- `src/grade7-source.json`: tài liệu gốc (25 chuyên đề, mỗi chuyên đề 60 câu luyện tập và 15 câu kiểm tra). `src/grade7-chon.json`: 30 câu luyện tập được chọn cho mỗi chuyên đề, 2 câu cho mỗi kĩ năng ở mỗi mức.
- `src/grade6-path.json`, `src/grade7-path.json`: thứ tự học, chia chặng, và các chuyên đề gộp hoặc tách (`combined`).
- `src/grade6-*.txt`, `src/grade7-*.txt`: phần biên soạn thêm và phần sửa tài liệu gốc.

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

Riêng lớp 7 (tài liệu dạng ngân hàng câu, giải thích theo kĩ năng thay cho `Wn`, `Xn`):

| Mã | Ý nghĩa |
|---|---|
| `S` | Dấu hiệu nhận biết |
| `Zn` | Thay lỗi sai gốc thứ n: câu sai -> câu đúng :: lý do |
| `F` một phần | Giữ công thức gốc, chỉ thêm ví dụ |
| `L` | Kĩ năng :: giải thích dùng cho mọi câu của kĩ năng |
| `H` / `Y` | Kĩ năng :: gợi ý trong ngoặc sau đề / lời dẫn thay cho "Câu này sai" |
| `P qNN.prompt` | Thay câu trong đề |
| `G` | Kĩ năng (hoặc `@`) :: cũ => mới :: các câu cần sửa (`*` là tất cả). `^cũ` chỉ khớp cả lựa chọn; `@opt` chỉ sửa lựa chọn không đúng |

`build.py` dừng và báo dòng lỗi khi thiếu phần, trùng lựa chọn, thiếu lý do sai hoặc lệch ví dụ gốc.

## Ghi chú cho lớp 7, 8, 9: so sánh
Chuyên đề so sánh dùng lại cách làm ở lớp 6 (`src/lib/comparison.ts`, `ComparisonBuilder`, `SentencePuzzle`): đi từ câu gốc, chỉ thêm phần so sánh vào tính từ hoặc trạng từ. Khi khối lớp có nội dung liên quan, bổ sung:
- So sánh của trạng từ: *Long eats as quickly as Manh; more quickly than; less quickly than; the most quickly*. Trạng từ đuôi -ly dùng more, most (không viết *quicklier*); *fast, hard, early* thêm -er, -est; *well → better → best*.
- So sánh số lượng với danh từ: *as much money as, as many books as; more, fewer, less ... than*. Much, little, less đi với danh từ không đếm được; many, few, fewer đi với danh từ đếm được số nhiều.
- *not as ... as* cùng nghĩa với *less ... than*.
