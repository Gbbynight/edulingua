"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import { apiFetch, ClientApiError } from "@/lib/client-api";

export function CreateClassForm({ defaultYear }: { defaultYear: string }) {
  const router = useRouter();
  const [f, setF] = useState({ name: "", grade: 8, type: "REGULAR", schoolYear: defaultYear });
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    try {
      const r = await apiFetch<{ class: { name: string; joinCode: string } }>("/api/v1/teacher/classes", { method: "POST", json: f });
      setMsg({ ok: true, text: `Đã tạo lớp ${r.class.name} – mã tham gia ${r.class.joinCode}` });
      setF((p) => ({ ...p, name: "" }));
      router.refresh();
    } catch (err) {
      setMsg({ ok: false, text: err instanceof ClientApiError ? Object.values(err.details ?? {})[0] ?? err.message : "Có lỗi xảy ra." });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="card flex flex-col gap-3 p-5" aria-labelledby="create-class">
      <h2 id="create-class" className="font-headline text-base font-extrabold">Tạo lớp / đội tuyển mới</h2>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="cls-name" className="label">Tên lớp</label>
        <input id="cls-name" className="field" placeholder="vd: 9A2 – Ôn thi Chuyên Anh" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} required minLength={2} maxLength={80} />
      </div>
      <div className="grid grid-cols-3 gap-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="cls-grade" className="label">Khối</label>
          <select id="cls-grade" className="field" value={f.grade} onChange={(e) => setF({ ...f, grade: Number(e.target.value) })}>
            {[6, 7, 8, 9].map((g) => <option key={g} value={g}>Lớp {g}</option>)}
          </select>
        </div>
        <div className="col-span-2 flex flex-col gap-1.5">
          <label htmlFor="cls-type" className="label">Loại</label>
          <select id="cls-type" className="field" value={f.type} onChange={(e) => setF({ ...f, type: e.target.value })}>
            <option value="REGULAR">Lớp học thường</option>
            <option value="HSG_TEAM">Đội tuyển HSG</option>
          </select>
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="cls-year" className="label">Năm học</label>
        <input id="cls-year" className="field font-mono" value={f.schoolYear} onChange={(e) => setF({ ...f, schoolYear: e.target.value })} pattern="\d{4}-\d{4}" required />
      </div>
      <button type="submit" disabled={busy} className="btn-primary">
        <Plus className="h-4 w-4" aria-hidden /> {busy ? "Đang tạo…" : "Tạo lớp"}
      </button>
      {msg && <p role="status" className={`text-xs font-semibold ${msg.ok ? "text-success" : "text-error"}`}>{msg.text}</p>}
    </form>
  );
}
