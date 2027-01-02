import type { Metadata } from "next";
import { BookOpen, AudioLines, NotebookPen, Download, Mic } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { getStudentDashboard } from "@/server/services/student.service";
import { discoverSummary } from "@/server/services/discover.service";
import { BoldCard, HubHero, SoftCard } from "@/components/student/HubCards";

export const metadata: Metadata = { title: "Thư viện" };

/** Mục "Thư viện": truyện, từ điển, sổ tay, học ngoại tuyến, mỗi phần một thẻ màu. Số liệu lấy từ CSDL. */
export default async function LibraryHub() {
  const user = await requireRole(["STUDENT"], "/student/library");
  const [d, discover] = await Promise.all([getStudentDashboard(getDb(), user.id), discoverSummary(getDb(), user)]);
  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 pb-10 pt-4 sm:gap-6 sm:px-6 sm:pt-6 xl:px-8">
      <HubHero art="thu-vien" title="Thư viện" intro="Đọc truyện, tra từ và ôn lại những từ em đã lưu." />
      <section aria-labelledby="library-read-h" className="flex flex-col gap-3">
        <h2 id="library-read-h" className="font-headline text-xl font-semibold sm:text-2xl">Đọc và học từ</h2>
        <ul className="grid gap-3 md:grid-cols-3 lg:gap-4">
          <li className="flex *:flex-1"><BoldCard tone="green" item={{ href: "/student/stories", title: "Kho truyện", note: `${d.catalog.storiesPublished} truyện · nghe đa tốc độ`, Icon: BookOpen }} /></li>
          <li className="flex *:flex-1"><BoldCard tone="gold" item={{ href: "/student/dictionary", title: "Từ điển IPA", note: `${d.catalog.dictionaryEntries} mục từ · nghe phát âm`, Icon: AudioLines }} /></li>
          <li className="flex *:flex-1"><BoldCard tone="violet" item={{ href: "/student/notebook", title: "Sổ tay từ vựng", note: d.notebook.due > 0 ? `${d.notebook.total} từ · ${d.notebook.due} thẻ đến hạn ôn` : `${d.notebook.total} từ đã lưu`, Icon: NotebookPen }} /></li>
        </ul>
      </section>
      <section aria-labelledby="library-more-h" className="flex flex-col gap-3">
        <h2 id="library-more-h" className="font-headline text-xl font-semibold sm:text-2xl">Tải về và bài đã nộp</h2>
        <ul className="grid gap-3 md:grid-cols-2 lg:gap-4">
          <li className="flex *:flex-1"><SoftCard tone="blue" item={{ href: "/student/downloads", title: "Học ngoại tuyến", note: "Tải truyện về máy để học khi không có mạng", Icon: Download }} /></li>
          {/* Khám phá Xứ Lạng đã thành ứng dụng riêng (mục "Xứ Lạng"); các chặng cũ trong EduLingua giữ lại để em xem bài nói đã nộp và kết quả thầy cô chấm. */}
          <li className="flex *:flex-1"><SoftCard tone="rose" item={{ href: "/student/discover-lang-son", title: "Chặng Xứ Lạng trong EduLingua", note: `Bài nói đã nộp, kết quả chấm, hộ chiếu · em đã khám phá ${discover.explored ?? 0}/${discover.published} chặng`, Icon: Mic }} /></li>
        </ul>
      </section>
    </div>
  );
}
