import { Presentation, LayoutDashboard, ClipboardCheck, Library, FileBarChart } from "lucide-react";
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
          { href: "/teacher", label: "Lớp & Đội tuyển", Icon: LayoutDashboard, active: true },
          { label: "Duyệt điểm AI", Icon: ClipboardCheck, soon: true },
          { label: "Học liệu", Icon: Library, soon: true },
          { label: "Báo cáo", Icon: FileBarChart, soon: true },
        ]}
      />
      <main id="main" className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6">{children}</main>
    </div>
  );
}
