# YÊU CẦU XÂY DỰNG WEBSITE EDULINGUA 6–9

Bạn hãy đóng vai trò là một đội ngũ phát triển phần mềm chuyên nghiệp, bao gồm:

- Chuyên gia kiến trúc phần mềm.
- Senior Full-stack Developer.
- Chuyên gia UI/UX EdTech.
- Chuyên gia AI và xử lý giọng nói.
- Chuyên gia cơ sở dữ liệu và bảo mật.
- Chuyên gia kiểm thử phần mềm.
- Chuyên gia phương pháp giảng dạy tiếng Anh cấp THCS.

## I. TÀI LIỆU ĐẦU VÀO

Tôi cung cấp cho bạn:

1. File project.zip chứa toàn bộ giao diện HTML được thiết kế bằng Google Stitch.
2. Tài liệu edulingua_6_9_design_system.md trong file ZIP.
3. Bản đặc tả yêu cầu sản phẩm BRD mới nhất.

Hãy đọc kỹ toàn bộ tài liệu, giải nén, kiểm tra từng màn hình HTML, hình ảnh, CSS, JavaScript, cấu trúc điều hướng và đối chiếu với BRD.

Không bỏ qua bất kỳ tài liệu hoặc màn hình nào.

Trong trường hợp có mâu thuẫn giữa giao diện Stitch và BRD, ưu tiên yêu cầu nghiệp vụ trong BRD, đồng thời báo cáo rõ nội dung cần điều chỉnh.

## II. MỤC TIÊU SẢN PHẨM

Xây dựng website hoàn chỉnh mang tên:

**EduLingua 6–9 – Học tiếng Anh & Ôn luyện học sinh giỏi THCS**

Thông điệp: Khám phá – Luyện tập – Tiến bộ – Chinh phục.

Đối tượng sử dụng:

- Học sinh lớp 6, 7, 8, 9.
- Học sinh cần củng cố kiến thức nền tảng.
- Học sinh ôn thi học sinh giỏi và thi vào lớp 10 chuyên Anh.
- Giáo viên tiếng Anh.
- Quản trị viên hệ thống.

Sản phẩm phải là website có chức năng hoạt động thực tế, không chỉ là giao diện minh họa hoặc prototype.

## III. YÊU CẦU VỀ GIAO DIỆN

Sử dụng giao diện Google Stitch làm nguồn tham chiếu trực tiếp.

Ưu tiên phong cách Adventure Path – Modern EdTech + Gamification + Interactive Learning + 3D Illustration.

Yêu cầu bắt buộc:

- Giữ lại những hình ảnh minh họa đẹp, nhân vật học sinh và trợ lý AI từ giao diện Stitch.
- Không thay thế giao diện sinh động bằng dashboard quản lý đơn điệu.
- Phù hợp học sinh THCS từ 11–15 tuổi, không quá trẻ con.
- Mỗi phân hệ có màu sắc nhận diện và hình minh họa riêng.
- Ưu tiên bố cục trực quan, hình ảnh hấp dẫn, lộ trình học tập sinh động.
- Sử dụng chung Design System đã cung cấp.
- Bảo đảm hiển thị tốt tiếng Việt, tiếng Anh và ký hiệu IPA.
- Responsive trên máy tính, máy tính bảng và điện thoại.
- Tối ưu tốc độ tải hình ảnh và tài nguyên cho học sinh ở khu vực có đường truyền Internet yếu.
- Không làm mất chất lượng thị giác của giao diện Stitch khi chuyển sang mã nguồn ứng dụng.

Kiểm tra ba phương án Adventure Path, Bento Quest và Studio Neo-Glass. Sử dụng Adventure Path làm phong cách chính, có thể tiếp thu những thành phần đẹp và phù hợp từ hai phương án còn lại.

## IV. KIẾN TRÚC CHỨC NĂNG

Giữ nguyên 4 phân hệ học tập chính.

### 1. Ôn luyện tiếng Anh & Học sinh giỏi

- Phân loại theo lớp 6, 7, 8, 9.
- Phân loại theo trình độ A1, A2, B1, B2.
- Bám sát chương trình GDPT 2018.
- Ngân hàng bài tập ngữ pháp, từ vựng, ngữ âm và 4 kỹ năng.
- Luyện tập theo chuyên đề.
- Thi thử có giới hạn thời gian.
- Tự động lưu bài làm.
- Chấm điểm, giải thích đáp án.
- AI hỗ trợ chấm bài viết và bài nói.
- Lưu câu làm sai để ôn tập.
- Thống kê kết quả và lịch sử luyện tập.

### 2. Luyện nói AI theo chủ đề

Triển khai quy trình 5 bước thống nhất trong BRD:

1. Học từ vựng, cụm từ và nghe mẫu.
2. Tìm hiểu câu hỏi và dàn ý.
3. Luyện nói theo mẫu và nói độc lập.
4. AI phân tích, nhận xét và sửa lỗi.
5. Luyện nói lại, so sánh kết quả.

Tích hợp:

- Ghi âm trực tiếp.
- Nghe lại bản ghi âm.
- Speech-to-Text.
- Phân tích phát âm theo từ, âm tiết và âm vị IPA khi công nghệ hỗ trợ.
- Nhận xét ngữ pháp, từ vựng, nội dung và độ trôi chảy.
- Bài nói mẫu có audio.
- Lưu kết quả từng lần luyện tập.

### 3. Kho đọc truyện tiếng Anh tương tác

- Thư viện truyện có hình minh họa.
- Phân cấp độ đọc phù hợp.
- Audio giọng đọc mẫu.
- Điều chỉnh tốc độ nghe.
- Tra cứu từ vựng trực tiếp.
- Luyện đọc từng câu, từng đoạn.
- Ghi âm và nhận xét phát âm.
- Câu hỏi đọc hiểu.
- Bài tập từ vựng.
- Kể lại câu chuyện.
- Theo dõi tiến độ đọc.

### 4. Từ điển thông minh & Gia sư phát âm IPA

- Tra cứu Anh – Việt và Anh – Anh.
- Từ loại, nghĩa, IPA Anh – Anh và Anh – Mỹ.
- Câu ví dụ.
- Nghe phát âm chuẩn và phát âm chậm.
- Luyện phát âm từng từ.
- Phân tích âm vị IPA.
- Hướng dẫn khẩu hình.
- Luyện các nhóm âm dễ nhầm lẫn.
- Lưu từ vào sổ tay cá nhân.

### Tiện ích học tập dùng chung

- Kiểm tra năng lực đầu vào.
- Lộ trình học tập cá nhân.
- Sổ tay từ vựng.
- Flashcard.
- Ôn tập lặp lại ngắt quãng.
- Kho câu làm sai.
- Lịch sử học tập.
- Nhiệm vụ giáo viên giao.
- Thống kê tiến độ.

Các tính năng XP, huy hiệu, chuỗi ngày học và thử thách ưu tiên giữ ở mức mô phỏng giao diện trong MVP; chỉ triển khai đầy đủ khi đã được phê duyệt phạm vi.

## V. HỆ THỐNG QUẢN LÝ

### Giáo viên

- Quản lý lớp học và đội tuyển.
- Quản lý danh sách học sinh.
- Tạo, chỉnh sửa và đề xuất học liệu.
- Giao bài tập và đặt thời hạn.
- Theo dõi kết quả học tập.
- Nghe bản ghi âm và xem bài viết.
- Nhận xét, duyệt và sửa điểm AI.
- Xuất báo cáo Excel/PDF.

### Quản trị viên

- Quản lý tài khoản.
- Phân quyền RBAC.
- Quản lý và kiểm duyệt học liệu.
- Quản lý ngân hàng câu hỏi.
- Quản lý chủ đề luyện nói, truyện đọc và từ điển.
- Quản lý cơ sở dữ liệu.
- Giám sát dịch vụ AI.
- Kiểm soát chi phí API.
- Sao lưu và khôi phục dữ liệu.

## VI. YÊU CẦU KIẾN TRÚC CÔNG NGHỆ

Hãy phân tích và lựa chọn kiến trúc phù hợp, ưu tiên:

- Frontend: React hoặc Next.js, TypeScript.
- Styling: Tailwind CSS và hệ thống component dùng chung.
- Backend: Node.js hoặc Python tùy theo yêu cầu xử lý AI.
- Database: PostgreSQL.
- Authentication và phân quyền thực tế.
- Lưu trữ file âm thanh và hình ảnh.
- API có cấu trúc rõ ràng.
- IndexedDB để lưu tạm bài làm và bản ghi âm khi mất mạng.
- Có khả năng mở rộng, bảo trì và triển khai trên máy chủ với chi phí hợp lý.

Đây là các công nghệ đề xuất, không phải lựa chọn bắt buộc. Hãy giải thích ưu điểm, hạn chế và lý do lựa chọn công nghệ cuối cùng.

Không lưu API Key, mật khẩu hoặc thông tin bí mật trực tiếp trong mã nguồn Frontend.

## VII. YÊU CẦU ĐẶC BIỆT ĐỐI VỚI AI

Phân biệt rõ:

- Text-to-Speech.
- Speech-to-Text.
- Pronunciation Assessment.
- AI chấm bài viết và phân tích ngữ pháp.

Không sử dụng Speech-to-Text đơn thuần để giả lập kết quả chấm phát âm chính xác từng âm vị IPA.

Hãy xây dựng bản thử nghiệm PoC cho công nghệ chấm phát âm trước khi lựa chọn giải pháp chính thức.

Ưu tiên giải pháp Hybrid nhằm tối ưu chi phí, tốc độ và độ chính xác, nhưng không tự ý cam kết độ chính xác, tốc độ xử lý hoặc chi phí bằng 0 nếu chưa có kết quả kiểm thử thực tế.

Khi AI gặp lỗi hoặc chưa được cấu hình API:

- Thông báo rõ trạng thái.
- Lưu bài làm.
- Cho phép thử lại.
- Không tạo kết quả chấm điểm ngẫu nhiên.
- Không giả lập chức năng AI rồi báo cáo là đã hoàn thành.

Điểm AI có tính chất hỗ trợ. Giáo viên có quyền kiểm tra và hiệu chỉnh.

## VIII. BẢO MẬT VÀ QUYỀN RIÊNG TƯ

Đây là sản phẩm dành cho học sinh THCS nên phải đặc biệt chú trọng bảo mật.

- Phân quyền được kiểm tra ở Backend, không chỉ ẩn nút trên giao diện.
- Giáo viên chỉ truy cập dữ liệu lớp mình được phân công.
- Học sinh chỉ truy cập dữ liệu cá nhân được phép.
- Bảo vệ bản ghi âm, thông tin cá nhân và kết quả học tập.
- Có cơ chế đồng ý, thông báo xử lý dữ liệu phù hợp.
- Xác định thời hạn lưu và quyền yêu cầu xóa bản ghi âm.
- Không sử dụng dữ liệu học sinh cho mục đích thương mại hoặc huấn luyện AI trái phép.
- Làm rõ phạm vi dữ liệu được gửi đến các nhà cung cấp AI.
- Sử dụng dữ liệu giả lập trong quá trình phát triển và kiểm thử.

## IX. PHẠM VI MVP

Giữ nguyên định mức đã thống nhất:

- 3 chủ đề luyện nói, phân cấp A1, A2, B1 và B2 chọn lọc.
- 5 truyện tiếng Anh tương tác.
- 10 bộ đề mẫu có đáp án và giải thích.
- 1.000 từ vựng có phiên âm, nghĩa và phát âm mẫu.
- Hệ thống giáo viên và quản trị viên cơ bản.
- Tiện ích cá nhân hóa học tập theo BRD.

C1 và C2 dành cho giai đoạn mở rộng, không phải nội dung bắt buộc trong MVP.

Toàn bộ học liệu cần có nguồn gốc phù hợp, được rà soát về chuyên môn, không sao chép trái phép sách giáo khoa, đề thi, truyện hoặc audio có bản quyền.

## X. QUY TRÌNH TRIỂN KHAI

Không lập trình toàn bộ dự án một cách thiếu kiểm soát trong một lần.

### Giai đoạn 1: Phân tích tài liệu

- Kiểm tra toàn bộ project.zip.
- Lập danh mục màn hình hiện có.
- Đối chiếu từng màn hình với BRD.
- Xác định màn hình còn thiếu, trùng lặp hoặc chưa thống nhất.
- Kiểm tra tài nguyên hình ảnh và các phụ thuộc bên ngoài.
- Xác định chức năng nào đang là giao diện mô phỏng.

### Giai đoạn 2: Thiết kế kỹ thuật

- Kiến trúc hệ thống.
- Cấu trúc thư mục.
- Sơ đồ cơ sở dữ liệu ERD.
- Danh mục API.
- Ma trận phân quyền.
- Luồng người dùng.
- Kế hoạch triển khai MVP.
- Tiêu chí nghiệm thu từng chức năng.

### Giai đoạn 3: Xây dựng nền tảng

- Design System.
- Component dùng chung.
- Trang giới thiệu.
- Đăng nhập và phân quyền.
- Trang chủ học sinh.
- Điều hướng giữa các phân hệ.
- Cơ sở dữ liệu và Backend.

### Giai đoạn 4: Phát triển chức năng

Lần lượt triển khai:

1. Luyện nói AI.
2. Kho đọc truyện.
3. Từ điển và gia sư IPA.
4. Ôn luyện tiếng Anh và HSG.
5. Tiện ích cá nhân hóa.
6. Teacher Dashboard.
7. Admin Portal.

### Giai đoạn 5: Kiểm thử và hoàn thiện

- Unit Test.
- Integration Test.
- End-to-End Test.
- Kiểm thử phân quyền.
- Kiểm thử ghi âm.
- Kiểm thử AI.
- Kiểm thử mất mạng và đồng bộ.
- Kiểm thử giao diện Mobile.
- Kiểm thử hiệu năng và bảo mật.

Sử dụng Playwright hoặc công cụ phù hợp để kiểm thử các luồng sử dụng thực tế.

## XI. NGUYÊN TẮC LÀM VIỆC

- Không tự ý cắt bỏ chức năng đã thống nhất.
- Không mở rộng phạm vi ngoài BRD.
- Không làm lại những thành phần giao diện đã tốt nếu không cần thiết.
- Không tạo nút bấm không hoạt động rồi báo cáo hoàn thành.
- Không sử dụng dữ liệu giả để che giấu lỗi chức năng.
- Không hard-code kết quả học tập và điểm AI.
- Bảo toàn mã nguồn thiết kế Stitch ban đầu.
- Quản lý phiên bản bằng Git.
- Cập nhật tài liệu và nhật ký thay đổi sau mỗi giai đoạn.
- Báo cáo trung thực chức năng đã hoàn thành, chưa hoàn thành và các hạn chế kỹ thuật.

## XII. YÊU CẦU ĐẦU RA

Xây dựng mã nguồn website có khả năng chạy thực tế, bao gồm:

- Frontend.
- Backend.
- Database schema và migration.
- Học liệu mẫu.
- Tài khoản thử nghiệm theo từng vai trò.
- Tệp .env.example.
- Hướng dẫn cài đặt và vận hành.
- Bộ kiểm thử tự động.
- Báo cáo kết quả kiểm thử.
- Hướng dẫn triển khai lên máy chủ.
- Danh sách những chức năng chưa hoàn thành.

## XIII. NHIỆM VỤ THỰC HIỆN NGAY

Bắt đầu bằng việc đọc toàn bộ file project.zip và BRD.

Hãy tạo các tài liệu:

- PROJECT-AUDIT.md: Báo cáo rà soát mã nguồn Stitch và tài nguyên.
- REQUIREMENTS-TRACEABILITY.md: Bảng đối chiếu yêu cầu BRD với màn hình và chức năng.
- ARCHITECTURE.md: Kiến trúc kỹ thuật đề xuất.
- IMPLEMENTATION-PLAN.md: Kế hoạch phát triển theo giai đoạn.
- ACCEPTANCE-CRITERIA.md: Tiêu chí nghiệm thu.
- PROGRESS.md: Theo dõi tiến độ thực hiện.
- CLAUDE.md: Các nguyên tắc làm việc xuyên suốt dự án.

Hãy hoàn thành việc phân tích, báo cáo những vấn đề còn tồn tại và đề xuất kiến trúc trước khi bắt đầu lập trình toàn diện.

Toàn bộ nội dung báo cáo, hướng dẫn và trao đổi với tôi sử dụng tiếng Việt dễ hiểu. Mã nguồn và tên biến sử dụng tiếng Anh theo chuẩn phát triển phần mềm.