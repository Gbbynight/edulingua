import type { Metadata } from "next";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { listAuditLogs } from "@/server/services/admin.service";

export const metadata: Metadata = { title: "Nhật ký hệ thống" };

const ACTION_VI: Record<string, string> = {
  "auth.login": "Đăng nhập",
  "auth.login_failed": "Đăng nhập thất bại",
  "auth.login_locked": "Đăng nhập tài khoản bị khóa",
  "auth.register": "Đăng ký học sinh",
  "class.create": "Tạo lớp",
  "class.join": "Tham gia lớp",
  "assignment.create": "Giao bài",
  "admin.user_create": "Cấp tài khoản",
  "admin.user_update": "Đổi vai trò/trạng thái",
};

export default async function AuditPage() {
  await requireRole(["ADMIN"], "/admin/audit");
  const logs = await listAuditLogs(getDb(), 200);
  return (
    <div className="flex flex-col gap-4">
      <h1 className="font-headline text-2xl font-bold">Nhật ký hệ thống</h1>
      <p className="text-sm text-ink-muted">200 sự kiện gần nhất. Nhật ký phục vụ kiểm tra bảo mật; chính sách thời hạn lưu cần nhà trường phê duyệt.</p>
      <div className="overflow-x-auto rounded-lg border border-outline-variant bg-surface">
        <table className="w-full min-w-[720px] text-left text-sm" data-testid="audit-table">
          <thead className="bg-surface-low text-xs text-ink-muted"><tr><th className="px-5 py-2">Thời gian</th><th className="px-3 py-2">Sự kiện</th><th className="px-3 py-2">Người thực hiện</th><th className="px-3 py-2">Đối tượng</th></tr></thead>
          <tbody className="divide-y divide-slate-100">
            {logs.map((l) => (
              <tr key={l.id}>
                <td className="whitespace-nowrap px-5 py-2 font-mono text-xs">{l.createdAt.toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" })}</td>
                <td className="px-3 py-2">{ACTION_VI[l.action] ?? l.action}</td>
                <td className="px-3 py-2 text-xs">{l.actorName ? `${l.actorName} (${l.actorEmail})` : "–"}</td>
                <td className="max-w-[240px] truncate px-3 py-2 font-mono text-[11px] text-ink-muted">{l.subject ?? ""}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
