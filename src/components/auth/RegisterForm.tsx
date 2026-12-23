"use client";
import { useState } from "react";
import { useHydrated } from "@/lib/use-hydrated";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { UserPlus } from "lucide-react";
import { apiFetch, ClientApiError } from "@/lib/client-api";

const GRADES = [6, 7, 8, 9];
const LEVELS = [
  { v: "", label: "Chưa rõ" },
  { v: "A1", label: "A1" },
  { v: "A2", label: "A2" },
  { v: "B1", label: "B1" },
  { v: "B2", label: "B2" },
];

export function RegisterForm() {
  const router = useRouter();
  const [f, setF] = useState({ fullName: "", email: "", password: "", grade: 0, level: "", guardianEmail: "", classCode: "", consent: false });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fe, setFe] = useState<Record<string, string>>({});
  const hydrated = useHydrated();
  const set = <K extends keyof typeof f>(k: K, v: (typeof f)[K]) => setF((p) => ({ ...p, [k]: v }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    setFe({});
    try {
      const r = await apiFetch<{ redirectTo: string; classCodeRejected: boolean }>("/api/v1/auth/register", {
        method: "POST",
        json: { ...f, level: f.level || null, grade: f.grade || undefined },
      });
      router.replace(r.classCodeRejected ? `${r.redirectTo}?classCode=invalid` : r.redirectTo);
      router.refresh();
    } catch (err) {
      if (err instanceof ClientApiError) {
        setError(err.message);
        setFe(err.details ?? {});
      } else setError("Có lỗi xảy ra, vui lòng thử lại.");
      setBusy(false);
    }
  }

  const err = (k: string) => fe[k] && <span className="text-xs text-error">{fe[k]}</span>;

  return (
    <form onSubmit={submit} method="post" className="flex flex-col gap-3.5" noValidate>
      {error && (
        <p role="alert" className="rounded-xl border border-error/20 bg-error-container px-3 py-2 text-sm font-semibold text-on-error-container">
          {error}
        </p>
      )}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="fullName" className="label">Họ và tên học sinh</label>
        <input id="fullName" autoComplete="name" className="field" value={f.fullName} onChange={(e) => set("fullName", e.target.value)} aria-invalid={Boolean(fe.fullName)} />
        {err("fullName")}
      </div>
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="label">Email</label>
          <input id="email" type="email" autoComplete="email" className="field" value={f.email} onChange={(e) => set("email", e.target.value)} aria-invalid={Boolean(fe.email)} />
          {err("email")}
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="password" className="label">Mật khẩu (≥ 8 ký tự, có chữ và số)</label>
          <input id="password" type="password" autoComplete="new-password" className="field" value={f.password} onChange={(e) => set("password", e.target.value)} aria-invalid={Boolean(fe.password)} />
          {err("password")}
        </div>
      </div>
      <fieldset className="flex flex-col gap-1.5">
        <legend className="label mb-1.5">Khối lớp</legend>
        <div className="grid grid-cols-4 gap-2">
          {GRADES.map((g) => (
            <button key={g} type="button" onClick={() => set("grade", g)} aria-pressed={f.grade === g}
              className={`rounded-xl py-2 text-sm font-bold ${f.grade === g ? "border-2 border-aurora-blue bg-blue-50 text-aurora-blue" : "border border-slate-200 bg-slate-50 text-ink-muted hover:bg-slate-100"}`}>
              Lớp {g}
            </button>
          ))}
        </div>
        {err("grade")}
      </fieldset>
      <fieldset className="flex flex-col gap-1.5">
        <legend className="label mb-1.5">Trình độ dự kiến (có thể đổi sau bài kiểm tra xếp lớp)</legend>
        {/* v0.8.11: tự xuống hàng trên màn hình hẹp thay vì ép chữ "Chưa rõ" thành 2 dòng */}
        <div className="flex flex-wrap gap-2">
          {LEVELS.map((l) => (
            <button key={l.v || "none"} type="button" onClick={() => set("level", l.v)} aria-pressed={f.level === l.v}
              className={`min-w-[3.75rem] flex-1 whitespace-nowrap rounded-xl px-2 py-2 text-xs font-bold ${f.level === l.v ? "border-2 border-aurora-teal bg-teal-50 text-aurora-teal" : "border border-slate-200 bg-slate-50 text-ink-muted hover:bg-slate-100"}`}>
              {l.label}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="classCode" className="label">Mã lớp (nếu có)</label>
          <input id="classCode" className="field font-mono uppercase" maxLength={12} value={f.classCode} onChange={(e) => set("classCode", e.target.value.toUpperCase())} aria-invalid={Boolean(fe.classCode)} />
          {err("classCode")}
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="guardianEmail" className="label">Email phụ huynh (khuyến nghị)</label>
          <input id="guardianEmail" type="email" className="field" value={f.guardianEmail} onChange={(e) => set("guardianEmail", e.target.value)} aria-invalid={Boolean(fe.guardianEmail)} />
          {err("guardianEmail")}
        </div>
      </div>
      <label className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed">
        <input type="checkbox" className="mt-0.5 h-4 w-4 accent-aurora-blue" checked={f.consent} onChange={(e) => set("consent", e.target.checked)} aria-invalid={Boolean(fe.consent)} />
        <span>
          Em và phụ huynh đã đọc và đồng ý với{" "}
          <Link href="/privacy" target="_blank" className="font-bold text-aurora-blue underline">Thông báo xử lý dữ liệu cá nhân</Link>{" "}
          (kết quả học tập, bản ghi âm luyện nói được lưu tối đa 12 tháng, có thể yêu cầu xóa bất cứ lúc nào).
        </span>
      </label>
      {err("consent")}
      <button type="submit" disabled={busy || !hydrated} className="btn-primary w-full">
        <UserPlus className="h-4 w-4" aria-hidden /> {busy ? "Đang tạo tài khoản…" : "Tạo tài khoản học sinh"}
      </button>
      <p className="text-center text-xs text-ink-muted">Giáo viên: tài khoản do quản trị viên nhà trường cấp.</p>
    </form>
  );
}
