# Học liệu Từ vựng theo chủ đề

`gradeN.json` là bản ứng dụng đọc. **Không sửa tay**; sửa `src/gradeN.txt` rồi chạy `python3 -I content/vocab/src/build.py N`.

- `# slug | số Unit | tên tiếng Anh | tên tiếng Việt`: chủ đề, theo Unit của sách Global Success.
- `## tên nhóm`: nhóm nhỏ 6 đến 8 từ.
- `từ | từ loại | /IPA/ | nghĩa | CEFR hoặc - | hình hoặc - | câu ví dụ có *từ* | bản dịch | đáp án khác cũng nhận (không bắt buộc, ngăn bằng ;)`: cách viết khác hoặc từ đồng nghĩa hợp cả nghĩa lẫn câu ví dụ

Dòng bổ sung đặt ngay dưới từ, chỉ thêm khi từ đó thật sự có:

- `~ từ | từ loại | nghĩa`: họ từ (mỗi dòng một từ).
- `= mẫu câu | nghĩa`: mẫu câu, cụm hay đi với từ.
- `? gợi ý`: cách liên tưởng cho dễ nhớ (tách từ ghép, tiền tố, hình ảnh).

Danh sách từ bám theo Unit; nghĩa và câu ví dụ tự viết, không chép từ sách. Chỉ gắn hình cho từ vẽ ra được. Không chắc mức CEFR thì để `-`.

Hình ở `public/vocab`: phần lớn từ Fluent Emoji Flat của Microsoft (giấy phép MIT, xem `public/vocab/LICENSE.txt`); `calculator`, `compass`, `pencil-case`, `rubber`, `uniform` tự vẽ.
