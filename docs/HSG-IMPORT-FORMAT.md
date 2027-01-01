# Khuôn JSON nhập đề Ôn luyện HSG (v0.12)

Mỗi file JSON chứa **1 bộ đề**. Ví dụ đầy đủ: [`docs/samples/hsg-import-sample.json`](samples/hsg-import-sample.json).

## Nguyên tắc
- **Bản quyền:** không nhập nguyên văn đề thi hay tài liệu có bản quyền. Đề lấy từ nguồn ngoài phải được **biên soạn lại**: giữ dạng bài, điểm kiến thức và độ khó; đổi câu chữ, ngữ cảnh và phương án. Ghi rõ ở `sourceNote`, ví dụ "Biên soạn theo dạng đề thi HSG lớp 9 cấp huyện".
- **Mỗi câu đủ 4 phần:**
  - đáp án;
  - giải thích tiếng Việt (`explanationVi`);
  - lý do đúng (`whyCorrect`);
  - với trắc nghiệm, lý do sai của **từng** phương án sai (`wrongOptions`).

  Nên có thêm phần ngữ pháp (`grammar`) và từ vựng (`vocabulary`). Thiếu phần bắt buộc thì cả file bị từ chối và hệ thống chỉ rõ câu nào thiếu.
- **Không ghi đè:** mã đề (`code`) đã có thì không nhập. Muốn nhập bản mới, đặt mã khác. Riêng **bản nháp chưa có dữ liệu của học sinh** thì thay được: chọn lại file cùng mã, bấm "Thay bản nháp" và xác nhận.
- **Cập nhật lời giải (v0.13.5):** bộ đề đã có, kể cả đã phát hành và đã có học sinh làm: chọn lại file cùng mã, bấm "Cập nhật lời giải". Chỉ đổi được giải thích, bản dịch, câu đọc mẫu, tên và hướng dẫn bài, tên và ghi chú bộ đề, thêm cách trả lời đúng. File đổi câu hỏi, phương án, đáp án, điểm, bài đọc hoặc bớt cách trả lời đúng thì bị từ chối kèm lý do.
- **Thêm phần Nghe (v0.13.9):** bộ đề chưa có bài nghe thì file cùng mã được thêm các nhóm `LISTENING` (và đổi `durationMinutes`), các bài đang có vẫn phải khớp. Kết quả cũ giữ nguyên. Đang có học sinh làm dở bộ đề đó thì chưa thêm được.
- **Chống trùng:** câu trùng với câu khác trong file, hoặc với câu đã có trong mọi bộ đề, bị bỏ qua và được liệt kê. Hai câu bị coi là trùng khi giống nhau sau khi bỏ dấu câu, khoảng trắng thừa, chữ hoa/thường và thứ tự phương án.
- **Luôn vào ở trạng thái Bản nháp:** học sinh không thấy. Giáo viên trình chiếu để rà soát, quản trị bấm "Phát hành".
- **Đáp án an toàn:** đáp án và giải thích chỉ gửi xuống máy học sinh **sau khi nộp bài**. Khi trình chiếu, đáp án của từng câu chỉ tải về khi giáo viên bấm "Hiện".

## Nguyên tắc đáp án
- **Trắc nghiệm:** chỉ một đáp án đúng nhất. Thử lần lượt từng phương án vào câu; phương án nào vẫn hiểu được thì thay phương án hoặc thêm ngữ cảnh.
- **Tự luận ngắn:** chấp nhận đầy đủ các cách trả lời đúng ngữ pháp và tương đương về nghĩa (viết tắt, chính tả Anh/Mỹ, đại từ thay tên, trật tự khác vẫn đúng). Không nhận câu làm mất thông tin của đề, hoặc sai khi đặt vào chỗ trống.
- **Điền một từ:** nếu còn từ khác cũng đúng thì thêm ngữ cảnh để chỉ còn một đáp án, không chỉ liệt kê thêm.

## Cấu trúc
| Trường | Bắt buộc | Ghi chú |
|---|---|---|
| `code` | ✔ | 3–20 ký tự, chữ in hoa, số, gạch nối, vd `HSG9-BS01` |
| `title`, `grade` (6–9; 10 = Ôn thi vào 10 THPT), `difficulty` | ✔ | `difficulty`: `NHAN_BIET`, `THONG_HIEU`, `VAN_DUNG` hoặc `VAN_DUNG_CAO` |
| `durationMinutes` | ✔ | 5–180 |
| `sourceNote` | ✔ | Ghi nguồn hoặc "Biên soạn theo dạng đề…" |
| `groups[]` | ✔ | Mỗi nhóm có `part` (`LISTENING`, `LANGUAGE`, `READING` hoặc `WRITING`), `title`, `instructions`, có thể kèm `passage`, `transcript`, `maxPlays`, `audioUrl` và `questions[]` |

**Bài nghe** (`part` là `LISTENING`): `transcript` mỗi dòng một lượt nói `Tên: lời nói`, chỉ hiện sau khi nộp bài. `audioUrl` trỏ tới file đã đặt trong web, dạng `/audio/<thư mục>/<tên>.mp3`; bỏ trống thì trình duyệt đọc lời bài nghe bằng giọng máy.

**Câu hỏi** (`questions[]`):
- **Trường chung:**
  - `section`, `skill`, `type` (`MCQ`, `TEXT` hoặc `ESSAY`), `prompt`, `points` (mặc định 1);
  - `curriculumRef`, có thể có, dạng `G9-U3`;
  - bắt buộc: `explanationVi`, `whyCorrect`;
  - có thể có: `grammar[]` (chuỗi), `vocabulary[]` (`{ term, meaningVi, note? }`).
- **MCQ:** cần `options[]` (2–6 phương án), `correctIndex` (đếm từ 0) và `wrongOptions[]` gồm một mục `{ index, why }` cho **mỗi** phương án sai.
- **TEXT:** cần `accepted[]` (1–200), danh sách **mọi** cách trả lời đúng ngữ pháp và tương đương về nghĩa; đáp án mẫu đặt đầu tiên.
- **ESSAY:** cần `rubric`, gợi ý chấm cho giáo viên.
- Quy ước `**chữ**` để gạch chân (bài phát âm), như các đề đang có.

**Luyện từng câu** (v0.13.1, không bắt buộc):
- Câu hỏi: `translationVi` (bản dịch tiếng Việt), `speakEn` (câu tiếng Anh hoàn chỉnh để nghe bằng giọng máy).
- Nhóm: `summaryVi` (giải thích chi tiết toàn bài), `passageVi` (bản dịch bài đọc).
- Bộ đề mà **mọi** câu đều có `translationVi` sẽ có nút "Luyện từng câu": học sinh kiểm tra đáp án ngay sau mỗi câu. Đáp án của câu nào chỉ gửi xuống khi học sinh kiểm tra câu đó. Các bộ đề khác vẫn chỉ hiện đáp án sau khi nộp bài.
- Các trường này lưu trong cột JSON `explanation_detail`, không cần thay đổi CSDL.

## Cách nhập
- **Trên website:** Quản trị › Đề HSG › Chọn file .json. Màn hình xem trước báo lỗi khuôn và các câu trùng, rồi mới cho nhập. Chọn nhiều file cùng lúc thì hệ thống kiểm tra từng file rồi nhập mọi đề mới một lượt; đề đã có được bỏ qua. Phát hành nhiều đề bằng khung **Phát hành nhiều đề** trên cùng trang.
- **Trên máy phát triển:** `npm run exam:import -- de.json` để xem trước; thêm `--commit` để nhập vào CSDL đang cấu hình.
