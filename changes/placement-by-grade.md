---
type: minor
title: Kiểm tra đầu vào mới – biết em đang ở mức lớp 6, 7, 8 hay 9
---
- Bài làm theo chặng, mỗi chặng là một lớp với 18 câu: từ vựng, ngữ pháp, phát âm – trọng âm, đọc, nghe, viết. Bắt đầu ở lớp em đang học; đúng từ 60% thì sang lớp trên, chưa đủ thì về lớp dưới. Thường 2 chặng, nhiều nhất 4.
- Kết quả nói rõ mức lớp của em, căn cứ từng chặng, bảng kỹ năng theo lớp và nên học tiếp lớp nào. Mức lớp hiện ở trang chủ của học sinh và bảng năng lực lớp của thầy cô.
- 144 câu hỏi mới, 8 bài đọc, 8 bài nghe có file tiếng, chia thành 2 đề để lần làm lại không gặp ngay câu cũ.
- Câu thầy cô duyệt ở mục Đề đầu vào được dùng trước, còn thiếu thì lấy từ bộ câu có sẵn.
- Bài đang làm dở của bản trước được thay bằng bài mới; kết quả cũ vẫn xem được.
- Câu làm sai ở bài đầu vào không còn tự vào mục Ôn câu sai (Smart Review), vì câu hỏi mới không thuộc ngân hàng đề. Từ vựng làm sai vẫn vào sổ từ; mọi câu xem lại được kèm lời giải ở trang kết quả.

## PROGRESS
- Không đổi cấu trúc CSDL, không cần `db:update-content`. Câu hỏi nằm ở `content/placement/` (nguồn `src/blocks.txt`, sinh bằng `src/build.py`).
- Đã thử: học sinh ở mọi mức (chưa vững lớp 6 đến lớp 9) từ mọi lớp đều được kết luận đúng mức; 8 bài nghe được máy nhận dạng giọng nói nghe lại và khớp lời.
- Còn thiếu: câu hỏi do AI soạn, chưa được giáo viên rà soát; ngưỡng 60% chưa được hiệu chỉnh bằng kết quả của học sinh thật. Chưa kiểm tra kỹ năng nói.
