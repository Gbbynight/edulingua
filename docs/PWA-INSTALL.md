# Cài EduLingua lên điện thoại & học ngoại tuyến (v0.8.9)

Tài liệu cho giáo viên và phụ huynh – không cần biết lập trình. Trong ứng dụng có trang hướng dẫn: **/install**.

## 1. Cài lên màn hình chính
**Android (Chrome)**
1. Mở `https://edulingua-gbbynight.vercel.app` bằng Chrome và đăng nhập.
2. Bấm **⋮** (góc phải trên) → chọn **Cài đặt ứng dụng** (hoặc **Thêm vào màn hình chính**). Nếu trình duyệt hiện nút **Cài EduLingua lên máy** ở trang /install thì bấm nút đó.
3. Bấm **Cài đặt**. Biểu tượng EduLingua xuất hiện trên màn hình chính. Ứng dụng mở toàn màn hình, không có thanh địa chỉ.

**iPhone / iPad (Safari; iOS 16.4+ dùng được cả Chrome)**
1. Mở trang bằng Safari và đăng nhập.
2. Bấm nút **Chia sẻ** (hình vuông có mũi tên lên).
3. Chọn **Thêm vào Màn hình chính** → **Thêm**.

## 2. Học khi không có mạng
1. Khi có mạng: **Kho truyện → Học ngoại tuyến: tải truyện về máy**.
2. Bấm **Tải về** từng truyện hoặc **Tải tất cả**. Mỗi truyện tải về gồm văn bản, bản dịch đã duyệt, mốc thời gian chữ chạy và audio (nếu có).
3. Khi mất mạng, mở ứng dụng sẽ tự vào trang **Học ngoại tuyến**. Ở đó vẫn đọc, nghe (kể cả tua), chữ vẫn chạy theo giọng đọc và dùng được bản dịch.
4. Tiến độ đọc/nghe được lưu trên máy và **tự gửi khi có mạng**, cho đúng tài khoản đăng nhập gần nhất. Đã đăng xuất thì vẫn đọc được, nhưng không ghi tiến độ.
5. Ghi âm, chấm phát âm và bài tập cần có mạng.

## 3. Quản lý dung lượng
- Trang **Học ngoại tuyến** hiện số truyện đã tải, dung lượng và bộ nhớ trình duyệt đang dùng.
- Có thể **xóa từng truyện** hoặc **Xóa tất cả** (có bước xác nhận). Khi xóa, audio trong bộ nhớ đệm cũng bị xóa.
- Lần tải đầu, ứng dụng xin trình duyệt giữ học liệu lâu dài để máy không tự xóa khi thiếu chỗ.

## 3b. Khi giáo viên cập nhật truyện (giọng đọc, chữ chạy, bản dịch)
- Truyện đã tải trên máy học sinh **không tự thay** khi đang đọc. Lúc có mạng, trang đọc truyện và trang Học ngoại tuyến sẽ báo **"Có bản mới"** → bấm **Cập nhật**.
- Audio có mã phiên bản riêng, nên máy không bao giờ phát giọng đọc cũ kèm chữ chạy mới. Khi chưa cập nhật, học ngoại tuyến dùng trọn bộ bản cũ (audio cũ + mốc cũ – vẫn khớp nhau).

## 4. Bảo vệ dữ liệu học sinh
Service worker (`public/sw.js`) **chỉ** lưu:
- tệp tĩnh của ứng dụng;
- trang /offline và /install (không chứa dữ liệu cá nhân);
- audio truyện mà học sinh chủ động tải về.

**Không** lưu:
- trang cá nhân;
- API riêng tư (điểm, tiến độ, bài làm);
- thông tin đăng nhập;
- bản ghi âm.

Điều này được kiểm thử tự động trong `e2e/pwa.spec.ts`.

Máy dùng chung: nhớ **đăng xuất** sau khi học.

## 5. Kỹ thuật
- Manifest: `src/app/manifest.ts`. Biểu tượng: `public/icons/` (tạo bằng `npx tsx scripts/make-icons.ts`).
- Gói học liệu: API `GET /api/v1/stories/<slug>/pack` (chỉ nội dung). Phía trình duyệt: `src/lib/offline-packs.ts` (IndexedDB `edulingua-packs` + Cache `edulingua-packs-audio`).
- Khi sửa `public/sw.js`, máy học sinh chỉ nhận đúng bản mới nếu `VERSION` tăng cùng lúc. `npm run release` làm việc này ở nhánh phát hành; không tự sửa `VERSION` trong PR (xem `changes/README.md`).
