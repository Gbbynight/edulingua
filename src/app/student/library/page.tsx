import type { Metadata } from "next";
import { BookOpen, AudioLines, NotebookPen, Download, Mic } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { getStudentDashboard } from "@/server/services/student.service";
import { discoverSummary } from "@/server/services/discover.service";
import { HubHeader, HubList } from "@/components/student/HubList";

export const metadata: Metadata = { title: "Thư viện" };

/** Mục "Thư viện" (v0.12.0): truyện, từ điển, sổ tay, học ngoại tuyến. Số liệu lấy từ CSDL. */
export default async function LibraryHub() {
  const user = await requireRole(["STUDENT"], "/student/library");
  const [d, discover] = await Promise.all([getStudentDashboard(getDb(), user.id), discoverSummary(getDb(), user)]);
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-5 px-4 py-6 sm:px-6">
      <HubHeader title="Thư viện" intro="Đọc truyện, tra từ và ôn lại những từ em đã lưu." />
      <HubList
        label="Thư viện của em"
        items={[
          { href: "/student/stories", title: "Kho truyện", note: `${d.catalog.storiesPublished} truyện · nghe đa tốc độ`, Icon: BookOpen, tint: "bg-[#DDEFEC] text-[#0A524B]" },
          { href: "/student/dictionary", title: "Từ điển IPA", note: `${d.catalog.dictionaryEntries} mục từ · nghe phát âm`, Icon: AudioLines, tint: "bg-[#FBE4D2] text-[#7A3409]" },
          { href: "/student/notebook", title: "Sổ tay từ vựng", note: d.notebook.due > 0 ? `${d.notebook.total} từ · ${d.notebook.due} thẻ đến hạn ôn` : `${d.notebook.total} từ đã lưu`, Icon: NotebookPen, tint: "bg-[#F1E3F4] text-[#6A2C77]" },
          { href: "/student/downloads", title: "Học ngoại tuyến", note: "Tải truyện về máy để học khi không có mạng", Icon: Download, tint: "bg-[#ECEEF2] text-cham" },
          // Khám phá Xứ Lạng đã thành ứng dụng riêng (mục "Xứ Lạng"); các chặng cũ trong EduLingua giữ lại để em xem bài nói đã nộp và kết quả thầy cô chấm.
          { href: "/student/discover-lang-son", title: "Chặng Xứ Lạng trong EduLingua", note: `Bài nói đã nộp, kết quả chấm, hộ chiếu · em đã khám phá ${discover.explored ?? 0}/${discover.published} chặng`, Icon: Mic, tint: "bg-[#FBEAE8] text-[#8A1F18]" },
        ]}
      />
    </div>
  );
}
