import Link from "next/link";
import type { Metadata } from "next";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { listUsers } from "@/server/services/admin.service";
import { isRole, ROLE_LABEL_VI, ROLES } from "@/lib/rbac";
import { CreateUserForm, UserTable } from "@/components/admin/UserAdmin";

export const metadata: Metadata = { title: "Tài khoản & phân quyền" };

export default async function UsersPage({ searchParams }: { searchParams: Promise<{ role?: string; q?: string }> }) {
  const me = await requireRole(["ADMIN"], "/admin/users");
  const sp = await searchParams;
  const role = isRole(sp.role) ? sp.role : undefined;
  const { rows, total } = await listUsers(getDb(), { role, q: sp.q?.slice(0, 80), limit: 100 });
  return (
    <div className="flex flex-col gap-5">
      <h1 className="font-headline text-2xl font-bold">Tài khoản &amp; phân quyền RBAC</h1>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="flex flex-col gap-3 lg:col-span-2">
          <form className="flex flex-wrap items-center gap-2" role="search">
            <input name="q" defaultValue={sp.q} placeholder="Tìm theo tên hoặc email" className="field max-w-xs" aria-label="Tìm tài khoản" />
            <select name="role" defaultValue={role ?? ""} className="field w-auto" aria-label="Lọc vai trò">
              <option value="">Mọi vai trò</option>
              {ROLES.map((r) => <option key={r} value={r}>{ROLE_LABEL_VI[r]}</option>)}
            </select>
            <button className="btn-ghost" type="submit">Lọc</button>
            {(role || sp.q) && <Link href="/admin/users" className="text-xs font-bold text-aurora-blue">Xóa lọc</Link>}
            <span className="ml-auto text-xs text-ink-muted">{total} tài khoản</span>
          </form>
          <UserTable rows={rows.map((r) => ({ ...r, lastLoginAt: r.lastLoginAt?.toISOString() ?? null }))} selfId={me.id} />
        </div>
        <CreateUserForm />
      </div>
    </div>
  );
}
