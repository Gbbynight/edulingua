# Đề Ôn luyện HSG Tiếng Anh 9 – nội dung biên soạn lại

- Các file JSON ở đây là **bản biên soạn lại** theo dạng đề tham khảo của nhà trường, tuân theo khuôn `docs/HSG-IMPORT-FORMAT.md`: đổi câu chữ, ngữ cảnh và phương án; bài đọc viết mới. **Không** chứa văn bản gốc.
- File gốc (HTML) **không** đưa lên GitHub. Lệnh `npm run exam:extract -- <file.html>` tách ra JSON thô vào `content/raw/` (đã gitignore) để làm tư liệu biên soạn.
- Trạng thái: HSG9-DH01, NP01, PA01, VT01, BD05, BD06 phát hành ngày 30/12/2026 theo yêu cầu của chủ dự án, chưa có xác nhận rà soát của giáo viên. Nhập trên trang Quản trị › Đề HSG (luôn vào ở trạng thái Bản nháp).

Từ v0.13.8, chỉ đề có từ 3 kĩ năng (Nghe, Kiến thức ngôn ngữ, Đọc, Viết) mới gọi là Bộ đề. Bốn đề DH01, NP01, PA01, VT01 (trước đây là Bộ đề 1–4) đổi thành chuyên đề, nằm ở mục kĩ năng.

| Mã | Nội dung | Số câu |
|---|---|---:|
| HSG9-NP01 | Chuyên đề Ngữ pháp, từ vựng: 20 trắc nghiệm, 8 biến đổi từ, 4 sửa lỗi, 4 giới từ, 4 viết lại câu | 40 |
| HSG9-DH01 | Chuyên đề Đọc hiểu: 3 bài đọc mới × 8 câu | 24 |
| HSG9-PA01 | Chuyên đề Phát âm, trọng âm | 30 |
| HSG9-PA02 … HSG9-PA09 | Chuyên đề Phát âm 1 … 8 – mỗi chuyên đề 10 bài × 5 câu | 50 mỗi chuyên đề |
| HSG9-PA10 … HSG9-PA17 | Chuyên đề Trọng âm 1 … 8 – mỗi chuyên đề 10 bài × 5 câu | 50 mỗi chuyên đề |
| HSG9-PA18 … HSG9-PA21 | Chuyên đề Vào đề 1 … 4 – mỗi bài đúng cấu trúc phần Ngữ âm của đề tỉnh: 2 câu phát âm, 3 câu trọng âm | 50 mỗi chuyên đề |
| HSG9-VT01 | Chuyên đề Viết | 18 |
| HSG9-BD05, HSG9-BD06 | Bộ đề 1, 2 (đánh số lại 30/12/2026, trước là 5, 6; mã giữ nguyên) – đề tổng hợp 12 bài: nghe trắc nghiệm 5, nghe điền từ 6, phát âm 5, trọng âm 5, trắc nghiệm 15, cấu tạo từ 8, sửa lỗi 5, giới từ 6, điền từ vào đoạn văn 8, đọc hiểu 6, viết lại câu 6, viết lại với từ cho sẵn 5 | 80 mỗi bộ |
| HSG9-BD07 … HSG9-BD16 | Bộ đề 3 … 12 – đề tổng hợp 11 bài: nghe trắc nghiệm 5, nghe điền từ 6, trắc nghiệm 12, cấu tạo từ 8, sửa lỗi 5, giới từ 5, điền từ trắc nghiệm 8, đọc hiểu 5, điền một từ 8, viết lại câu 6, viết lại với từ cho sẵn 5 | 73 mỗi bộ |
| HSG9-BD17 … HSG9-BD26 | Bộ đề 13 … 22 – đề tổng hợp 11 bài: nghe trắc nghiệm 5, nghe điền từ 6, trắc nghiệm 12, cấu tạo từ 8, sửa lỗi 5, giới từ 5, điền từ trắc nghiệm 8, đọc hiểu 5, điền một từ 8, viết lại câu 6, viết lại với từ cho sẵn 5 | 73 mỗi bộ |
| HSG9-BD27 … HSG9-BD36 | Bộ đề 23 … 32 – đề tổng hợp 11 bài: nghe trắc nghiệm 5, nghe điền từ 6, trắc nghiệm 12, cấu tạo từ 8, sửa lỗi 5, giới từ 5, điền từ trắc nghiệm 8, đọc hiểu 5, điền một từ 8, viết lại câu 6, viết lại với từ cho sẵn 5 | 73 mỗi bộ |
| HSG9-BD37 … HSG9-BD46 | Bộ đề 33 … 42 – đề tổng hợp 11 bài: nghe trắc nghiệm 5, nghe điền từ 6, trắc nghiệm 12, cấu tạo từ 8, sửa lỗi 5, giới từ 5, điền từ trắc nghiệm 8, đọc hiểu 5, điền một từ 8, viết lại câu 6, viết lại với từ cho sẵn 5 | 73 mỗi bộ |
| HSG9-BD47 … HSG9-BD56 | Bộ đề 43 … 52 – đề tổng hợp 11 bài: nghe trắc nghiệm 5, nghe điền từ 6, trắc nghiệm 12, cấu tạo từ 8, sửa lỗi 5, giới từ 5, điền từ trắc nghiệm 8, đọc hiểu 5, điền một từ 8, viết lại câu 6, viết lại với từ cho sẵn 5 | 73 mỗi bộ |
| HSG9-BD57 … HSG9-BD104 | Bộ đề 53 … 100 – đề tổng hợp 11 bài: nghe trắc nghiệm 5, nghe điền từ 6, trắc nghiệm 12, cấu tạo từ 8, sửa lỗi 5, giới từ 5, điền từ trắc nghiệm 8, đọc hiểu 5, điền một từ 8, viết lại câu 6, viết lại với từ cho sẵn 5 | 73 mỗi bộ |

## Ghi nhận khi phân tích file gốc (5 file, 50 đề × 95 câu = 4.750 câu)
- Sau khi bỏ trùng còn 1.575 câu, nhưng phần **Nghe (750 câu)** thực chất là **một kịch bản**, chỉ đổi tên, ngày và giá; phần **Đọc hiểu (500 câu)** cũng là **một bài đọc mẫu**. Cả hai có cùng 15 (nghe) và 10 (đọc) câu hỏi ở mọi đề.
- Phần kiến thức ngôn ngữ có 125 câu khác nhau, dùng lại ở cả 50 đề. Phần điền từ có 20 đoạn văn.
- Lỗi của file gốc: trong các đoạn điền từ, mọi chỗ trống đều ghi "(56)". Công cụ tách đã đánh số lại.

## Bộ 3–4 (25/12/2026)
- **HSG9-PA01 – Chuyên đề Phát âm, trọng âm (30 câu):** 15 câu phát âm phần gạch chân và 15 câu trọng âm.
  - Đề gốc không có dạng này nên biên soạn mới hoàn toàn.
  - Chọn từ có cách đọc thống nhất giữa Anh – Anh và Anh – Mỹ, tránh câu có hai đáp án.
- **HSG9-VT01 – Chuyên đề Viết (18 câu):**
  - 7 câu viết lại câu;
  - 5 câu viết lại với từ cho sẵn;
  - 5 câu sắp xếp từ thành câu;
  - 1 đoạn văn 120–150 từ, giáo viên chấm theo thang 5 điểm.
  - Dạng bài lấy theo đề gốc, câu chữ và ngữ cảnh viết lại.
  - Mỗi câu tự luận ngắn liệt kê đủ các cách viết đúng (viết tắt, chính tả Anh/Mỹ, thứ tự khác vẫn đúng).
- **Rà soát độc lập** phát hiện 9 lỗi, đã sửa cả 9. Có 1 câu trọng âm hai đáp án, đã thay từ Vietnamese/Portuguese bằng Taiwanese/Lebanese.

## HSG9-BD05, BD06 – Bộ đề 1, 2 (30/12/2026)
- Đề tổng hợp, soạn bằng `content/hsg9/src/bd05.py`, `bd06.py` (khuôn `dsl9.py`, dùng chung khuôn lớp 6). Sửa nội dung thì sửa file `.py` rồi chạy `python3 bd05.py`.
- Dạng bài và mức độ theo đề gốc, trừ hai bài Phát âm, Trọng âm (đề gốc không có, biên soạn mới) và Bài 9 của BD05 (đổi từ điền một từ sang trắc nghiệm); câu, ngữ cảnh, bài đọc viết mới. Phần Nghe (31/12/2026) viết mới, giọng máy đọc, làm như Bộ đề 13–22.

## HSG9-BD07 … BD16 – Bộ đề 3–12 (30/12/2026)
- Soạn bằng `content/hsg9/src/bd07.py` … `bd16.py` (khuôn `kit9.py`: phương án đúng viết đầu tiên, vị trí A–D tự rải đều; đoạn văn đánh dấu chỗ trống `{1}`). Chạy `python3 bd07.py` để sinh lại JSON.
- Mỗi đề theo dạng bài và điểm kiến thức của một đề trong tài liệu tham khảo 10 đề; câu, ngữ cảnh, phương án, 30 bài đọc viết mới. Đã so chuỗi 5 từ liên tiếp với tài liệu gốc: chỉ trùng cụm cố định, thành ngữ và câu lệnh.
- Phần Nghe của tài liệu gốc **không** đưa vào vì file âm thanh là bản thu có bản quyền. Phần Nghe hiện có (31/12/2026) viết mới, giọng máy đọc, làm như Bộ đề 13–22.
- Rà soát độc lập (AI) cả 620 câu: không sai đáp án trắc nghiệm; đã sửa các phương án nhiễu có thể đúng, đáp án tự luận thừa hoặc thiếu, một chi tiết sai về sách Then.

## HSG9-BD17 … BD26 – Bộ đề 13–22 (31/12/2026)
- Cùng khuôn và cách soạn với Bộ đề 3–12, theo dạng bài và điểm kiến thức của một tài liệu tham khảo 10 đề khác; câu, ngữ cảnh, phương án, 30 bài đọc viết mới. Đã so chuỗi 5 từ liên tiếp với tài liệu gốc: chỉ trùng cụm cố định, thành ngữ và câu lệnh.
- Phần Nghe (v0.13.9): chưa rõ quyền đăng lại bản thu gốc nên **không** dùng. Lời bài nghe viết mới, giọng máy đọc (Kokoro-82M, giấy phép Apache-2.0) thành file trong `public/audio/hsg9`. Đổi lời bài nghe thì chạy lại `src/make_audio.py`; giọng từng nhân vật khai báo ở `src/voices9.py`.
- Rà soát độc lập (AI) cả 620 câu: không sai đáp án; đã thay các phương án nhiễu có thể đúng, bổ sung cách trả lời đúng còn thiếu, sửa vài câu văn và bản dịch.

## HSG9-BD27 … BD36 – Bộ đề 23–32 (31/12/2026)
- Cùng khuôn và cách soạn với Bộ đề 13–22, theo dạng bài và điểm kiến thức của một tài liệu tham khảo 10 đề khác (cả 10 đề gốc đều đủ 4 kĩ năng); câu, ngữ cảnh, phương án, 30 bài đọc và 20 bài nghe viết mới. Đã so chuỗi 5 từ liên tiếp với tài liệu gốc: chỉ trùng cụm cố định, thành ngữ và khung câu ngữ pháp.
- Phần Nghe: không dùng bản thu gốc; giọng máy đọc như Bộ đề 13–22.
- Rà soát độc lập (AI) cả 730 câu, đã sửa lỗi.

## HSG9-BD37 … BD46 – Bộ đề 33–42 (31/12/2026)
- Cùng khuôn và cách soạn với Bộ đề 23–32, theo dạng bài và điểm kiến thức của một tài liệu tham khảo 10 đề khác (cả 10 đề gốc đều đủ 4 kĩ năng); câu, ngữ cảnh, phương án, 30 bài đọc và 20 bài nghe viết mới. Đã so chuỗi 5 từ liên tiếp với tài liệu gốc: chỉ trùng cụm cố định, thành ngữ và khung câu ngữ pháp.
- Phần Nghe: không dùng bản thu gốc; giọng máy đọc như Bộ đề 13–22.
- Rà soát độc lập (AI) cả 730 câu: không sai đáp án; đã thay phương án nhiễu có thể đúng, bổ sung cách trả lời đúng còn thiếu, sửa vài câu văn và bản dịch.

## HSG9-BD47 … BD56 – Bộ đề 43–52 (31/12/2026)
- Cùng khuôn và cách soạn với Bộ đề 33–42, theo dạng bài và điểm kiến thức của một tài liệu tham khảo 10 đề khác (cả 10 đề gốc đều đủ 4 kĩ năng); câu, ngữ cảnh, phương án, 30 bài đọc và 20 bài nghe viết mới. Đã so chuỗi 5 từ liên tiếp với tài liệu gốc: chỉ trùng cụm cố định, thành ngữ và khung câu ngữ pháp.
- Phần Nghe: không dùng bản thu gốc; giọng máy đọc như Bộ đề 13–22.
- Rà soát độc lập (AI) cả 730 câu: không sai đáp án; đã thay phương án nhiễu có thể đúng, bổ sung cách trả lời đúng còn thiếu, sửa vài câu văn và bản dịch.

## HSG9-BD57 … BD104 – Bộ đề 53–100 (01/01/2027)
- Cùng khuôn 11 bài, 73 câu với Bộ đề 43–52. Dạng bài và điểm kiến thức theo tài liệu chủ dự án cung cấp (các đề Word và sách 20 đề lớp 9); câu, ngữ cảnh, phương án, 144 bài đọc và 96 bài nghe viết mới. Không đưa tài liệu gốc lên GitHub.
- Soạn bằng tệp chữ `content/hsg9/src/sets/<số mã>.txt`, mỗi đề một tệp; định dạng ghi ở đầu `kit9_txt.py`. Sửa nội dung thì sửa tệp `.txt` rồi chạy `python3 kit9_txt.py 57 58` để sinh lại JSON. Phiên âm IPA của từ vựng lấy từ `ipa9.json`.
- Phần Nghe: không dùng bản thu trong sách; giọng máy đọc như Bộ đề 13–22. Đổi lời bài nghe thì chạy lại `make_audio.py`.
- Rà soát độc lập (AI) cả 3.504 câu qua ba lượt (sửa 680 chỗ), có tra cứu các sự kiện chính trong bài đọc. Chưa có giáo viên rà soát.

## 200 bài Ngữ âm (01/01/2027)
- HSG9-PA02 … PA21: 200 bài, 1.000 câu (480 phát âm, 520 trọng âm), theo ma trận, đặc tả và cấu trúc đề tham khảo thi chọn HSG lớp 9 tỉnh Lạng Sơn 2024–2025. File gốc không đưa lên GitHub, không chép câu nào.
- Sửa nội dung trong `src/phonetics.json` (mỗi câu một dòng) hoặc `src/phonetics_tips.py` (quy tắc), rồi chạy `python3 content/hsg9/src/build_phonetics.py`.
- Phiên âm Anh – Anh. Từng từ được đối chiếu tự động giữa dữ liệu từ điển của dự án và ba bộ phiên âm mở (Britfone, ipa-dict, CMUdict); bỏ từ có hai cách nhấn hoặc hai cách đọc đúng phần đang hỏi.
