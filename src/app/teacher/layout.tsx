import { Presentation, LayoutDashboard, Library, ListTree, BookOpen, SpellCheck, NotebookPen, ClipboardCheck, Compass, Trophy } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { StaffHeader } from "@/components/shell/StaffHeader";

export default async function TeacherLayout({ children }: { children: React.ReactNode }) {
  const user = await requireRole(["TEACHER"], "/teacher");
  return (
    <div className="flex min-h-dvh flex-col">
      <StaffHeader
        title="EduLingua 6–9"
        subtitle="Không gian Giáo viên (LMS)"
        Icon={Presentation}
        user={{ name: user.fullName, subtitle: `Giáo viên • ${user.email}` }}
        items={[
          { href: "/teacher", label: "Lớp & Đội tuyển", Icon: LayoutDashboard },
          { href: "/teacher/lessons", label: "Bài học", Icon: NotebookPen },
          { href: "/teacher/curriculum", label: "Khung chương trình", Icon: ListTree },
          { href: "/teacher/stories", label: "Kho truyện", Icon: BookOpen },
          { href: "/teacher/vocabulary", label: "Từ vựng", Icon: SpellCheck },
          { href: "/teacher/placement-bank", label: "Đề đầu vào", Icon: ClipboardCheck },
          { href: "/teacher/hsg", label: "Đề HSG", Icon: Trophy },
          { href: "/teacher/discover-lang-son", label: "Xứ Lạng", Icon: Compass },
          { label: "Học liệu", Icon: Library, soon: true },
        ]}
      />
      <main id="main" className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6">{children}</main>
    </div>
  );
}
