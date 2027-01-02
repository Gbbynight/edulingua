# PROJECT-AUDIT – Rà soát mã nguồn Stitch & tài nguyên

Ngày rà soát: 15/12/2026 • Nguồn: `project.zip` (giữ nguyên tại `design/stitch-original/`), BRD bản chốt MVP.

## 1. Tổng quan gói Stitch

| Hạng mục | Kết quả |
|---|---|
| Số màn hình HTML | 22 (`*/code.html`) + 1 tài liệu Design System |
| Dung lượng | ~15 MB, trong đó ~14 MB là ảnh PNG nhúng base64 (1 ảnh 1024×1024 lặp lại 11 lần) |
| Công nghệ | Tailwind **CDN** (`cdn.tailwindcss.com`, không dùng cho production), Google Fonts, Material Symbols, JS inline nhỏ |
| Ảnh ngoài | 23 ảnh 3D trên `lh3.googleusercontent.com` (liên kết tạm của Stitch, có thể hết hạn) |
| Ảnh nhúng | 2 ảnh: chân dung học sinh (dùng làm avatar), sóng âm + kính lúp (dùng ở Từ điển IPA) |
| Tương tác | Chỉ mô phỏng: nút không gọi API, dữ liệu cứng (7 ngày, 1.450 XP, 96%...) |

## 2. Danh mục màn hình & đối chiếu BRD

| # | Thư mục Stitch | Màn hình | Phân hệ BRD | Phong cách | Trạng thái trong mã nguồn |
|---|---|---|---|---|---|
| 1 | `trang_gi_i_thi_u_landing_page_adventure_path` | Trang giới thiệu | Chung | Adventure Path | ✅ Đã chuyển đổi (`/`) |
| 2 | `ng_nh_p_ng_k_auth_adventure_path` | Đăng nhập & Đăng ký | RBAC | Adventure Path | ✅ `/login`, `/register` |
| 3 | `trang_ch_h_c_sinh_adventure_path` | Trang chủ học sinh (concept chính) | Chung | Adventure Path | ✅ `/student` |
| 4 | `mobile_390px_trang_ch_h_c_sinh` | Trang chủ học sinh mobile | Chung | Adventure Path | ✅ Responsive + Bottom Bar |
| 5 | `explored_trang_ch_h_c_sinh_b_n_c` | Trang chủ học sinh (bản khám phá) | Chung | Biến thể | Tham khảo – trùng chức năng #3 |
| 6 | `explored_bento_quest_tr_m_kh_m_ph_3d` | Concept Bento Quest | – | Phương án B | Tham khảo – mượn lưới thẻ phân hệ |
| 7 | `explored_studio_neo_glass_ph_ng_h_c_t_ng_lai` | Concept Studio Neo-Glass | – | Phương án C | Tham khảo – **không** dùng hiệu ứng kính mờ (nặng máy, Design System cấm `backdrop-blur`) |
| 8 | `s_i_u_h_ng_ki_n_tr_c_h_th_ng` | Sơ đồ điều hướng & RBAC | Kiến trúc | Tài liệu | ✅ Dùng làm cấu trúc route |
| 9 | `luy_n_n_i_danh_s_ch_ch` | Luyện nói – danh sách chủ đề | Luyện nói | Adventure Path | ✅ `/student/speaking` (dữ liệu CSDL) |
| 10 | `luy_n_n_i_quy_tr_nh_5_b_c_ph_ng_ai` | Luyện nói – quy trình 5 bước | Luyện nói | Adventure Path | 🟡 Bước 1 (từ vựng) chạy thật; bước 2–5: GĐ4 |
| 11 | `mobile_390px_luy_n_n_i_5_b_c` | Luyện nói 5 bước mobile | Luyện nói | Adventure Path | ⏳ GĐ4 |
| 12 | `kho_c_truy_n_th_vi_n` | Kho truyện – thư viện | Kho truyện | Adventure Path | ✅ `/student/stories` (khung 5 truyện) |
| 13 | `kho_c_truy_n_nghe_c_read_aloud` | Đọc truyện – nghe & Read Aloud | Kho truyện | Adventure Path | ⏳ GĐ4 |
| 14 | `n_luy_n_hsg_ng_n_h_ng_chuy_n` | Ôn HSG – ngân hàng đề | Ôn HSG | Adventure Path | ✅ `/student/hsg` (khung 10 đề, lọc khối/mức độ) |
| 15 | `n_luy_n_hsg_l_m_b_i_tr_c_tuy_n` | Ôn HSG – làm bài trực tuyến | Ôn HSG | Adventure Path | ⏳ GĐ4 |
| 16 | `n_luy_n_hsg_k_t_qu_gi_i_th_ch_ai` | Ôn HSG – kết quả & giải thích | Ôn HSG | Adventure Path | ⏳ GĐ4 |
| 17 | `t_i_n_th_ng_minh_gia_s_ipa` | Từ điển & gia sư IPA | Từ điển | Adventure Path | 🟡 Tra cứu, IPA UK/US, nghe TTS, lưu sổ tay chạy thật; chấm phát âm: GĐ4 |
| 18 | `s_tay_t_v_ng_flashcard_spaced_repetition` | Sổ tay & Flashcard | Tiện ích | Adventure Path | 🟡 Danh sách + lịch ôn 1-3-7-30 thật; lật thẻ: GĐ4 |
| 19 | `b_i_ki_m_tra_x_p_l_p_20_ph_t_placement_test` | Kiểm tra xếp lớp 20 phút | Tiện ích | Adventure Path | ⏳ GĐ4 (đăng ký có bước tự chọn khối/trình độ) |
| 20 | `gi_o_vi_n_teacher_lms_dashboard` | Teacher LMS Dashboard | Giáo viên | Chuyên nghiệp | 🟡 Lớp, mã lớp, học sinh, giao bài: thật; KPI điểm, xuất báo cáo: GĐ4 |
| 21 | `gi_o_vi_n_nghe_ghi_m_hi_u_ch_nh_i_m_ai` | Nghe ghi âm & hiệu chỉnh điểm AI | Giáo viên | Chuyên nghiệp | ⏳ GĐ4 |
| 22 | `qu_n_tr_vi_n_admin_portal_rbac` | Admin Portal & RBAC | Quản trị | Tối giản | 🟡 Tài khoản, vai trò, khóa/mở, nhật ký, ma trận RBAC: thật; CMS, AI, sao lưu: GĐ4 |

### Màn hình còn thiếu so với BRD (cần thiết kế bổ sung)
- Quên mật khẩu / đặt lại mật khẩu (Stitch chỉ có liên kết). Hiện hướng dẫn liên hệ giáo viên – chưa có luồng email.
- Hồ sơ cá nhân & đổi mật khẩu; trang yêu cầu xóa bản ghi âm (BRD 6.1).
- Kho câu làm sai (Mistake Bank) – chỉ có trên sơ đồ, chưa có màn hình.
- Lịch sử học tập / thống kê tiến độ học sinh.
- Admin: CMS soạn/nhập học liệu, giám sát AI & chi phí, sao lưu – Stitch gộp chung 1 màn hình.
- Trang thông báo xử lý dữ liệu (đã tạo bản dự thảo `/privacy`).

### Trùng lặp / chưa thống nhất
- 3 phiên bản trang chủ học sinh (#3, #5, #4 mobile) và 2 concept (#6, #7) → chọn #3 làm chuẩn theo yêu cầu.
- Hai bộ tên token màu: `light-*` (đa số màn hình) và `aurora-*`, `ink`, `canvas` (Adventure Path) → hợp nhất trong `globals.css`.
- Nhãn phân hệ không đồng nhất ("Kho truyện" / "Stories" / "Truyện", "Từ điển IPA" / "IPA & Vocab") → chuẩn hóa trong `src/lib/nav.ts` với chế độ VI / VI–EN.

## 3. Điều chỉnh so với Stitch (ưu tiên BRD/bảo mật)

| Stitch | Đã điều chỉnh | Lý do |
|---|---|---|
| Thanh điều hướng 5 phân hệ (Hành trình, HSG, Luyện nói, Truyện, Từ điển); màu Aurora; chữ Plus Jakarta Sans | v0.12.0: 5 mục theo việc học (Hôm nay, Hành trình, Luyện, Thư viện, Xứ Lạng); màu Xứ Lạng; chữ Lexend; linh vật Hồi. Từ 25/12/2026: mục "Xứ Lạng" mở ứng dụng riêng Discover Lang Son AI (tab mới) theo quyết định của chủ dự án; các chặng Xứ Lạng cũ và việc giáo viên chấm bài nói vẫn giữ, học sinh vào từ Thư viện | Kết quả rà soát UX v0.12.0 và thiết kế chốt D đã được chủ dự án duyệt ngày 22/12/2026 |
| Form đăng nhập có nút chọn vai trò (HS/GV/Quản trị) | Bỏ; vai trò xác định từ tài khoản ở server | Người dùng tự chọn vai trò là lỗ hổng RBAC |
| Nút "Tiếp tục với Google tài khoản trường" | Chưa đưa vào | Chưa có cấu hình OAuth của trường; không tạo nút chết |
| Đăng ký mở cho mọi vai trò | Chỉ học sinh tự đăng ký; GV/Admin do quản trị cấp | RBAC (BRD 5.3) |
| Không có bước đồng ý dữ liệu | Thêm ô đồng ý + email phụ huynh + trang `/privacy` | Mục VIII – học sinh vị thành niên |
| CTA "Làm bài xếp lớp 20 phút" | "Bắt đầu hành trình miễn phí" → đăng ký | Placement Test chưa triển khai, tránh dẫn tới trang chết |
| Menu landing có `#placement`, `#roles` nhưng thiếu mục | Bổ sung 2 mục tương ứng | Liên kết hỏng |
| Số liệu cứng 7 ngày streak, 1.450 XP, 15/20 phút, Top 5 lớp | Streak tính từ hoạt động thật; XP/huy hiệu ẩn số, ghi chú "chờ phê duyệt"; mục tiêu ngày = 3 nhiệm vụ đo từ hoạt động thật | Không hard-code kết quả; XP ở mức mô phỏng |
| Lộ trình "Chặng 1–4" với % cứng | Chặng = 3 chủ đề nói + Đề HSG, trạng thái từ CSDL | Như trên |
| Truyện "The Boy Who Harnessed the Wind" | Thay bằng truyện tự biên soạn "The Windmill Dream" | Tên hồi ký có bản quyền; ảnh bìa Stitch tạm giữ, cần thay |
| Một ảnh avatar nữ cho mọi học sinh | Avatar chữ cái đầu tên | Tránh gán ảnh không đúng người |
| Material Symbols (font ~300 KB+) | `lucide-react` (SVG, chỉ tải icon dùng) | Tối ưu mạng yếu; hình dáng icon khác nhẹ |
| Tailwind CDN, Google Fonts CDN | Tailwind build-time; font tự host (`@fontsource`) | Hiệu năng, không phụ thuộc CDN, CSP chặt |
| JetBrains Mono cho IPA | IPA dùng **Noto Sans Mono** | JetBrains Mono thiếu ký hiệu ʃ ʒ ɪ ʊ ʌ ɑ ɒ ɔ ɜ ˈ ˌ ː |
| Hiệu ứng kính mờ (Neo-Glass) | Không dùng | Design System cấm `backdrop-blur` vì nặng máy |

### Mở rộng phạm vi so với BRD bản MVP (được duyệt 18/12/2026)
Người phụ trách dự án đồng ý mở rộng MVP với: **điểm kinh nghiệm XP, huy hiệu, bài kiểm tra đầu vào, lộ trình học cá nhân hóa** (quyết định 2A, xem [PLAN-v0.9.md](PLAN-v0.9.md)). Điều kiện:
- làm theo các bản v0.9.x, không làm trong v0.8.11;
- bảng quy tắc tính XP được duyệt riêng trước khi lập trình;
- không xếp hạng công khai, không cơ chế gây nghiện hoặc gây áp lực;
- mọi số liệu lấy từ CSDL (CLAUDE.md, mục 2).

Nguyên tắc "XP, huy hiệu, thử thách: chỉ ở mức giao diện mô phỏng cho tới khi được phê duyệt phạm vi" trong CLAUDE.md được coi là **đã có phê duyệt** từ ngày này.

## 4. Tài nguyên hình ảnh & phụ thuộc ngoài

| Tài nguyên | Xử lý |
|---|---|
| 23 ảnh `lh3.googleusercontent.com` | Khai báo trong `src/lib/stitch-assets.json` (15 khóa dùng cho web). Lệnh `npm run assets:fetch` tải về và nén WebP. Môi trường phát triển hiện tại **không truy cập được** máy chủ ảnh Google nên ảnh chưa được tải – cần chạy lệnh trên máy có Internet. |
| 2 ảnh base64 (1,3 MB + 1 MB) | Đã chuyển sang WebP: 4,8 KB và 11,4 KB |
| Google Fonts | Thay bằng `@fontsource/*` (tự host, chia subset Vietnamese/Latin) |
| Tailwind CDN | Thay bằng Tailwind v4 biên dịch |
| Material Symbols | Thay bằng lucide-react |

**Rủi ro:** liên kết ảnh Stitch là tạm thời. Cần tải về sớm, và nhà trường cần xác nhận quyền sử dụng ảnh do Stitch/AI sinh.

## 5. Chức năng đang là giao diện mô phỏng trong Stitch
Toàn bộ 22 màn hình là mô phỏng tĩnh: không có xác thực, không lưu dữ liệu, điểm/XP/streak cố định, nút ghi âm và "AI chấm" không xử lý. Trạng thái chuyển đổi sang chức năng thật theo dõi tại [PROGRESS.md](../PROGRESS.md).

## 6. Vấn đề tồn tại cần quyết định
1. **Cam kết chỉ số IPA** (BRD: <0,5 s, ≥90%; mục 6.3: <1 s): chưa có số liệu thực nghiệm – cần PoC trước khi cam kết (Giai đoạn 4).
2. **Nguồn học liệu**: 1.000 từ, 10 đề, 5 truyện + audio cần giáo viên biên soạn/rà soát; hiện có 125 từ khởi tạo (chưa rà soát), khung 10 đề, khung 5 truyện.
3. **Gamification**: huy hiệu đã được chủ dự án duyệt ngày 02/01/2027; XP, thử thách chờ phê duyệt phạm vi.
4. **Đăng nhập Google tài khoản trường**: cần thông tin miền Google Workspace của trường.
5. **Thông báo xử lý dữ liệu**: bản dự thảo cần pháp chế rà soát.
6. **Bản quyền ảnh bìa** "The Windmill Dream" (đang dùng tạm ảnh Stitch vẽ cho truyện có bản quyền).
