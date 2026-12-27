"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { UserPlus, Lock, Unlock } from "lucide-react";
import { apiFetch, ClientApiError } from "@/lib/client-api";
import { ConfirmAction } from "@/components/ui/ConfirmAction";

type Row = { id: string; email: string; fullName: string; role: "STUDENT" | "TEACHER" | "ADMIN"; status: "ACTIVE" | "LOCKED"; grade: number | null; lastLoginAt: string | null };
const ROLE_VI = { STUDENT: "Học sinh", TEACHER: "Giáo viên", ADMIN: "Quản trị" } as const;

export function UserTable({ rows, selfId }: { rows: Row[]; selfId: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function patch(id: string, body: Record<string, string>) {
    setBusy(id);
    setError(null);
    try {
      await apiFetch(`/api/v1/admin/users/${id}`, { method: "PATCH", json: body });
      router.refresh();
    } catch (err) {
      setError(err instanceof ClientApiError ? err.message : "Có lỗi xảy ra.");
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="rounded-lg border border-outline-variant bg-surface">
      {error && <p role="alert" className="border-b border-outline-variant bg-error-container px-5 py-2 text-sm text-on-error-container">{error}</p>}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm" data-testid="users-table">
          <thead className="bg-surface-low text-xs text-ink-muted">
            <tr><th className="px-5 py-2 font-semibold">Tài khoản</th><th className="px-3 py-2 font-semibold">Vai trò</th><th className="px-3 py-2 font-semibold">Trạng thái</th><th className="px-3 py-2 font-semibold">Đăng nhập gần nhất</th><th className="px-3 py-2"></th></tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((u) => (
              <tr key={u.id} data-email={u.email}>
                <td className="px-5 py-2.5"><p className="font-semibold">{u.fullName}{u.id === selfId && <span className="ml-1 text-xs text-ink-muted">(bạn)</span>}</p><p className="text-xs text-ink-muted">{u.email}</p></td>
                <td className="px-3 py-2.5">
                  <label className="sr-only" htmlFor={`role-${u.id}`}>Vai trò của {u.fullName}</label>
                  <select id={`role-${u.id}`} className="rounded-lg border border-slate-300 px-2 py-1 text-xs" value={u.role} disabled={busy === u.id || u.id === selfId}
                    onChange={(e) => patch(u.id, { role: e.target.value })}>
                    {Object.entries(ROLE_VI).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                  </select>
                </td>
                <td className="px-3 py-2.5"><span className={`chip ${u.status === "ACTIVE" ? "bg-success-container text-on-success-container" : "bg-error-container text-on-error-container"}`}>{u.status === "ACTIVE" ? "Hoạt động" : "Đã khóa"}</span></td>
                <td className="px-3 py-2.5 text-xs text-ink-muted">{u.lastLoginAt ? new Date(u.lastLoginAt).toLocaleString("vi-VN") : "–"}</td>
                <td className="px-3 py-2.5 text-right">
                  {u.id !== selfId && (
                    u.status === "ACTIVE" ? (
                      <ConfirmAction question={`Khóa ${u.fullName}? Tài khoản bị đăng xuất ngay.`} confirmLabel="Khóa tài khoản" disabled={busy === u.id}
                        onConfirm={() => patch(u.id, { status: "LOCKED" })}
                        className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-slate-300 px-3 text-sm font-bold hover:bg-slate-50 disabled:opacity-50">
                        <Lock className="h-4 w-4" aria-hidden /> Khóa
                      </ConfirmAction>
                    ) : (
                      <button type="button" disabled={busy === u.id} onClick={() => patch(u.id, { status: "ACTIVE" })}
                        className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-slate-300 px-3 text-sm font-bold hover:bg-slate-50 disabled:opacity-50">
                        <Unlock className="h-4 w-4" aria-hidden /> Mở khóa
                      </button>
                    )
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function CreateUserForm() {
  const router = useRouter();
  const [f, setF] = useState({ fullName: "", email: "", password: "", role: "TEACHER", grade: "" });
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    try {
      await apiFetch("/api/v1/admin/users", { method: "POST", json: { ...f, grade: f.role === "STUDENT" && f.grade ? Number(f.grade) : undefined } });
      setMsg({ ok: true, text: `Đã tạo tài khoản ${f.email}` });
      setF({ fullName: "", email: "", password: "", role: f.role, grade: "" });
      router.refresh();
    } catch (err) {
      setMsg({ ok: false, text: err instanceof ClientApiError ? Object.entries(err.details ?? {}).map(([, v]) => v)[0] ?? err.message : "Có lỗi xảy ra." });
    } finally {
      setBusy(false);
    }
  }
  return (
    <form onSubmit={submit} className="flex flex-col gap-3 rounded-lg border border-outline-variant bg-surface p-5" aria-labelledby="cu-h">
      <h2 id="cu-h" className="font-headline text-base font-bold">Cấp tài khoản mới</h2>
      <input aria-label="Họ tên" placeholder="Họ tên" className="field" value={f.fullName} onChange={(e) => setF({ ...f, fullName: e.target.value })} required />
      <input aria-label="Email" placeholder="Email" type="email" className="field" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} required />
      <input aria-label="Mật khẩu tạm" placeholder="Mật khẩu tạm (≥8 ký tự, có chữ & số)" type="text" className="field font-mono" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} required />
      <div className="grid grid-cols-2 gap-2">
        <select aria-label="Vai trò" className="field" value={f.role} onChange={(e) => setF({ ...f, role: e.target.value })}>
          <option value="TEACHER">Giáo viên</option><option value="STUDENT">Học sinh</option><option value="ADMIN">Quản trị viên</option>
        </select>
        <select aria-label="Khối (học sinh)" className="field" value={f.grade} disabled={f.role !== "STUDENT"} onChange={(e) => setF({ ...f, grade: e.target.value })}>
          <option value="">Khối</option>{[6, 7, 8, 9].map((g) => <option key={g} value={g}>Lớp {g}</option>)}
        </select>
      </div>
      <button type="submit" className="btn-primary" disabled={busy}><UserPlus className="h-4 w-4" aria-hidden /> {busy ? "Đang tạo…" : "Tạo tài khoản"}</button>
      {msg && <p role="status" className={`text-xs font-semibold ${msg.ok ? "text-success" : "text-error"}`}>{msg.text}</p>}
      <p className="text-[11px] text-ink-muted">Người dùng nên đổi mật khẩu tạm ở lần đăng nhập đầu (chức năng đổi mật khẩu: Giai đoạn 4).</p>
    </form>
  );
}
