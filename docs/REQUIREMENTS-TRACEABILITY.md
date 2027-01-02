# REQUIREMENTS-TRACEABILITY – Đối chiếu BRD ↔ màn hình ↔ mã nguồn ↔ kiểm thử

Ký hiệu: ✅ chạy thật & có kiểm thử • 🟡 chạy một phần • ⏳ chưa làm (giai đoạn sau) • ❓ chờ quyết định

| Mã | Yêu cầu BRD | Màn hình Stitch | Route / mã nguồn | Trạng thái | Kiểm thử |
|---|---|---|---|---|---|
| R1.1 | RBAC 3 vai trò HS/GV/Admin, không gian riêng | Auth, Sơ đồ | `src/lib/rbac.ts`, `requireRole`, `api()` | ✅ | unit `rbac`, E2E `rbac.spec` |
| R1.2 | Đăng nhập, đăng ký, điều hướng theo vai trò | Auth | `/login`, `/register`, `/api/v1/auth/*` | ✅ | integration, E2E `public-auth.spec` |
| R1.3 | Quên mật khẩu | Auth (liên kết) | – | ⏳ cần dịch vụ email | – |
| R1.4 | Chọn khối 6–9 & trình độ A1–B2 | Sơ đồ | Form đăng ký | ✅ | unit `validation`, E2E |
| R2 | Trang giới thiệu, 4 phân hệ | Landing | `/` | ✅ | E2E |
| R3 | Trang chủ học sinh, lộ trình, 4 phân hệ, bài GV giao | Adventure Path, Mobile | `/student` | ✅ (số liệu từ CSDL) | E2E `student.spec`, `teacher-admin.spec` |
| R3.1 | Điều hướng cố định desktop, Bottom Bar mobile | Adventure Path, Mobile | `NavLinks.tsx` | ✅ | E2E `mobile.spec` |
| R3.2 | XP, huy hiệu, streak, thử thách | Adventure Path | Streak và 6 huy hiệu từ hoạt động thật (`lib/badges.ts`); XP, thử thách: chờ duyệt | 🟡 ❓ | unit, integration, E2E (huy hiệu) |
| R4.1 | Luyện nói: thẻ chủ đề song ngữ, ảnh, nhãn cấp độ, lọc/tìm, đã luyện/chưa | Luyện nói danh sách | `/student/speaking` | ✅ | E2E |
| R4.2 | 3 chủ đề MVP (Technology, Environment, School Life) với từ vựng BRD | – | seed `content.ts` | ✅ (chờ GV rà soát IPA) | E2E |
| R4.3 | Bước 1: từ vựng, IPA, nghĩa, nghe mẫu | 5 bước | `/student/speaking/[slug]` | 🟡 nghe = TTS trình duyệt; audio bản xứ ⏳ | E2E |
| R4.4 | Bước 2–5: câu hỏi/dàn ý, ghi âm, STT, chấm IPA, AI nhận xét, nói lại | 5 bước, Mobile 5 bước | – | ⏳ GĐ4 (sau PoC) | – |
| R5.1 | Kho truyện 3 level, 5 truyện | Thư viện | `/student/stories`, `/teacher/stories`, `/admin/stories`, `story.service.ts` | ✅ 5 truyện tự biên soạn có nội dung; GV tải truyện + audio, Admin duyệt; tiến độ đọc | integration `stories`, E2E `stories.spec` |
| R5.2 | Audio 0.8/1.0/1.2x, popup tra từ, Read Aloud, đọc hiểu, từ vựng, kể lại | Read Aloud | `StoryReader`, `ReadAloudPanel`, `StoryExercises`, `story-exercise.service.ts` | ✅ nghe + chữ chạy, tốc độ, tra từ, ghi âm; đọc hiểu + từ vựng (chấm tự động), kể lại (viết/ghi âm, GV nhận xét); 🟡 chấm phát âm chờ khóa Azure | unit `story-exercises`, integration `story-exercises`, E2E `stories.spec`, `story-exercises.spec` |
| R6.1 | Ngân hàng đề lọc khối/kỹ năng/4 mức độ | Ngân hàng đề | `/student/hsg` | 🟡 lọc chạy; 2/10 đề có câu hỏi mẫu (chờ rà soát) | E2E |
| R6.2 | Làm bài có đồng hồ, tự lưu, chấm, giải thích, Mistake Bank | Làm bài, Kết quả | `/exam/[id]`, `/student/hsg/result/[id]`, `/student/hsg/mistakes`, `exam.service.ts` | ✅ trắc nghiệm & điền từ; tự luận Viết/Nói ⏳ | unit `grading`, integration `exam-flashcard`, E2E `exam.spec` |
| R6.3 | Rubric Nói 5 tiêu chí, Viết 4 tiêu chí, Teacher Override | Hiệu chỉnh điểm AI | – | ⏳ GĐ4 | – |
| R7.1 | Từ điển Anh–Việt/Anh–Anh, từ loại, IPA UK/US, ví dụ | Từ điển IPA | `/student/dictionary`, `/api/v1/dictionary/browse`, `/suggest` | ✅ 3.027 mục, lọc CEFR/từ loại, Anh–Việt/Việt–Anh (không dấu), gợi ý, phân trang; định nghĩa/ví dụ/IPA US mới có ở ~125 mục | unit, integration `vocabulary`, E2E `dictionary.spec` |
| R7.2 | Nghe chuẩn 1.0x & chậm 0.7x | Từ điển IPA | `SpeakButton` (Web Speech API) | 🟡 giọng máy | thủ công |
| R7.3 | Lưu từ vào sổ tay | Từ điển IPA | `/api/v1/notebook` | ✅ | integration, E2E |
| R7.4 | Chạm để nói, chấm %, tô màu âm vị, khẩu hình, cụm âm khó | Từ điển IPA | `/student/practice/sounds` (24 bài Học phát âm, 44 âm, khẩu hình, 12 cặp âm dễ nhầm), `content/pronunciation`, `pronunciation-lessons.service.ts`, `PronunciationPractice` (Từ điển, Sổ tay, truyện), `pronunciation.service.ts`, Azure adapter | 🟡 ghi âm, nghe lại, lịch sử, xóa, kết quả từ/âm tiết/âm vị + mẹo khẩu hình ✅; **chấm thật chưa kiểm thử với khóa Azure** | unit, integration `pronunciation`, E2E `dictionary.spec` |
| R8.1 | Sổ tay + lặp lại ngắt quãng 1-3-7-30 | Sổ tay Flashcard | `/student/notebook`, `/student/notebook/review` | ✅ | unit, integration, E2E |
| R8.2 | Placement Test 20 phút | Placement | `placement_attempts` | ✅ v0.34 – theo chặng lớp 6–9, đủ kỹ năng trừ nói | unit, integration, E2E `placement` |
| R8.3 | Mistake Bank, lịch sử, thống kê | – | Kho câu sai, lịch sử bài thi ở `/student/hsg` | 🟡 thống kê tổng hợp ⏳ | integration, E2E |
| R9.1 | GV: tạo lớp/đội tuyển, mã gia nhập, danh sách HS | Teacher LMS | `/teacher`, `/teacher/classes/[id]` | ✅ | integration, E2E |
| R9.2 | GV: giao bài, đặt hạn | Teacher LMS | `CreateAssignmentForm`, API | ✅ | integration, E2E |
| R9.3 | GV chỉ xem lớp mình | – | `getTeacherClass` | ✅ | integration, E2E |
| R9.4 | GV: tỷ lệ làm bài, điểm TB, nghe ghi âm, sửa điểm, xuất Excel/PDF | Teacher LMS, Hiệu chỉnh | `/teacher/classes/[id]/results`, `/teacher/classes/[id]/stories`, `report.service.ts`, `story-exercise.service.ts` | ✅ đề HSG (Excel/PDF, chấm bài viết); ✅ đọc truyện: nghe bản ghi, nhận xét, đánh giá sao; 🟡 sửa điểm AI phát âm (chờ khóa) | integration `teacher-report`, `story-exercises`; E2E |
| R10.1 | Admin: quản lý tài khoản, phân quyền | Admin Portal | `/admin/users`, API | ✅ | integration, E2E |
| R10.2 | Admin: nhật ký, ma trận RBAC | Admin Portal | `/admin`, `/admin/audit` | ✅ | E2E |
| R10.3 | CMS học liệu, import/export, ngân hàng câu hỏi | Admin Portal | – | ⏳ GĐ4 | – |
| R10.4 | Giám sát AI, chi phí API, sao lưu/khôi phục | Admin Portal | Trạng thái cấu hình AI; lượt chấm phát âm/tháng & hạn mức | 🟡 sao lưu ⏳ | integration `pronunciation` |
| R11.1 | HTTPS/TLS; AES-256 bản ghi âm | – | HSTS, cookie Secure; bản ghi mã hóa AES-256-GCM (`storage.ts`) | ✅ | unit `pronunciation`, integration |
| R11.2 | Lưu ghi âm ≤ 12 tháng, quyền xóa | – | `RECORDING_RETENTION_DAYS` (180) + `recordings:purge`; HS xóa bản ghi/lịch sử | ✅ (cần đặt lịch chạy hằng ngày) | integration `pronunciation`, E2E |
| R11.3 | Đồng ý xử lý dữ liệu | – | Bắt buộc khi đăng ký, lưu `consent_accepted_at` | ✅ | unit, integration, E2E |
| R11.4 | Ngoại tuyến IndexedDB, tự đồng bộ | – | Bài thi HSG lưu IndexedDB + tự đồng bộ ✅; ghi âm ⏳ | 🟡 | E2E offline (bài thi) |
| R12 | Responsive desktop/tablet/mobile | Mobile 390px | Toàn bộ trang | ✅ | E2E mobile 390 |
| R13 | Tối ưu mạng yếu | – | WebP, font tự host, SSR, ảnh lazy, nền màu khi tải | 🟡 (ảnh Stitch chưa tải về) | – |
| R14 | Chỉ số: IPA <0,5–1 s, STT ≥90%, 500 HS đồng thời | – | – | ⏳ cần PoC & kiểm thử tải | – |

## Bổ sung v0.8.1 – Quản lý học liệu từ vựng
| Mã | Yêu cầu | Vị trí | Trạng thái | Kiểm thử |
|---|---|---|---|---|
| V1 | Tìm, thêm, sửa từ theo quyền; bổ sung IPA, nghĩa, định nghĩa, ví dụ, nghĩa ví dụ | `/teacher/vocabulary`, `/admin/vocabulary`, `vocab-admin.service.ts` | ✅ | integration `vocabulary`, E2E |
| V2 | Kiểm duyệt từng mục | `POST /vocabulary/:id/review` (Admin) | ✅ | integration, E2E |
| V3 | Lọc thiếu dữ liệu / chưa duyệt; tỷ lệ hoàn thiện | `listVocabulary`, `vocabularyStats` | ✅ | integration |
| V4 | Nhập/xuất Excel, không trùng, không mất nghĩa | `vocab-excel.ts`, `db/vocab-import.ts` | ✅ | integration (xuất→nhập), CLI |
| V5 | AI đề xuất định nghĩa/ví dụ ở trạng thái chờ duyệt | – | ⏳ chưa làm (cần khóa LLM) | – |
| V6 | Rà soát nguồn gốc & quyền sử dụng | `docs/CONTENT-SOURCES.md` | 🟡 cần nhà trường xác nhận | – |

## Bổ sung v0.8.2
| Mã | Yêu cầu | Vị trí | Trạng thái | Kiểm thử |
|---|---|---|---|---|
| S1 | Lưu trữ file lâu dài khi triển khai Vercel (Object Storage), mã hóa, phân quyền, xóa, sao lưu | `src/server/storage.ts`, `storage-backup.ts`, `npm run storage:backup/restore` | ✅ (S3 giả lập); 🟡 S3 thật chưa thử | integration `storage` |
| S2 | Ảnh minh họa Stitch dùng file trong repo | `src/lib/assets.ts`, `public/images/stitch` | ✅ | unit `assets` |
| S3 | Kiểm thử tự động khi cập nhật mã | `.github/workflows/ci.yml` | ✅ chạy trên GitHub: 135 unit/integration + 30 E2E đạt | GitHub Actions |

## Bổ sung v0.8.3
| Mã | Yêu cầu | Vị trí | Trạng thái | Kiểm thử |
|---|---|---|---|---|
| R1 | Trạng thái đọc đồng bộ chính xác (lỗi “Chưa mở truyện”) | `story.service.ts` (`openStory`, `addReadingTime`), `StoryReader.tsx` | ✅ | integration + E2E `story-exercises` |
| R2 | 3 trạng thái câu, tô đáp án đúng/lựa chọn, cảnh báo câu chưa trả lời | `StoryExercises.tsx` | ✅ | E2E `story-exercises` |
| R3 | Rà soát dấu câu, chính tả, trích dẫn | seed-data, `content-quality.test.ts` | ✅ (tự động); 🟡 GV rà soát chuyên môn | unit |
| R4 | Thẻ kết quả, điểm tách riêng, dẫn chứng, ôn từ sai, làm lại | `StoryExercises.tsx`, `lib/story-exercises.ts` | ✅ | unit + E2E |
| R5 | Số liệu GV thật (trạng thái, thời gian, hoàn thành, điểm, phát âm đã chấm, số lần, tốt nhất/gần nhất, tiến bộ) | `story-exercise.service.ts` (`summarize`) | ✅; phát âm 🟡 chờ khóa Azure | integration |
| R6 | Rubric kể lại 4 tiêu chí, sửa nhận xét, xuất Excel | `StoryReviewForm.tsx`, `story-report-export.ts` | ✅ | integration + E2E |
| R7 | Hướng dẫn Supabase Storage, Azure Speech | `docs/SETUP-*.md` | ✅ tài liệu; 🟡 chưa thử với tài khoản thật | – |
| R8 | Phân quyền 3 vai trò, giao diện 360/390/768/1366px | `e2e/access-responsive.spec.ts` | ✅ | E2E |

## Bổ sung v0.8.4 – An toàn dữ liệu & triển khai
| Mã | Yêu cầu | Vị trí | Trạng thái | Kiểm thử |
|---|---|---|---|---|
| D1 | Tách seed tài khoản mẫu và cập nhật học liệu | `src/server/db/seed.ts`, `update-content.ts` | ✅ | integration `content-update-safety` |
| D2 | `npm run db:update-content` (dẫn chứng, sửa lỗi đã xác định) | `update-content.ts`, `content-fixes.ts` | ✅ | integration |
| D3 | Không thay đổi tài khoản, mật khẩu, quyền, lớp, điểm, tiến độ, bản ghi âm, nội dung GV đã sửa | như trên | ✅ | integration (md5 từng bảng) + diễn tập |
| D4 | Dry-run | `db:update-content:dry` | ✅ | integration |
| D5 | Hướng dẫn sao lưu/khôi phục trước migration | `docs/BACKUP-RESTORE.md` | ✅ (đã diễn tập thật) | thủ công |
| D6 | Kiểm tra migration v0.8.3 trên bản sao | `npm run db:migration-check`, `docs/MIGRATION-REHEARSAL-v0.8.3.md` | ✅ trên bản sao v0.8.2; 🟡 chưa chạy production (chờ đồng ý) | thủ công |
| D7 | Đo & tối ưu tốc độ Vercel | `docs/PERFORMANCE.md`, `client.ts`, các service GV | ✅ trong mã; 🟡 cần đặt vùng Vercel trùng Supabase | đo thực tế + toàn bộ kiểm thử |
| D8 | Hướng dẫn Supabase Storage, Azure cho người không chuyên | `docs/SETUP-*.md` | ✅ tài liệu; 🟡 chưa thử với tài khoản thật | – |

## Bổ sung v0.8.5 – Tiến độ, an toàn dữ liệu, hiệu năng
| Mã | Yêu cầu | Vị trí | Trạng thái | Kiểm thử |
|---|---|---|---|---|
| P1 | Không cộng thời gian khi audioRef null | `StoryReader.tsx` | ✅ | E2E `progress-offline` (trượt trên v0.8.4) |
| P2 | Ghi câu đồng thời không mất/không lặp | `story.service.ts` `markSentences` | ✅ | integration `progress-concurrency` |
| P3 | Nhiều tab không cộng trùng | `addReadingTime` | ✅ | integration + E2E |
| P4 | Truyện không bài tập được hoàn thành | `summarize()` | ✅ | integration + E2E |
| P5 | Không nuốt lỗi lưu tiến độ | `progress-queue.ts`, `StoryExercises.tsx` | ✅ | unit + E2E |
| P6 | IndexedDB lưu tạm, đồng bộ, chống trùng, tách tài khoản, không lưu ghi âm | `progress-queue.ts`, API 409 | ✅ | unit + E2E |
| P7 | 5 trạng thái; “đã xem” không phải bằng chứng đã đọc | `summarize()`, `ReadingStages.tsx`, Excel | ✅ | integration + E2E |
| S1 | Reset chỉ trên CSDL dev/test xác nhận | `destructive-guard.ts` | ✅ | integration `destructive-guard` |
| S2 | migration-check không chỉ so chuỗi | `db-identity.ts` | ✅ | integration + diễn tập |
| S3 | Không ghi đè học liệu GV đang sửa | `update-content.ts`, `vocab-import.ts`, `edited_at` | ✅ | integration `content-update-concurrency` |
| H1 | Đo thời gian từng API | `Server-Timing`, `perf:api` | ✅ (giả lập trễ); 🟡 Vercel sau triển khai | đo |
| H2 | Số truy vấn CSDL | `query-stats.ts` | ✅ | đo |
| H3 | Báo cáo GV nhiều HS/truyện/lượt | tổng hợp SQL, chia trang | ✅ | integration SQL = JS + đo |
| H4 | Hạn chế dữ liệu không cần thiết | chia trang, bỏ SVG ô bảng, results chỉ lượt gần nhất | ✅; 🟡 phông chữ (đề xuất) | đo |
| H5 | Mạng yếu/di động | `e2e/perf-mobile.spec.ts` | ✅ giả lập DevTools; 🟡 chưa đo thiết bị thật | E2E |
