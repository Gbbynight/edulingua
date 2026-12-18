# Kế hoạch phát triển EduLingua v0.8.11 → v0.9.x

- **Lập ngày:** 17/12/2026.
- **Xuất phát từ:** v0.8.10 (commit `02bedf9`), đang chạy trên production.
- **Trạng thái:** đã duyệt. Quyết định cuối cùng ngày 18/12/2026 (mục C: 1A, **2A**, 3B, 4A, **5B**); triển khai v0.8.11 trước.

**Căn cứ:**
- mã nguồn hiện tại;
- `PROGRESS.md`, `CHANGELOG.md`;
- `docs/REQUIREMENTS-TRACEABILITY.md`, `docs/PROJECT-AUDIT.md`;
- kết quả nghiệm thu production ngày 17/12/2026.

**Mục tiêu:** nền tảng học tiếng Anh hiện đại, hấp dẫn cho học sinh THCS Việt Nam, đặc biệt phù hợp vùng khó khăn, miền núi (Internet chập chờn, thiếu giáo viên tiếng Anh).

**Nguyên tắc:**
- hoàn thiện chức năng hiện có và nghiệm thu dịch vụ thật **trước** khi mở rộng;
- mỗi phiên bản nhỏ, kiểm thử độc lập, CI xanh;
- sao lưu và diễn tập trước khi thay đổi production;
- không thay đổi CSDL production khi chưa được phép.

Ký hiệu: ✅ chạy thật trên production • 🧪 chỉ kiểm thử giả lập • 🟡 làm một phần • ⏳ chưa có

---

## Nhật ký nghiệm thu production ngày 17/12/2026

| Việc | Kết quả |
|---|---|
| Sao lưu CSDL, khôi phục vào dự án thử, đối chiếu 23 bảng | ✅ trùng khớp |
| Diễn tập migration 0009 + 0010 và cập nhật học liệu trên dự án thử | ✅ |
| Production: migration 0009 + 0010, `db:update-content` (122 câu dịch nháp) | ✅ 21 bảng cũ không đổi. `drizzle` 11 migration, `audit_logs` +1 (dự kiến) |
| Xóa dự án thử (chứa bản sao dữ liệu) | ✅ |
| Supabase Storage: bucket riêng tư `edulingua-files`, khóa S3, khóa mã hóa, Redeploy | ✅ ghi – đọc – xóa thật thành công. Bản ghi âm học sinh lưu mã hóa trong `recordings/` |
| Giáo viên duyệt bản dịch (sửa 19 câu, duyệt nguyên văn 103) | ✅ 122/122 câu đã duyệt |
| Azure Speech | ⏳ tạm gác: đăng ký Azure không xác minh được thẻ |

**Phát hiện mới:**
- Bộ tách câu tách sai lời thoại kiểu *"Reduce, reuse, recycle!" / he shouted…* (Phiên chợ Xanh câu 16–17, Hải đăng câu 6–7).
- Địa chỉ riêng của từng bản deploy (`edulingua-xxxx-gbbynight.vercel.app`) giữ cấu hình cũ. Chỉ dùng địa chỉ chính thức `edulingua-gbbynight.vercel.app`.

---

## A. Đánh giá hiện trạng

### I. Kỹ thuật và độ ổn định
| Hạng mục | Hiện trạng | Cần làm | Ưu tiên |
|---|---|---|---|
| Audio có mã phiên bản, nhắc cập nhật gói cũ | 🧪 kiểm thử tự động (v0.8.10) | Kiểm thử giáo viên thay audio **đúng lúc** học sinh đang tải gói | Cao |
| Nâng cấp PWA v0.8.9 → v0.8.10 | 🧪 chỉ Chromium giả lập | Kiểm thử nâng cấp service worker; thử Android/iPhone thật | Cao |
| Cập nhật gói học liệu thất bại (mất mạng, hết bộ nhớ) | 🟡 chưa bảo đảm giữ bản cũ | Ghi gói mới vào vùng tạm, đủ mới thay bản cũ; kiểm thử mất mạng và hết dung lượng | Cao |
| Tải lần đầu trên 3G | 🧪 nội dung 3,0 s, bấm được 10,9 s | Giảm JS lần đầu, phông chữ, ảnh; mục tiêu bấm được ≤ 6 s | Cao |
| Tiếp tục học sau mất mạng | 🧪 tiến độ, flashcard, bài thi có hàng đợi đồng bộ | Rà các màn hình còn lại; kiểm thử mất mạng giữa chừng | Trung bình |
| Tách câu tiếng Anh sai ở lời thoại | ⏳ | Sửa `splitSentences`; bản dịch và mốc thời gian phải được giữ hoặc đánh dấu cần duyệt lại | Cao |
| Xóa bản ghi âm quá hạn (180 ngày) | 🟡 có lệnh, chưa có lịch chạy | Đặt lịch chạy hằng ngày | Trung bình |
| Nút không hoạt động, liên kết hỏng, dữ liệu sai | ⏳ chưa rà toàn bộ | Rà tự động toàn bộ đường dẫn và nút theo 3 vai trò | Cao |

### II–VII. Chức năng
| Hạng mục | Đã có | Còn thiếu | Ưu tiên |
|---|---|---|---|
| Trang chủ học sinh | ✅ lời chào, streak thật, nhiệm vụ hôm nay, bài giáo viên giao, lộ trình theo khối | Tiếp tục bài dở; mục tiêu 15 phút/ngày; từ đến hạn ôn; truyện đề xuất; tiến độ tuần; giao diện mobile một tay | Cao |
| Cá nhân hóa | 🟡 tự chọn khối/trình độ khi đăng ký; ôn từ 1-3-7-30; kho câu sai | Kiểm tra đầu vào; kỹ năng yếu; lộ trình hằng ngày; gợi ý theo kết quả | Trung bình |
| Kho truyện – học sinh | ✅ 5 truyện, karaoke, dịch từng câu (122/122 đã duyệt), shadowing, tra từ, ghi âm, bài tập, PWA ngoại tuyến | Phân loại lớp/chủ đề/độ dài; tìm và lọc; yêu thích; nhớ vị trí đọc; từ trọng tâm trước khi đọc; từ mới sau khi đọc; truyện tiếp theo | Cao |
| Kho truyện – giáo viên | ✅ tải truyện + audio, duyệt/xuất bản, sửa và duyệt bản dịch | Trình soạn bài tập (hiện chỉ có trong seed); ảnh bìa; điền từ; sắp xếp câu; xem trước như học sinh | Cao |
| Từ điển | ✅ 3.027 mục, ghi công Kim Loan, IPA, giáo viên sửa – quản trị duyệt, nhập/xuất Excel | Định nghĩa, ví dụ, IPA Anh–Mỹ mới có ở khoảng 125 mục; chưa có đồng nghĩa/trái nghĩa, cụm từ, họ từ | Trung bình |
| Giáo viên | ✅ lớp, mã lớp, giao bài cho cả lớp + hạn; báo cáo Excel/PDF; nghe bản ghi, nhận xét, rubric | Giao nhóm/cá nhân; đã làm/chưa làm/muộn theo bài; lỗi sai phổ biến; tiến bộ tuần/tháng; cảnh báo; nhận xét cá nhân; so sánh đầu vào – hiện tại | Cao |
| Trò chơi hóa | ✅ streak thật; XP/huy hiệu đang ẩn (chờ phê duyệt phạm vi) | Quy tắc XP, huy hiệu, nhiệm vụ ngày, 4 trò chơi từ vựng, thử thách tuần | Trung bình |
| Luyện nói, chấm phát âm | 🟡 ghi âm và lưu mã hóa ✅ thật; chấm điểm chờ Azure | Phụ thuộc đăng ký Azure | Chặn bởi chi phí |

### VIII. Bảo mật
| Hạng mục | Hiện trạng |
|---|---|
| Phân quyền 3 vai trò ở backend; giáo viên chỉ xem lớp mình | ✅ có kiểm thử |
| Bản ghi âm AES-256-GCM, kho riêng tư | ✅ thật trên production từ 17/12/2026 |
| Khóa API chỉ ở máy chủ | ✅ |
| Sao lưu/khôi phục CSDL | ✅ diễn tập thật 17/12/2026. 🟡 Sao lưu file trong kho chưa có lịch |
| Cập nhật học liệu không ghi đè dữ liệu giáo viên và học sinh | ✅ đối chiếu 23 bảng |

### Phụ thuộc và chi phí
| Phụ thuộc | Ảnh hưởng | Chi phí / ghi chú |
|---|---|---|
| Azure Speech | Chấm phát âm; giọng đọc có mốc từng từ | Gói F0 miễn phí nhưng cần thẻ quốc tế khi đăng ký |
| Supabase Free | CSDL 29/500 MB; kho file 1 GB (≈ 6.000 bản ghi); tạm dừng sau 1 tuần không dùng; không tự sao lưu | Gói Pro khi dùng chính thức cả trường |
| Vercel Hobby | Điều khoản dành cho sử dụng phi thương mại cá nhân | Nhà trường xem xét khi triển khai chính thức |
| Kiểm thử 350 học sinh | Không thử tải trên production | Dùng một dự án Supabase thử |
| Bộ câu hỏi đầu vào, nội dung bổ sung từ điển | Cần người soạn/rà, bản quyền rõ ràng | Công sức giáo viên |

---

## B. Các phiên bản

| Bản | Phạm vi | Tiêu chí nghiệm thu chính | Migration |
|---|---|---|---|
| **v0.8.11 – Hoàn thiện và ổn định** (I, VIII) | Thay audio giữa lúc tải; nâng cấp PWA; cập nhật gói an toàn; tối ưu tải lần đầu; sửa tách câu; rà nút và liên kết; lịch xóa bản ghi quá hạn; hướng dẫn thử trên điện thoại thật | 302 ca cũ + ca mới đạt. 3G: bấm được ≤ 6 s. Lỗi mạng hoặc hết dung lượng khi cập nhật vẫn học được bản cũ. 0 nút chết, 0 liên kết hỏng | Không hoặc rất nhỏ |
| **v0.9.0 – Trang chủ học sinh mới** (II) | Mobile-first, một tay; tiếp tục bài dở; mục tiêu 15 phút/ngày (thời gian học thật); từ đến hạn ôn; truyện đề xuất; tiến độ tuần; bài giáo viên giao. Chưa hiện XP/huy hiệu | Mọi số liệu từ CSDL, có kiểm thử đối chiếu. Đạt ở 320/375/768/1366 px. Tôn trọng `prefers-reduced-motion`. Ảnh chụp desktop và mobile | Không |
| **v0.9.1 – Kho truyện cho học sinh** (IV) | Phân loại lớp/CEFR/chủ đề/độ dài/thời gian đọc; tìm và lọc; yêu thích; nhớ vị trí đọc; từ trọng tâm trước, từ mới sau; truyện tiếp theo | Lọc và tìm đúng; vị trí đọc giữ được qua thiết bị và ngoại tuyến; không mất tiến độ cũ | Chỉ thêm cột/bảng |
| **v0.9.2 – Công cụ soạn truyện cho giáo viên** (IV) | Trình soạn bài tập (trắc nghiệm, từ vựng, điền từ, sắp xếp câu, kể lại, đáp án + giải thích); ảnh bìa; xem trước như học sinh; nháp → duyệt → xuất bản | Đáp án không gửi xuống máy học sinh trước khi nộp. Giáo viên chỉ sửa truyện của mình. Sửa truyện đã xuất bản không mất bài làm cũ | Chỉ thêm |
| **v0.9.3 – Giáo viên theo dõi lớp** (VI) | Giao lớp/nhóm/cá nhân; đã làm/chưa làm/muộn; lỗi sai phổ biến; tiến bộ tuần/tháng; cảnh báo theo quy tắc rõ ràng; nhận xét cá nhân; Excel | Số liệu khớp truy vấn kiểm chứng. Không xem được lớp khác. Báo cáo 350 học sinh < 2 s (đo trên dự án thử) | Có |
| **v0.9.4 – Đầu vào và lộ trình cá nhân** (III) | Kiểm tra đầu vào theo khối; kỹ năng yếu; lộ trình hằng ngày theo quy tắc (không AI trả phí); so sánh đầu vào – hiện tại | Quy tắc đề xuất có kiểm thử; học sinh thấy lý do được gợi ý | Có. Cần ngân hàng câu hỏi |
| **v0.9.5 – Trò chơi hóa** (VII, đã được duyệt mở rộng phạm vi 18/12/2026) | XP theo quy tắc minh bạch; huy hiệu; nhiệm vụ ngày; ghép nghĩa, nghe chọn từ, sắp xếp câu, điền từ; thử thách đọc tuần | Không xếp hạng công khai; có chống cộng điểm khống; không cơ chế gây nghiện (không phạt mất chuỗi, không đếm ngược ép buộc) | Có |
| **v0.9.6 – Bổ sung từ điển theo đợt** (V) | Bổ sung theo đợt qua bản nháp, giáo viên duyệt; không ghi đè dữ liệu gốc; ghi nguồn | 3.027 mục và ghi công giữ nguyên (đối chiếu md5); mục chưa duyệt không hiện cho học sinh | Có |

**Áp dụng cho mọi phiên bản (mục IX):**
- lint, TypeScript, build, toàn bộ kiểm thử cũ và mới, GitHub Actions xanh;
- ảnh chụp desktop và mobile;
- cập nhật `CHANGELOG.md`, `PROGRESS.md`, ghi rõ **chạy thật / giả lập / chưa xong**;
- migration diễn tập trên bản sao trước production.

---

## C. Quyết định đã duyệt (17/12/2026)
| # | Nội dung | Quyết định |
|---|---|---|
| 1 | Làm gì trước | **1A**: làm v0.8.11 (hoàn thiện và ổn định) trước, chưa làm giao diện mới |
| 2 | Tính năng ngoài BRD bản MVP | **2A (18/12/2026, thay 2B ngày 17/12)**: đồng ý mở rộng MVP với XP, huy hiệu, kiểm tra đầu vào và lộ trình học cá nhân hóa. **Không làm trong v0.8.11**; làm theo các bản v0.9.x. Quy tắc tính XP duyệt riêng trước khi lập trình; không xếp hạng công khai, không cơ chế gây áp lực |
| 3 | Người soạn nội dung | **3B**: AI soạn bản nháp câu hỏi đầu vào và học liệu từ điển; giáo viên rà soát, chỉnh sửa, duyệt trước khi xuất bản |
| 4 | Thử trên điện thoại thật | **4A**: người phụ trách phối hợp thử Android và iPhone thật theo checklist nghiệm thu đơn giản |
| 5 | Azure Speech | **5B (18/12/2026)**: tạm gác do khó đăng ký. Nghiên cứu phương án thay thế miễn phí/chi phí thấp (giọng đọc, karaoke từng từ, nhận diện giọng nói, chấm phát âm từng âm); **chưa đổi nhà cung cấp** khi chưa được duyệt |

Phiếu quyết định (bản dễ đọc cho nhà trường): tài liệu "EduLingua – 5 quyết định trước khi phát triển v0.9".

**Yêu cầu giữ nguyên (18/12/2026):** dữ liệu, tài khoản, 3.027 mục từ và các bản dịch đã duyệt; chạy lại toàn bộ kiểm thử và chỉ báo hoàn thành khi GitHub Actions thành công; không tự ý thay đổi CSDL production.

---

## D. Kế hoạch v0.9.0 → v0.9.5 (lập 18/12/2026, thay thứ tự mục B)

Yêu cầu ngày 18/12/2026: nền tảng hoàn chỉnh cho khoảng 320 học sinh; tạm hoãn Azure Speech, Azure Translator và mọi dịch vụ AI trả phí (giữ mã nguồn để bật lại sau). Bản đầy đủ: tài liệu "EduLingua v0.9.0 – Kế hoạch triển khai".

| Bản | Phạm vi | Cần quyết định trước |
|---|---|---|
| **v0.9.0** | Giáo viên soạn bài học: 6 loại câu, xem trước, xuất bản, học sinh làm, chấm ở máy chủ, giáo viên chấm tự luận, giao bài học cho lớp | Thứ tự giai đoạn (đề xuất) |
| v0.9.1 | Giao bài cho lớp / nhóm / từng học sinh; hạn nộp; số lần làm lại; chưa làm / đã nộp / nộp muộn; nhận xét; Excel | — |
| v0.9.2 | Báo cáo tuần / tháng / học kỳ; mạnh–yếu theo kỹ năng; học sinh cần hỗ trợ (có lý do); Excel | Mốc học kỳ; tiêu chí "cần hỗ trợ" |
| v0.9.3 | Cá nhân hóa theo quy tắc: nhóm củng cố / khá giỏi / ôn HSG; đề xuất kèm lý do; ôn lại câu sai + từ chưa thuộc; SRS Quên/Khó/Nhớ | Ngưỡng phân nhóm |
| v0.9.4 | Nhiệm vụ ngày, huy hiệu, tiến độ kỹ năng, lời động viên, điểm học tập chống gian lận | Bảng quy tắc XP |
| v0.9.5 | Trang chủ học sinh mobile-first mới, minh họa, đo lại 3G | — |

Mỗi bản: migration chỉ thêm, diễn tập trên bản sao, **xin phép trước khi chạy production**; toàn bộ kiểm thử + CI xanh.
