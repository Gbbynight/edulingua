---
type: minor
title: Học từ vựng bằng mind map, phần cùng vần
---
- **Học bằng mind map** có thêm 58 sơ đồ cùng vần, 342 từ Oxford 3000, xếp theo âm chứ không theo mặt chữ (ví dụ "cake" cùng vần với "break"). Phần cùng vần được tô màu, ghi nhớ chỉ ra cách viết dễ nhầm.
- Trang mind map chia ba mục Họ từ, Chủ đề, Cùng vần; cách học và lịch ôn như nhau.

## PROGRESS
- **Đã làm:** `content/vocab/maps/rhyme.json`, dùng chung trang, API và lịch ôn. Không có migration, không cần `db:update-content`.
- **Đã kiểm tra:** `build.py` tự kiểm tra mọi từ kết thúc bằng âm chung; phiên âm đối chiếu với từ điển ipa-dict (en_UK); rà soát độc lập toàn bộ nội dung; chữ trên cả 58 sơ đồ không tràn ở 390px và 360px.
- **Còn thiếu:** giáo viên chưa rà soát nội dung; giọng đọc chưa nghe thử trên máy thật.
