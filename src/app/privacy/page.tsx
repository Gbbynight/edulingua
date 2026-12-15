import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Thông báo xử lý dữ liệu cá nhân" };

export default function PrivacyPage() {
  return (
    <main id="main" className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <Link href="/" className="text-sm font-bold text-aurora-blue hover:underline">← Về trang chủ</Link>
      <h1 className="mt-4 font-headline text-2xl font-extrabold">Thông báo xử lý dữ liệu cá nhân của học sinh</h1>
      <p className="mt-2 rounded-xl bg-warning-container p-3 text-xs text-on-warning-container">
        Bản dự thảo phục vụ thử nghiệm – cần nhà trường và bộ phận pháp chế rà soát trước khi đưa vào sử dụng chính thức
        (đối chiếu Nghị định 13/2023/NĐ-CP và Luật Bảo vệ dữ liệu cá nhân hiện hành).
      </p>
      <div className="mt-6 space-y-5 text-sm leading-relaxed text-ink">
        <section>
          <h2 className="font-headline text-base font-extrabold">1. Dữ liệu được thu thập</h2>
          <p>Họ tên, email, khối lớp, trình độ, email phụ huynh (nếu cung cấp); kết quả làm bài, lịch sử học tập, từ vựng đã lưu; bản ghi âm luyện nói/đọc (khi phân hệ luyện nói được mở).</p>
        </section>
        <section>
          <h2 className="font-headline text-base font-extrabold">2. Mục đích</h2>
          <p>Chỉ dùng để học tập, chấm và nhận xét bài, giúp giáo viên được phân công theo dõi tiến độ. Không dùng cho mục đích thương mại, quảng cáo, và không dùng để huấn luyện mô hình AI.</p>
        </section>
        <section>
          <h2 className="font-headline text-base font-extrabold">3. Ai được xem dữ liệu</h2>
          <p>Học sinh xem dữ liệu của mình; giáo viên chỉ xem dữ liệu học sinh trong lớp mình phụ trách; quản trị viên quản lý tài khoản, mọi thao tác quản trị đều được ghi nhật ký.</p>
        </section>
        <section>
          <h2 className="font-headline text-base font-extrabold">4. Nhà cung cấp AI</h2>
          <p>Khi tính năng AI được bật, chỉ phần bài làm cần chấm (đoạn ghi âm, văn bản trả lời) được gửi tới nhà cung cấp dịch vụ, không kèm họ tên hay email. Danh sách nhà cung cấp và điều khoản không lưu/không huấn luyện dữ liệu sẽ được công bố trước khi bật.</p>
        </section>
        <section>
          <h2 className="font-headline text-base font-extrabold">5. Thời hạn lưu &amp; quyền xóa</h2>
          <p>Bản ghi âm được lưu tối đa 12 tháng. Học sinh và phụ huynh có quyền yêu cầu xóa vĩnh viễn bản ghi âm và dữ liệu cá nhân bất kỳ lúc nào qua giáo viên chủ nhiệm hoặc quản trị viên nhà trường.</p>
        </section>
        <section>
          <h2 className="font-headline text-base font-extrabold">6. Bảo mật</h2>
          <p>Dữ liệu truyền qua HTTPS/TLS; mật khẩu được băm bằng Argon2id; bản ghi âm sẽ được mã hóa AES-256 khi lưu trữ.</p>
        </section>
      </div>
    </main>
  );
}
