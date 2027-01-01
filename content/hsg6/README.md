# Bộ đề HSG lớp 6 (Bộ đề 1–100)

## Phần Nghe (cả 100 bộ)

- Mỗi bộ có 2 bài nghe, 10 câu, đặt ở đầu đề, thêm 15 phút làm bài: **Bài 1** nghe và chọn đáp án (6 câu), **Bài 2** nghe và điền một từ hoặc một số (4 câu). Hội thoại hai người, mức A1–A2, viết mới hoàn toàn.
- Lời bài nghe và câu hỏi ở `src/listening/NN.txt`, quy ước ghi ở đầu `src/listening6.py`. Sửa xong chạy `cd content/hsg6/src && python3 listening6.py NN`. File này chỉ thêm phần Nghe và đánh lại số thứ tự bài, không đổi câu cũ; chạy được cho cả Bộ đề 1–31.
- Giọng đọc máy Kokoro-82M (giấy phép Apache-2.0), đọc chậm hơn lớp 9 và nghỉ 0,8 giây giữa hai người nói: `src/make_audio.py`, kết quả ở `public/audio/hsg6`. Đổi lời thì phải tạo lại file nghe, rồi chạy `content/listening/src/align.py <thư mục nhận dạng> 6` để có mốc câu cho mục Kĩ năng nghe (`content/listening/timings-6.json`).
- Từ mới của bài nghe chưa có trong từ điển: `content/listening/glossary-6.json`, `senses-6.json`.
- Bộ đề sinh lại bằng `bdNN.py` hoặc `kit6.py` thì phải chạy lại `listening6.py`, nếu không sẽ mất phần Nghe.

## Bộ đề 1–31

- Nguồn: file 31 đề do giáo viên cung cấp (không đưa lên GitHub). Mỗi bộ được **biên soạn lại**: giữ dạng bài và điểm kiến thức, đổi câu, ngữ cảnh, phương án. Đề gốc không có đáp án, mọi đáp án do nhóm biên soạn làm.
- Trạng thái: Bộ đề 1–29 được chủ dự án duyệt phát hành ngày 29–30/12/2026. Bộ mới nhập ở Quản trị › Đề HSG, luôn vào ở trạng thái Bản nháp.
- Sửa nội dung ở `src/bdNN.py`, rồi chạy `cd content/hsg6/src && python3 bdNN.py` để sinh lại JSON. Không sửa tay file JSON. Bộ đề đã phát hành thì **không sinh lại** (web không ghi đè đề cũ, file phải khớp nội dung đang đăng).

| Mã | Tên | Số câu | Số bài |
|---|---|---:|---:|
| HSG6-BD01 | Bộ đề 1 | 115 | 9 |
| HSG6-BD02 | Bộ đề 2 | 86 | 9 |
| HSG6-BD03 | Bộ đề 3 | 101 | 11 |
| HSG6-BD04 | Bộ đề 4 (thêm bài đọc hiểu và viết lại câu, đề gốc chỉ có phần ngôn ngữ) | 74 | 6 |
| HSG6-BD05 | Bộ đề 5 | 100 | 9 |
| HSG6-BD06 | Bộ đề 6 | 110 | 10 |
| HSG6-BD07 | Bộ đề 7 (đề gốc trùng nhiều với đề 4, 5 nên biên soạn câu mới) | 75 | 7 |
| HSG6-BD08 | Bộ đề 8 | 82 | 11 |
| HSG6-BD09 | Bộ đề 9 | 100 | 10 |
| HSG6-BD10 | Bộ đề 10 (bỏ phần viết đoạn văn của đề gốc vì chưa tự chấm được) | 69 | 9 |
| HSG6-BD11 | Bộ đề 11 (đề gốc lặp đề 9 nên biên soạn câu mới, thêm bài đọc hiểu) | 52 | 6 |
| HSG6-BD12 | Bộ đề 12 | 86 | 9 |
| HSG6-BD13 | Bộ đề 13 (bỏ phần viết đoạn văn, thêm chia động từ và trắc nghiệm) | 48 | 5 |
| HSG6-BD14 | Bộ đề 14 (thêm bài viết lại câu) | 60 | 5 |
| HSG6-BD15 | Bộ đề 15 | 94 | 11 |
| HSG6-BD16 | Bộ đề 16 (bỏ phần viết đoạn văn) | 77 | 10 |
| HSG6-BD17 | Bộ đề 17 | 93 | 10 |
| HSG6-BD18 | Bộ đề 18 (thêm bài viết câu theo gợi ý) | 63 | 6 |
| HSG6-BD19 | Bộ đề 19 | 96 | 11 |
| HSG6-BD20 | Bộ đề 20 (bỏ phần viết đoạn văn) | 78 | 8 |
| HSG6-BD21 | Bộ đề 21 (đoạn văn tả người chuyển thành viết từng câu theo gợi ý) | 66 | 7 |
| HSG6-BD22 | Bộ đề 22 | 84 | 9 |
| HSG6-BD23 | Bộ đề 23 (bỏ phần viết đoạn văn) | 70 | 8 |
| HSG6-BD24 | Bộ đề 24 (đoạn văn kế hoạch hè chuyển thành viết từng câu theo gợi ý) | 74 | 10 |
| HSG6-BD25 | Bộ đề 25 | 117 | 13 |
| HSG6-BD26 | Bộ đề 26 (thay phần phát âm vì đề gốc mất chữ) | 93 | 10 |
| HSG6-BD27 | Bộ đề 27 (phần trắc nghiệm rút từ 40 còn 24 câu) | 102 | 10 |
| HSG6-BD28 | Bộ đề 28 (đoạn văn về thời tiết chuyển thành viết từng câu theo gợi ý) | 71 | 9 |
| HSG6-BD29 | Bộ đề 29 | 82 | 12 |
| HSG6-BD30 | Bộ đề 30 (phần trắc nghiệm rút từ 30 còn 20 câu) | 97 | 11 |
| HSG6-BD31 | Bộ đề 31 (phần viết đoạn chuyển thành viết câu theo gợi ý) | 99 | 12 |

## Bộ đề 32–100

- 69 bộ, mã `HSG6-BD32` … `HSG6-BD100`. Mỗi bộ 60 câu, 11 bài, 75 phút, 3 kĩ năng (Kiến thức ngôn ngữ, Đọc, Viết), mỗi bộ theo một chủ đề (trường học, nhà cửa, thời tiết, Tết, rô-bốt…).
- Nguồn tham khảo: 94 file đề ôn luyện do giáo viên cung cấp (không đưa lên GitHub). Các file này phần lớn ở mức lớp 8–9 và trùng bộ tài liệu đã dùng cho lớp 8, nên chỉ lấy **dạng bài**; toàn bộ câu hỏi, bài đọc được **viết mới** ở mức HSG lớp 6.
- 11 bài: phát âm; trọng âm (đề lẻ) hoặc từ khác nhóm (đề chẵn); trắc nghiệm 10 câu; chia động từ; cấu tạo từ; sửa lỗi; giới từ (đề lẻ) hoặc đặt câu hỏi (đề chẵn); điền từ vào đoạn văn (đề lẻ tự điền, đề chẵn chọn đáp án); đọc hiểu; viết lại câu; viết câu theo gợi ý (đề lẻ) hoặc sắp xếp câu (đề chẵn).
- Bài đọc về người và sự kiện có thật được kể lại cho vừa sức học sinh; lời nói của nhân vật là diễn đạt lại, không phải trích nguyên văn.
- Sửa nội dung ở `src/sets/NN.txt` (mỗi dòng một câu, quy ước ghi ở đầu `src/kit6.py`), rồi chạy `cd content/hsg6/src && python3 kit6.py NN`. Phát âm, trọng âm, từ khác nhóm ở `src/sounds6.json` (tạo bằng `make_sounds6.py` từ các câu đã soát).
- Chưa có xác nhận rà soát chuyên môn của giáo viên.
