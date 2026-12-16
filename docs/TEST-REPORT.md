# TEST-REPORT – Báo cáo kiểm thử

## Lần chạy mới nhất – v0.8.5 (16/12/2026)
| Hạng mục | Kết quả |
|---|---|
| Lint, TypeScript strict, Build production | ✅ 0 lỗi, 0 cảnh báo |
| Unit | ✅ 89/89 (thêm `progress-queue.test.ts` 6 ca: mất mạng → lưu tạm → có mạng gửi đủ & không gửi lại; đổi tài khoản; nhiều tab; 404 bỏ & báo; 5xx giữ lại; không lưu dữ liệu nhạy cảm) |
| Integration | ✅ 87/87 (thêm `progress-concurrency` 9, `destructive-guard` 5, `content-update-concurrency` 4) |
| E2E | ✅ 43/43 (thêm `progress-offline.spec.ts` 6, `perf-mobile.spec.ts` 1) |

**Tổng: 219 ca, 219 đạt** (188 ca v0.8.4 chạy lại; vài ca cũ cập nhật theo thay đổi có chủ đích: nhãn “Đã xem”, trạng thái “Đang học”, cột Excel mới, dữ liệu kiểm thử dùng `@edulingua.local`).

**Kiểm chứng hai chiều** (kiểm thử chạy trên mã v0.8.4 → trượt; trên v0.8.5 → đạt):
| Lỗi | v0.8.4 | v0.8.5 |
|---|---|---|
| 22 câu ghi đồng thời | còn 4 câu (`[0,3,7,13]`) | đủ 22, bắt đầu/xem hết 1 lần |
| 3 tab gửi thời gian cùng lúc | +90 giây | +30 giây |
| Truyện chưa có bài tập, nghe hết | không hoàn thành | hoàn thành |
| 10 phút không thao tác (truyện không audio) | 20 tín hiệu thời gian | ≤ 4 |
| Giáo viên xóa trắng ví dụ mục từ → cập nhật học liệu | điền lại | giữ trống |

Lỗi phát hiện ở đợt này:
| # | Lỗi | Cách sửa |
|---|---|---|
| 36 | Cộng thời gian khi không hoạt động (audioRef null) | Kiểm tra thẻ audio tồn tại & đang phát |
| 37 | Mất câu khi ghi đồng thời | Upsert nguyên tử gộp tập câu trong CSDL |
| 38 | Cộng trùng thời gian nhiều tab | Khóa dòng + tính theo thời gian thực |
| 39 | Truyện chưa có bài tập không hoàn thành | Quy tắc hoàn thành theo có/không bài tập |
| 40 | Lỗi lưu tiến độ / tải bài tập bị nuốt | Hàng đợi có trạng thái hiển thị; thông báo + Thử lại |
| 41 | `db:reset` chỉ dựa NODE_ENV | Rào chắn: máy cục bộ, không dịch vụ trực tuyến, không tài khoản thật |
| 42 | `migration-check` chỉ so chuỗi kết nối | So định danh máy chủ |
| 43 | Cập nhật học liệu điền lại ô GV cố ý xóa / ghi đè khi GV lưu xen giữa | `edited_at` + so sánh-rồi-ghi |
| 44 | Kiểm thử cũ tạo tài khoản `@test.vn` (trái quy định dữ liệu giả lập) | Dùng `@edulingua.local` |
| 45 | Trang GV lớp lớn 28,6 MB HTML | Tổng hợp SQL, chia trang, ô không SVG |
| 46 | IndexedDB tồn tại nhưng thiếu kho → hàng đợi hỏng vĩnh viễn | Phiên bản 2 tự tạo lại kho |

---

## Lần chạy – v0.8.4 (16/12/2026)
| Hạng mục | Kết quả |
|---|---|
| Lint, TypeScript strict, Build production | ✅ 0 lỗi, 0 cảnh báo |
| Unit | ✅ 83/83 |
| Integration | ✅ 69/69 (thêm `content-update-safety.test.ts` 7 ca: dữ liệu người dùng giữ nguyên tuyệt đối – so md5 từng bảng – sau `update-content` và `db:seed`; dry-run không ghi bảng nào; sửa đúng lỗi đã xác định, bỏ qua nội dung GV đã sửa, điền ô trống, vẫn 3.027 mục từ; chạy lại không đổi gì; chặn seed tài khoản trên production; lỗi giữa chừng → hủy toàn bộ) |
| E2E | ✅ 36/36 |

**Tổng: 188 ca, 188 đạt** (181 ca cũ chạy lại).

**Diễn tập trên bản sao (thủ công, có số liệu):** `docs/MIGRATION-REHEARSAL-v0.8.3.md` – sao lưu/khôi phục 23/23 bảng giống hệt; migration 0007: 22/22 bảng giữ nguyên dữ liệu cũ; cập nhật học liệu: 14 bảng người dùng không đổi.

**Đo hiệu năng:** `docs/PERFORMANCE.md` – website thật 1,49–1,64 s/truy vấn khi mở kết nối; trang Kết quả bài thi 13 → 4 lượt đi–về.

Lỗi phát hiện ở đợt này:
| # | Lỗi | Cách sửa |
|---|---|---|
| 32 | `db:seed` ghi đè mật khẩu/vai trò/trạng thái tài khoản, lớp, học liệu; xóa câu hỏi bộ đề (có thể xóa bài làm HS) | Tách seed tài khoản (chỉ thêm) & `db:update-content` (chỉ thêm/điền trống/sửa có điều kiện) |
| 33 | Kết nối CSDL bị đóng sau 10 giây rảnh → mỗi lần chuyển trang mở lại kết nối (~1,5 s trên Vercel) | Giữ 5 phút, keep-alive, xử lý kết nối bị đóng |
| 34 | Trang giáo viên chạy truy vấn nối tiếp (tối đa 13 lượt) | Chạy song song, vẫn kiểm tra quyền trước |
| 35 | Nhận xét sao trước v0.8.3 hiển thị “Rubric –” | Hiển thị “x/5 sao (đánh giá trước v0.8.3)” |

---

## Lần chạy – v0.8.3 (16/12/2026)

| Hạng mục | Kết quả |
|---|---|
| Lint, TypeScript strict, Build production | ✅ 0 lỗi, 0 cảnh báo |
| Unit | ✅ 83/83 (thêm `content-quality.test.ts`: dấu câu/khoảng trắng/ngoặc trong mọi câu hỏi & giải thích; `story-exercises.test.ts`: dẫn chứng có nguyên văn trong truyện, lời giải thích trích đúng truyện, điểm từng phần, lời động viên, rubric) |
| Integration | ✅ 62/62 (thêm: trạng thái đọc sau khi nộp bài – hồi quy lỗi “Chưa mở truyện”; chống cộng khống thời gian đọc; rubric + sửa nhận xét + nhật ký; báo cáo tiến bộ, phát âm chỉ tính bản đã chấm, xuất Excel, GV khác 404; bản ghi > 30 giây không gửi dịch vụ chấm) |
| E2E | ✅ 36/36 (viết lại `story-exercises.spec.ts`: cảnh báo câu chưa trả lời, điểm tách riêng, trạng thái & nhãn đáp án, dẫn chứng tô sáng, xem lại câu sai, GV xem số liệu – tải Excel – rubric 12/16 → sửa 13/16, HS thấy rubric; thêm `access-responsive.spec.ts`: ma trận phân quyền trang + API cho 3 vai trò và khách, không tràn ngang ở 360/390/768/1366px trên 15 trang) |

**Tổng: 181 ca, 181 đạt** (165 ca cũ chạy lại; một số ca cũ được cập nhật theo giao diện mới).

**Chưa kiểm chứng:** Azure với khóa thật; Supabase Storage thật; Safari/iOS thật.

Lỗi phát hiện ở đợt này:
| # | Lỗi | Cách sửa |
|---|---|---|
| 28 | GV thấy “Chưa mở truyện” dù HS đã nộp bài (đọc thầm/nộp bài không ghi tiến độ) | Ghi `opened_at` khi mở trang/nộp bài; đọc thầm đánh dấu câu; trạng thái tính từ dữ liệu thật |
| 29 | Khoảng trắng trước dấu chấm trong 3 câu đề HSG8; lời giải thích thiếu dấu chấm | Sửa nội dung + kiểm thử tự động |
| 30 | 2 lời giải thích *The Clever Crow* trích sai nguyên văn truyện | Sửa seed + CSDL (chỉ khi còn bản cũ) + kiểm thử |
| 31 | Xuất Excel lấy nhận xét của lượt mới nhất chưa được chấm | Lấy lượt mới nhất **đã** nhận xét |

---

## Lần chạy – v0.8.2 (16/12/2026)

| Hạng mục | Kết quả |
|---|---|
| Lint, TypeScript strict, Build production | ✅ 0 lỗi, 0 cảnh báo |
| Unit | ✅ 77/77 (thêm `assets.test.ts`: đủ 17 ảnh WebP, không dùng liên kết tạm; `story-exercises.test.ts`: nội dung 5 truyện, không lộ đáp án, chấm, đếm từ) |
| Integration | ✅ 58/58 (thêm `storage.test.ts` 4 ca trên máy chủ S3 giả lập: đọc/ghi/tua/xóa, bản ghi mã hóa trên S3 + phân quyền + xóa object, sao lưu S3 → khôi phục sang ổ đĩa, Vercel chưa cấu hình; `story-exercises.test.ts` 6 ca: bài tập không đáp án, nộp – chấm – kể lại mã hóa, kiểm tra đầu vào, báo cáo lớp & phạm vi GV, nghe bản ghi có nhật ký + nhận xét, xóa & hết hạn lưu trữ) |
| E2E | ✅ 30/30 (thêm `story-exercises.spec.ts`: HS làm bài + ghi âm kể lại → GV xem lớp, nghe, nhận xét; GV khác bị chặn → HS thấy nhận xét) |

**Tổng: 165 ca, 165 đạt** (148 ca cũ chạy lại đều đạt).

**GitHub Actions:** lần chạy đầu (commit 581c035) đạt 135/135 unit + integration và 30/30 E2E trên máy chủ GitHub.

**Chưa kiểm chứng:** Azure với khóa thật; Object Storage thật của nhà cung cấp; Safari/iOS thật.

Lỗi phát hiện ở đợt này:
| # | Lỗi | Cách sửa |
|---|---|---|
| 23 | Trên Vercel, `resolveAsset` kiểm tra ổ đĩa không thấy `public/` → quay về liên kết ảnh tạm của Google | Luôn dùng `/images/stitch/*.webp`; test bảo đảm đủ file |
| 24 | Build cảnh báo truy cập ổ đĩa động → Vercel đóng gói cả dự án vào hàm máy chủ | Đánh dấu `turbopackIgnore` cho bộ lưu trữ cục bộ |
| 25 | Sao lưu lỗi khi chưa có file nào (thư mục đích chưa tạo) | Tạo thư mục trước |
| 26 | Seed chạy lại ghi đè nội dung & trạng thái xuất bản truyện | Chỉ điền khi trống (`coalesce`), không đổi trạng thái |
| 27 | Thông báo đáp án bị lặp dấu chấm (“too low..”) | Bỏ dấu câu cuối trước khi ghép |

---

## Lần chạy mới nhất – v0.8.1 (15/12/2026, Từ điển & Gia sư phát âm)

| Hạng mục | Kết quả |
|---|---|
| Lint, TypeScript strict, Build production | ✅ 0 lỗi |
| Unit | ✅ 71/71 (thêm: nhóm từ loại, so sánh lần luyện, đọc âm tiết Azure, thông báo lỗi 401/403/429, tìm tiếng Việt không dấu, chuẩn hóa dòng Excel) |
| Integration (PostgreSQL thật) | ✅ 48/48 (thêm `vocabulary.test.ts` 9 ca: đối soát số mục, không mất nghĩa, nhập lại không trùng/không ghi đè, lọc/phân trang/Việt–Anh/gợi ý, phân quyền, sửa–duyệt–nhật ký, xuất→nhập Excel; `pronunciation.test.ts` 8 ca: chưa cấu hình không có điểm, chấm theo giọng, lịch sử, lỗi khóa, hạn mức HS & toàn trường, quyền nghe/xóa, xóa quá hạn) |
| E2E Playwright | ✅ 29/29 (thêm `dictionary.spec.ts` 3 ca: lọc–gợi ý–Việt–Anh–tải thêm; Chạm để Nói ở Từ điển & Sổ tay với micro giả lập; GV sửa & xuất Excel, Admin duyệt, HS bị chặn; `mobile.spec.ts` +1 ca từ điển 390px) |

**Tổng: 148 ca kiểm thử tự động, 148 đạt** (125 ca cũ chạy lại đều đạt sau khi cập nhật số liệu mới).

**Chưa kiểm thử được:** chấm phát âm với khóa Azure thật (môi trường phát triển không có khóa) – kiểm thử dùng dịch vụ giả lập chỉ có trong file test; Safari/iOS thật.

Lỗi phát hiện ở đợt này:
| # | Lỗi | Cách sửa |
|---|---|---|
| 17 | Nhập Oxford 3000 bỏ qua cả dòng khi từ đã có trong bộ biên soạn → mất 19 nghĩa/từ loại | Chỉ bỏ qua khi bộ biên soạn đã phủ hết từ loại; thêm test hồi quy (`patient`) |
| 18 | Nhập lại file ghi đè IPA/nghĩa của mục đã nhập | Chỉ điền ô trống, báo khác biệt |
| 19 | Lọc từ loại: dấu `.` trong biểu thức chính quy bị JavaScript nuốt mất (`n\.` → `n.`) làm “number” khớp danh từ | Viết `\\.` trong template SQL; có test |
| 20 | Script xóa bản ghi quá hạn lỗi do `server-only` | Chạy bằng `tsx --conditions=react-server` |
| 21 | E2E: dữ liệu sổ tay của kiểm thử mới làm hỏng kiểm thử flashcard | Dùng tài khoản học sinh khác cho kiểm thử mới |
| 22 | Ô chọn bộ lọc bị cắt chữ trên trang Quản lý từ vựng | Tăng chiều cao ô chọn |

---

## Lần chạy mới nhất – v0.5.0 (15/12/2026, Báo cáo giáo viên)

| Hạng mục | Kết quả |
|---|---|
| Lint, TypeScript strict, Build production | ✅ 0 lỗi |
| Unit | ✅ 47/47 (thêm `class-report.test.ts`: tỷ lệ hoàn thành, điểm TB, tỷ lệ đúng theo câu, phổ điểm, tên file) |
| Integration (PostgreSQL thật) | ✅ 21/21 (thêm `teacher-report.test.ts`: số liệu báo cáo, phạm vi GV, HS rời lớp, đọc lại file Excel, tiến độ bài giao) |
| E2E Playwright | ✅ 23/23 (thêm `teacher-report.spec.ts`: GV giao đề → HS làm → GV xem kết quả, **tải Excel và đọc lại file**, xem bài làm; GV khác/HS bị chặn) |
| `npm audit --omit=dev` | 🟡 0 cao/nghiêm trọng; 5 cảnh báo trung bình cùng nguồn `glob` (phụ thuộc gián tiếp của exceljs) |

**Tổng: 91 ca kiểm thử tự động, 91 đạt.**

Lỗi phát hiện ở đợt này:
| # | Lỗi | Cách sửa |
|---|---|---|
| 14 | File Excel: nhãn thông tin bị cắt, giá trị số nằm lệch phải ngoài vùng in, in dọc mất cột | Gộp ô nhãn A:C / giá trị D:J căn trái; A4 ngang, vừa 1 trang chiều rộng |
| 15 | "Câu nhiều HS sai" chỉ hiện đề bài chung ("Chọn từ có phần gạch chân…") nên không phân biệt được câu | Hiện thêm 4 phương án (trên web và trong Excel) |
| 16 | `exceljs` kéo theo `unzipper` có lỗ hổng mức cao (Zip Slip) | `overrides` lên bản đã vá; chạy lại toàn bộ kiểm thử xuất Excel |

---

## Lần chạy mới nhất – v0.4.0 (15/12/2026, Giai đoạn 4 đợt 1)

| Hạng mục | Kết quả |
|---|---|
| Lint, TypeScript strict, Build production | ✅ 0 lỗi |
| Unit | ✅ 41/41 (thêm `grading.test.ts`: chấm trắc nghiệm/điền từ, hệ 10, nhãn đáp án) |
| Integration (PostgreSQL thật) | ✅ 16/16 (thêm `exam-flashcard.test.ts` 6 ca + 1 ca hồi quy thẻ lớp GV) |
| E2E Playwright | ✅ 21/21 (thêm `exam.spec.ts` 4 ca: làm bài – tự lưu – tải lại – nộp – kết quả – kho câu sai; mất mạng khi làm bài; đề chưa mở & giáo viên không làm bài; flashcard) |
| `npm audit --omit=dev` | ✅ 0 lỗ hổng |

**Tổng: 78 ca kiểm thử tự động, 78 đạt.**

Lỗi phát hiện ở đợt này:
| # | Lỗi | Cách sửa |
|---|---|---|
| 11 | Đếm "bài tập còn hạn" trên thẻ lớp GV luôn = 0; đếm số câu của đề = 0 | Truy vấn con dùng `${table.id}` bị Drizzle sinh thành `"id"` (trỏ nhầm bảng con) → viết rõ `"classes"."id"`, `"exam_sets"."id"`; thêm test hồi quy |
| 12 | Lint React Compiler: `Date.now()` trong `useMemo` | Dùng lazy `useState` |
| 13 | Menu xuống 2 dòng ở ~1150px | Nhãn ngắn ở cỡ `lg`, đầy đủ từ `xl` |

---

# Giai đoạn 3 (Nền tảng)

Ngày chạy: 15/12/2026 • Môi trường: Node 22, PostgreSQL 16, Chromium (Playwright 1.66), bản build production `next build`.

## Tổng hợp

| Hạng mục | Lệnh | Kết quả |
|---|---|---|
| Lint (ESLint + Next core-web-vitals + React Compiler rules) | `npm run lint` | ✅ 0 lỗi, 0 cảnh báo |
| Kiểm tra kiểu TypeScript strict | `npm run typecheck` | ✅ 0 lỗi |
| Build production | `npm run build` | ✅ 33 route |
| Unit test | `npx vitest run tests/unit` | ✅ 34/34 |
| Integration test (PostgreSQL thật, CSDL test riêng) | `npx vitest run tests/integration` | ✅ 10/10 |
| End-to-End (Playwright, desktop 1280 + mobile 390px) | `npm run test:e2e` | ✅ 17/17 (≈31 giây) |
| Lỗ hổng thư viện production | `npm audit --omit=dev` | ✅ 0 |

**Tổng: 61 ca kiểm thử tự động, 61 đạt.**

## Chi tiết E2E (`e2e/`)

| Spec | Ca kiểm thử |
|---|---|
| `public-auth.spec.ts` | Landing 4 phân hệ & anchor; chuyển hướng `next` sau đăng nhập; sai mật khẩu; đăng ký với mã lớp → thấy bài được giao; đăng ký thiếu đồng ý bị chặn; 3 vai trò vào đúng không gian & đăng xuất |
| `rbac.spec.ts` | HS bị chặn `/teacher`, `/admin`; GV bị chặn `/admin`, `/student` và không xem được lớp GV khác (trang 404, API 404); API 401/403; CSRF Origin lạ → 403; header bảo mật & cookie httpOnly/SameSite |
| `student.spec.ts` | Điều hướng thật 5 mục với `aria-current`; dữ liệu phân hệ từ CSDL (3 chủ đề, lọc band, từ vựng + IPA, 5 truyện, lọc Level 3, 10 đề, lọc Lớp 9 = 3 đề); tra từ → lưu sổ tay → sổ tay & trang chủ cập nhật (nhiệm vụ, streak 1 ngày); mất mạng / có mạng lại |
| `teacher-admin.spec.ts` | GV tạo lớp → HS tham gia bằng mã → GV giao bài → HS thấy và mở bài; Admin cấp tài khoản GV → GV đăng nhập → Admin khóa → phiên GV bị thu hồi → nhật ký ghi nhận |
| `mobile.spec.ts` (390×844) | Thanh điều hướng đáy, thanh trên ẩn, điều hướng 5 trang, không tràn ngang |

## Chi tiết Unit/Integration
- `rbac.test.ts` (6): ma trận quyền từng vai trò, admin không đọc dữ liệu học tập, định tuyến không gian.
- `learning.test.ts` (18): chuỗi ngày học (kể cả qua năm), lặp lại ngắt quãng 1-3-7-30, chống open-redirect (7 trường hợp), mã lớp, giờ Việt Nam, năm học, định dạng hạn nộp.
- `validation.test.ts` (7): đăng ký (chuẩn hóa email, đồng ý bắt buộc, mật khẩu, khối 6–9, bỏ qua trường `role`), hạn nộp tương lai.
- `auth-crypto.test.ts` (3): Argon2id, hash hỏng không làm sập, token phiên chỉ lưu SHA-256.
- `auth-rbac.test.ts` (10, CSDL thật): phiên chỉ lưu hash; khóa sau 5 lần sai (429); thông báo lỗi giống nhau khi tài khoản không tồn tại; đăng ký luôn là STUDENT + lưu đồng ý + chặn email trùng (không phân biệt hoa thường); mã lớp sai không chặn đăng ký; phạm vi lớp của GV (404); tạo lớp – tham gia – giao bài; admin không tự khóa/hạ quyền, khóa → thu hồi phiên → đăng nhập bị 403; sổ tay chống trùng & trang chủ cập nhật; tìm kiếm an toàn với `%` và tiếng Việt có dấu.

## Lỗi phát hiện & đã sửa trong quá trình kiểm thử

| # | Lỗi | Nguyên nhân | Cách sửa |
|---|---|---|---|
| 1 | Seed lỗi `value too long` | `cefr_range varchar(10)` quá ngắn cho "B1–B2 (C1 mở rộng)" | Tăng lên 30, sinh lại migration |
| 2 | Seed lỗi upsert | Drizzle không hỗ trợ `ON CONFLICT` theo chỉ mục biểu thức `lower(email)` | Chuyển sang tìm-rồi-cập-nhật; seed chạy lặp lại an toàn |
| 3 | IPA hiển thị lẫn font | JetBrains Mono thiếu ʃ ʒ ɪ ʊ ʌ ˈ ː… | Dùng Noto Sans Mono cho `.ipa` |
| 4 | Ảnh vỡ hiển thị chữ alt | Ảnh lỗi trước khi React hydrate nên `onError` không chạy | Kiểm tra `complete && naturalWidth === 0` khi mount; nền màu phân hệ khi đang tải |
| 5 | Khối màu dự phòng phân hệ Từ điển bị trắng | Class gradient nằm trong JSON, Tailwind không quét | Thêm `@source` cho file JSON |
| 6 | Lời chào "Chào Anh!" | Lấy âm tiết cuối của "Lê Minh Anh" | Hàm `callName()` lấy 2 âm tiết cuối (có test) |
| 7 | Hạn nộp hiển thị "14:30 CN, 20/12" | Định dạng Intl vi-VN | Hàm `formatDue()` → "T6 18/12 • 20:00" |
| 8 | Thẻ phân hệ mobile mất ảnh | `h-full` không có chiều cao tham chiếu | Ảnh thu nhỏ 80×80 như Stitch mobile |
| 9 | 5 lỗi React Compiler lint (gọi `Date.now()` khi render, `setState` trong effect) | – | `isPast()`, lazy `useState`, `useSyncExternalStore` |
| 10 | Playwright không tìm thấy Chromium | Phiên bản trình duyệt cài sẵn khác | Hỗ trợ biến `PW_CHROMIUM_EXECUTABLE` |

## Chưa kiểm thử được ở giai đoạn này
- **Ảnh minh họa Stitch thật**: máy kiểm thử không truy cập được `lh3.googleusercontent.com` (bị chặn mạng), nên ảnh chụp màn hình hiển thị khối màu dự phòng. Cần chạy `npm run assets:fetch` và kiểm tra trực quan trên máy có Internet.
- Ghi âm, STT, chấm phát âm, AI (chưa triển khai – GĐ4).
- Kiểm thử tải 500 người dùng, kiểm thử trên thiết bị iOS/Android thật, Safari/Firefox (mới chạy Chromium).
- Nghe TTS (Web Speech API) chỉ kiểm tra thủ công – chất lượng giọng phụ thuộc trình duyệt/hệ điều hành.

## Ảnh chụp màn hình
`docs/screenshots/` – chụp từ bản build production bằng Playwright. Ảnh 3D của Stitch hiển thị dưới dạng khối màu dự phòng vì máy kiểm thử không truy cập được máy chủ ảnh Google.
