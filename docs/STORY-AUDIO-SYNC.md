# Kho truyện: chữ chạy theo giọng đọc, bản dịch, luyện đọc nhại (v0.8.8)

Hướng dẫn cho quản trị viên và giáo viên (không cần biết lập trình).

## 1. Chữ chạy theo giọng đọc hoạt động thế nào
| Trường hợp | Học sinh thấy |
|---|---|
| Truyện có audio **đã có mốc thời gian từng từ** | Giọng đọc đến từ nào, từ đó đổi màu (nền vàng, chữ đậm); từ đã đọc màu xanh ngọc; câu đang đọc có nền sáng nhẹ; tự cuộn theo câu. Đúng cả khi tạm dừng, tua, phát lại, đổi tốc độ. |
| Truyện có audio **chưa có mốc** | Nghe audio bình thường, **không** tô sáng theo lời đọc, có ghi chú rõ lý do. (Không ước lượng.) |
| Mốc chỉ khớp được < 85% số từ | Tô sáng **theo câu**, có ghi chú. |
| Truyện **chưa có audio** | Giọng máy của thiết bị. Tô từng từ nếu thiết bị báo vị trí từ; nếu không thì tô theo câu và ghi chú rõ. |

Mốc thời gian được **tính một lần và lưu trong CSDL**. Học sinh nghe bao nhiêu lần cũng không gọi dịch vụ AI.

Tốc độ: 0.5x, 0.65x, 0.75x, 0.85x (mặc định), 1.0x, 1.2x. Máy nhớ tốc độ học sinh đã chọn.

## 2. Tạo mốc thời gian (cần Azure Speech)
1. Cấu hình `AI_SPEECH_PROVIDER=azure`, `AI_SPEECH_API_KEY`, `AI_SPEECH_REGION` (xem `docs/SETUP-AZURE-SPEECH.md`). Có thể đặt thêm `AI_TTS_VOICE` (mặc định `en-US-JennyNeural`).
2. Nơi lưu file phải hoạt động (trên Vercel cần Supabase Storage – `docs/SETUP-SUPABASE-STORAGE.md`).
3. Vào **Kho truyện → Giọng đọc & bản dịch → Quản lý**:
   - **Căn mốc thời gian cho audio đã tải lên**: hệ thống nhận dạng audio (Azure Fast Transcription, có mốc từng từ), rồi căn với văn bản truyện.
     - Khớp ≥ 85% số từ → tô từng từ.
     - Khớp 50–85% → tô theo câu.
     - Khớp < 50% → báo lỗi (thường do audio không đọc đúng nội dung truyện).
   - **Tạo giọng đọc Azure (có mốc từng từ)**: Azure đọc truyện và trả về mốc thật của từng từ (WordBoundary). Truyện đã có audio thì phải đánh dấu "Thay audio hiện tại" mới thay. Audio cũ vẫn được giữ.
4. Làm cho nhiều truyện một lần: `npm run story:sync -- --align --all` (truyện đã có audio) hoặc `npm run story:sync -- --tts --all` (truyện chưa có audio).

Nội dung truyện bị sửa sau khi căn mốc → mốc cũ tự ngừng dùng (tránh tô lệch). Khi đó cần căn lại.

## 3. Bản dịch tiếng Việt từng câu
- Học sinh có 3 chế độ: **Chỉ tiếng Anh** (ẩn nút dịch), **Dịch từng câu** (mặc định: chỉ hiện tiếng Anh, mỗi câu có nút Dịch, bấm lần nữa để thu gọn), **Song ngữ Anh – Việt**. Máy nhớ lựa chọn.
- 5 truyện mẫu có sẵn **bản dịch đề xuất** (trạng thái nháp). Học sinh thấy kèm nhãn "bản dịch tham khảo – chưa được giáo viên duyệt".
- Giáo viên vào **Quản lý** để sửa từng câu và bấm **Lưu & duyệt**, hoặc **Duyệt** nguyên văn các bản nháp. Mọi thao tác đều ghi nhật ký.
- Truyện mới: giáo viên nhập bản dịch, hoặc bấm **Tạo bản nháp bằng dịch máy** khi đã cấu hình `AI_TRANSLATOR_PROVIDER=azure` (Azure AI Translator). Bản dịch lưu CSDL, không dịch lại mỗi lần học sinh bấm.
- Câu gốc bị sửa → bản dịch cũ bị ẩn với học sinh và hiện "cần dịch lại" cho giáo viên.

## 4. Luyện đọc nhại (Shadowing)
Nút **Luyện đọc nhại**:
1. Nghe từng câu (chọn 1–3 lần).
2. Hệ thống tự dừng.
3. Học sinh đọc theo, ghi âm và nghe lại giọng mình. Phần chấm phát âm chỉ có khi dịch vụ AI thật đã cấu hình; không có điểm giả.
4. Bấm **Em sẵn sàng – câu tiếp theo**.

## 5. Thành phần dùng chung
`src/components/learning/` gồm `karaoke.ts` (tô sáng theo audio/giọng máy), `PlaybackRate.tsx` (tốc độ), `ShadowingPlayer.tsx` (luyện đọc nhại), dùng lại được cho bài nghe, hội thoại, luyện nói. Thuật toán căn từ & tra mốc ở `src/lib/word-timing.ts`.

## 6. Cập nhật lên production (theo thứ tự)
1. `npm run db:migrate` (migration 0009: thêm 2 bảng, không sửa dữ liệu cũ). Trước khi chạy, trang đọc vẫn hoạt động: không có bản dịch, tô sáng không theo từ. `/api/v1/health` báo `schema.storySync: false`.
2. `npm run db:update-content:dry` để xem trước, rồi `npm run db:update-content` (thêm 122 bản dịch nháp; không ghi đè bản giáo viên đã sửa).
3. (Khi có khóa Azure + nơi lưu file) tạo mốc thời gian như mục 2.
