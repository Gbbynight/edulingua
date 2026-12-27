import { ShieldCheck, Database, Bot, HardDriveDownload } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { StaffHeader } from "@/components/shell/StaffHeader";
import { AdminNav } from "@/components/shell/AdminNav";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await requireRole(["ADMIN"], "/admin");
  return (
    <div className="flex min-h-dvh flex-col">
      <StaffHeader
        title="EduLingua 6–9"
        subtitle="Không gian Quản trị"
        Icon={ShieldCheck}
        user={{ name: user.fullName, subtitle: `Quản trị viên • ${user.email}` }}
        items={[
          { href: "/admin", label: "Quản trị", Icon: ShieldCheck, active: true },
          { label: "Học liệu CMS", Icon: Database, soon: true },
          { label: "Dịch vụ AI & chi phí", Icon: Bot, soon: true },
          { label: "Sao lưu", Icon: HardDriveDownload, soon: true },
        ]}
      />
      <AdminNav />
      <main id="main" className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6">{children}</main>
    </div>
  );
}
