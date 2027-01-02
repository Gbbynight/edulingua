import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Download, FilePlus2 } from "lucide-react";
import { requireRole } from "@/server/auth/current";

export const metadata: Metadata = { title: "Hướng dẫn đăng đề" };

const STEPS = [
  { img: "1-chon-file", h: 900, title: "1. Chọn file", text: "Bấm “Đăng đề”, chọn “Tải đề từ Word”. Bấm vào ô lớn rồi chọn file đề và file đáp án trên máy. Chọn được nhiều file một lúc. Chọn xong, bấm “Đọc đề”.", alt: "Trang Đăng đề với ô chọn file lớn và hai file Word đã chọn" },
  { img: "2-doi-chieu", h: 760, title: "2. So với bản gốc", text: "Bên trái là đề gốc, bên phải là các câu hệ thống tách được. Bấm vào một câu, chỗ tương ứng trong đề gốc được tô vàng. Phương án tô xanh là đáp án đúng.", alt: "Màn hình đối chiếu đề gốc bên trái và câu hỏi bên phải" },
  { img: "3-sua-cau", h: 760, title: "3. Sửa câu còn thiếu", text: "Bấm “Chỉ xem câu cần sửa”. Câu thiếu đáp án thì bấm thẳng vào phương án đúng. Muốn sửa chữ, thêm hình hay giải thích thì bấm “Sửa”. Bấm nhầm thì bấm “Hoàn tác”.", alt: "Danh sách câu cần sửa với một câu thiếu đáp án" },
  { img: "4-xem-truoc", h: 760, title: "4. Xem trước và lưu", text: "Làm thử như học sinh, xem trên khổ điện thoại hoặc trình chiếu thử. Xong thì bấm “Giao cho lớp”, hoặc “Lưu bản nháp” để giao sau. Đề nằm trong “Đề của tôi”, chỉ thầy cô xem được cho tới khi giao.", alt: "Màn hình xem trước đề như học sinh" },
];
const AFTER = [
  ["Giao cho lớp", "Chọn lớp, chọn Tự luyện hoặc Kiểm tra, đặt hạn nộp rồi bấm “Giao đề”. Giao xong mà sửa đề thì bài các em đang làm không đổi."],
  ["Thu bài, đổi hạn", "Mở “Bài đã giao”, chọn bài. Ở đó có nút đổi thời hạn, thu bài sớm và công bố đáp án."],
  ["Chấm bài", "Máy chấm câu trắc nghiệm và điền từ. Câu tự luận, câu nói nằm ở mục “Chấm bài”. Thầy cô sửa được điểm của mọi câu."],
  ["Chữa bài trên TV", "Bấm “Trình chiếu chữa bài”. Mũi tên trái, phải để chuyển câu, phím D hiện đáp án, phím F mở toàn màn hình. Màn này không hiện tên học sinh."],
  ["Nhờ AI soạn đề", "Phần này chỉ dùng được khi quản trị đã bật AI. Ở bước Kiểm tra câu hỏi, AI soát đáp án, viết lời giải, soạn đề tương tự. AI chỉ gợi ý và có thể sai; đề chỉ đổi khi thầy cô bấm dùng. Hãy xóa tên thật của học sinh trong câu hỏi trước khi nhờ AI."],
];
const TIPS = [
  "Mỗi câu bắt đầu bằng số thứ tự: “1.” hoặc “Câu 1:”. Số do Word tự đánh cũng được.",
  "Các phương án ghi A. B. C. D., nằm chung một dòng hay mỗi dòng một phương án đều được.",
  "Mỗi phần có một dòng yêu cầu, ví dụ “Part 1. Choose the best answer.”",
  "Chỗ trống để dấu gạch dưới hoặc dấu chấm: ______ hoặc ………",
  "Câu phát âm: gạch chân phần cần so sánh ngay trong Word.",
  "Đáp án để cuối đề dưới dòng “ĐÁP ÁN”, hoặc để ở file riêng. Dạng bảng hay danh sách “1. A” đều được.",
  "Nhiều cách trả lời đúng thì ngăn bằng dấu gạch chéo: since / from.",
  "Muốn có giải thích: ghi “Giải thích: …” ngay dưới đáp án của câu.",
];

export default async function ExamGuide() {
  await requireRole(["TEACHER"], "/teacher/exams/guide");
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-headline text-2xl font-bold sm:text-3xl">Hướng dẫn đăng đề từ file Word</h1>
        <Link href="/teacher/exams/new?cach=word" className="btn-quest"><FilePlus2 className="h-5 w-5" aria-hidden /> Đăng đề</Link>
      </div>
      {STEPS.map((s) => (
        <section key={s.img} className="flex flex-col gap-3">
          <h2 className="font-headline text-xl font-bold">{s.title}</h2>
          <p className="text-base leading-relaxed">{s.text}</p>
          <Image src={`/images/dang-de/${s.img}.webp`} alt={s.alt} width={1100} height={s.h} unoptimized className="h-auto w-full rounded-2xl border border-outline-variant" />
        </section>
      ))}
      <section className="flex flex-col gap-3">
        <h2 className="font-headline text-xl font-bold">Sau khi có đề</h2>
        <dl className="flex flex-col gap-3 text-base leading-relaxed">{AFTER.map(([k, v]) => <div key={k}><dt className="font-bold">{k}</dt><dd>{v}</dd></div>)}</dl>
      </section>
      <section className="flex flex-col gap-3">
        <h2 className="font-headline text-xl font-bold">Cách ghi để hệ thống đọc đúng nhất</h2>
        <ul className="flex list-disc flex-col gap-2 pl-6 text-base leading-relaxed">{TIPS.map((t) => <li key={t}>{t}</li>)}</ul>
        <div className="flex flex-wrap gap-2">
          <a className="btn-ghost" href="/mau-de/de-mau.docx" download="De-mau-EduLingua.docx"><Download className="h-4 w-4" aria-hidden /> Tải đề Word mẫu</a>
          <a className="btn-ghost" href="/mau-de/dap-an-mau.docx" download="Dap-an-mau-EduLingua.docx"><Download className="h-4 w-4" aria-hidden /> Tải đáp án mẫu</a>
        </div>
      </section>
      <section className="flex flex-col gap-3">
        <h2 className="font-headline text-xl font-bold">File chưa đọc được</h2>
        <p className="text-base leading-relaxed">File .doc đời cũ: mở bằng Word, chọn Tệp (File), Lưu thành (Save As), chọn kiểu Word Document (*.docx) rồi tải file mới lên.</p>
        <p className="text-base leading-relaxed">File PDF: mở bằng Word, xem lại nội dung rồi lưu thành .docx. File chụp hoặc quét không có chữ để đọc, cần xin file Word gốc hoặc gõ lại.</p>
      </section>
    </div>
  );
}
